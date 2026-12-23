/* 全ページ共通：ナビの現在地とモバイルメニュー */
(function(){
  const links=document.querySelectorAll("nav a[data-sec]");
  if(links.length){
    const io=new IntersectionObserver(es=>es.forEach(e=>{
      if(e.isIntersecting) links.forEach(a=>a.classList.toggle("active",a.dataset.sec===e.target.id));
    }),{rootMargin:"-38% 0px -55% 0px"});
    document.querySelectorAll("main section[id]").forEach(s=>io.observe(s));
  }
  const btn=document.getElementById("menuBtn"), menu=document.getElementById("mMenu"), b=document.body;
  const toggle=open=>{ b.classList.toggle("menu-open",open); btn.setAttribute("aria-expanded",open); };
  btn.addEventListener("click",()=>toggle(!b.classList.contains("menu-open")));
  menu.addEventListener("click",e=>{ if(e.target.closest("a")) toggle(false); });
  addEventListener("keydown",e=>{ if(e.key==="Escape"&&b.classList.contains("menu-open")){ toggle(false); btn.focus(); } });
})();

/* つくったもの：主力ゲームの絵を、画面の中央に来たときだけ少し大きくする */
(function(){
  const g=document.querySelectorAll(".game");
  if(!g.length||!("IntersectionObserver" in window)||matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const io=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle("near",e.isIntersecting)),{rootMargin:"-45% 0px -45% 0px"});
  g.forEach(x=>io.observe(x));
})();
