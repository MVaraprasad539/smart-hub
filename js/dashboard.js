import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
  getDoc,
  doc,
  updateDoc,
  deleteDoc,
  query,
  orderBy
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

/* ================= FIREBASE ================= */

const firebaseConfig = {
  apiKey: "AIzaSyB5omZ1FnrxvsnBzd1wXKdmnbp0x9JWPl0",
  authDomain: "smart-hub-faf71.firebaseapp.com",
  projectId: "smart-hub-faf71",
  storageBucket: "smart-hub-faf71.firebasestorage.app",
  messagingSenderId: "90888056823",
  appId: "1:90888056823:web:ab448b49f4039839a708f2"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

/* ================= HUB ID ================= */

let hubId = localStorage.getItem("hubId");
if (!hubId) {
  hubId = Date.now().toString();
  localStorage.setItem("hubId", hubId);
}

/* ================= ELEMENTS ================= */

const nameInput = document.getElementById("linkName");
const urlInput = document.getElementById("linkUrl");
const ruleSelect = document.getElementById("rule");
const countryInput = document.getElementById("countryCode");
const startTimeInput = document.getElementById("startTime");
const endTimeInput = document.getElementById("endTime");
const saveBtn = document.getElementById("saveBtn");
const hubUrlEl = document.getElementById("hubUrl");
const formTitle = document.getElementById("formTitle");
const errorEl = document.getElementById("formError");
const analyticsSummary = document.getElementById("analyticsSummary");
const analyticsTable = document.getElementById("analyticsTable");
const linksList = document.getElementById("linksList");

/* NEW: HUB CUSTOMIZATION */
const descriptionInput = document.getElementById("hubDescription");
const themeInput = document.getElementById("hubTheme");

/* ================= HUB URL ================= */

const hubUrl = `${window.location.origin}/hub.html?id=${hubId}`;
hubUrlEl.textContent = hubUrl;

/* ================= QR CODE ================= */

window.addEventListener("load", () => {
  const qrBox = document.getElementById("qrCode");
  if (!qrBox || typeof QRCode === "undefined") return;

  qrBox.innerHTML = "";
  new QRCode(qrBox, {
    text: hubUrl,
    width: 160,
    height: 160,
    colorDark: "#00c853",
    colorLight: "#000000",
    correctLevel: QRCode.CorrectLevel.H
  });
});

/* ================= TOGGLE RULES ================= */

document.getElementById("toggleRules").onclick = () => {
  document.getElementById("advancedRules").classList.toggle("hidden");
};

/* ================= HELPERS ================= */

function isValidUrl(url) {
  try {
    const u = new URL(url);
    return u.protocol === "http:" || u.protocol === "https:";
  } catch {
    return false;
  }
}

let editId = null;

/* ================= LOAD HUB SETTINGS ================= */

async function loadHubSettings() {
  const snap = await getDoc(doc(db, "hubs", hubId));
  if (!snap.exists()) return;

  const data = snap.data();
  if (descriptionInput) descriptionInput.value = data.description || "";
  if (themeInput) themeInput.value = data.theme || "dark";
}

/* ================= LOAD LINKS ================= */

async function loadLinks() {
  linksList.innerHTML = "";

  const q = query(
    collection(db, "hubs", hubId, "links"),
    orderBy("createdAt")
  );

  const snap = await getDocs(q);

  if (snap.empty) {
    linksList.innerHTML = "<p class='muted'>No links added yet.</p>";
    return;
  }

  snap.forEach(d => {
    const data = d.data();

    const row = document.createElement("div");
    row.className = "list-item";

    row.innerHTML = `
      <div>
        <strong>${data.name}</strong>
        <div class="muted">${data.url}</div>
      </div>
      <div class="actions">
        <button class="secondary edit">Edit</button>
        <button class="danger delete">Delete</button>
      </div>
    `;

    row.querySelector(".edit").onclick = () => {
      editId = d.id;
      nameInput.value = data.name;
      urlInput.value = data.url;
      ruleSelect.value = data.rule;
      countryInput.value = data.locationRule?.country || "";
      startTimeInput.value = data.timeRule?.start || "";
      endTimeInput.value = data.timeRule?.end || "";
      formTitle.textContent = "Edit Link";
      saveBtn.textContent = "Update Link";
    };

    row.querySelector(".delete").onclick = async () => {
      if (!confirm("Delete this link?")) return;
      await deleteDoc(doc(db, "hubs", hubId, "links", d.id));
      loadLinks();
      loadAnalytics();
    };

    linksList.appendChild(row);
  });
}

/* ================= SAVE LINK ================= */

saveBtn.onclick = async () => {
  errorEl.classList.add("hidden");

  if (!nameInput.value || !isValidUrl(urlInput.value)) {
    errorEl.textContent = "Enter a valid name and URL (http/https)";
    errorEl.classList.remove("hidden");
    return;
  }

  /* SAVE HUB CUSTOMIZATION (SAFE) */
  await updateDoc(doc(db, "hubs", hubId), {
    description: descriptionInput?.value || "",
    theme: themeInput?.value || "dark"
  });

  const payload = {
    name: nameInput.value,
    url: urlInput.value,
    rule: ruleSelect.value,
    clicks: 0,
    createdAt: Date.now(),
    timeRule: {
      enabled: startTimeInput.value && endTimeInput.value,
      start: startTimeInput.value,
      end: endTimeInput.value
    },
    locationRule: {
      enabled: countryInput.value !== "",
      country: countryInput.value
    }
  };

  if (editId) {
    await updateDoc(doc(db, "hubs", hubId, "links", editId), payload);
    editId = null;
    formTitle.textContent = "Add Link";
    saveBtn.textContent = "Save Link";
  } else {
    await addDoc(collection(db, "hubs", hubId, "links"), payload);
  }

  nameInput.value = "";
  urlInput.value = "";
  countryInput.value = "";
  startTimeInput.value = "";
  endTimeInput.value = "";

  loadLinks();
  loadAnalytics();
};

/* ================= ANALYTICS ================= */

async function loadAnalytics() {
  const hubSnap = await getDoc(doc(db, "hubs", hubId));
  const visits = hubSnap.exists() ? hubSnap.data().visits || 0 : 0;

  const snap = await getDocs(collection(db, "hubs", hubId, "links"));
  const links = snap.docs.map(d => d.data()).sort((a, b) => b.clicks - a.clicks);

  analyticsSummary.innerHTML = `
    <p><b>Total Hub Visits:</b> ${visits}</p>
    <p><b>Top Link:</b> ${links[0]?.name || "-"}</p>
    <p><b>Least Link:</b> ${links.at(-1)?.name || "-"}</p>
  `;

  analyticsTable.innerHTML = "";
  links.forEach(l => {
    analyticsTable.innerHTML += `
      <tr>
        <td>${l.name}</td>
        <td>${l.clicks}</td>
      </tr>
    `;
  });
}

/* ================= EXPORT ANALYTICS ================= */

document.getElementById("exportAnalyticsBtn")?.addEventListener("click", () => {
  const rows = document.querySelectorAll("#analyticsTable tr");
  if (!rows.length) return alert("No analytics data to export");

  let csv = "Link Name,Clicks\n";
  rows.forEach(row => {
    const cols = row.querySelectorAll("td");
    csv += `${cols[0].innerText.replace(/,/g, "")},${cols[1].innerText}\n`;
  });

  const blob = new Blob([csv], { type: "text/csv" });
  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = "analytics-report.csv";
  a.click();
  URL.revokeObjectURL(url);
});

/* ================= DOWNLOAD QR ================= */

document.getElementById("downloadQrBtn")?.addEventListener("click", () => {
  const qrImg = document.querySelector("#qrCode img");
  if (!qrImg) return alert("QR not ready yet");

  const a = document.createElement("a");
  a.href = qrImg.src;
  a.download = "hub-qr.png";
  a.click();
});

/* ================= INIT ================= */

loadHubSettings();
loadLinks();
loadAnalytics();
