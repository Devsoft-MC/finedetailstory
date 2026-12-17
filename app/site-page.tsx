"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { faqData } from "./faq-data";

type Story = {t:string;e:string;s:string;p:string;seed:number;images?:{src:string;alt:string}[]};
type LightboxState = {index:number;storyIndex:number}|null;
type PhotoView = {title:string;caption:string;alt:string;src?:string;scene?:string;palette?:string;seed?:number};

const series: Story[] = [
  {t:"Engagement Stories", e:"Photo + video · Kerala", s:"forest", p:"blush", seed:21, images:[
    {src:"/images/engagement-stories-garden.webp",alt:"Engaged couple together in a green garden"},
    {src:"/images/engagement-stories-leaves.webp",alt:"Couple sharing a quiet moment beneath leafy branches"},
    {src:"/images/engagement-stories-portrait.webp",alt:"Engagement portrait of a couple in traditional attire"},
    {src:"/images/hero-engagement.webp",alt:"Couple together in a green garden"},
    {src:"/images/engagement-stories-bridal-portrait.webp",alt:"Engagement portrait in embroidered traditional attire outdoors"},
    {src:"/images/engagement-stories-stream-couple.webp",alt:"Engaged couple holding hands while walking through a stream"},
    {src:"/images/engagement-stories-forest-couple.webp",alt:"Engaged couple posing together in a green garden"},
  ]},
  {t:"Wedding Days", e:"Photo + video · Kerala", s:"sea", p:"dawn", seed:8, images:[
    {src:"/images/wedding-days-ceremony.webp",alt:"Newlyweds in traditional wedding attire"},
    {src:"/images/wedding-days-closeup.webp",alt:"Close-up wedding portrait of the couple"},
    {src:"/images/wedding-days-portrait.webp",alt:"Full-length wedding portrait in a garden"},
    {src:"/images/hero-wedding-portrait.webp",alt:"Wedding couple seated together"},
    {src:"/images/hero-wedding-closeup.webp",alt:"Newlyweds sharing a tender moment"},
    {src:"/images/wedding-days-couple-garlands.webp",alt:"Newlyweds wearing flower garlands in traditional wedding attire"},
    {src:"/images/wedding-days-ceremony-portrait.webp",alt:"Bride and groom holding a bouquet during their wedding ceremony"},
    {src:"/images/wedding-days-garden-embrace.webp",alt:"Bride and groom embracing outdoors in a garden"},
    {src:"/images/wedding-days-traditional-portrait.webp",alt:"Newlyweds together in traditional cream wedding attire"},
  ]},
  {t:"Naming Ceremonies", e:"Photo + video · Kerala", s:"bokeh", p:"candle", seed:5, images:[
    {src:"/images/naming-ceremony-family-garden.webp",alt:"Family portrait with parents, their baby, and daughter in a garden"},
    {src:"/images/naming-ceremony-ceremony-moment.webp",alt:"Parents holding their newborn during a traditional naming ceremony"},
    {src:"/images/naming-ceremony-family-outdoors.webp",alt:"Parents holding their baby in a garden"},
    {src:"/images/naming-ceremony-family-twins.webp",alt:"Family portrait with parents and two babies"},
    {src:"/images/naming-ceremony-family-studio.webp",alt:"Parents holding their wrapped newborn in a studio portrait"},
    {src:"/images/naming-ceremony-parents-baby.webp",alt:"Parents holding their baby together in a garden"},
    {src:"/images/naming-ceremony-family-backdrop.webp",alt:"Parents holding their baby in front of a naming ceremony backdrop"},
    {src:"/images/naming-ceremony-parents-baby-outdoors.webp",alt:"Parents holding their newborn in a leafy garden"},
    {src:"/images/naming-ceremony-family-with-children.webp",alt:"Parents and children gathered for a family portrait outdoors"},
  ]},
  {t:"Baby & Family", e:"Photo + video · Kerala", s:"mountains", p:"dawn", seed:14, images:[
    {src:"/images/baby-family-red-dress.webp",alt:"Little girl in a red dress in the garden"},
    {src:"/images/baby-family-stone-wall.webp",alt:"Child sitting on a stone wall outdoors"},
    {src:"/images/baby-family-garden.webp",alt:"Smiling child in traditional green and cream clothing"},
    {src:"/images/baby-family-pink-dress.webp",alt:"Toddler in a pink dress in a garden"},
    {src:"/images/baby-family-toddler-indoor.webp",alt:"Toddler standing beside a potted plant indoors"},
    {src:"/images/baby-family-bunny-set.webp",alt:"Baby in a bunny-themed photo setup"},
    {src:"/images/baby-family-purple-party.webp",alt:"Little girl in a purple party dress at a celebration"},
    {src:"/images/baby-family-garden-chair.webp",alt:"Smiling toddler sitting on a white chair in a garden"},
    {src:"/images/baby-family-balloons.webp",alt:"Child in a white outfit holding a balloon outdoors"},
    {src:"/images/baby-family-krishna-drum.webp",alt:"Baby in a Krishna-inspired outfit beside a drum"},
    {src:"/images/baby-family-first-birthday.webp",alt:"Toddler in a red dress beside a first-birthday marker"},
    {src:"/images/baby-family-twins-garden.webp",alt:"Two young children standing beside a garden fountain"},
    {src:"/images/baby-family-green-cream-portrait.webp",alt:"Smiling girl in green and cream traditional clothing outdoors"},
    {src:"/images/baby-family-green-cream-laugh.webp",alt:"Laughing girl in green and cream traditional clothing in a garden"},
  ]},
  {t:"Model Shoots", e:"Photo + video · Kerala", s:"forest", p:"forest", seed:9, images:[
    {src:"/images/model-shoot-couple-portrait.webp",alt:"Couple in traditional attire seated together"},
    {src:"/images/model-shoot-red-sari-closeup.webp",alt:"Portrait of a woman wearing a red sari and traditional jewelry"},
    {src:"/images/model-shoot-scooter-portrait.webp",alt:"Woman in a cream and gold sari posing beside a vintage scooter"},
    {src:"/images/model-shoot-red-sari-portrait.webp",alt:"Woman in a red sari posing outdoors"},
    {src:"/images/model-shoot-cream-sari-portrait.webp",alt:"Woman in a cream and gold sari standing on steps"},
    {src:"/images/model-shoot-couple-flowers.webp",alt:"Couple embracing beneath pink flowers outdoors"},
  ]},
];

