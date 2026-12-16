import catalog from '../menu.cjs';
import {groups} from './brand';

// The two volumes use the same photo and share one comparison page.
const profiles = {
 chicken:['caesar-salad','The Caesar jar pairs sliced chicken with layers of greens. The dressing comes alongside, so you can add it just before lunch.','Choosing for an office lunch? This is the chicken option. For a contrasting second salad, try the Garden jar with cucumber and tomato.','salad','root-salad'],
 salad:['garden-salad','Look for cucumber rounds against the glass, tomatoes below and a layer of purple cabbage on top. The separate dressing pouch lets you dress the salad at your desk.','Garden is the lowest-priced of the three salads. If you prefer a mix with grated carrot and darker root vegetables, compare it with Root.','root-salad','chicken'],
 'root-salad':['root-salad','Root layers greens and grated carrot with dark red cubes, pale chunks and a crunchy topping. Tip the jar into a wide bowl to mix the layers with the dressing.','Root sits between Garden and Caesar in price. Pair it with a strawberry cheesecake if you want a fruit dessert after lunch.','salad','cheese'],
 'carrot-cake':['carrot-cake','A spoon through the pale topping reaches two bands of carrot cake separated by cream. Fine cake crumbs finish the top.','For a mixed cake order, choose this jar alongside the chocolate fudge. The pale layers make it easy to tell the two apart on a dessert table.','chocolate','tiramisu-menu'],
 chocolate:['chocolate-fudge-cake','A glossy chocolate top dotted with small chocolate pieces covers the darker cake layers. Scoop down to the bottom to get both cake and topping in one bite.','Choose fudge cake for a spoon dessert. If you want individual chocolate pieces to pass around, try the brownie jar instead.','brownies','dark'],
 passion:['passion-fruit-cheesecake','A golden layer of passion fruit with visible seeds sits above the creamy centre and a fine crumb base. A deep spoonful brings the three textures together.','This is the sharper fruit option of our two cheesecakes. For a red berry topping and a slightly lower price, choose strawberry.','cheese','carrot-cake'],
 cheese:['strawberry-cheesecake','The red strawberry topping sits above a thick cheesecake layer and a biscuit crumb base. Start at the edge to catch some of the crumbs with the fruit.','For a two-colour dessert table, alternate strawberry with the golden passion fruit jars. Both have the same layered look.','passion','tiramisu-menu'],
 dark:['double-chocolate-cookies','Dark cookies studded with chocolate pieces fill this jar. Take out one cookie at a time or empty the jar onto a small plate to share.','The Oreo jar has a golden cookie base with dark flecks. Choose double chocolate if you want the darker cookie throughout.','cookies','brownies'],
 cookies:['oreo-chocolate-cookies','These golden cookies have dark Oreo pieces running through them. They work well beside spoon desserts when you want something guests can pick up by hand.','Of the two cookie jars, this one costs less. Pair it with the double chocolate jar for a side-by-side cookie tasting.','dark','chocolate'],
 bowl:['acai-bowl','Both sizes feature a deep purple açaí base topped with fruit, granola and a pale drizzle. The menu shows the same topping arrangement for both volumes.','The larger jar adds 100 ml for AED 10 at regular prices, or AED 8 at the listed discount. That is 40% more volume. Choose 250 ml for a smaller portion or 350 ml if you want more of the base and toppings together.','berry','chia'],
 berry:['chia-pudding','This jar has a speckled, pale purple chia base with a visible layer of granola, sliced banana and berries. Spoon from the top for crunch, or stir the fruit into the pudding.','Compared with Signature Chia, this version has a more uniform base and a lower menu price. For a smooth fruit base, take a look at the açaí bowl.','chia','bowl'],
 chia:['signature-chia','A dark chia layer sits beneath a distinct pale layer, finished with granola and berries. Keep the layers separate for the first few spoonfuls to try each texture.','The regular chia jar has a single speckled base. Choose Signature for a more pronounced contrast between the two layers.','berry','bowl'],
 brownies:['brownies','The brownie jar holds cut squares of chocolate brownie, with a thin crackled top and a dense centre visible on each piece.','Choose brownies for a coffee break where people can take a piece. Chocolate Fudge Cake is the spoonable option if each guest gets a jar.','chocolate','dark'],
 'tiramisu-menu':['tiramisu','A fine dusting of cocoa covers the pale top. The side of the jar shows alternating bands of cream and cake, so a vertical scoop picks up each layer.','Try tiramisu if you want a cocoa finish with lighter layers underneath. For chocolate from top to bottom, compare it with fudge cake.','chocolate','carrot-cake']
};
export const products=Object.entries(profiles).map(([photo,[slug,copy,tip,...related]])=>{
 const variants=catalog.products.filter(p=>p[2]===photo);
 const group=groups.find(g=>g.types.includes(variants[0][0]));
 const name=photo==='bowl'?'Açaí Bowl':variants[0][1];
 return {name,group,slug,photo,copy,tip,related,variants,path:'/menu/'+group.slug+'/'+slug}
});
export const byPhoto=Object.fromEntries(products.map(p=>[p.photo,p]));
export const money=x=>'AED '+x.toFixed(2);
