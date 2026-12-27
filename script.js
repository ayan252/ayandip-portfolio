// Add your details between the quotes. Empty ones stay hidden.
const CONTACT={Email:"",GitHub:"",LinkedIn:""};
const found=Object.entries(CONTACT).filter(([,v])=>v);
if(found.length){const box=document.getElementById("links");box.textContent="";
  found.forEach(([k,v])=>{const a=document.createElement("a");a.textContent=k;a.href=k==="Email"?"mailto:"+v:v;box.append(a)})}

const scene=document.getElementById("scene"),stack=document.getElementById("stack");
const calm=matchMedia("(prefers-reduced-motion: reduce)").matches;
let z=-40,x=58,drag=null,touched=false;
const draw=(sway=0)=>stack.style.transform=`rotateX(${x}deg) rotateZ(${z+sway}deg)`;
scene.onpointerdown=e=>{drag=[e.clientX,e.clientY];touched=true;scene.setPointerCapture(e.pointerId)};
scene.onpointermove=e=>{if(!drag)return;z-=(e.clientX-drag[0])*.5;x=Math.min(75,Math.max(30,x-(e.clientY-drag[1])*.3));drag=[e.clientX,e.clientY];draw()};
scene.onpointerup=scene.onpointercancel=()=>drag=null;
scene.onkeydown=e=>{const step={ArrowLeft:10,ArrowRight:-10}[e.key];if(step){e.preventDefault();touched=true;z+=step;draw()}};
if(!calm)(function loop(t){if(!touched){draw(Math.sin((t||0)/1600)*12);requestAnimationFrame(loop)}})();

if(!calm&&matchMedia("(hover: hover)").matches)document.querySelectorAll(".tilt").forEach(c=>{
  c.onpointermove=e=>{const r=c.getBoundingClientRect();c.style.transform=`perspective(900px) rotateY(${((e.clientX-r.left)/r.width-.5)*7}deg) rotateX(${(.5-(e.clientY-r.top)/r.height)*7}deg)`};
  c.onpointerleave=()=>c.style.transform=""});

const intro=document.getElementById("intro"),enter=document.getElementById("enter"),page=document.querySelectorAll("nav,main,footer");
page.forEach(el=>el.inert=true);document.documentElement.style.overflow="hidden";enter.focus({preventScroll:true});
intro.prepend(document.getElementById("me").cloneNode());intro.firstChild.removeAttribute("id");
enter.onclick=()=>{intro.classList.add("open");page.forEach(el=>el.inert=false);document.documentElement.style.overflow=""};

const $=id=>document.getElementById(id),form=$("form"),send=$("send"),note=$("status");
(async()=>{
  const off=()=>{send.disabled=false;send.textContent="Send by email";note.textContent="This opens your email app with the message ready to send.";
    form.onsubmit=e=>{e.preventDefault();const d=new FormData(form);
      location.href="mailto:ayandipsana@gmail.com?subject="+encodeURIComponent("Portfolio message from "+d.get("name"))+"&body="+encodeURIComponent(d.get("text")+"\n\nReply to: "+d.get("reply"))}};
  try{
    const db=await window.claude?.use("db"),user=await window.claude?.use("user"),id=user&&await user.id();
    if(!db||!id)return off();
    send.disabled=false;note.textContent="";
    form.onsubmit=async e=>{e.preventDefault();send.disabled=true;note.textContent="Sending…";
      const d=Object.fromEntries(new FormData(form));
      try{await db.doc("messages/"+id).set({...d,sent:new Date().toISOString()});form.reset();note.textContent="Message sent."}
      catch{note.textContent="Message not sent. You may not have permission to send on this page."}
      send.disabled=false};
    db.collection("messages").onSnapshot(q=>{
      $("inbox").hidden=!q.docs.length;
      $("list").replaceChildren(...q.docs.map(doc=>{const m=doc.data(),el=document.createElement("div");el.className="tilt";
        el.textContent=`${m.name} (${m.reply})\n${m.text}`;return el}))},()=>{});
  }catch{off()}
})();

(()=>{
  const c=document.createElement("canvas");c.id="bg";c.setAttribute("aria-hidden","true");document.body.prepend(c);
  const g=c.getContext("2d"),still=matchMedia("(prefers-reduced-motion: reduce)").matches;
  let w,h;
  const size=()=>{w=c.width=innerWidth;h=c.height=innerHeight;if(still)frame(0)};
  const frame=t=>{
    g.clearRect(0,0,w,h);g.strokeStyle=g.fillStyle="#3b82f6";
    const gap=1.6,shift=(t/2500)%gap;
    for(let row=14;row>0;row--){
      const z=row*gap-shift+1,k=260/z;
      g.globalAlpha=Math.min(.6,3/z);g.beginPath();
      for(let i=-12;i<=12;i++){
        const y=h*.55+(2.2+Math.sin(i*.6+row+t/1400)*.45)*k,x=w/2+i*1.3*k;
        i>-12?g.lineTo(x,y):g.moveTo(x,y);g.fillRect(x-2,y-2,4,4);
        g.fillRect(x-2,h-y-2,4,4);
      }
      g.stroke();
    }
    if(!still&&t!==undefined)requestAnimationFrame(frame);
  };
  addEventListener("resize",size);size();if(!still)requestAnimationFrame(frame);
})();

