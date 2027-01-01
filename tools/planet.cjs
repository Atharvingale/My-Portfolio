// Offline texture for the orbital selector. Regenerate with node tools/planet.cjs
// and ImageMagick. No network, image inputs or browser animation loop.
const {execFileSync}=require("child_process");
const size=1280, pixels=Buffer.alloc(size*size*3);
let seed=87;
function random(){seed=(Math.imul(seed,1664525)+1013904223)>>>0; return seed/4294967296}
const values=Float32Array.from({length:65536},random);
const smooth=x=>x*x*(3-2*x);
const mix=(a,b,t)=>a+(b-a)*t;
function noise(x,y){
 const ix=Math.floor(x),iy=Math.floor(y),u=smooth(x-ix),v=smooth(y-iy);
 const p=(ix+iy*257)&65535;
 return mix(mix(values[p],values[(p+1)&65535],u),mix(values[(p+257)&65535],values[(p+258)&65535],u),v)
}
function terrain(x,y){
 let sum=0,amp=.42;
 for(let i=0;i<9;i++){
 sum+=amp*noise(x,y);
 const tx=x*1.71-y*1.1;
 y=x*1.1+y*1.71;
 x=tx; amp*=.59;
 }
 return sum;
}
const clip=x=>Math.max(0,Math.min(x,1));
const gauss=x=>Math.exp(-x*x);
for(let j=0;j<size;j++)for(let i=0;i<size;i++){
 const x=(i-size/2)/437,y=(j-size/2)/437,r=Math.hypot(x,y);
 const sun=Math.max(0,-.52*x-.854*y);
 const a=x+.52,b=y+.854;
 const flare=gauss(Math.hypot(a,b)*8)+.6*gauss(b*180)*gauss(a*1.85);
 let red=0,green=0,blue=0;
 if(r<=1){
 const z=Math.sqrt(1-r*r);
 const u=6.5*x+z*3.5,v=6.5*y-z*2;
 const elevation=terrain(u,v);
 const clouds=terrain(1.5*u+elevation*2,1.5*v+noise(u,v));
 const day=clip(sun*.95-z*.89);
 const ice=clip((clouds-.43)*4);
 const land=clip((elevation-.47)*9);
 const lit=(.12+.88*day)*(.22+land*.34+ice*.94)*(.9+random()*.2);
 const cities=land*gauss((elevation-.52)*29)*clip((noise(u*6,v*6)-.5)*3)*Math.pow(random(),9)*(1-day);
 red=5+lit*120+cities*305;
 green=7+lit*174+cities*190;
 blue=18+lit*246+cities*84;
 }
 const rim=(.11+sun*.9)*(1.4*gauss((r-1)*122)+.82*gauss((r-1)*22)+.28*gauss((r-1)*6));
 const violet=gauss((r-1)*15)*clip(x-y*.3)*.55;
 const n=(j*size+i)*3;
 pixels[n]=Math.min(255,red+rim*67+flare*345+violet*149);
 pixels[n+1]=Math.min(255,green+rim*159+flare*375+violet*39);
 pixels[n+2]=Math.min(255,blue+rim*258+flare*490+violet*240);
}
execFileSync("convert",["-size",size+"x"+size,"-depth","8","rgb:-","-quality","91","public/orbit.webp"],{input:pixels});
