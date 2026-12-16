import {meta} from '../brand';
import {guides} from '../guides';
import {Trail} from '../features';
export const metadata=meta('The Jar Journal | Food & Party Ideas UAE','Portion guides, office lunch ideas and dessert table menus with prices from The Jars UAE.','/blog','picnic');
export default function Journal(){
 return <main className="collection feature"><Trail links={[['Journal','/blog']]}/><h1>The Jar Journal</h1><p>From a single breakfast bowl to a table for twelve.</p>
 <div className="journal">{guides.map(g=><a key={g.slug} href={'/blog/'+g.slug}><img alt="" src={'/'+g.photo+'.webp'}/><h2>{g.title}</h2><span>Read the guide ↗</span></a>)}</div>
 <div className="groups"><a href="/menu">Browse the menu</a><a href="/events">Plan an event</a></div></main>
}
