import {site,groups} from './brand';
export const dynamic='force-static';
export default function sitemap(){return ['/','/menu',...groups.map(g=>'/menu/'+g.slug)].map(path=>({url:site+path}))}