const galleryPhotos=series.flatMap((story,storyIndex)=>(story.images??[]).map((image,index)=>({...image,title:story.t,storyIndex,index})));
const shuffleGalleryPhotos=()=>{
  const shuffled=[...galleryPhotos];
  for(let index=shuffled.length-1;index>0;index--){
    const randomIndex=Math.floor(Math.random()*(index+1));
    [shuffled[index],shuffled[randomIndex]]=[shuffled[randomIndex],shuffled[index]];
  }
  return shuffled;
};
const reels=[
  {id:"DfYlb1mzOzQ",title:"A little moment from the wedding day",cover:"/images/wedding-days-ceremony.webp"},
  {id:"DfHZ8KzSFus",title:"Engagement stories in the garden",cover:"/images/engagement-stories-garden.webp"},
  {id:"DdGNIRnE1jS",title:"A quiet frame, kept forever",cover:"/images/wedding-days-closeup.webp"},
];
const testimonialPhotos=[
  {src:"/images/wedding-days-ceremony.webp",alt:"Newlyweds in traditional wedding attire",caption:"Wedding day"},
  {src:"/images/wedding-days-closeup.webp",alt:"Close-up wedding portrait of the couple",caption:"Wedding portraits"},
  {src:"/images/engagement-stories-garden.webp",alt:"Engaged couple together in a green garden",caption:"Engagement"},
  {src:"/images/naming-ceremony-family-garden.webp",alt:"Family portrait with parents, their baby, and daughter in a garden",caption:"Family moments"},
];

const palettes: Record<string, Record<string,string>> = {
  dusk:{s1:"#1b1d3a",s2:"#e2785a",sun:"#ffd59a",far:"#8a5a72",near:"#120d18"},
  dawn:{s1:"#7d8fb3",s2:"#f3c7a5",sun:"#fff1d6",far:"#a7a6bf",near:"#2a2a3d"},
  monsoon:{s1:"#3a4654",s2:"#b3bcbe",sun:"#ecebe4",far:"#76848c",near:"#182026"},
  forest:{s1:"#aab7b0",s2:"#e6e8e1",sun:"#ffffff",far:"#93a29a",near:"#16221d"},
  blush:{s1:"#d9a9a4",s2:"#fbe6d8",sun:"#fff6e8",far:"#c98f93",near:"#3a2326"},
  candle:{s1:"#140c0a",s2:"#3a1e17",sun:"#ffb066",far:"#ff9a5a",near:"#ffd9a0"},
  night:{s1:"#05070f",s2:"#22305a",sun:"#f1d9a0",far:"#2c3550",near:"#06070b"},
};

function ProceduralImage({scene="mountains", pal="dawn", seed=1, className="", alt=""}:{scene?:string;pal?:string;seed?:number;className?:string;alt?:string}) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current; if (!canvas) return;
    const w = 800, h = 1000; canvas.width=w; canvas.height=h;
    const ctx = canvas.getContext("2d")!;
    let s = seed | 0;
    const r = () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
    const p=palettes[pal] || palettes.dawn;
    const grad=ctx.createLinearGradient(0,0,0,h); grad.addColorStop(0,p.s1); grad.addColorStop(1,p.s2); ctx.fillStyle=grad; ctx.fillRect(0,0,w,h);
    const sunX=w*(.28+r()*.44), sunY=h*(.18+r()*.18);
    const sun=ctx.createRadialGradient(sunX,sunY,0,sunX,sunY,w*.14); sun.addColorStop(0,"rgba(255,245,215,.9)"); sun.addColorStop(.25,"rgba(255,245,215,.35)"); sun.addColorStop(1,"rgba(255,245,215,0)"); ctx.fillStyle=sun; ctx.fillRect(0,0,w,h);
    if(scene==="sea") {
      ctx.fillStyle=p.far; ctx.fillRect(0,h*.58,w,h*.42);
      ctx.fillStyle="rgba(255,255,255,.25)"; for(let i=0;i<18;i++){ctx.fillRect(0,h*(.62+i*.018)+r()*12,w*.35+r()*w*.5,2)}
    } else if(scene==="bokeh") {
      ctx.globalCompositeOperation="lighter"; for(let i=0;i<85;i++){const x=r()*w,y=r()*h,rad=w*(.02+r()*.09);const g=ctx.createRadialGradient(x,y,0,x,y,rad);g.addColorStop(0,r()<.5?"rgba(255,180,100,.35)":"rgba(255,220,160,.28)");g.addColorStop(1,"rgba(255,180,100,0)");ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,rad,0,Math.PI*2);ctx.fill()} ctx.globalCompositeOperation="source-over";
    } else if(scene==="forest") {
      ctx.fillStyle=p.far;ctx.fillRect(0,h*.55,w,h*.45);for(let i=0;i<28;i++){const x=i*w/27-r()*35,base=h*(.96-r()*.08),tw=35+r()*70,th=h*(.25+r()*.35);ctx.fillStyle=i%3===0?p.near:p.far;ctx.beginPath();ctx.moveTo(x,base);ctx.lineTo(x+tw*.5,base-th);ctx.lineTo(x+tw,base);ctx.fill();}
    } else {
      for(let layer=0;layer<5;layer++){ctx.beginPath();ctx.moveTo(0,h);for(let x=0;x<=w;x+=20){const y=h*(.56+layer*.07)-Math.sin(x*.012+seed+layer)*h*.07-r()*h*.05;ctx.lineTo(x,y)}ctx.lineTo(w,h);ctx.fillStyle=layer%2?p.far:p.near;ctx.globalAlpha=.45+layer*.1;ctx.fill();ctx.globalAlpha=1}
    }
    const vignette=ctx.createRadialGradient(w/2,h/2,w*.2,w/2,h/2,w*.75);vignette.addColorStop(0,"rgba(0,0,0,0)");vignette.addColorStop(1,"rgba(0,0,0,.48)");ctx.fillStyle=vignette;ctx.fillRect(0,0,w,h);
  },[scene,pal,seed]);
  return <canvas ref={ref} className={className} aria-label={alt} role="img" />;
}

