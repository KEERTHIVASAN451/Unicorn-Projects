// UNICORN PROJECT — contact links and responsive navigation.
const WHATSAPP_NUMBER = "916383653315";
const INSTAGRAM_URL = "https://www.instagram.com/unico_rnproject?avpt=aXM4bnozbXljZ2d0";

document.getElementById("year")?.append(String(new Date().getFullYear()));
const wa = document.getElementById("whatsapp-link");
if (wa) {
  const valid = /^\d{10,15}$/.test(WHATSAPP_NUMBER);
  wa.href = valid ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi Unicorn Project! I would like to enquire about a project.")}` : "https://wa.me/";
}
const ig = document.getElementById("instagram-link");
if (ig) ig.href = INSTAGRAM_URL;

// Robust navigation drawer for desktop and mobile
(() => {
 const toggle=document.querySelector(".menu-toggle"), nav=document.getElementById("site-navigation"), overlay=document.querySelector(".menu-overlay");
 if(!toggle||!nav) return;
 const close=()=>{nav.classList.remove("open");overlay?.classList.remove("show");toggle.setAttribute("aria-expanded","false");toggle.setAttribute("aria-label","Open navigation menu");document.body.classList.remove("menu-open");};
 const open=()=>{nav.classList.add("open");overlay?.classList.add("show");toggle.setAttribute("aria-expanded","true");toggle.setAttribute("aria-label","Close navigation menu");document.body.classList.add("menu-open");};
 toggle.addEventListener("click",e=>{e.preventDefault();e.stopPropagation();nav.classList.contains("open")?close():open();});
 overlay?.addEventListener("click",close); nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",close));
 document.addEventListener("keydown",e=>{if(e.key==="Escape")close();});
})();

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach(element => observer.observe(element));
} else {
  document.querySelectorAll(".reveal").forEach(element => element.classList.add("visible"));
}
