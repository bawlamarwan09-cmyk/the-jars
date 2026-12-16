export const site=(process.env.NEXT_PUBLIC_SITE_URL||'https://the-jars.vercel.app').replace(/\/$/,'');
export const instagram='https://www.instagram.com/the_jars_official/';
export const groups=[
 {slug:'dessert-jars',label:'Dessert jars',title:'Cake Jars, Cheesecakes & Brownies',photo:'cheese',types:['cakes','cheesecakes','cookies','brownies','tiramisu'],copy:'Choose a cake jar, try strawberry or passion fruit cheesecake, or pick a jar of brownies or cookies to share.',note:'Choosing for a group?',detail:'For a mix of flavours, pair chocolate fudge cake with a fruit cheesecake. For event quantities, send us your date, the number of guests and your preferred jars.'},
 {slug:'acai-bowls',label:'Açaí bowls',title:'Açaí Bowls',photo:'bowl',types:['acai'],copy:'Explore both sizes of our fruit-topped açaí bowls. Compare regular and discounted prices for 250 ml and 350 ml jars.',note:'Which size should I pick?',detail:'The 350 ml bowl has 100 ml more than the 250 ml bowl. Both sizes are pictured with the same toppings. Check the current selection in your delivery app.'},
 {slug:'chia-pudding',label:'Chia pudding',title:'Chia Pudding & Signature Chia',photo:'chia',types:['chia'],copy:'Choose the berry-topped Chia Pudding or the layered Signature Chia. Compare both jars and their prices in AED.',note:'Breakfast for a group?',detail:'Offer a choice of chia pudding and açaí bowls. Ask us about availability for your date and location.'},
 {slug:'salad-jars',label:'Salad jars',title:'Salad Jars',photo:'salad',types:['salads'],copy:'Explore Caesar, Garden and Root salad jars. Compare prices and pick a salad for lunch or a group order.',note:'Planning a team lunch?',detail:'Send us your salad choices, quantities, location and date on Instagram. We’ll confirm availability before you order.'}
];
export function meta(title,description,path,photo){
 const url=site+path,images=[{url:site+'/'+photo+'.webp',alt:title}];
 return {title,description,alternates:{canonical:url},openGraph:{title,description,type:'website',siteName:'The Jars',locale:'en_AE',url,images},twitter:{card:'summary_large_image',title,description,images:images.map(i=>i.url)}}
}
export function Json({value}){return <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({'@context':'https://schema.org',...value}).replace(/</g,'\\u003c')}}/>}