function Arrow({back=false}:{back?:boolean}) { return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d={back ? "M19 12H5M11 6l-6 6 6 6" : "M5 12h14M13 6l6 6-6 6"}/></svg>; }

function StoryPreview({story}:{story:Story}) {
  const [activeIndex,setActiveIndex]=useState(0);
  const previewRef=useRef<HTMLDivElement>(null);

  useEffect(()=>{
    if(!story.images||story.images.length<2||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
    let timer:number|undefined;
    let inView=false;
    const preview=previewRef.current;
    if(!preview)return;
    const stop=()=>{if(timer!==undefined){window.clearInterval(timer);timer=undefined}};
    const sync=()=>{if(inView&&document.visibilityState==="visible"&&timer===undefined)timer=window.setInterval(()=>setActiveIndex(index=>(index+1)%story.images!.length),5500);else if(!inView||document.visibilityState!=="visible")stop()};
    const observer=new IntersectionObserver(([entry])=>{inView=entry.isIntersecting;sync()},{threshold:.25});
    observer.observe(preview);
    document.addEventListener("visibilitychange",sync);
    return ()=>{stop();observer.disconnect();document.removeEventListener("visibilitychange",sync)};
  },[story.images]);

  return <div className="ph story-preview" data-n="PHOTO + VIDEO" data-active-index={activeIndex} ref={previewRef}>
    {story.images?story.images.map((image,index)=><Image key={image.src} className={`story-preview-image${index===activeIndex?" active":""}`} src={image.src} alt={image.alt} aria-hidden={index!==activeIndex} fill sizes="(max-width: 720px) 82vw, 520px" loading={index===0?"eager":"lazy"}/>):<ProceduralImage scene={story.s} pal={story.p} seed={story.seed} alt={story.t}/>}
    {story.images&&story.images.length>1&&<span className="story-dots" aria-hidden="true">{story.images.map((image,index)=><i key={image.src} className={index===activeIndex?"active":""}/>)}</span>}
  </div>;
}

function ReelCard({reel}:{reel:{id:string;title:string;cover:string}}) {
  const [playing,setPlaying]=useState(false);

  if(playing) {
    return <article className="reel-card reel-card-playing">
      <iframe
        src={`https://www.instagram.com/reel/${reel.id}/embed`}
        title={reel.title}
        loading="eager"
        allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
      />
    </article>;
  }

  return <article className="reel-card">
    <Image src={reel.cover} alt={reel.title} fill sizes="(max-width: 520px) 100vw, (max-width: 900px) 50vw, 33vw"/>
    <span className="reel-overlay">
      <button className="reel-play" type="button" onClick={()=>setPlaying(true)} aria-label={`Play ${reel.title}`}>
        <span aria-hidden="true">▶</span>
      </button>
      <span className="reel-caption">{reel.title}</span>
    </span>
  </article>;
}

export type SitePageKey = "home" | "stories" | "gallery" | "packages" | "about" | "contact";

export default function SitePage({page}: {page:SitePageKey}) {
  const [filter,setFilter]=useState("all");
  const [galleryLimit,setGalleryLimit]=useState(9);
  const [galleryOrder,setGalleryOrder]=useState(galleryPhotos);
  const [hiddenHeader,setHiddenHeader]=useState(false);
  const [scrolled,setScrolled]=useState(false);
  const [menuOpen,setMenuOpen]=useState(false);
  const [lightbox,setLightbox]=useState<LightboxState>(null);
  const [slideshowPaused,setSlideshowPaused]=useState(false);
  const [sent,setSent]=useState("");
  const [whatsAppUrl,setWhatsAppUrl]=useState("");
  const scroller=useRef<HTMLDivElement>(null);
  const cursor=useRef<HTMLDivElement>(null);
  const visible=galleryOrder.filter(photo=>filter==="all"||photo.title===filter);
  const shownPhotos=visible.slice(0,galleryLimit);
  const lightboxPhotos: PhotoView[] = lightbox === null ? [] :
    (series[lightbox.storyIndex].images?.map(image=>({title:series[lightbox.storyIndex].t,caption:series[lightbox.storyIndex].e,alt:image.alt,src:image.src}))
      ?? [{title:series[lightbox.storyIndex].t,caption:series[lightbox.storyIndex].e,alt:series[lightbox.storyIndex].t,scene:series[lightbox.storyIndex].s,palette:series[lightbox.storyIndex].p,seed:series[lightbox.storyIndex].seed}]);
  const activePhoto=lightbox===null?null:lightboxPhotos[lightbox.index];

  useEffect(()=>{setGalleryOrder(shuffleGalleryPhotos())},[]);

  useEffect(()=>{
    let last=0;
    const onScroll=()=>{const y=window.scrollY;setScrolled(y>40);setHiddenHeader(y>last&&y>400);last=y};
    window.addEventListener("scroll",onScroll,{passive:true});
    const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add("revealed")}),{rootMargin:"0px 0px -8%"});
    document.querySelectorAll("[data-reveal]").forEach(el=>io.observe(el));
    return ()=>{window.removeEventListener("scroll",onScroll);io.disconnect()};
  },[]);

  useEffect(()=>{
    const cur=cursor.current;if(!cur||!window.matchMedia("(hover:hover) and (pointer:fine)").matches)return;
    let mx=-100,my=-100,x=-100,y=-100;
    const move=(e:PointerEvent)=>{mx=e.clientX;my=e.clientY};
    const tick=()=>{x+=(mx-x)*.18;y+=(my-y)*.18;cur.style.transform=`translate(${x}px,${y}px)`;requestAnimationFrame(tick)};
    const over=(e:PointerEvent)=>{const el=(e.target as HTMLElement).closest("[data-cursor]") as HTMLElement|null;cur.classList.toggle("big",!!el);const label=cur.querySelector("b");if(el&&label)label.textContent=el.dataset.cursor||""};
    window.addEventListener("pointermove",move);document.addEventListener("pointerover",over);tick();
    return ()=>{window.removeEventListener("pointermove",move);document.removeEventListener("pointerover",over)};
  },[]);

  useEffect(()=>{document.body.style.overflow=lightbox!==null?"hidden":"";return()=>{document.body.style.overflow=""}},[lightbox]);

  useEffect(()=>{
    if(lightbox===null||lightboxPhotos.length<2||slideshowPaused||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
    const timer=window.setInterval(()=>setLightbox(current=>current?{...current,index:(current.index+1)%lightboxPhotos.length}:current),5500);
    return ()=>window.clearInterval(timer);
  },[lightbox?.storyIndex,lightboxPhotos.length,slideshowPaused]);

  const step=(dir:number)=>scroller.current?.scrollBy({left:dir*((scroller.current.firstElementChild?.getBoundingClientRect().width||400)+24),behavior:"smooth"});
  const moveLightbox=(dir:number)=>setLightbox(current=>current?{...current,index:(current.index+dir+lightboxPhotos.length)%lightboxPhotos.length}:null);
  const closeLightbox=()=>{setLightbox(null);setSlideshowPaused(false)};
  const submit=(e:React.FormEvent<HTMLFormElement>)=>{
    e.preventDefault();
    const data=new FormData(e.currentTarget);
    const name=String(data.get("name")||"").trim();
    const email=String(data.get("email")||"").trim();
    if(!name||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){
      setWhatsAppUrl("");
      setSent("Add your name and a valid email so we can reply.");
      return;
    }
    const occasion=String(data.get("type")||"").trim();
    const date=String(data.get("when")||"").trim();
    const details=String(data.get("msg")||"").trim();
    const message=[
      "Hello Fine Detail Story, I'd like to check availability.",
      `Name: ${name}`,
      `Email: ${email}`,
      `Occasion: ${occasion}`,
      `Date: ${date||"Not specified"}`,
      `Details: ${details||"Not specified"}`,
    ].join("\n");
    const url=`https://wa.me/919745844184?text=${encodeURIComponent(message)}`;
    setWhatsAppUrl(url);
    setSent("Your details are ready in WhatsApp. Review the message there and tap Send.");
    window.open(url,"_blank","noopener,noreferrer");
  };
  const copy=async()=>{try{await navigator.clipboard.writeText("@finedetail_story");setSent("Instagram handle copied.")}catch{setSent("@finedetail_story")}};

  return <>
    <div className="shutter" aria-hidden="true"><i/><i/><span>f/1.4 · 1/250</span></div>
    <div className="cursor" ref={cursor} aria-hidden="true"><b>VIEW</b></div>
    <header className={`top${scrolled?" scrolled":""}${hiddenHeader?" hide":""}`}><div className="wrap"><Link className="logo" href="/">Fine Detail <em>STORY</em></Link><button className="menu-toggle" type="button" aria-label={menuOpen?"Close navigation":"Open navigation"} aria-expanded={menuOpen} aria-controls="main-nav" onClick={()=>setMenuOpen(open=>!open)}><span aria-hidden="true">{menuOpen?"×":"☰"}</span></button><nav className={`nav${menuOpen?" open":""}`} id="main-nav" aria-label="Main"><Link href="/stories" aria-current={page==="stories"?"page":undefined} onClick={()=>setMenuOpen(false)}>Stories</Link><Link href="/gallery" aria-current={page==="gallery"?"page":undefined} onClick={()=>setMenuOpen(false)}>Gallery</Link><Link href="/packages" aria-current={page==="packages"?"page":undefined} onClick={()=>setMenuOpen(false)}>Packages</Link><Link href="/about" aria-current={page==="about"?"page":undefined} onClick={()=>setMenuOpen(false)}>About</Link><Link href="/#testimonials" onClick={()=>setMenuOpen(false)}>Testimonials</Link><Link className="pill" href="/contact" aria-current={page==="contact"?"page":undefined} onClick={()=>setMenuOpen(false)}>Check your date</Link></nav></div></header>

    <main id={page==="home"?"home":undefined}>
      {page==="home"?<><div className="hero wrap"><div className="hero-grid"><div><div className="eyebrow mono"><span className="rec"/>Photography &amp; Videography · Thrissur, Kerala</div><h1><span className="ln"><span>Weddings,</span></span><span className="ln"><span><em>told</em></span></span><span className="ln"><span>softly.</span></span></h1><p className="lead">Fine Detail Story photographs and films weddings, engagements, naming ceremonies, birthdays and baptisms across Kerala. Candid, unhurried frames that keep the small things: a smile, a glance, a hand on a hand.</p><div className="ctas"><Link className="btn solid magnetic" href="/gallery">See the gallery <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M13 6l6 6-6 6"/></svg></Link><Link className="btn magnetic" href="/contact">Check your date</Link></div></div><div className="stack" id="stack"><figure className="frame" tabIndex={0} aria-label="Engagement photo" style={{margin:0}}><Image src="/images/hero-engagement.webp" width={768} height={1152} sizes="(max-width: 900px) min(86vw, 380px), 460px" loading="eager" alt="Couple together in a green garden"/><figcaption><span>ENGAGEMENT</span><span>FR 07A</span></figcaption></figure><figure className="frame" tabIndex={0} aria-label="Wedding portrait" style={{margin:0}}><Image src="/images/hero-wedding-portrait.webp" width={768} height={1152} sizes="(max-width: 900px) min(86vw, 380px), 460px" loading="eager" alt="Wedding couple seated together"/><figcaption><span>WEDDING</span><span>FR 19</span></figcaption></figure><figure className="frame" tabIndex={0} aria-label="Wedding close-up" style={{margin:0}}><Image src="/images/hero-wedding-closeup.webp" width={768} height={1152} sizes="(max-width: 900px) min(86vw, 380px), 460px" preload alt="Newlyweds sharing a tender moment"/><figcaption><span>PORTRAITS</span><span>KERALA</span></figcaption></figure></div></div><div className="facts"><div><span className="mono">Based in</span><strong>Thrissur, Kerala · 680005</strong></div><div><span className="mono">Now booking</span><strong>2027 season</strong></div><div><span className="mono">Services</span><strong>Photography · Videography</strong></div></div></div><div className="marquee" aria-label="Occasions covered"><div className="track"><span>Weddings</span><span>Engagements</span><span>Naming ceremonies</span><span>Birthdays</span><span>Baptisms</span><span>Baby shoots</span><span>Model shoots</span><span aria-hidden="true">Weddings</span><span aria-hidden="true">Engagements</span><span aria-hidden="true">Naming ceremonies</span><span aria-hidden="true">Birthdays</span><span aria-hidden="true">Baptisms</span><span aria-hidden="true">Baby shoots</span><span aria-hidden="true">Model shoots</span></div></div></>:<div className="page-intro wrap"><span className="mono">{page==="stories"?"Stories":page==="gallery"?"Portfolio":page==="packages"?"Wedding packages":page==="about"?"About us":"Get in touch"}</span><h1>{page==="stories"?"Stories, told softly.":page==="gallery"?"A closer look.":page==="packages"?"Wedding coverage, your way.":page==="about"?"The details matter.":"Let’s make a date memorable."}</h1></div>}

      {page==="packages"&&<section className="packages-section"><div className="wrap"><p className="packages-note mono">Save the date · One complete wedding collection</p><div className="packages-grid">{[
        {name:"Wedding Story",price:"₹44,999",description:"One complete package for the memories that matter.",features:["Wedding photography","Wedding videography","Wedding album","Highlights video"],featured:true},
      ].map((pkg,index)=><article className={`package-card${pkg.featured?" featured":""}`} key={pkg.name} data-reveal><span className="mono">01 · WEDDING PACKAGE</span><h2>{pkg.name}</h2><p>{pkg.description}</p><strong className="package-price">{pkg.price}<small> complete package</small></strong><ul>{pkg.features.map(feature=><li key={feature}>{feature}</li>)}</ul><Link className={`btn${pkg.featured?" solid":""}`} href="/contact">Save your date <Arrow/></Link></article>)}</div><p className="packages-footnote">Package price: ₹44,999. Availability and final coverage details are confirmed with you.</p></div></section>}

      {(page==="home"||page==="stories")&&<><section id="series"><div className="wrap"><div className="sec-head" data-reveal><h2>Our stories<sup>05</sup></h2><p>From engagements to naming ceremonies, every occasion is told as a small story of its own.</p></div></div><div className="scroller" ref={scroller} tabIndex={0} aria-label="Wedding stories">{series.map((item,i)=><a key={item.t} className="card" data-cursor="OPEN" role="button" tabIndex={0} onClick={event=>{const activeIndex=Number(event.currentTarget.querySelector(".story-preview")?.getAttribute("data-active-index")||0);setLightbox({index:activeIndex,storyIndex:i})}}><StoryPreview story={item}/><h3>{item.t}</h3><span className="mono">Kerala</span></a>)}</div><div className="wrap"><div className="sc-ctrl"><button className="round" onClick={()=>step(-1)} aria-label="Previous story"><Arrow back/></button><div className="bar"><i/></div><button className="round" onClick={()=>step(1)} aria-label="Next story"><Arrow/></button></div></div></section><section id="reels" className="reels-section"><div className="wrap"><div className="sec-head" data-reveal><h2>Behind the scenes<sup>REELS</sup></h2><p>Little moments and stories from our Instagram.</p></div><div className="reels-grid">{reels.map(reel=><ReelCard reel={reel} key={reel.id}/>)}</div><a className="btn reels-link" href="https://www.instagram.com/finedetail_story/" target="_blank" rel="noopener noreferrer">More on Instagram <Arrow/></a></div></section><section id="process"><div className="wrap"><div className="sec-head" data-reveal><h2>How it works</h2><p>From your first message to your finished album, here is how it goes.</p></div><div className="steps" data-reveal>{[["Step 1","Say hello","Tell us the occasion, date and venue, and whether you want photo, video or both."],["Step 2","Plan","A relaxed chat about rituals, family and timings, so nothing important is missed."],["Step 3","The day","Quiet, candid photo and video coverage, timed around the best light."],["Step 4","Your story","A few highlights soon after, then your full edited photos and film."]].map(s=><div className="step" key={s[1]}><span className="mono">{s[0]}</span><h3>{s[1]}</h3><p>{s[2]}</p></div>)}</div></div></section></>}
      {page==="home"&&<section id="faq" className="faq-section"><div className="wrap"><div className="sec-head" data-reveal><h2>Questions<sup>FAQ</sup></h2><p>Clear answers about our services, location, packages and availability.</p></div><div className="faq-list" data-reveal>{faqData.map(item=><details className="faq-item" key={item.question}><summary>{item.question}</summary><p>{item.answer}</p></details>)}</div></div></section>}
      {page==="home"&&<section id="testimonials"><div className="wrap"><div className="sec-head" data-reveal><h2>Kind words<sup>04</sup></h2><p>What our clients say about their experience.</p></div><div className="testimonial-photos" data-reveal><div className="testimonial-photos-heading"><span className="mono">PHOTO STORIES</span><h3>Moments through our lens</h3></div><div className="testimonial-photo-grid">{testimonialPhotos.map(photo=><figure className="testimonial-photo" key={photo.src}><Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 640px) 46vw, (max-width: 900px) 22vw, 300px"/><figcaption className="mono">{photo.caption}</figcaption></figure>)}</div></div><div className="testimonials-grid">{[
        {quote:"That was a nice experience with the entire team",name:"NayanaArun 1"},
        {quote:"Nice photos. good photography at a reasonable price.",name:"Aravind PS"},
        {quote:"Wonderful experience, superb and new trending style suggestions",name:"Prithvi"},
        {quote:"Great work, the photos are beautiful and well captured♥️🙌.",name:"Sumesh"},
      ].map(review=><figure className="testimonial-card" key={review.name}><blockquote>{review.quote}</blockquote><figcaption className="mono">{review.name}</figcaption></figure>)}</div><a className="btn testimonials-source" href="https://finedetailstories.wfolio.pro/comments" target="_blank" rel="noopener noreferrer">Read more client reviews <Arrow/></a></div></section>}

      {(page==="home"||page==="gallery")&&<section id="work"><div className="wrap"><div className="sec-head" data-reveal><h2>Gallery<sup>{String(visible.length).padStart(2,"0")}</sup></h2><div className="filters" role="group" aria-label="Filter photos"><button className="chip" aria-pressed={filter==="all"} onClick={()=>{setFilter("all");setGalleryLimit(9)}}>All<sup>{galleryPhotos.length}</sup></button>{series.filter(story=>story.images?.length).map(story=>{const count=galleryPhotos.filter(photo=>photo.title===story.t).length;return <button key={story.t} className="chip" aria-pressed={filter===story.t} onClick={()=>{setFilter(story.t);setGalleryLimit(9)}}>{story.t}<sup>{count}</sup></button>})}</div></div><div className="grid" id="grid">{shownPhotos.map(photo=><figure key={photo.src} className="tile" tabIndex={0} role="button" data-cursor="VIEW" aria-label={`Open ${photo.alt}`} onClick={()=>setLightbox({index:photo.index,storyIndex:photo.storyIndex})}><div className="ph" style={{aspectRatio:"4 / 5"}}><Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 520px) 100vw, (max-width: 900px) 50vw, 33vw"/><figcaption className="cap"><strong>{photo.alt}</strong><span>{photo.title}</span></figcaption></div></figure>)}</div>{shownPhotos.length<visible.length&&<div className="gallery-more"><button className="btn" type="button" onClick={()=>setGalleryLimit(limit=>limit+9)}>Load more photos <span aria-hidden="true">↓</span></button><span className="mono">Showing {shownPhotos.length} of {visible.length}</span></div>}</div></section>}

      {(page==="home"||page==="about")&&<section id="about"><div className="wrap about"><div className="ph" data-reveal><Image src="/images/about-couple.webp" alt="Couple sharing a quiet moment outdoors" fill sizes="(max-width: 860px) 100vw, 38vw" priority={false}/></div><div data-reveal><span className="mono">About</span><blockquote style={{marginTop:16}}>We keep the <em>small moments</em> everyone else is too happy to notice.</blockquote><p>Fine Detail Story is a photography and videography studio based in Thrissur, Kerala. We cover engagements, weddings, naming ceremonies, birthdays, baptisms, baby shoots and model shoots.</p><p>Our work favours honest moments over staged ones: a quiet smile, a blessing, the laughter that breaks out mid-ritual. Those are the details worth keeping.</p><div className="stats"><div><b>1.8K+</b><span className="mono">Instagram followers</span></div><div><b>7</b><span className="mono">Kinds of occasions</span></div><div><b>2</b><span className="mono">Photo &amp; video</span></div></div><dl className="kit"><dt>Photo</dt><dd>Candid, natural-light photography, edited with care</dd><dt>Video</dt><dd>Highlight films and full-ceremony coverage</dd><dt>Occasions</dt><dd>Engagement, wedding, naming ceremony, birthday, baptism, baby and model shoots</dd></dl></div></div></section>}
      {page==="about"&&<section className="photographer-section"><div className="wrap"><div className="sec-head" data-reveal><h2>Meet the photographer</h2><p>The person behind the moments we capture.</p></div><div className="photographer-profile" data-reveal><div className="photographer-portrait" role="img" aria-label="Fine Detail Story camera symbol"><svg viewBox="0 0 48 48" fill="none" aria-hidden="true"><rect x="5" y="12" width="38" height="27" rx="4" stroke="currentColor" strokeWidth="1.5"/><path d="M17 12l2.5-4h9L31 12" stroke="currentColor" strokeWidth="1.5"/><circle cx="24" cy="25.5" r="7" stroke="currentColor" strokeWidth="1.5"/><circle cx="24" cy="25.5" r="3" fill="currentColor"/></svg><span className="mono">Fine Detail Story</span><small className="mono">Photography &amp; Videography · Thrissur</small></div><div className="photographer-bio"><span className="mono">Behind the camera</span><h3>The photographer</h3><p>The photographer behind Fine Detail Story takes a calm, observant approach—paying attention to natural light, family connections and the little moments unfolding around each occasion. He aims to help you feel at ease and create photographs that bring the day back to life.</p><div className="photographer-bio-actions"><Link className="btn solid" href="/contact">Check your date <Arrow/></Link><Link className="btn" href="/gallery">View the gallery <Arrow/></Link></div></div></div></div></section>}

      {(page==="home"||page==="contact")&&<section id="contact"><div className="wrap"><div className="contact" data-reveal><div><span className="mono">Now booking 2027</span><h2 style={{marginTop:16}}>Have a date <em>in mind?</em></h2><div className="mail"><code>@finedetail_story</code><button className="copy" type="button" onClick={copy}>Copy</button></div><p className="mono" style={{marginTop:20}}>Thrissur, Kerala 680005 · Replies within two working days · <a href="https://www.instagram.com/finedetail_story" target="_blank" rel="noopener">Instagram @finedetail_story</a></p></div><form onSubmit={submit} noValidate><div className="field"><label htmlFor="f-name">Name</label><input id="f-name" name="name" autoComplete="name" required placeholder="Your name"/></div><div className="field"><label htmlFor="f-email">Email</label><input id="f-email" name="email" type="email" autoComplete="email" required placeholder="you@email.com"/></div><div className="field"><label htmlFor="f-type">Occasion</label><select id="f-type" name="type"><option>Wedding</option><option>Engagement</option><option>Naming ceremony</option><option>Birthday</option><option>Baptism</option><option>Baby shoot</option><option>Model shoot</option><option>Something else</option></select></div><div className="field"><label htmlFor="f-when">Date</label><input id="f-when" name="when" placeholder="e.g. 14 February 2027"/></div><div className="field full"><label htmlFor="f-msg">Tell us about it</label><textarea id="f-msg" name="msg" placeholder="Venue, photo or video or both, anything you have in mind"/></div><div className="full"><button className="btn solid magnetic" type="submit">Check availability <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button></div>{sent&&<p className="sent" role="status">{sent}{whatsAppUrl&&<> <a href={whatsAppUrl} target="_blank" rel="noopener noreferrer">Open WhatsApp</a></>}</p>}</form></div></div></section>}
      {page==="contact"&&<section className="location-section"><div className="wrap"><div className="sec-head" data-reveal><h2>Find us<sup>MAP</sup></h2><p>Palakkal Angadi, Thrissur, Kerala.</p></div><div className="location-grid" data-reveal><div className="location-details"><span className="mono">Fine Detail Story</span><h3>Photography &amp; Videography</h3><dl><dt>Address</dt><dd>Menachery building, Palakkal Angadi Road<br/>Pallikkulam, Thrissur, Kerala 680005</dd><dt>Phone</dt><dd><a href="tel:+919745844184">+91 97458 44184</a></dd><dt>WhatsApp</dt><dd><a href="https://wa.me/919745844184" target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a></dd><dt>Instagram</dt><dd><a href="https://www.instagram.com/finedetail_story" target="_blank" rel="noopener noreferrer">@finedetail_story</a></dd></dl><a className="btn solid" href="https://maps.app.goo.gl/cwSW9rCs83DyexFr6" target="_blank" rel="noopener noreferrer">Open in Google Maps <Arrow/></a></div><div className="location-map"><iframe title="Fine Detail Story location in Palakkal Angadi, Thrissur" src="https://www.google.com/maps?q=10.15652595,76.3179919&z=16&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen/></div></div></div></section>}
    </main>

    <footer><div className="wrap"><div className="foot"><div className="big">Fine Detail</div><div className="foot-content"><nav className="footer-nav" aria-label="Footer navigation"><Link href="/">Home</Link><Link href="/stories">Stories</Link><Link href="/gallery">Gallery</Link><Link href="/packages">Packages</Link><Link href="/about">About</Link><Link href="/contact">Contact</Link></nav><div className="footer-socials" aria-label="Social media"><a href="https://www.instagram.com/finedetail_story" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.7"/><circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.7"/><circle cx="17.5" cy="6.8" r="1" fill="currentColor"/></svg><span>Instagram</span></a><a href="https://www.threads.com/@finedetail_story?xmt=AQG0ewFJJGNE-zjp_qOJGP-T6y0RHUQCcNW5e6slMRK-_Bs" target="_blank" rel="noopener noreferrer" aria-label="Threads"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 21c-4.9 0-8-3.4-8-8.8C4 6.7 7.1 3 12 3c4.3 0 7 2.5 7.7 6.4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/><path d="M18.5 10c-.6-2-2.5-3.1-5.3-3.1-3 0-5.1 1.6-5.1 4.1 0 2.2 1.8 3.5 4.4 3.5 2.7 0 4.7-1.5 4.7-3.8 0-2.3-1.6-3.8-4-3.8-2.5 0-4.2 1.7-4.2 4.2 0 3.8 2.6 6.9 6.7 6.9 1.5 0 2.7-.4 3.8-1.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></svg><span>Threads</span></a><a href="https://www.facebook.com/707206169144385?ref=PROFILE_EDIT_xav_ig_profile_page_web" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.5 21v-8h2.7l.4-3.1h-3.1v-2c0-.9.3-1.5 1.6-1.5h1.7V3.6c-.3 0-1.4-.1-2.6-.1-2.6 0-4.4 1.6-4.4 4.5v1.9H7V13h2.8v8h3.7Z"/></svg><span>Facebook</span></a><a href="https://wa.me/919745844184" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><svg viewBox="0 0 32 32" fill="none" aria-hidden="true"><path d="M16 3.5a12.25 12.25 0 0 0-10.5 18.57L4 28l6.1-1.6A12.25 12.25 0 1 0 16 3.5Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/><path d="M12 9.5c-.6 0-1 .4-1.3.8-.4.5-1.1 1.6-.4 3.3.8 1.9 2.5 3.8 4.2 5 1.6 1.2 3.4 1.8 4.5 1.4 1.1-.4 1.8-1.5 1.9-2.1.1-.5-.1-.7-.5-.9l-2.3-1.1c-.4-.2-.7-.2-1 .2l-1 1.2c-.2.2-.4.3-.8.1-1.1-.5-2.2-1.4-3-2.5-.2-.3-.2-.5 0-.8l.7-.9c.2-.3.2-.5.1-.8l-1-2.3c-.1-.4-.4-.6-.9-.6Z" fill="currentColor"/></svg><span>WhatsApp</span></a></div><span className="mono">© 2026 · Fine Detail Story · Thrissur, Kerala</span><span className="footer-credit">Designed, developed &amp; managed by <a href="https://nexovantsolutions.com/" target="_blank" rel="noopener noreferrer">Nexovant Solutions</a></span></div></div></div></footer>

    <a className="whatsapp-float" href="https://wa.me/919745844184" target="_blank" rel="noopener noreferrer" aria-label="Chat with Fine Detail Story on WhatsApp">
      <svg viewBox="0 0 32 32" fill="none" aria-hidden="true"><path d="M16 3.5a12.25 12.25 0 0 0-10.5 18.57L4 28l6.1-1.6A12.25 12.25 0 1 0 16 3.5Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/><path d="M11.1 9.8c-.3-.7-.6-.7-.9-.7h-.8c-.3 0-.8.1-1.2.6-.4.4-1.6 1.5-1.6 3.7s1.6 4.3 1.8 4.6c.2.3 3.1 5 7.7 6.8 3.8 1.5 4.6 1.2 5.4 1.1.8-.1 2.5-1 2.9-2 .4-1 .4-1.8.3-2-.1-.2-.4-.3-.8-.5l-2.9-1.4c-.4-.2-.7-.2-1 .2-.3.4-1.1 1.4-1.4 1.7-.3.3-.5.3-.9.1-.4-.2-1.8-.7-3.4-2.2-1.3-1.1-2.2-2.5-2.4-2.9-.3-.4 0-.6.2-.8.2-.2.4-.5.7-.7.2-.3.3-.4.4-.7.1-.3 0-.5 0-.7l-1.3-3.2Z" fill="currentColor" transform="translate(2 0) scale(.86)"/></svg>
    </a>

    {lightbox!==null&&activePhoto&&<div className="lb on" role="dialog" aria-modal="true" aria-label={`${activePhoto.title} photo viewer`} onClick={e=>{if(e.target===e.currentTarget)closeLightbox()}}><div className="lb-top"><span className="mono">{String(lightbox.index+1).padStart(2,"0")} / {String(lightboxPhotos.length).padStart(2,"0")}</span><button className="round" onClick={closeLightbox} aria-label="Close viewer">×</button></div><div className="lb-stage"><div className="lightbox-image">{lightboxPhotos.some(photo=>photo.src)?lightboxPhotos.map((photo,index)=>photo.src&&<Image key={photo.src} className={`slideshow-photo${index===lightbox.index?" active":""}`} src={photo.src} alt={photo.alt} aria-hidden={index!==lightbox.index} fill sizes="(max-width: 720px) 92vw, 70vw" loading="eager"/>):<ProceduralImage scene={activePhoto.scene} pal={activePhoto.palette} seed={activePhoto.seed} alt={activePhoto.alt}/>}</div></div><div className="lb-bot"><div><h3>{activePhoto.title}</h3><span className="mono">{activePhoto.caption}</span></div><div className="lb-nav">{lightboxPhotos.length>1&&<button className="round slideshow-toggle" onClick={()=>setSlideshowPaused(paused=>!paused)} aria-label={slideshowPaused?"Resume slideshow":"Pause slideshow"}>{slideshowPaused?"▶":"Ⅱ"}</button>}<button className="round" onClick={()=>moveLightbox(-1)} aria-label="Previous photo"><Arrow back/></button><button className="round" onClick={()=>moveLightbox(1)} aria-label="Next photo"><Arrow/></button></div></div></div>}
  </>;
}
