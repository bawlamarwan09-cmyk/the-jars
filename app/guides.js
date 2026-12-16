export const guides=[
 {slug:'what-is-an-acai-bowl',title:'What is an açaí bowl?',photo:'bowl',intro:'An açaí bowl starts with a thick blend of purple açaí berries. You eat it with a spoon, usually with fruit or granola on top. At The Jars, it comes in a jar in two sizes.',items:['bowl','berry','chia'],sections:[
 ['What’s under the fruit?','The purple layer is the açaí base. The toppings sit above it, so you can change the texture of each bite. Try a spoonful of the base first, then fold in a little granola at a time if you like to keep it crunchy.'],
 ['Açaí or chia pudding?','Look at the base. Açaí has a smooth fruit texture. Chia pudding gets its distinctive texture from the tiny seeds. Both can have fruit and granola on top, so the topping alone won’t tell you which jar you’re looking at.'],
 ['Which size fits your order?','If you’re adding a bowl to lunch, start with 250 ml. For a larger portion, 350 ml gives you 40% more. For two people who each want their own toppings, two small bowls give you 500 ml in total. Check the two prices below before ordering.']
 ]},
 {slug:'dessert-table-ideas',title:'Three dessert table ideas for a small party',photo:'event',intro:'For a table of twelve, start with twelve jars if each guest is choosing one. The three menus below use the same headcount, so you can compare flavours and cost.',items:['cheese','passion','brownies'],sections:[
 ['A two-colour cheesecake table','Alternate six strawberry cheesecakes with six passion fruit cheesecakes. Arrange them in two rows of six with the labels facing out. The red and gold toppings make it easy for guests to see both options. Regular menu total for twelve is AED 426.'],
 ['A chocolate table with three textures','Set out four fudge cakes, four brownie jars and four double chocolate cookie jars. Put spoons beside the cake and small plates beside the cookies and brownies. Regular menu total is AED 398.'],
 ['A coffee break with a fruit option','Try four tiramisus, four carrot cakes and four strawberry cheesecakes. Set the fruit jars at one end and the cocoa-dusted jars at the other. Regular menu total is AED 398. These examples exclude delivery and are planning estimates. Confirm quantities, timing and the final quote with the team.']
 ]},
 {slug:'office-lunch-ideas',title:'Office lunch ideas for a team of six',photo:'group',intro:'Start with a choice of three salad jars. Ask each person for a first choice and a backup, then add an optional sweet course. Here’s how to turn the replies into a single order.',items:['chicken','salad','root-salad'],sections:[
 ['Give the team a simple choice','Offer Caesar for sliced chicken and greens, Garden for cucumber and tomato, or Root for a layered mix with grated carrot. If everyone wants to try the selection, two of each comes to AED 246 at regular menu prices.'],
 ['Work out the extras','For a coffee break after lunch, six brownie jars add AED 177. That brings the example to AED 423, or AED 70.50 per person before delivery. If people want different desserts, list them next to their salad choices.'],
 ['Make the handoff easy','Send the date, delivery area, office entrance, preferred time and quantities in one message. Ask the team to confirm any ingredient requirements before finalising. Label each jar with a name when it arrives and keep each dressing pouch with its salad.']
 ]}
];
export const guideFor=g=>guides[g.slug==='salad-jars'?2:g.slug==='dessert-jars'?1:0];