const DOCS={"report": ["images/report-01.jpg", "images/report-02.jpg", "images/report-03.jpg", "images/report-04.jpg", "images/report-05.jpg", "images/report-06.jpg", "images/report-07.jpg", "images/report-08.jpg", "images/report-09.jpg", "images/report-10.jpg", "images/report-11.jpg", "images/report-12.jpg", "images/report-13.jpg", "images/report-14.jpg", "images/report-15.jpg", "images/report-16.jpg", "images/report-17.jpg", "images/report-18.jpg", "images/report-19.jpg", "images/report-20.jpg", "images/report-21.jpg", "images/report-22.jpg", "images/report-23.jpg", "images/report-24.jpg", "images/report-25.jpg", "images/report-26.jpg", "images/report-27.jpg", "images/report-28.jpg", "images/report-29.jpg", "images/report-30.jpg", "images/report-31.jpg"], "ppt": ["images/ppt-01.jpg", "images/ppt-02.jpg", "images/ppt-03.jpg", "images/ppt-04.jpg", "images/ppt-05.jpg", "images/ppt-06.jpg", "images/ppt-07.jpg", "images/ppt-08.jpg", "images/ppt-09.jpg", "images/ppt-10.jpg", "images/ppt-11.jpg", "images/ppt-12.jpg"]};
DOCS.cv=["images/cv-01.jpg", "images/cv-02.jpg"];
document.querySelectorAll("[data-doc]").forEach(btn=>btn.onclick=()=>{
  const v=document.getElementById("viewer");
  document.getElementById("pages").replaceChildren(...DOCS[btn.dataset.doc].map((src,n)=>{const im=new Image();im.src=src;im.alt="Page "+(n+1);return im}));
  v.showModal();v.scrollTop=0});

document.querySelectorAll("[data-thumb]").forEach(im=>im.src=DOCS[im.dataset.thumb][0]);
document.querySelectorAll("[data-count]").forEach(el=>el.textContent=DOCS[el.dataset.count].length);
const NAMES={report:"Project report",ppt:"Project PPT",cv:"Curriculum vitae"};
document.querySelectorAll("[data-doc]").forEach(b=>b.addEventListener("click",()=>document.getElementById("doctitle").textContent=NAMES[b.dataset.doc]));

(()=>{
  const bar=document.querySelector("nav"),links=[...bar.querySelectorAll("a")];
  if(!window.IntersectionObserver)return;
  const seen=new IntersectionObserver(list=>list.forEach(en=>{
    if(!en.isIntersecting)return;
    links.forEach(a=>{const on=a.hash==="#"+en.target.id;a.setAttribute("aria-current",on);
      if(on&&bar.scrollWidth>bar.clientWidth)bar.scrollLeft=a.offsetLeft-bar.clientWidth/2+a.offsetWidth/2});
  }),{rootMargin:"-45% 0px -50% 0px"});
  links.forEach(a=>{const t=document.querySelector(a.hash);if(t)seen.observe(t)});
})();

(()=>{
  const c=document.getElementById("warp"),g=c.getContext("2d"),still=matchMedia("(prefers-reduced-motion: reduce)").matches;
  const stars=Array.from({length:180},()=>({x:Math.random()*2-1,y:Math.random()*2-1,z:Math.random()}));
  let last=0;
  const frame=t=>{
    const w=c.clientWidth,h=c.clientHeight,step=Math.min(t-last,50)*.00018;last=t;
    if(c.width!==w||c.height!==h){c.width=w;c.height=h}
    g.clearRect(0,0,w,h);g.strokeStyle="#93c5fd";
    stars.forEach(s=>{const old=s.z;s.z-=step;
      if(s.z<.05){s.z=1;return}
      const at=z=>[w/2+s.x/z*w*.25,h/2+s.y/z*h*.25];
      g.globalAlpha=1-s.z;g.lineWidth=(1-s.z)*2.5+.5;g.beginPath();g.moveTo(...at(Math.min(1,old+step*5)));g.lineTo(...at(s.z));g.stroke()});
    if(!still&&getComputedStyle(document.getElementById("intro")).visibility!=="hidden")requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
})();

(()=>{
  const box=document.getElementById("intro"),c=document.createElement("canvas"),g=c.getContext("2d");
  c.setAttribute("aria-hidden","true");box.append(c);
  const still=matchMedia("(prefers-reduced-motion: reduce)").matches;
  const stars=Array.from({length:240},()=>({x:Math.random()*2-1,y:Math.random()*2-1,z:Math.random()}));
  let last=0;
  const frame=t=>{
    const w=box.clientWidth,h=box.clientHeight;
    if(c.width!==w||c.height!==h){c.width=w;c.height=h}
    const dt=Math.min(50,t-last);last=t;
    g.clearRect(0,0,w,h);g.lineCap="round";
    stars.forEach((s,i)=>{
      const old=s.z;s.z-=dt*.00022;
      if(s.z<=.05){s.z=1;return}
      const k=.3/s.z,p=.3/old;
      g.strokeStyle=i%3?"#93c5fd":"#a5b4fc";g.globalAlpha=1-s.z;g.lineWidth=(1-s.z)*3;
      g.beginPath();g.moveTo(w/2+s.x*w*p,h/2+s.y*h*p);g.lineTo(w/2+s.x*w*k+.1,h/2+s.y*h*k);g.stroke();
    });
    g.globalAlpha=.22;g.strokeStyle="#60a5fa";g.lineWidth=2;
    for(let i=0;i<6;i++){
      const d=(i/6+t/9000)%1,r=d*d*Math.max(w,h)*.8;
      g.beginPath();g.ellipse(w/2,h/2,r,r*.55,Math.sin(t/3000)*.4,0,7);g.stroke();
    }
    if(!still&&!box.classList.contains("open"))requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
})();

(()=>{
  const el=document.getElementById("typed"),name="Ayandip Sana";
  if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  el.textContent="";
  document.getElementById("enter").addEventListener("click",()=>{
    let n=0;
    setTimeout(function step(){el.textContent=name.slice(name.length-++n);if(n<name.length)setTimeout(step,130)},800);
  },{once:true});
})();
