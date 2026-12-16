'use client';
import {useState,useEffect} from 'react';
const links=[['/menu','Menu'],['/events','Events'],['/about','Our story'],['/blog','Journal']];
export function Header({groups,instagram}){
 const [open,set]=useState(false);
 useEffect(()=>{if(!open)return;const escape=e=>{if(e.key==='Escape'){set(false);document.querySelector('.burger')?.focus()}};document.addEventListener('keydown',escape);return()=>document.removeEventListener('keydown',escape)},[open])
 return <header className="mast" id="start" onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))set(false)}}>
 <button className="burger" aria-label={open?'Close navigation':'Open navigation'} aria-expanded={open} aria-controls="mobile-links" onClick={()=>set(!open)}><span/><span/></button>
 <nav aria-label="Main">{links.map(([url,name])=><a key={url} href={url}>{name}</a>)}</nav>
 <a className="brand" href="/" aria-label="The Jars home"><img src="/wordmark.webp" alt="The Jars" width="560" height="266"/></a>
 <div className="actions"><a className="ig" href={instagram} aria-label="The Jars on Instagram"><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6"/></svg></a><a className="orderLink" href="/#order" onClick={()=>set(false)}>Order now <span>↗</span></a></div>
 {open&&<button className="veil" aria-label="Dismiss menu" onClick={()=>set(false)}/>}
 <div id="mobile-links" hidden={!open} onClick={()=>set(false)}>{links.map(([url,name])=><a key={url} href={url}>{name}<span>↗</span></a>)}<div>{groups.map(g=><a key={g.slug} href={'/menu/'+g.slug}>{g.label}</a>)}</div><a className="social" href={instagram}>@the_jars_official ↗</a></div>
 </header>
}
