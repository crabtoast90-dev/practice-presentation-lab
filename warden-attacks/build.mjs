// node build.mjs: makes warden-attacks.html, one self-contained file with the table of times readable at the top
import {build} from 'esbuild';import fs from 'fs';
const clock=fs.readFileSync('src/clock.js','utf8');
const r=await build({entryPoints:['src/main.js'],bundle:true,minify:true,write:false,format:'iife',plugins:[{name:'clock',setup(b){b.onLoad({filter:/clock\.js$/},()=>({contents:''}))}}]});
const app=`requestAnimationFrame(()=>setTimeout(()=>{${r.outputFiles[0].text.replace(/<\/script/g,'<\\/script')}},30))`;
fs.writeFileSync('warden-attacks.html',fs.readFileSync('src/shell.html','utf8').replace('/*CLOCK*/',()=>clock.trim()).replace('/*APP*/',()=>app));console.log((fs.statSync('warden-attacks.html').size/1024|0)+' KB');
