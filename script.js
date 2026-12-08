const cfg=window.EMM_SETTINGS||{};
document.getElementById("year").textContent=new Date().getFullYear();
document.getElementById("email-label").textContent=cfg.email||"EMAIL COMING SOON";
document.getElementById("insta-label")?.textContent;
const insta=document.getElementById("insta-link");
if(insta && cfg.instagram){const handle=cfg.instagram.replace(/^@/,"");insta.textContent="@"+handle+" ↗";insta.href=`https://www.instagram.com/${handle}/`}
const numbers=Array.isArray(cfg.whatsapp)?cfg.whatsapp:cfg.whatsapp?[cfg.whatsapp]:[];
const waOne=document.getElementById("wa-one"),waTwo=document.getElementById("wa-two");
if(numbers[0]&&waOne)waOne.href=`https://wa.me/${numbers[0]}`;
if(numbers[1]&&waTwo)waTwo.href=`https://wa.me/${numbers[1]}`;
const nav=document.getElementById("nav"),menu=document.getElementById("menu");
menu.addEventListener("click",()=>nav.classList.toggle("open"));
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")));
if("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches){
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("visible");observer.unobserve(entry.target)}}),{threshold:.12});
 document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));
}else{document.querySelectorAll(".reveal").forEach(el=>el.classList.add("visible"))}
document.getElementById("lead-form").addEventListener("submit",e=>{
 e.preventDefault();const d=new FormData(e.currentTarget);
 const body=encodeURIComponent(`Hello Eternal Matrix Media,\n\nI'd like to enquire about your services.\nName: ${d.get("name")}\nBusiness: ${d.get("business")||"Not provided"}\nContact: ${d.get("contact")}\nService: ${d.get("service")}\nMessage: ${d.get("message")||"Not provided"}`);
 const destination=String(d.get("destination")||numbers[0]||"");
 if(destination)window.open(`https://wa.me/${destination}?text=${body}`,"_blank","noopener");
 else if(cfg.email)location.href=`mailto:${cfg.email}?subject=${encodeURIComponent("New EMM enquiry")}&body=${body}`;
 else alert("WhatsApp contact is not configured. Please contact EMM directly.");
});
