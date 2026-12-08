const cfg=window.EMM_SETTINGS||{};
document.getElementById("year").textContent=new Date().getFullYear();
document.getElementById("email-label").textContent=cfg.email||"ADD YOUR EMAIL";
document.getElementById("insta-label").textContent=cfg.instagram?"@"+cfg.instagram.replace("@",""):"@YOURHANDLE";
const nav=document.getElementById("nav"),menu=document.getElementById("menu");
menu.addEventListener("click",()=>nav.classList.toggle("open"));
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")));
if("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches){
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("visible");observer.unobserve(entry.target)}}),{threshold:.12});
 document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));
}else{document.querySelectorAll(".reveal").forEach(el=>el.classList.add("visible"))}
document.getElementById("lead-form").addEventListener("submit",e=>{
 e.preventDefault();const d=new FormData(e.currentTarget);
 const body=encodeURIComponent(`Name: ${d.get("name")}\nBusiness: ${d.get("business")}\nContact: ${d.get("contact")}\nService: ${d.get("service")}\nMessage: ${d.get("message")}`);
 if(cfg.email)location.href=`mailto:${cfg.email}?subject=${encodeURIComponent("New EMM enquiry")}&body=${body}`;
 else if(cfg.whatsapp)window.open(`https://wa.me/${cfg.whatsapp}?text=${body}`,"_blank");
 else alert("Add your business email or WhatsApp number in settings.js before launch.");
});