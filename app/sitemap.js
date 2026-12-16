import {site,groups} from './brand';
import {products} from './products';
import {guides} from './guides';
export const dynamic='force-static';
export default function sitemap(){
 return ['/','/menu','/events','/about','/blog',...groups.map(g=>'/menu/'+g.slug),...products.map(p=>p.path),...guides.map(g=>'/blog/'+g.slug)].map(path=>({url:site+path}))
}
