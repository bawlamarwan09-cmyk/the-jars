import {instagram,Json,site} from './brand';
import {byPhoto,money} from './products';
import {guideFor} from './guides';

export function Trail({links}){
 const list=[['Home','/'],...links];
 return <><div className="crumbs" aria-label="Breadcrumb">{list.map(([title,path],i)=><a key={path} href={path} aria-current={i===list.length-1?'page':undefined}>{title}</a>)}</div>
 <Json value={{'@type':'BreadcrumbList',itemListElement:list.map(([name,url],i)=>({'@type':'ListItem',position:i+1,name,item:site+url}))}}/></>
}
export function Picks({ids,title='You might also like'}){
 return <section className="picks"><h2>{title}</h2><div>{ids.map(id=>{
 const p=byPhoto[id];
 return <a key={id} href={p.path}><img loading="lazy" alt="" src={'/'+id+'.webp'}/><h3>{p.name} ↗</h3><span>{p.variants.length>1?'From ':''}{money(p.variants[0][3])}</span></a>
 })}</div></section>
}
export function ReadMore({group}){
 const guide=guideFor(group);
 return <div className="groups"><a href={'/blog/'+guide.slug}>{guide.title} ↗</a><a href="/events">Events & bulk orders ↗</a></div>
}
export function Product({p}){
 const {name,photo,group,path,variants}=p;
 return <main className="collection feature">
 <Trail links={[[ 'Menu','/menu'],[group.label,'/menu/'+group.slug],[name,path]]}/>
 <div className="spread"><img src={'/'+photo+'.webp'} alt={name+' from The Jars'}/><div>
 <h1>{name}</h1><p>{p.copy}</p>
 <table><caption>Menu prices in AED</caption><thead><tr><th>Portion</th><th>Regular</th><th>Discounted</th></tr></thead>
 <tbody>{variants.map(([,label,,price,sale])=><tr key={label}><th scope="row">{variants.length>1?label.match(/\((.*?)\)/)[1]:'1 jar'}</th><td>{price.toFixed(2)}</td><td>{sale.toFixed(2)}</td></tr>)}</tbody></table>
 <small>Check your delivery app for current offers and availability.</small>
 <div className="buttons"><a className="pill" href="/#order">Choose delivery ↗</a><a href={'/menu/'+group.slug}>All {group.label.toLowerCase()}</a></div>
 </div></div>
 <aside><h2>{variants.length>1?'250 ml or 350 ml?':'Choosing your jar'}</h2><p>{p.tip}</p><a href={instagram}>Ask about ingredients ↗</a></aside>
 <Picks ids={p.related}/><ReadMore group={group}/>
 <Json value={{'@type':'Product',name,description:p.copy,image:site+'/'+photo+'.webp',url:site+path,brand:{'@type':'Brand',name:'The Jars'},offers:variants.map(([,label,,price])=>({'@type':'Offer',name:label,url:site+path,priceCurrency:'AED',price:price.toFixed(2)}))}}/>
 </main>
}
export function Story({title,intro,path,label,photo,alt,children,cta}){
 return <main className="collection feature">
 <Trail links={[...(path.startsWith('/blog/')?[['Journal','/blog']]:[]),[label,path]]}/>
 <div className="spread"><img src={'/'+photo+'.webp'} alt={alt}/><div><h1>{title}</h1><p>{intro}</p>{cta}</div></div>
 {children}</main>
}
