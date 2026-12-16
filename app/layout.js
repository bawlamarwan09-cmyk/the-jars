import './style.css';
import './brand.css';
import {Header} from './navigation';
import {groups,instagram,site,Json} from './brand';
export const metadata={metadataBase:new URL(site),icons:{icon:'/icon.svg'}};
export default function Layout({children}){
 return <html lang="en-AE"><body>
 <Header groups={groups.map(({label,slug})=>({label,slug}))} instagram={instagram}/>
 {children}
 <footer className="end">
 <div className="endMain"><div className="endLogo"><a href="/"><img src="/wordmark.webp" alt="The Jars" width="560" height="266"/></a><a href={instagram}>@the_jars_official ↗</a></div>
 <div><b>Explore</b><a href="/menu">Full menu</a>{groups.map(g=><a key={g.slug} href={'/menu/'+g.slug}>{g.label}</a>)}</div>
 <div><b>The Jars</b><a href="/about">Our story</a><a href="/events">Events & bulk orders</a><a href="/#order">Delivery apps</a><a href="/blog">The Jar Journal</a></div>
 <div className="gather"><em>Planning a<br/>get-together?</em><a href={instagram}>Talk to us on Instagram ↗</a></div></div>
 <div className="endBase"><span>© {new Date().getFullYear()} The Jars</span><span>United Arab Emirates · AED</span><a href="#start">Back to top ↑</a></div>
 </footer>
 <Json value={{'@type':'Organization','@id':site+'/#brand',name:'The Jars',url:site+'/',logo:site+'/wordmark.webp',sameAs:[instagram]}}/>
 </body></html>
}
