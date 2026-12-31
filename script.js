document.querySelectorAll("code+button").forEach(b=>b.onclick=async()=>{
  const c=b.previousElementSibling;
  try{await navigator.clipboard.writeText(c.textContent);b.textContent="Скопировано"}
  catch(e){getSelection().selectAllChildren(c);b.textContent="Выделено, скопируйте вручную"}
});
const rv=document.querySelectorAll("header>*,section>*,.shot");
if("IntersectionObserver" in window){
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{rootMargin:"0px 0px -8% 0px"});
  rv.forEach(el=>{if(el.parentElement.closest("section>*"))return;el.classList.add("rv");io.observe(el)});
}
const bar=document.querySelector(".bar"),nl=[...document.querySelectorAll(".links a")];
addEventListener("scroll",()=>{
  bar.classList.toggle("on",scrollY>10);
  let cur;nl.forEach(a=>{const t=document.querySelector(a.hash);if(t&&t.getBoundingClientRect().top<innerHeight*.4)cur=a});
  nl.forEach(a=>a.classList.toggle("act",a===cur));
},{passive:true});

document.querySelectorAll('a[href="#support"],a[href="#order"]').forEach(a=>a.onclick=e=>{e.preventDefault();document.querySelector(a.hash).showModal()});
const view=document.getElementById("view");
document.querySelectorAll("#media .grid a").forEach(a=>a.onclick=e=>{e.preventDefault();view.querySelector("img").src=a.href;view.showModal()});
document.querySelectorAll("dialog").forEach(d=>{
  d.querySelector(".x").onclick=()=>d.close();
  d.onclick=e=>{if(e.target===d)d.close()};
});
