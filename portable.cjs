const fs=require('fs'),read=f=>fs.readFileSync(f,'utf8');
const code=read('app/setup.js').replace('export default ','');
const files=Object.fromEntries(fs.readdirSync('public').map(f=>[f,'data:image/webp;base64,'+fs.readFileSync('public/'+f).toString('base64')]));
let html=read('home.html').replace(/src="([^"]+)"/g,(_,file)=>'src="'+files[file]+'"');
let js='const files='+JSON.stringify(files)+';'+code.replace(/(photo|img|\$\(\x27dialog img\x27\))\.src=([^;]+);/g,'$1.src=files[$2];')+';setup(THREE,gsap)';
const mod=fs.existsSync('vendor/three')?'vendor/':'node_modules/';
const scripts=[read(mod+'gsap/dist/gsap.min.js'),'const THREE={};(function(exports){'+read(mod+'three/build/three.cjs')+'})(THREE);',js];
fs.writeFileSync('The-Jars.html','<!doctype html><html lang="en"><meta charset=utf-8><meta name="viewport" content="width=device-width,initial-scale=1"><title>The Jars</title><style>'+read('app/style.css')+'</style><body>'+html+scripts.map(s=>'<script>'+s.replace(/<\/script/gi,'<\\/script')+'\n</script>').join('')+'</body></html>')
