'use client'
import { useEffect, useMemo, useState } from 'react'
import { Heart, Bookmark, MessageCircle, Users, Plus, Check, Search, X, ArrowUpRight, Image as ImageIcon } from 'lucide-react'
import { creators, communities, posts, categories, demoUser } from '../data/mockData'

const byId=id=>creators.find(c=>c.id===id)
const storageKey='loop-content-v2'
const Avatar=({id,name,size=42})=>{
 const c=byId(id)
 return c?<img className="feed-avatar" src={c.avatar} alt={c.name} width={size} height={size}/>:<div className="feed-avatar own-avatar" style={{width:size,height:size}}>{(name||'You')[0].toUpperCase()}</div>
}
export default function SocialContent({following=[],profileName='',onProfile}){
 const [state,setState]=useState({liked:[],saved:[],joined:[],comments:{},custom:[]})
 const [ready,setReady]=useState(false)
 const [feedTab,setFeedTab]=useState('For you'),[topic,setTopic]=useState('All'),[communityFilter,setCommunityFilter]=useState(''),[limit,setLimit]=useState(6)
 const [groupQuery,setGroupQuery]=useState(''),[openComments,setOpenComments]=useState(''),[comment,setComment]=useState('')
 const [compose,setCompose]=useState(false),[draft,setDraft]=useState({title:'',body:'',category:'Art & Design'}),[notice,setNotice]=useState('')
 useEffect(()=>{try{const raw=JSON.parse(localStorage.getItem(storageKey)||'{}');setState(s=>({...s,...raw}))}catch{}setReady(true)},[])
 useEffect(()=>{if(ready)try{localStorage.setItem(storageKey,JSON.stringify(state))}catch{}},[state,ready])
 const toggle=(key,id)=>setState(s=>({...s,[key]:s[key].includes(id)?s[key].filter(x=>x!==id):[...s[key],id]}))
 const currentName=profileName.trim()||demoUser.name
 const availablePosts=useMemo(()=>[...state.custom,...posts].filter(p=>!communityFilter||p.communityId===communityFilter).filter(p=>topic==='All'||p.category===topic).filter(p=>feedTab==='Saved'?state.saved.includes(p.id):feedTab==='Following'?p.authorId===0||following.includes(p.authorId):feedTab==='My communities'?state.joined.includes(p.communityId):true),[state.custom,state.saved,state.joined,topic,feedTab,communityFilter,following])
 const shownGroups=communities.filter(c=>[c.name,c.description,c.category,...c.topics].join(' ').toLowerCase().includes(groupQuery.trim().toLowerCase()))
 const changeTab=tab=>{setFeedTab(tab);setCommunityFilter('');setTopic('All');setLimit(6)}
 const viewCommunity=c=>{setCommunityFilter(c.id);setFeedTab('For you');setTopic('All');setLimit(6);document.getElementById('feed')?.scrollIntoView({behavior:'smooth'})}
 const submitComment=(e,p)=>{e.preventDefault();if(!comment.trim())return;setState(s=>({...s,comments:{...s.comments,[p.id]:[...(s.comments[p.id]||[]),{id:'comment-'+Date.now(),authorId:0,name:currentName,text:comment.trim(),time:'Just now'}]}}));setComment('')}
 const submitPost=e=>{e.preventDefault();if(!draft.title.trim()||!draft.body.trim())return;const group=communities.find(g=>g.category===draft.category);const p={id:'custom-'+Date.now(),authorId:0,authorName:currentName,communityId:group?.id,category:draft.category,title:draft.title.trim(),body:draft.body.trim(),time:'Just now',likes:0,comments:[]};setState(s=>({...s,custom:[p,...s.custom]}));setDraft({title:'',body:'',category:'Art & Design'});setCompose(false);changeTab('For you');setNotice('Your demo post is live in this browser.');setTimeout(()=>setNotice(''),4500)}
 return <>
 <section id="feed" className="social-section">
  <div className="section-head reveal"><div><div className="eyebrow"><span className="spark-icon">✳</span> Your daily loop</div><h2>Little moments.<br/><em>Big connections.</em></h2></div><p>Explore what people are making, sharing and talking about. Join the conversation with a demo post of your own.</p></div>
  <div className="feed-toolbar"><div className="filter-row" aria-label="Feed filters">{['For you','Following','My communities','Saved'].map(t=><button key={t} className={'filter '+(feedTab===t?'selected':'')} aria-pressed={feedTab===t} onClick={()=>changeTab(t)}>{t==='Saved'&&<Bookmark size={15}/>} {t}</button>)}</div><button className="button dark compose-button" onClick={()=>setCompose(s=>!s)}>{compose?<X size={18}/>:<Plus size={18}/>} {compose?'Close':'Create post'}</button></div>
  {compose&&<form className="compose-panel" onSubmit={submitPost}><div className="compose-head"><Avatar name={currentName}/><div><strong>{currentName}</strong><span>Post to demo feed</span></div></div><label>Title<input value={draft.title} onChange={e=>setDraft(s=>({...s,title:e.target.value}))} maxLength={80} required placeholder="What's new?"/></label><label>Your post<textarea value={draft.body} onChange={e=>setDraft(s=>({...s,body:e.target.value}))} maxLength={500} required placeholder="Share a thought, a little win, or a question…"/></label><label>Topic<select value={draft.category} onChange={e=>setDraft(s=>({...s,category:e.target.value}))}>{categories.slice(1).map(c=><option key={c}>{c}</option>)}</select></label><button type="submit" className="button dark">Publish demo post</button></form>}
  {notice&&<p className="feed-notice" role="status"><Check size={18}/>{notice}</p>}
  <div className="feed-topic"><label>Topic <select value={topic} onChange={e=>{setTopic(e.target.value);setLimit(6)}}>{categories.map(c=><option key={c}>{c}</option>)}</select></label>{communityFilter&&<button className="filter selected" onClick={()=>setCommunityFilter('')}>{communities.find(c=>c.id===communityFilter)?.name} <X size={15}/></button>}<span>{availablePosts.length} posts</span></div>
  <div className="post-grid">{availablePosts.slice(0,limit).map(p=>{const author=byId(p.authorId);const group=communities.find(c=>c.id===p.communityId);const allComments=[...p.comments,...(state.comments[p.id]||[])];const isLiked=state.liked.includes(p.id),isSaved=state.saved.includes(p.id);return <article key={p.id} className="post-card">
   <div className="post-author"><button className="post-person" onClick={()=>author&&onProfile(author)} disabled={!author}><Avatar id={p.authorId} name={p.authorName}/><div><b>{author?.name||p.authorName||currentName}</b><small>{p.time} · {p.category}</small></div></button><button className="post-icon" aria-label={isSaved?'Remove saved post':'Save feed post'} aria-pressed={isSaved} onClick={()=>toggle('saved',p.id)}><Bookmark size={21} fill={isSaved?'currentColor':'none'}/></button></div>
   {p.image&&<img className="post-image" src={p.image} alt={p.title} loading="lazy"/>}
   <div className="post-body"><h3>{p.title}</h3><p>{p.body}</p>{group&&<button className="post-group" onClick={()=>viewCommunity(group)}><Users size={15}/>{group.name}</button>}
    <div className="post-actions"><button className={isLiked?'liked':''} aria-pressed={isLiked} aria-label={'Like '+p.title} onClick={()=>toggle('liked',p.id)}><Heart size={20} fill={isLiked?'currentColor':'none'}/>{p.likes+(isLiked?1:0)}</button><button aria-expanded={openComments===p.id} onClick={()=>{setOpenComments(openComments===p.id?'':p.id);setComment('')}}><MessageCircle size={20}/>{allComments.length} comments</button></div>
   {openComments===p.id&&<div className="comment-list">{allComments.length?allComments.map(c=><div className="comment" key={c.id}><Avatar id={c.authorId} name={c.name} size={31}/><div><b>{byId(c.authorId)?.name||c.name||currentName}</b><small>{c.time}</small><p>{c.text}</p></div></div>):<p className="no-comments">Start the conversation.</p>}<form className="comment-form" onSubmit={e=>submitComment(e,p)}><input aria-label="Write a comment" placeholder="Write a comment…" value={comment} maxLength={240} onChange={e=>setComment(e.target.value)} required/><button type="submit" disabled={!comment.trim()}>Post</button></form></div>}
   </div></article>})}</div>
  {!availablePosts.length&&<div className="feed-empty"><MessageCircle size={35}/><h3>Nothing here just yet.</h3><p>{feedTab==='Following'?'Follow creators from Explore to see their posts here.':feedTab==='Saved'?'Save a feed post to come back to it later.':feedTab==='My communities'?'Join a community to see posts from its members.':'Try a different topic or create a post.'}</p><button className="button outline" onClick={()=>changeTab('For you')}>See all posts</button></div>}
  {limit<availablePosts.length&&<div className="load-more"><button className="button outline" onClick={()=>setLimit(n=>n+6)}>Show more posts <Plus size={17}/></button></div>}
 </section>
 <section id="communities" className="communities-section">
  <div className="section-head reveal"><div><div className="eyebrow"><span className="spark-icon">✳</span> Find your circle</div><h2>Better <em>together.</em></h2></div><p>Join an interest-based community and meet people who love the same things you do.</p></div>
  <div className="community-tools"><div className="community-search"><Search size={19}/><input aria-label="Search communities" placeholder="Find a community…" value={groupQuery} onChange={e=>setGroupQuery(e.target.value)}/>{groupQuery&&<button className="post-icon" onClick={()=>setGroupQuery('')} aria-label="Clear community search"><X size={17}/></button>}</div><span>{state.joined.length} joined · {shownGroups.length} available</span></div>
  <div className="community-grid">{shownGroups.map(c=>{const joined=state.joined.includes(c.id);return <article className="community-card" key={c.id}><div className="community-cover" style={{backgroundImage:'url(/assets/post-'+c.cover+'.webp)'}}><span>{c.category}</span></div><div className="community-content"><h3>{c.name}</h3><div className="community-count"><Users size={16}/>{(c.members+(joined?1:0)).toLocaleString('en-US')} members</div><p>{c.description}</p><div className="topic-tags">{c.topics.map(t=><span key={t}>{t}</span>)}</div><div className="community-buttons"><button className={'button '+(joined?'outline':'dark')} aria-pressed={joined} onClick={()=>toggle('joined',c.id)}>{joined?<Check size={17}/>:<Plus size={17}/>} {joined?'Joined':'Join group'}</button><button onClick={()=>viewCommunity(c)} className="view-group">View posts <ArrowUpRight size={17}/></button></div></div></article>})}</div>
  {!shownGroups.length&&<div className="feed-empty"><Search size={30}/><h3>No matching communities</h3><button className="button outline" onClick={()=>setGroupQuery('')}>Clear search</button></div>}
 </section>
 </>
}
