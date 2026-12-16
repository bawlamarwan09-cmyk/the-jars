const fs=require('fs'),read=f=>fs.readFileSync(f,'utf8');
const code=read('app/setup.js').replace('export default ','');
const files=Object.fromEntries(fs.readdirSync('public').map(f=>[f,'data:image/webp;base64,'+fs.readFileSync('public/'+f).toString('base64')]));
const built=read('out/index.html');
const header=built.match(/<header[\s\S]*?<\/header>/)[0];
const footer=built.match(/<footer[\s\S]*?<\/footer>/)[0];
let html=(header+read('home.html')+footer).replaceAll('src="/wordmark.webp"','src="wordmark.webp"').replaceAll('href="/#','href="#').replaceAll('href="/"','href="#top"').replaceAll('href="/menu','href="https://the-jars.vercel.app/menu').replace(/src="([^"]+)"/g,(_,file)=>'src="'+files[file]+'"');
let js='const files='+JSON.stringify(files)+';'+code.replace(/(photo|img|\$\(\x27dialog img\x27\))\.src=([^;]+);/g,'$1.src=files[$2];')+';setup(THREE,gsap,'+JSON.stringify(require('./menu.cjs'))+');'+ "const burger=document.querySelector('.burger'),links=document.querySelector('#mobile-links');burger.onclick=()=>{links.hidden=!links.hidden;burger.setAttribute('aria-expanded',!links.hidden)};links.onclick=()=>{links.hidden=true;burger.setAttribute('aria-expanded',false)};" ;
const mod=fs.existsSync('vendor/three')?'vendor/':'node_modules/';
const scripts=[read(mod+'gsap/dist/gsap.min.js'),'const THREE={};(function(exports){'+read(mod+'three/build/three.cjs')+'})(THREE);',js];
fs.writeFileSync('The-Jars.html','<!doctype html><html lang="en"><meta charset=utf-8><meta name="viewport" content="width=device-width,initial-scale=1"><title>The Jars</title><style>'+read('app/style.css')+read('app/brand.css')+'</style><body>'+html+scripts.map(s=>'<script>'+s.replace(/<\/script/gi,'<\\/script')+'\n</script>').join('')+'</body></html>')
