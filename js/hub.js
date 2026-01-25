import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import {
  getFirestore,
  collection,
  getDocs,
  doc,
  updateDoc,
  increment,
  getDoc,
  setDoc
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

/* FIREBASE CONFIG */
const firebaseConfig = {
  apiKey: "AIzaSyB5omZ1FnrxvsnBzd1wXKdmnbp0x9JWPl0",
  authDomain: "smart-hub-faf71.firebaseapp.com",
  projectId: "smart-hub-faf71"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

/* HUB ID */
const hubId = new URLSearchParams(location.search).get("id");
const container = document.getElementById("linksContainer");
const descriptionEl = document.getElementById("hubDescription");

const isMobile = /Mobi|Android/i.test(navigator.userAgent);

/* ========== VISIT TRACKING (SESSION LIMITED) ========== */
(async () => {
  const key = `visit_${hubId}`;
  if (sessionStorage.getItem(key)) return;

  sessionStorage.setItem(key, "1");

  const ref = doc(db, "hubs", hubId);
  const snap = await getDoc(ref);

  snap.exists()
    ? await updateDoc(ref, { visits: increment(1) })
    : await setDoc(ref, { visits: 1 });
})();

/* ========== TIME RULE CHECK ========== */
function inTime(start, end) {
  const now = new Date();
  const current = now.getHours() * 60 + now.getMinutes();
  const [sh, sm] = start.split(":").map(Number);
  const [eh, em] = end.split(":").map(Number);
  return current >= sh * 60 + sm && current <= eh * 60 + em;
}

let lastClick = 0;

/* ========== LOAD HUB SETTINGS + LINKS ========== */
(async () => {
  const hubRef = doc(db, "hubs", hubId);
  const hubSnap = await getDoc(hubRef);

  /* APPLY DESCRIPTION */
  if (hubSnap.exists()) {
    const hubData = hubSnap.data();

    if (hubData.description) {
      descriptionEl.textContent = hubData.description;
    }

    /* APPLY THEME */
    if (hubData.theme === "light") {
      document.body.classList.add("light-theme");
    }
  }

  /* LOAD LINKS */
  const snap = await getDocs(collection(db, "hubs", hubId, "links"));

  const links = snap.docs
    .map(d => ({ id: d.id, ...d.data() }))
    .sort((a, b) => b.clicks - a.clicks);

  container.innerHTML = "";

  if (links.length === 0) {
    container.innerHTML = "<p class='muted'>No links available</p>";
    return;
  }

  links.forEach(link => {
    /* DEVICE RULE */
    if (link.rule === "mobile" && !isMobile) return;
    if (link.rule === "desktop" && isMobile) return;

    /* TIME RULE */
    if (
      link.timeRule?.enabled &&
      !inTime(link.timeRule.start, link.timeRule.end)
    ) return;

    const btn = document.createElement("button");
    btn.className = "hub-link-btn";
    btn.textContent = link.name;

    btn.onclick = async () => {
      /* CLICK RATE LIMIT */
      if (Date.now() - lastClick < 1000) return;
      lastClick = Date.now();

      await updateDoc(
        doc(db, "hubs", hubId, "links", link.id),
        { clicks: increment(1) }
      );

      window.location.href = link.url;
    };

    container.appendChild(btn);
  });
})();
