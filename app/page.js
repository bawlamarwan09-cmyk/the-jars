import {byPhoto} from './products';
import fs from 'node:fs';
import Boot from './boot';
import {site,meta,Json} from './brand';
import catalog from '../menu.cjs';
export const metadata=meta('The Jars UAE | Dessert Jars, Açaí Bowls & Salads','Browse The Jars UAE menu with AED prices for cakes, cheesecake, açaí bowls, chia pudding and salad jars. Choose a delivery app or plan an event.','/','event');
export default function Home(){
 const items=catalog.products.map(([category,name,id,price])=>`<a href="${byPhoto[id].path}"><img loading="lazy" src="/${id}.webp" alt="${name}"/>${name}<small>AED ${price.toFixed(2)}</small></a>`).join('');
 const html=fs.readFileSync('home.html','utf8').replace('<!--MENU-->',items).replace('<dialog>', '<dialog data-paths=\'' + JSON.stringify(Object.fromEntries(Object.entries(byPhoto).map(([id,p])=>[id,p.path]))) + '\'>');
 return <><div dangerouslySetInnerHTML={{__html:html}}/><Boot/><Json value={{'@type':'WebSite',name:'The Jars',url:site+'/',inLanguage:'en-AE',publisher:{'@id':site+'/#brand'}}}/></>
}
