{
// Counts from BhashaBench V1, tables 5 and 6. Order: legal, finance, agriculture, Ayurveda.
const DOM=['Legal','Finance','Agriculture','Ayurveda'], HEX=['#ffffff','#ffd447','#6fe8a8','#ff9384'];
const LANG=[[17047,7318],[13451,5982],[12648,2757],[9348,5615]];
const DIFF=[[13913,9405,1047],[7111,9348,2974],[6754,6941,1710],[7944,6314,705]];
const N=74166, dom=new Uint8Array(N), lang=new Uint8Array(N), diff=new Uint8Array(N);
let n=0;
LANG.forEach((l,d)=>{
  const total=l[0]+l[1], ds=[];
  DIFF[d].forEach((c,k)=>{for(let i=0;i<c;i++)ds.push(k)});
  for(let i=total-1;i>0;i--){const j=Math.random()*(i+1)|0;[ds[i],ds[j]]=[ds[j],ds[i]]}
  for(let i=0;i<total;i++,n++){dom[n]=d;lang[n]=i<l[0]?0:1;diff[n]=ds[i]}
});
const fmt=x=>x.toLocaleString('en-US');
const stage=document.getElementById('stage'), cv=document.getElementById('dots'), ctx=cv.getContext('2d');
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const fx=new Float32Array(N),fy=new Float32Array(N),tx=new Float32Array(N),ty=new Float32Array(N),x=new Float32Array(N),y=new Float32Array(N),lag=new Float32Array(N).map(()=>Math.random()*.35);
const rgb=HEX.map(h=>{const v=parseInt(h.slice(1),16);return(0xff000000|(v&255)<<16|(v&0xff00)|v>>16)>>>0});
let W=0,H=0,R=1,img,px,dot=1,view='lang',raf=0,t0=0,busy=false,mx=-1e4,my=-1e4;

// Every region is painted as a mask; its questions are then spread evenly over the mask's pixels.
function mask(paint){
  const c=document.createElement('canvas');c.width=W;c.height=H;
  const g=c.getContext('2d',{willReadFrequently:true});g.fillStyle='#000';paint(g);
  const a=g.getImageData(0,0,W,H).data,out=[];
  for(let i=3,p=0;i<a.length;i+=4,p++)if(a[i]>127)out.push(p);
  return out;
}
function place(ids,cells){
  const m=ids.length,L=cells.length;
  for(let i=0;i<m;i++){const c=cells[Math.min(L-1,(i+Math.random())*L/m|0)];tx[ids[i]]=c%W;ty[ids[i]]=c/W|0}
}
const pick=f=>{const o=[];for(let i=0;i<N;i++)if(f(i))o.push(i);return o};
function layout(){
  const labels=[],pad=52*R;let area=0;
  if(view==='lang'){
    const F=['"Anek Latin"','"Anek Devanagari"'],T=['A','अ'],cnt=[52494,21672];
    const g=ctx,box=T.map((t,k)=>{g.font=`700 200px ${F[k]},sans-serif`;const m=g.measureText(t);
      const w=m.actualBoundingBoxLeft+m.actualBoundingBoxRight,h=m.actualBoundingBoxAscent+m.actualBoundingBoxDescent;
      const c=document.createElement('canvas');c.width=Math.ceil(w);c.height=Math.ceil(h);const q=c.getContext('2d');q.font=g.font;q.fillText(t,m.actualBoundingBoxLeft,m.actualBoundingBoxAscent);
      const d=q.getImageData(0,0,c.width,c.height).data;let a=0;for(let i=3;i<d.length;i+=4)if(d[i]>127)a++;
      return{w,h,a,l:m.actualBoundingBoxLeft,u:m.actualBoundingBoxAscent}});
    // Letter areas follow the question counts, so both letters have the same dot density.
    const s2=Math.sqrt(cnt[1]/cnt[0]*box[0].a/box[1].a),gap=.05*W;
    const s=Math.min((W-gap-8)/(box[0].w+box[1].w*s2),(H-pad-4)/Math.max(box[0].h,box[1].h*s2));
    const wide=s*(box[0].w+box[1].w*s2)+gap;let left=(W-wide)/2;const base=(H-pad+s*box[0].h)/2;
    box.forEach((b,k)=>{const z=k?s*s2:s,x0=left;
      const m=mask(g=>{g.font=`700 ${200*z}px ${F[k]},sans-serif`;g.fillText(T[k],x0+b.l*z,base-(b.h-b.u)*z)});
      place(pick(i=>lang[i]===k),m);area+=m.length;
      labels.push([x0+b.w*z/2,base+10*R,fmt(cnt[k]),k?'Hindi':'English']);left+=b.w*z+gap});
  }else if(view==='dom'){
    const cnt=LANG.map(l=>l[0]+l[1]),r=Math.min(W/4.3,(H/2-pad)/2)/Math.sqrt(cnt[0]);
    cnt.forEach((c,d)=>{const rad=r*Math.sqrt(c),cx=W*(d%2?.75:.25),bot=H*(d<2?.5:1)-pad;
      const m=mask(g=>{g.beginPath();g.arc(cx,bot-rad,rad,0,7);g.fill()});
      place(pick(i=>dom[i]===d),m);area+=m.length;labels.push([cx,bot+6*R,fmt(c),DOM[d]])});
  }else{
    const cnt=[0,1,2].map(k=>DIFF.reduce((s,d)=>s+d[k],0)),w=W*.27,top=H-pad-6;
    cnt.forEach((c,k)=>{const h=top*c/cnt[0],cx=W*(k*2+1)/6;
      const m=mask(g=>g.fillRect(cx-w/2,H-pad-h,w,h));
      place(pick(i=>diff[i]===k),m);area+=m.length;labels.push([cx,H-pad+8*R,fmt(c),['Easy','Medium','Hard'][k]])});
  }
  dot=Math.max(1,Math.round(Math.sqrt(area/N)*.62));
  stage.querySelectorAll('span').forEach(e=>e.remove());
  labels.forEach(([lx,ly,a,b])=>{const e=document.createElement('span'),s=document.createElement('b');s.textContent=a;e.append(s,b);e.style.left=lx/R+'px';e.style.top=ly/R+'px';stage.append(e)});
}
function frame(now){
  raf=0;const t=calm?2:(now-t0)/1100;px.fill(0);const rad=70*R;
  for(let i=0;i<N;i++){
    let k=(t-lag[i])/.65;k=k<0?0:k>1?1:k;k=k*k*(3-2*k);
    let a=x[i]=fx[i]+(tx[i]-fx[i])*k,b=y[i]=fy[i]+(ty[i]-fy[i])*k;
    const dx=a-mx,dy=b-my,q=dx*dx+dy*dy;
    if(q<rad*rad){const d=Math.sqrt(q)||1,f=(rad-d)/d*.6;a+=dx*f;b+=dy*f}
    const c=rgb[dom[i]];a|=0;b|=0;
    for(let v=0;v<dot;v++)for(let u=0;u<dot;u++){const X=a+u,Y=b+v;if(X>=0&&X<W&&Y>=0&&Y<H)px[Y*W+X]=c}
  }
  ctx.putImageData(img,0,0);busy=t<1.05;if(busy)raf=requestAnimationFrame(frame);
}
const kick=()=>{if(!raf)raf=requestAnimationFrame(frame)};
function go(jump){
  fx.set(x);fy.set(y);layout();if(jump){fx.set(tx);fy.set(ty)}
  t0=performance.now();kick();
}
function size(){
  const w=stage.clientWidth,h=stage.clientHeight,r=Math.min(devicePixelRatio||1,w<600?3:2),nw=Math.round(w*r),nh=Math.round(h*r);
  if(!nw||!nh||(nw===W&&nh===H))return;
  R=r;W=nw;H=nh;cv.width=W;cv.height=H;img=ctx.createImageData(W,H);px=new Uint32Array(img.data.buffer);go(true);
}
document.querySelectorAll('.hero [data-v]').forEach(b=>b.onclick=()=>{
  view=b.dataset.v;document.querySelectorAll('.hero [data-v]').forEach(o=>o.setAttribute('aria-pressed',o===b));go(false)});
if(!calm&&matchMedia('(hover:hover)').matches){
  stage.addEventListener('pointermove',e=>{const r=cv.getBoundingClientRect();mx=(e.clientX-r.left)*R;my=(e.clientY-r.top)*R;kick()});
  stage.addEventListener('pointerleave',()=>{mx=my=-1e4;kick()});
}
const start=()=>{size();const watch=new ResizeObserver(size);watch.observe(stage)};
Promise.race([Promise.all([document.fonts.load('700 200px "Anek Latin"','A'),document.fonts.load('700 200px "Anek Devanagari"','अ')]),new Promise(r=>setTimeout(r,2500))]).then(start,start);

// Table 1: [English, Hindi] for legal, finance, agriculture, Ayurveda.
const SCORES={
 'DeepSeek-V3':[[67.78,46.78],[63.46,57.04],[62.93,45.01],[51.38,37.03]],
 'GPT-4o':[[78.83,71.02],[57.27,49.82],[75.31,65.18],[62.75,54.73]],
 'Qwen3-235B':[[80.15,68.60],[63.72,56.27],[74.57,64.13],[60.25,54.78]],
 'gpt-oss-120b':[[70.72,62.94],[74.11,64.16],[71.40,60.25],[55.62,48.05]],
 'Gemma 2 27B':[[64.91,51.83],[47.79,41.24],[59.84,50.38],[50.70,42.26]],
 'Param-1 2.9B':[[36.15,32.89],[32.24,29.56],[33.10,27.97],[41.12,38.04]]};
const chart=document.getElementById('chart'),models=document.getElementById('models');
chart.innerHTML=DOM.map(d=>`<div class="row"><h3>${d}</h3><div>${['English','Hindi'].map((l,k)=>`<div class="bar${k?' hi':''}"><span>${l}</span><div class="track"><i></i><b></b></div></div>`).join('')}</div></div>`).join('');
const show=m=>{const bars=chart.querySelectorAll('.track');SCORES[m].flat().forEach((v,i)=>{bars[i].firstChild.style.width=v+'%';bars[i].lastChild.textContent=v.toFixed(1)});
  models.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.textContent===m))};
models.innerHTML=Object.keys(SCORES).map(m=>`<button type="button">${m}</button>`).join('');
models.onclick=e=>{if(e.target.tagName==='BUTTON')show(e.target.textContent)};
show('DeepSeek-V3');
}
