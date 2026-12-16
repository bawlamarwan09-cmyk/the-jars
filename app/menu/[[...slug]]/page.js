import {notFound} from 'next/navigation';
import {site,groups,meta,Json,instagram} from '../../brand';
import catalog from '../../../menu.cjs';
export const dynamicParams=false;
export function generateStaticParams(){return [{slug:[]},...groups.map(g=>({slug:[g.slug]}))]}
async function findGroup(params){
 const {slug=[]}=await params;
 if(!slug.length)return null;
 const g=groups.find(g=>g.slug===slug[0]);
 if(!g||slug.length!==1)notFound();
 return g
}
export async function generateMetadata({params}){
 const g=await findGroup(params);
 return g?meta(g.title+' | The Jars UAE',g.copy,'/menu/'+g.slug,g.photo):meta('The Jars Menu & Prices | UAE','Compare regular and discounted AED prices for all 15 items from The Jars. Explore salad jars, açaí bowls, chia puddings, cakes, cookies and brownies.','/menu','event')
}
export default async function Menu({params}){
 const g=await findGroup(params),path='/menu'+(g?'/'+g.slug:'');
 const sections=catalog.categories.slice(1).filter(([id])=>!g||g.types.includes(id)).map(([id,title])=>({id,title:id==='chia'?'Chia puddings':id==='acai'?'Açaí bowls':title,items:catalog.products.filter(p=>p[0]===id)}));
 const crumbs=[['Home','/'],['Menu','/menu'],...(g?[[g.label,path]]:[])];
 const money=x=>'AED '+x.toFixed(2);
 return <main className="collection">
 <div className="crumbs" aria-label="Breadcrumb">{crumbs.map(([title,url],i)=><a key={url} href={url} aria-current={i===crumbs.length-1?'page':undefined}>{title}</a>)}</div>
 <h1>{g?.title||'The full menu'}</h1>
 <p>{g?.copy||'Choose a jar, compare sizes and check prices before opening your delivery app.'}</p>
 <div className="groups">{groups.map(group=><a key={group.slug} href={'/menu/'+group.slug} aria-current={group===g?'page':undefined}>{group.label}</a>)}</div>
 <small>All prices in AED. Check your delivery app for current offers and availability.</small>
 {sections.map(({id,title,items})=><section key={id} id={id}><h2>{title}</h2><div className="dishes">{items.map(([,name,photo,regular,sale])=><div className="dish" key={name}>
 <img alt={name} src={'/'+photo+'.webp'} loading="lazy" width="240" height="240"/>
 <div><h3>{name}</h3><span>Regular · {money(regular)}</span><span>After discount · {money(sale)}</span><a href="/#order">Choose delivery ↗</a></div>
 </div>)}</div></section>)}
 {g&&<aside><h2>{g.note}</h2><p>{g.detail}</p><a href={instagram}>Message The Jars ↗</a></aside>}
 <a className="pill" href="/#order">Order now ↗</a>
 <Json value={{'@type':'BreadcrumbList',itemListElement:crumbs.map(([name,url],i)=>({'@type':'ListItem',position:i+1,name,item:site+url}))}}/>
 <Json value={{'@type':'Menu',name:g?.title||'The Jars Menu',url:site+path,inLanguage:'en-AE',hasMenuSection:sections.map(({title,items})=>({'@type':'MenuSection',name:title,hasMenuItem:items.map(([,name,photo,price])=>({'@type':'MenuItem',name,image:site+'/'+photo+'.webp',offers:{'@type':'Offer',priceCurrency:'AED',price:price.toFixed(2)}}))}))}}/>
 </main>
}
