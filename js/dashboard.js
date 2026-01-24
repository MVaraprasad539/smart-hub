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

/* FIREBASE */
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

/* HUB ID */
let hubId = localStorage.getItem("hubId");
if (!hubId) {
  hubId = Date.now().toString();
  localStorage.setItem("hubId", hubId);
}

/* ELEMENTS */
const nameInput = document.getElementById("linkName");
const urlInput = document.getElementById("linkUrl");
const ruleSelect = document.getElementById("rule");
const countryInput = document.getElementById("countryCode");
const startTimeInput = document.getElementById("startTime");
const endTimeInput = document.getElementById("endTime");
const saveBtn = document.getElementById("saveBtn");
const listEl = document.getElementById("linksList");
const hubUrlEl = document.getElementById("hubUrl");
const formTitle = document.getElementById("formTitle");
const errorEl = document.getElementById("formError");

hubUrlEl.textContent = `${window.location.origin}/hub.html?id=${hubId}`;

document.getElementById("toggleRules").onclick = () =>
  document.getElementById("advancedRules").classList.toggle("hidden");

let editId = null;

/* LOAD LINKS */
async function loadLinks() {
  listEl.innerHTML = "";
  const q = query(collection(db, "hubs", hubId, "links"), orderBy("createdAt"));
  const snap = await getDocs(q);

  if (snap.empty) {
    listEl.innerHTML = "<p>No links added.</p>";
    return;
  }

  snap.forEach(d => {
    const data = d.data();
    const div = document.createElement("div");
    div.className = "list-item";
    div.innerHTML = `
      <div>
        <strong>${data.name}</strong>
        <div class="muted">${data.url}</div>
      </div>
      <div>
        <button class="edit">Edit</button>
        <button class="delete">Delete</button>
      </div>
    `;

    div.querySelector(".edit").onclick = () => {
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

    div.querySelector(".delete").onclick = async () => {
      await deleteDoc(doc(db, "hubs", hubId, "links", d.id));
      loadLinks();
      loadAnalytics();
    };

    listEl.appendChild(div);
  });
}

/* SAVE */
saveBtn.onclick = async () => {
  errorEl.classList.add("hidden");

  if (!nameInput.value || !urlInput.value) {
    errorEl.textContent = "Name and URL are required";
    errorEl.classList.remove("hidden");
    return;
  }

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

  nameInput.value = urlInput.value = countryInput.value = "";
  startTimeInput.value = endTimeInput.value = "";

  loadLinks();
  loadAnalytics();
};

/* ANALYTICS */
async function loadAnalytics() {
  const hubSnap = await getDoc(doc(db, "hubs", hubId));
  const visits = hubSnap.exists() ? hubSnap.data().visits || 0 : 0;

  const snap = await getDocs(collection(db, "hubs", hubId, "links"));
  const links = snap.docs.map(d => d.data()).sort((a,b)=>b.clicks-a.clicks);

  document.getElementById("analyticsSummary").innerHTML = `
    <p><b>Total Hub Visits:</b> ${visits}</p>
    <p><b>Top Link:</b> ${links[0]?.name || "-"} (${links[0]?.clicks || 0})</p>
    <p><b>Least Link:</b> ${links.at(-1)?.name || "-"} (${links.at(-1)?.clicks || 0})</p>
  `;

  const tbody = document.getElementById("analyticsTable");
  tbody.innerHTML = "";
  links.forEach(l=>{
    tbody.innerHTML += `<tr><td>${l.name}</td><td>${l.clicks}</td></tr>`;
  });
}

loadLinks();
loadAnalytics();
