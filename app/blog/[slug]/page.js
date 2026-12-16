import {notFound} from 'next/navigation';
import {meta,Json,site} from '../../brand';
import {guides} from '../../guides';
import {Story,Picks} from '../../features';
import {byPhoto} from '../../products';
export const dynamicParams=false;
export const generateStaticParams=()=>guides.map(({slug})=>({slug}));
async function find(params){
 const {slug}=await params;
 return guides.find(g=>g.slug===slug)||notFound();
}
export async function generateMetadata({params}){
 const g=await find(params);
 return meta(g.title+' | The Jars UAE',g.intro.split('. ')[0]+'.','/blog/'+g.slug,g.photo);
}
export default async function Guide({params}){
 const g=await find(params),path='/blog/'+g.slug;
 const group=byPhoto[g.items[0]].group;
 return <Story title={g.title} label={g.title} photo={g.photo} alt="" intro={g.intro} path={path} cta={<a href={'/menu/'+group.slug} className="pill">Explore {group.label.toLowerCase()} ↗</a>}>
 <section className="reading">{g.sections.map(([heading,body])=><div key={heading}><h2>{heading}</h2><p>{body}</p></div>)}
 {g.photo==='bowl'&&<p>Prefer a seed base? Compare our <a href="/menu/chia-pudding">two chia puddings</a>.</p>}</section>
 <Picks ids={g.items} title="From the menu"/>
 <div className="groups"><a href="/events">Ask about bulk orders ↗</a><a href="/blog">All guides ↗</a></div>
 <Json value={{'@type':'BlogPosting',headline:g.title,description:g.intro,image:site+'/'+g.photo+'.webp',author:{'@type':'Organization',name:'The Jars',url:site+'/about'},mainEntityOfPage:site+path}}/>
 </Story>
}
