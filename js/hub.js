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

const firebaseConfig = {
  apiKey: "AIzaSyB5omZ1FnrxvsnBzd1wXKdmnbp0x9JWPl0",
  authDomain: "smart-hub-faf71.firebaseapp.com",
  projectId: "smart-hub-faf71"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const hubId = new URLSearchParams(location.search).get("id");
const container = document.getElementById("linksContainer");
const isMobile = /Mobi|Android/i.test(navigator.userAgent);

/* VISITS (rate limited per session) */
(async()=>{
  const key = `visit_${hubId}`;
  if (sessionStorage.getItem(key)) return;
  sessionStorage.setItem(key,"1");
  const ref = doc(db,"hubs",hubId);
  const snap = await getDoc(ref);
  snap.exists()
    ? await updateDoc(ref,{visits:increment(1)})
    : await setDoc(ref,{visits:1});
})();

/* TIME CHECK */
function inTime(s,e){
  const n=new Date(),c=n.getHours()*60+n.getMinutes();
  const [sh,sm]=s.split(":").map(Number);
  const [eh,em]=e.split(":").map(Number);
  return c>=sh*60+sm && c<=eh*60+em;
}

let lastClick=0;

/* LOAD LINKS */
(async()=>{
  const snap=await getDocs(collection(db,"hubs",hubId,"links"));
  const links=snap.docs.map(d=>({id:d.id,...d.data()}))
    .sort((a,b)=>b.clicks-a.clicks);

  links.forEach(l=>{
    if(l.rule==="mobile"&&!isMobile) return;
    if(l.rule==="desktop"&&isMobile) return;
    if(l.timeRule?.enabled && !inTime(l.timeRule.start,l.timeRule.end)) return;

    const btn=document.createElement("button");
    btn.textContent=l.name;

    btn.onclick=async()=>{
      if(Date.now()-lastClick<1000) return;
      lastClick=Date.now();
      await updateDoc(doc(db,"hubs",hubId,"links",l.id),{clicks:increment(1)});
      location.href=l.url;
    };

    container.appendChild(btn);
  });
})();
