import {products,byPhoto} from '../../products';
import {Product,ReadMore} from '../../features';
import {notFound} from 'next/navigation';
import {site,groups,meta,Json,instagram} from '../../brand';
import catalog from '../../../menu.cjs';
export const dynamicParams=false;
export function generateStaticParams(){return [{slug:[]},...groups.map(g=>({slug:[g.slug]})),...products.map(p=>({slug:[p.group.slug,p.slug]}))]}
async function findGroup(params){
 const {slug=[]}=await params;
 if(!slug.length)return null;
 const g=groups.find(g=>g.slug===slug[0]);
 if(!g||slug.length>2)notFound();
 if(slug.length===2)return products.find(p=>p.slug===slug[1]&&p.group===g)||notFound();
 return g
}
export async function generateMetadata({params}){
 const g=await findGroup(params);
 if(g?.variants)return meta(g.name+' – Prices & Details | The Jars UAE',g.copy.split('. ')[0]+'. Compare prices and explore related jars.',g.path,g.photo);
 return g?meta(g.title+' | The Jars UAE',g.copy,'/menu/'+g.slug,g.photo):meta('The Jars Menu & Prices | UAE','Compare regular and discounted AED prices for all 15 items from The Jars. Explore salad jars, açaí bowls, chia puddings, cakes, cookies and brownies.','/menu','event')
}
export default async function Menu({params}){
 const g=await findGroup(params),path='/menu'+(g?'/'+g.slug:'');
 if(g?.variants)return <Product p={g}/>;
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
 <a className="dishPhoto" href={byPhoto[photo].path}><img alt={name} src={'/'+photo+'.webp'} loading="lazy" width="240" height="240"/></a>
 <div><h3><a href={byPhoto[photo].path}>{name} ↗</a></h3><span>Regular · {money(regular)}</span><span>After discount · {money(sale)}</span><a href="/#order">Choose delivery ↗</a></div>
 </div>)}</div></section>)}
 {g&&<aside><h2>{g.note}</h2><p>{g.detail}</p><a href="/events">Plan an event ↗</a></aside>}
 {g?<ReadMore group={g}/>:<div className="groups"><a href="/blog">Browse the journal ↗</a></div>}
 <a className="pill" href="/#order">Order now ↗</a>
 <Json value={{'@type':'BreadcrumbList',itemListElement:crumbs.map(([name,url],i)=>({'@type':'ListItem',position:i+1,name,item:site+url}))}}/>
 <Json value={{'@type':'Menu',name:g?.title||'The Jars Menu',url:site+path,inLanguage:'en-AE',hasMenuSection:sections.map(({title,items})=>({'@type':'MenuSection',name:title,hasMenuItem:items.map(([,name,photo,price])=>({'@type':'MenuItem',name,url:site+byPhoto[photo].path,image:site+'/'+photo+'.webp',offers:{'@type':'Offer',priceCurrency:'AED',price:price.toFixed(2)}}))}))}}/>
 </main>
}
