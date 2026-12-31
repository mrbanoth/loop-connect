'use client'
import {useEffect,useRef,useState} from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowUpRight, ArrowRight, Search, Menu, X, Heart, Bookmark, Sparkles, Camera, MessageCircle, Check, Plus, Globe, Instagram, Zap, Play, ChevronDown } from 'lucide-react'
import PhoneScene from '../components/PhoneScene'
import SocialContent from '../components/SocialContent'
import {creators,categories,interests,features,nav} from '../data/mockData'

const Portrait=({tile,className='',style,...props})=><div className={'portrait tile-'+tile+' '+className} style={{...style,backgroundColor:creators[tile]?.color,backgroundImage:'url(/assets/creator-'+tile+'.webp)'}} role="img" aria-label={creators[tile]?.name+' portrait'} {...props}/>
const Logo=()=> <a href="#home" className="brand" aria-label="Loop home"><span className="brand-mark"><i/><i/><i/><i/></span>loop<span className="brand-dot">.</span></a>
const icons={sparkles:Sparkles,camera:Camera,message:MessageCircle}
export default function Home(){
 const app=useRef(null)
 const [filter,setFilter]=useState('All'), [liked,setLiked]=useState([]),[saved,setSaved]=useState([]),[following,setFollowing]=useState([])
 const [dialog,setDialog]=useState(''),[query,setQuery]=useState(''),[selected,setSelected]=useState([]),[name,setName]=useState(''),[email,setEmail]=useState(''),[joined,setJoined]=useState(false),[profile,setProfile]=useState(null),[menu,setMenu]=useState(false)
 const dialogRef=useRef(null), lastFocus=useRef(null)
 const [activeNav,setActiveNav]=useState('#home'),[scrolled,setScrolled]=useState(false),[creatorLimit,setCreatorLimit]=useState(6)
 useEffect(()=>{let pending=false;const update=()=>{pending=false;let current='#home';for(const n of nav){const el=document.querySelector(n.href);if(el&&el.getBoundingClientRect().top<=145)current=n.href}setActiveNav(current);setScrolled(window.scrollY>16)};const onScroll=()=>{if(!pending){pending=true;requestAnimationFrame(update)}};update();window.addEventListener('scroll',onScroll,{passive:true});window.addEventListener('resize',onScroll);return()=>{window.removeEventListener('scroll',onScroll);window.removeEventListener('resize',onScroll)}},[])
 useEffect(()=>{try{const d=JSON.parse(localStorage.getItem('loop-demo')||'{}');setLiked(d.liked||[]);setSaved(d.saved||[]);setFollowing(d.following||[])}catch{}},[])
 const persist=(key,value)=>{try{const d=JSON.parse(localStorage.getItem('loop-demo')||'{}');localStorage.setItem('loop-demo',JSON.stringify({...d,[key]:value}))}catch{}}
 const toggle=(key,values,set,id)=>{const next=values.includes(id)?values.filter(i=>i!==id):[...values,id];set(next);persist(key,next)}
 useEffect(()=>{
  gsap.registerPlugin(ScrollTrigger);if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return
  const ctx=gsap.context(()=>{
   gsap.from('.nav-wrap',{y:-24,opacity:0,duration:.65,ease:'power3.out'})
   gsap.from('.hero-copy > *',{y:28,opacity:0,stagger:.11,duration:.9,delay:.15,ease:'power3.out'})
   gsap.from('.hero-visual',{scale:.94,opacity:0,duration:1.2,delay:.30,ease:'power3.out'})
   gsap.from('.hero-bottom',{y:14,opacity:0,duration:.7,delay:.55})
   gsap.utils.toArray('.reveal').forEach(el=>gsap.from(el,{y:36,opacity:0,duration:.85,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 91%',once:true}}))
   gsap.to('.float-left',{y:-9,rotation:-2,repeat:-1,yoyo:true,duration:3.4,ease:'sine.inOut'})
   gsap.to('.float-right',{y:10,rotation:1.8,repeat:-1,yoyo:true,duration:3.8,ease:'sine.inOut'})
  },app);return ()=>ctx.revert()
 },[])
 useEffect(()=>{
  if(!dialog)return;lastFocus.current=document.activeElement;document.body.style.overflow='hidden';const t=setTimeout(()=>dialogRef.current?.querySelector('input,button')?.focus(),80)
  const handler=e=>{if(e.key==='Escape')setDialog('');if(e.key==='Tab'){const nodes=[...dialogRef.current?.querySelectorAll('button,input,[href]')||[]].filter(el=>!el.disabled);if(nodes.length){if(e.shiftKey&&document.activeElement===nodes[0]){e.preventDefault();nodes.at(-1).focus()}else if(!e.shiftKey&&document.activeElement===nodes.at(-1)){e.preventDefault();nodes[0].focus()}}}}
  window.addEventListener('keydown',handler);return()=>{clearTimeout(t);document.body.style.overflow='';window.removeEventListener('keydown',handler);lastFocus.current?.focus()}
 },[dialog])
 const openJoin=()=>{setMenu(false);setJoined(false);setDialog('join')}
 const openProfile=c=>{setProfile(c);setDialog('profile')}
 const shown=filter==='All'?creators:filter==='Saved'?creators.filter(c=>saved.includes(c.id)):filter==='Following'?creators.filter(c=>following.includes(c.id)):creators.filter(c=>c.category===filter)
 const searchResults=creators.filter(c=>[c.name,c.handle,c.category,c.caption,c.location,c.bio,...c.tags].join(' ').toLowerCase().includes(query.toLowerCase()))
 return <main ref={app}>
  <header className={'nav-wrap '+(scrolled?'nav-scrolled':'')}><nav className="nav"><Logo/><div className="nav-links">{nav.map(n=><a key={n.href} href={n.href} className={n.href===activeNav?'active':''} aria-current={n.href===activeNav?'location':undefined}>{n.label}</a>)}</div><div className="nav-actions"><button className="icon-button search-button" aria-label="Search creators" onClick={()=>{setQuery('');setDialog('search')}}><Search size={20}/></button><button className="nav-join" onClick={openJoin}>Join the loop <ArrowUpRight size={16}/></button><button className="icon-button mobile-menu" aria-label="Toggle menu" aria-expanded={menu} onClick={()=>setMenu(!menu)}>{menu?<X size={21}/>:<Menu size={21}/>}</button></div></nav>
   {menu&&<div className="mobile-nav">{nav.map(n=><a key={n.href} onClick={()=>setMenu(false)} href={n.href}>{n.label}</a>)}<button onClick={openJoin}>Join the loop</button></div>}
   </header>
  <section id="home" className="hero">
   <div className="hero-copy"><div className="eyebrow"><span className="spark-icon">✳</span> A more human corner of the internet</div><h1>Find your people.<br/> <span>Share your world<span className="period">.</span></span></h1></div>
   <div className="hero-visual">
    <div className="orbital orbital-one"/><div className="orbital orbital-two"/><div className="orbital orbital-three"/>
    <div className="side-left float-left">
     <div className="portrait-card left-top"><Portrait tile={0}/><span className="photo-label"><span/> Online</span><div className="photo-caption"><strong>Maya</strong><span>Made for makers.</span></div></div>
     <div className="small-stat"><span className="asterisk">✳</span><div><b>Good vibes.</b><small>Real connections.</small></div></div>
     <div className="mini-photo left-bottom"><Portrait tile={1}/><span>📸</span></div>
    </div>
    <div className="phone-shadow"/>
    <PhoneScene/>
    <div className="side-right float-right">
     <div className="mini-photo right-top"><Portrait tile={3}/><span>♫</span></div>
     <div className="portrait-card right-bottom"><Portrait tile={2}/><div className="photo-caption"><strong>Jules</strong><span>Everyday magic.</span></div><div className="heart-bubble"><Heart size={20} fill="#ff765d" color="#ff765d"/></div></div>
     <div className="community-pill"><div className="avatars">{[4,5,0].map(t=><Portrait key={t} tile={t}/>)}</div><span>Your next<br/><b>favorite circle.</b></span></div>
    </div>
    <span className="little-star star-left">✺</span><span className="little-star star-right">✦</span>
   </div>
   <div className="hero-bottom"><p>Less noise. More connection. Meet the creators, interests and<br className="desktop-only"/> little moments that make your world feel a little bigger.</p><div className="hero-actions"><button className="button dark" onClick={openJoin}>Get started for free <ArrowUpRight size={19}/></button><a href="#explore" className="text-link"><span className="play-circle"><Play fill="currentColor" size={13}/></span> Explore the demo</a></div></div>
  </section>
  <section id="why-loop" className="why-section">
   <div className="why-inner reveal"><div className="why-copy"><div className="eyebrow"><span className="spark-icon">✳</span> Built for belonging</div><h2>More you.<br/>More <em>together.</em></h2><p>Loop is a space to be yourself, find inspiration, and make genuine connections. Your interests are the starting point — the people make it special.</p><a className="button outline" href="#explore">Meet the community <ArrowUpRight size={18}/></a></div><div className="why-art"><div className="art-poster"><span className="poster-brand">loop.</span><div className="poster-orbit"/><span className="poster-copy">Good<br/>things<br/>grow<br/>together.</span><span className="poster-flower">✳</span></div><div className="art-photo"><Portrait tile={5}/><div className="art-bubble"><Heart size={22} fill="currentColor"/> <b>213</b></div><div className="art-label"><span>Little joys</span><small>Shared by Elliot Rose</small></div></div><div className="art-tag"><div className="avatars"><Portrait tile={0}/><Portrait tile={4}/><Portrait tile={1}/></div> Find your circle <span>✷</span></div></div></div>
   <div className="feature-grid">{features.map(f=>{const Icon=icons[f.icon];return <article className="feature reveal" key={f.label}><div className="feature-icon" style={{background:f.color}}><Icon size={30} strokeWidth={1.6}/></div><small>{f.label}</small><h3>{f.heading}</h3><p>{f.description}</p></article>})}</div>
  </section>
  <section id="explore" className="explore-section"><div className="section-head reveal"><div><div className="eyebrow"><span className="spark-icon">✳</span> The Loop demo</div><h2>Your next favorite<br/> <em>people.</em></h2></div><p>Discover a little of everything. Try following creators, saving posts and making the feed your own.</p></div>
   <div className="filter-row" aria-label="Filter creators">{[...categories,'Following','Saved'].map(c=><button className={'filter '+(filter===c?'selected':'')} key={c} onClick={()=>{setFilter(c);setCreatorLimit(6)}} aria-pressed={filter===c}>{c==='Saved'&&<Bookmark size={15}/>} {c}</button>)}</div>
   <div className="creator-grid">{shown.length?shown.slice(0,creatorLimit).map(c=><article className="creator-card" key={c.id}><div className="creator-image" onClick={()=>openProfile(c)}><Portrait tile={c.tile}/><span className="category-label">{c.category}</span><button aria-label={saved.includes(c.id)?'Remove saved post':'Save post'} aria-pressed={saved.includes(c.id)} onClick={e=>{e.stopPropagation();toggle('saved',saved,setSaved,c.id)}} className={'save-button '+(saved.includes(c.id)?'is-saved':'')}><Bookmark size={21} fill={saved.includes(c.id)?'currentColor':'none'}/></button><button className="creator-open" aria-label={'View '+c.name+' profile'} onClick={e=>{e.stopPropagation();openProfile(c)}}><ArrowUpRight size={19}/></button></div><div className="creator-body"><div className="creator-title"><div><h3>{c.name}</h3><span>{c.handle}</span></div><button className={'follow-button '+(following.includes(c.id)?'following':'')} onClick={()=>toggle('following',following,setFollowing,c.id)}>{following.includes(c.id)?<><Check size={14}/> Following</>:<><Plus size={14}/> Follow</>}</button></div><p>{c.caption}</p><div className="creator-footer"><button className={'like-button '+(liked.includes(c.id)?'liked':'')} onClick={()=>toggle('liked',liked,setLiked,c.id)} aria-pressed={liked.includes(c.id)} aria-label="Like post"><Heart size={20} fill={liked.includes(c.id)?'currentColor':'none'}/> {c.likes+(liked.includes(c.id)?1:0)}</button><button onClick={()=>openProfile(c)} className="view-profile">View profile <ArrowUpRight size={14}/></button></div></div></article>):<div className="empty"><Bookmark size={34}/><h3>{filter==='Following'?'No creators followed yet':'No saved creators yet'}</h3><p>{filter==='Following'?'Follow creators you love to find them here.':'Save the creators you love and find them here.'}</p><button className="button dark" onClick={()=>setFilter('All')}>Explore creators</button></div>}</div>
   {shown.length>creatorLimit&&<div className="load-more"><button className="button outline" onClick={()=>setCreatorLimit(n=>n+6)}>Show more creators <Plus size={18}/></button></div>}
  </section>
  <SocialContent following={following} profileName={joined?name:''} onProfile={openProfile}/>
  <section className="join-section reveal"><div className="join-orbit"/><span className="join-star">✳</span><div className="join-content"><h2>Connection<br/>looks good on you.</h2><p>Make a little more room for the people and things you love.</p><button className="button dark" onClick={openJoin}>Get into the loop <ArrowUpRight size={19}/></button></div><div className="join-collage"><Portrait tile={4}/><Portrait tile={1}/><Portrait tile={5}/></div></section>
  <footer><Logo/><span>Made for humans, by humans. © 2026 Loop. <span className="footer-demo">Interactive concept · Mock data</span></span><a href="#home">Back to top ↑</a></footer>
  {dialog&&<div className="modal-backdrop" onClick={()=>setDialog('')}><div ref={dialogRef} role="dialog" aria-modal="true" aria-label={dialog==='join'?'Join Loop':dialog==='search'?'Search creators':'Creator profile'} className="modal" onClick={e=>e.stopPropagation()}><button className="close-modal icon-button" aria-label="Close dialog" onClick={()=>setDialog('')}><X size={22}/></button>
   {dialog==='join'&&(joined?<div className="success"><span className="success-icon"><Check size={37}/></span><h2>You're in the loop, {name.trim().split(' ')[0]}!</h2><p>Your demo profile is ready. Explore your interests and find new connections. No account was created or data sent.</p><button className="button dark" onClick={()=>{setDialog('');document.getElementById('explore')?.scrollIntoView({behavior:'smooth'})}}>Explore creators <ArrowUpRight size={18}/></button></div>:<><div className="eyebrow"><span className="spark-icon">✳</span> Make yourself at home</div><h2>Get into<br/>the loop.</h2><p>Try the experience with a demo profile.</p><form onSubmit={e=>{e.preventDefault();setJoined(true)}}><label>Your name<input required value={name} onChange={e=>setName(e.target.value)} placeholder="Alex Morgan" maxLength={60}/></label><label>Email<input required value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com" type="email"/></label><label>What are you into?</label><div className="interest-grid">{interests.map(i=><button type="button" key={i} aria-pressed={selected.includes(i)} className={'filter '+(selected.includes(i)?'selected':'')} onClick={()=>setSelected(prev=>prev.includes(i)?prev.filter(x=>x!==i):[...prev,i])}>{i}</button>)}</div><button className="button dark full" type="submit">Create demo profile <ArrowUpRight size={19}/></button><small className="demo-note">Demo only. Your information isn't sent to a server.</small></form></>)}
   {dialog==='search'&&<><div className="eyebrow"><span className="spark-icon">✳</span> Find your people</div><h2>Discover.</h2><div className="search-field"><Search size={20}/><input autoFocus placeholder="Try music or Maya..." value={query} onChange={e=>setQuery(e.target.value)}/></div><div className="search-results">{searchResults.length?searchResults.map(c=><button key={c.id} onClick={()=>openProfile(c)}><Portrait tile={c.tile}/><div><b>{c.name}</b><span>{c.category} · {c.handle}</span></div><ArrowUpRight size={18}/></button>):<p>No creators matched your search.</p>}</div></>}
   {dialog==='profile'&&profile&&<div className="profile"><Portrait tile={profile.tile}/><span className="eyebrow">{profile.category}</span><h2>{profile.name}</h2><p>{profile.handle} · {profile.followers} demo followers</p><p>{profile.bio||profile.caption}</p><div className="profile-meta"><div><b>{profile.posts}</b><span>Posts</span></div><div><b>{profile.followers}</b><span>Followers</span></div><div><b>{profile.following}</b><span>Following</span></div></div><p className="profile-location"><Globe size={16}/> {profile.location}</p><div className="topic-tags profile-tags">{profile.tags?.map(t=><span key={t}>{t}</span>)}</div><button className="button dark full" onClick={()=>toggle('following',following,setFollowing,profile.id)}>{following.includes(profile.id)?<><Check size={19}/> Following</>:<><Plus size={19}/> Follow {profile.name.split(' ')[0]}</>}</button></div>}
  </div></div>}
 </main>
}
