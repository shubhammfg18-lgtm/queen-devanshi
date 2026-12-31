var W=null,Tt=null,kl=null,Mi,$s,eu,_s,eh,p1,qdSetVol,qdSetMood,qdLevel;
(function(){
let ta=null,gt=null,vi=null,al=null,qdAna=null,Js=0,vn=!1,Xs=0,To=0;
const Ps=new Set;
let mj=.72,mM=0;
try{const q=localStorage.getItem("qd_music_vol");if(q!==null)mj=Math.max(0,Math.min(1,+q));const m=localStorage.getItem("qd_music_mood");if(m!==null)mM=Math.max(0,Math.min(2,+m))}catch{}
function u1(u,o,f){const r=u.sampleRate,d=Math.floor(r*o),g=u.createBuffer(2,d,r);for(let p=0;p<2;p++){const y=g.getChannelData(p);let M=0,S=0;for(let b=0;b<d;b++){const C=b/d,T=Math.random()*2-1;S=S*.86+T*.14,M=M*.68+S*.32;const pre=Math.min(1,b/(r*.012));y[b]=M*Math.pow(1-C,f)*pre*(p?.94:1)}}return g}
function qdInit(){
  if(!W){
    const u=window.AudioContext||window.webkitAudioContext;
    if(!u)return!1;
    W=new u;
    const sh=W.createBiquadFilter();sh.type="highshelf",sh.frequency.value=6200,sh.gain.value=-2.2;
    const o=W.createDynamicsCompressor();o.threshold.value=-14,o.knee.value=22,o.ratio.value=2,o.attack.value=.03,o.release.value=.35;
    const mf=W.createBiquadFilter();mf.type="lowpass",mf.frequency.value=11000,mf.Q.value=.5;
    Tt=W.createGain(),Tt.gain.value=mj*.62,Tt.connect(sh),sh.connect(mf),mf.connect(o),o.connect(W.destination);
    qdAna=W.createAnalyser(),qdAna.fftSize=256,qdAna.smoothingTimeConstant=.82,Tt.connect(qdAna);
    ta=W.createGain(),ta.gain.value=1e-4,ta.connect(Tt);
    gt=W.createGain(),gt.gain.value=1,gt.connect(ta);
    const f=W.createConvolver();f.buffer=u1(W,2.2,2.6);
    const lp=W.createBiquadFilter();lp.type="lowpass",lp.frequency.value=4200;
    const rr=W.createGain();rr.gain.value=.3;
    vi=W.createGain(),vi.gain.value=1,vi.connect(f),f.connect(lp),lp.connect(rr),rr.connect(ta);
    al=W.createGain(),al.gain.value=1;
    const d1=W.createDelay(1.5),d2=W.createDelay(1.5);d1.delayTime.value=.5921,d2.delayTime.value=.5921;
    const fb=W.createGain(),dp=W.createBiquadFilter();fb.gain.value=.18,dp.type="lowpass",dp.frequency.value=2100;
    al.connect(d1),d1.connect(dp),dp.connect(d2),d2.connect(fb),fb.connect(d1);
    const dr=W.createGain();dr.gain.value=.22;
    try{const pn=W.createStereoPanner();pn.pan.value=.42,d2.connect(pn),pn.connect(dr)}catch{}
    dr.connect(ta);
    const d=W.createBuffer(1,Math.floor(W.sampleRate*.45),W.sampleRate),g=d.getChannelData(0);
    for(let p=0;p<g.length;p++)g[p]=Math.random()*2-1;
    kl=d;
    const air=W.createBufferSource(),ab=W.createBuffer(2,W.sampleRate*4,W.sampleRate);
    for(let p=0;p<2;p++){const c=ab.getChannelData(p);let m=0;for(let i=0;i<c.length;i++){m=m*.985+(Math.random()*2-1)*.015;c[i]=m*.6}}
    air.buffer=ab,air.loop=!0;
    const af=W.createBiquadFilter();af.type="bandpass",af.frequency.value=420,af.Q.value=.55;
    const ag=W.createGain();ag.gain.value=.028;
    air.connect(af),af.connect(ag),ag.connect(ta),air.start();
  }
  return W.state==="suspended"&&W.resume(),!0;
}
const qdHz=u=>440*Math.pow(2,(u-69)/12);
function qdPan(u){if(!W)return null;try{const o=W.createStereoPanner();return o.pan.value=u,o}catch{return null}}
function rl(u,o){if(!W||!vi)return;const f=W.createGain();f.gain.value=o,u.connect(f),f.connect(vi)}
function dl(u,o){if(!W||!al)return;const f=W.createGain();f.gain.value=o,u.connect(f),f.connect(al)}
function c1(u,o,f,r){
  if(!W||!gt)return;
  const d=qdHz(u),g=W.createGain();
  g.gain.setValueAtTime(1e-4,o),g.gain.linearRampToValueAtTime(r,o+.75),g.gain.setValueAtTime(r,o+Math.max(.8,f-.4)),g.gain.exponentialRampToValueAtTime(1e-4,o+f+.8);
  const p=W.createBiquadFilter();p.type="lowpass";
  p.frequency.setValueAtTime(500,o),p.frequency.linearRampToValueAtTime(mM===1?1050:780,o+1.1),p.frequency.linearRampToValueAtTime(540,o+f+.7),p.Q.value=.35;
  g.connect(p);
  const pn=qdPan((Math.random()-.5)*.5);
  pn?(p.connect(pn),pn.connect(gt),rl(pn,.4),dl(pn,.05)):(p.connect(gt),rl(p,.4),dl(p,.05));
  const y=[["triangle",-5,.5],["triangle",5,.5],["sine",0,.85]];
  for(const[M,b,C]of y){const T=W.createOscillator();T.type=M,T.frequency.value=d,T.detune.value=b;const L=W.createGain();L.gain.value=C;T.connect(L),L.connect(g),T.start(o),T.stop(o+f+.95)}
}
function Fd(u,o,f,r){
  if(!W||!gt)return;
  const d=qdHz(u),g=W.createGain();
  g.gain.setValueAtTime(1e-4,o),g.gain.linearRampToValueAtTime(r,o+.035),g.gain.linearRampToValueAtTime(r*.82,o+f*.55),g.gain.exponentialRampToValueAtTime(1e-4,o+f+.12);
  const p=W.createBiquadFilter();p.type="lowpass",p.frequency.value=mM===2?220:300,g.connect(p),p.connect(gt),rl(p,.04);
  const y=W.createOscillator();y.type="sine",y.frequency.value=d,y.connect(g),y.start(o),y.stop(o+f+.18);
  const M=W.createOscillator();M.type="triangle",M.frequency.value=d;const b=W.createGain();b.gain.value=.28,M.connect(b),b.connect(g),M.start(o),M.stop(o+f+.18);
}
function Wd(u,o,f,r,d,g=0){
  if(!W||!gt)return;
  const p=qdHz(u),y=W.createGain();
  y.gain.setValueAtTime(1e-4,o),y.gain.linearRampToValueAtTime(r,o+.008),y.gain.exponentialRampToValueAtTime(Math.max(1e-4,r*.32),o+Math.min(.28,f*.45)),y.gain.exponentialRampToValueAtTime(1e-4,o+f);
  const pn=qdPan(g);
  pn?(y.connect(pn),pn.connect(gt),rl(pn,.36),dl(pn,.15)):(y.connect(gt),rl(y,.36),dl(y,.15));
  const C=[["sine",1,1,1],["sine",2,.22*d,.62],["triangle",3,.07*d,.36]];
  for(const[T,L,F,P]of C){const R=W.createOscillator();R.type=T,R.frequency.value=p*L;const ie=W.createGain();ie.gain.setValueAtTime(Math.max(1e-4,F),o),ie.gain.exponentialRampToValueAtTime(Math.max(1e-4,F*.02),o+f*P);R.connect(ie),ie.connect(y),R.start(o),R.stop(o+f+.05)}
}
function o1(u,o,f,r){
  if(!W||!gt)return;
  const d=qdHz(u),g=.95,p=W.createGain();
  p.gain.setValueAtTime(1e-4,o),p.gain.linearRampToValueAtTime(f,o+.012),p.gain.exponentialRampToValueAtTime(1e-4,o+g);
  const y=qdPan(r);
  y?(p.connect(y),y.connect(gt),rl(y,.6),dl(y,.32)):(p.connect(gt),rl(p,.6),dl(p,.32));
  for(const[M,b,C]of[[1,1,1],[2.005,.26,.66],[3.99,.09,.4]]){
    const T=W.createOscillator();T.type="sine",T.frequency.value=d*M;
    const L=W.createGain();L.gain.setValueAtTime(Math.max(1e-4,b),o),L.gain.exponentialRampToValueAtTime(Math.max(1e-4,b*.01),o+g*C);
    T.connect(L),L.connect(p),T.start(o),T.stop(o+g+.05);
  }
}
function rh(u,o,f,r){
  if(!W||!gt)return;
  const d=qdHz(u),g=W.createGain();
  g.gain.setValueAtTime(1e-4,o),g.gain.linearRampToValueAtTime(r,o+.18),g.gain.linearRampToValueAtTime(r*.8,o+f*.6),g.gain.exponentialRampToValueAtTime(1e-4,o+f+.5);
  const p=W.createBiquadFilter();p.type="lowpass",p.frequency.value=1600,p.Q.value=.6,g.connect(p);
  const pn=qdPan(-.22);
  pn?(p.connect(pn),pn.connect(gt),rl(pn,.5),dl(pn,.12)):(p.connect(gt),rl(p,.5),dl(p,.12));
  const T=W.createOscillator();T.type="sine",T.frequency.value=d;
  const vb=W.createOscillator();vb.type="sine",vb.frequency.value=4.6;
  const vg=W.createGain();vg.gain.value=3.2;vb.connect(vg),vg.connect(T.detune),vb.start(o),vb.stop(o+f+.55);
  const L=W.createGain();L.gain.value=1;T.connect(L),L.connect(g),T.start(o),T.stop(o+f+.55);
  const B=W.createOscillator();B.type="triangle",B.frequency.value=d;const BG=W.createGain();BG.gain.value=.14;B.connect(BG),BG.connect(g),B.start(o),B.stop(o+f+.55);
}
function r1(u,o){if(!W||!gt)return;const f=W.createOscillator();f.type="sine",f.frequency.setValueAtTime(96,u),f.frequency.exponentialRampToValueAtTime(44,u+.18);const r=W.createGain();r.gain.setValueAtTime(1e-4,u),r.gain.linearRampToValueAtTime(o,u+.012),r.gain.exponentialRampToValueAtTime(1e-4,u+.32);f.connect(r),r.connect(gt),rl(r,.03),f.start(u),f.stop(u+.36)}
function Id(u,o){if(!W||!gt||!kl)return;const f=W.createBufferSource();f.buffer=kl,f.playbackRate.value=1;const r=W.createBiquadFilter();r.type="bandpass",r.frequency.value=5600,r.Q.value=1.1;const d=W.createGain();d.gain.setValueAtTime(1e-4,u),d.gain.exponentialRampToValueAtTime(o,u+.008),d.gain.exponentialRampToValueAtTime(1e-4,u+.09);f.connect(r),r.connect(d),d.connect(gt),rl(d,.15),f.start(u,Math.random()*.25,.12)}
function br(u,o){if(!W||!gt||!kl)return;const f=W.createBufferSource();f.buffer=kl,f.playbackRate.value=1.15;const p=W.createBiquadFilter();p.type="bandpass",p.frequency.value=1900,p.Q.value=1.4;const g=W.createGain();g.gain.setValueAtTime(1e-4,u),g.gain.linearRampToValueAtTime(o,u+.006),g.gain.exponentialRampToValueAtTime(1e-4,u+.16);f.connect(p),p.connect(g),g.connect(gt),rl(g,.12),f.start(u,Math.random()*.2,.2)}
const f1=76,ma=60/f1,wh=3*ma;
const Pd=[
  {chord:[50,57,61,66],bass:38,arp:[62,66,69,73],counter:69,melody:[{beat:0,midi:78,dur:1.35,vel:.85},{beat:1.5,midi:81,dur:.6,vel:.72},{beat:2.3,midi:83,dur:.65,vel:.75}],sparkles:[]},
  {chord:[47,54,57,62],bass:35,arp:[59,62,66,69],counter:null,melody:[{beat:0,midi:81,dur:1.2,vel:.82},{beat:1.5,midi:78,dur:.7,vel:.7},{beat:2.35,midi:74,dur:.65,vel:.68}],sparkles:[]},
  {chord:[43,50,54,59],bass:43,arp:[59,62,66,71],counter:null,melody:[{beat:0,midi:79,dur:1.4,vel:.84},{beat:1.6,midi:83,dur:.6,vel:.76},{beat:2.3,midi:86,dur:.7,vel:.8}],sparkles:[{beat:2.3,midi:90,vel:.04,pan:.35}]},
  {chord:[45,52,55,62],bass:45,arp:[57,62,64,69],counter:73,melody:[{beat:0,midi:83,dur:1.5,vel:.8},{beat:1.75,midi:81,dur:1.1,vel:.74}],sparkles:[]},
  {chord:[42,50,57,61],bass:42,arp:[61,66,69,74],counter:null,melody:[{beat:0,midi:78,dur:1.35,vel:.86},{beat:1.5,midi:74,dur:.7,vel:.7},{beat:2.3,midi:78,dur:.65,vel:.76}],sparkles:[]},
  {chord:[42,49,52,57],bass:42,arp:[57,61,64,69],counter:null,melody:[{beat:0,midi:81,dur:1.7,vel:.84},{beat:2,midi:76,dur:.9,vel:.7}],sparkles:[{beat:1.5,midi:88,vel:.035,pan:-.3}]},
  {chord:[43,50,54,59],bass:43,arp:[59,62,66,71],counter:null,melody:[{beat:0,midi:79,dur:1.2,vel:.8},{beat:1.5,midi:78,dur:.65,vel:.72},{beat:2.3,midi:76,dur:.7,vel:.7}],sparkles:[]},
  {chord:[45,52,55,61],bass:45,arp:[57,61,64,67],counter:73,melody:[{beat:0,midi:76,dur:2.4,vel:.78}],sparkles:[{beat:2.25,midi:86,vel:.04,pan:.35}]},
  {chord:[47,54,57,61],bass:47,arp:[61,66,69,73],counter:null,melody:[{beat:0,midi:83,dur:1.35,vel:.86},{beat:1.5,midi:86,dur:.65,vel:.8},{beat:2.3,midi:85,dur:.65,vel:.76}],sparkles:[]},
  {chord:[42,49,52,57],bass:42,arp:[57,61,64,69],counter:null,melody:[{beat:0,midi:81,dur:1.5,vel:.82},{beat:1.75,midi:78,dur:1.1,vel:.72}],sparkles:[]},
  {chord:[43,50,54,59],bass:43,arp:[59,62,66,71],counter:null,melody:[{beat:0,midi:83,dur:1.3,vel:.85},{beat:1.5,midi:79,dur:.7,vel:.74},{beat:2.3,midi:78,dur:.7,vel:.72}],sparkles:[{beat:2.3,midi:91,vel:.04,pan:-.35}]},
  {chord:[42,50,57,62],bass:42,arp:[62,66,69,74],counter:74,melody:[{beat:0,midi:81,dur:2.1,vel:.86},{beat:2.3,midi:78,dur:.65,vel:.7}],sparkles:[]},
  {chord:[40,47,50,55],bass:40,arp:[55,59,62,67],counter:null,melody:[{beat:0,midi:79,dur:1.3,vel:.82},{beat:1.5,midi:83,dur:.7,vel:.76},{beat:2.3,midi:86,dur:.65,vel:.78}],sparkles:[]},
  {chord:[45,52,55,62],bass:45,arp:[57,62,64,69],counter:null,melody:[{beat:0,midi:85,dur:1.4,vel:.8},{beat:1.7,midi:83,dur:1.15,vel:.74}],sparkles:[]},
  {chord:[43,50,54,59],bass:43,arp:[59,62,66,71],counter:null,melody:[{beat:0,midi:81,dur:1.35,vel:.82},{beat:1.5,midi:78,dur:.65,vel:.7},{beat:2.3,midi:76,dur:.65,vel:.7}],sparkles:[{beat:2.3,midi:88,vel:.035,pan:.3}]},
  {chord:[45,52,55,61],bass:45,arp:[57,61,64,67],counter:73,melody:[{beat:0,midi:78,dur:2.5,vel:.78}],sparkles:[]}
];
const _d=[0,.5,1,1.5,2,2.5],m1=[0,1,2,3,2,1],m2=[0,2,1,3,2,0],m3=[3,2,1,0,1,2],d1=[-.3,.22,-.14,.3,-.22,.16];
const cl=()=>(Math.random()-.5)*.006,zl=u=>u*(.94+Math.random()*.12);
function h1(u,o){
  const i=u%Pd.length,f=Pd[i],cyc=Math.floor(u/Pd.length);
  const mode=mM===0?(cyc===0||cyc%4===2?2:1):mM;
  const drum=mode===1,hush=mode===2,breath=.88+.12*Math.sin(cyc*Math.PI/2);
  const V=x=>zl(x*breath*(hush?.84:1));
  for(const r of f.chord)c1(r,o+.005,wh*1.04,V(.055));
  if(!hush&&cyc%4===3)c1(f.chord[3]+12,o+.02,wh*.95,V(.016));
  Fd(f.bass,o+cl(),ma*1.4,V(.38));
  if(!hush)Fd(f.bass+7,o+ma*2+cl(),ma*.85,V(.16));
  const pat=(cyc+i)%3===0?m2:(cyc+i)%3===1?m1:m3;
  for(let r=0;r<_d.length;r++){
    if(hush&&r%2===1)continue;
    Wd(f.arp[pat[r]],o+_d[r]*ma+cl(),hush?1.15:.9,V(.2*(r%2===0?1:.8)),hush?.55:.75,d1[r]);
  }
  for(const r of f.melody)Wd(r.midi,o+r.beat*ma+cl(),r.dur*ma+.9,V(.38*r.vel),1,0);
  if(f.counter&&(hush||cyc%2===1))rh(f.counter,o+.02,wh*.85,V(.06));
  for(const r of f.sparkles)o1(r.midi,o+r.beat*ma+cl(),V(r.vel),r.pan);
  if(i%8===7&&cyc%2===0)o1(f.chord[3]+24,o+ma*2.4,V(.028),cyc%4?-.38:.38);
  if(drum){
    r1(o+cl(),V(.26)),r1(o+ma*2+cl(),V(.14));
    Id(o+ma+cl(),V(.1)),Id(o+ma*2+cl(),V(.08)),Id(o+ma*2.5+cl(),V(.05));
    br(o+ma+cl(),V(.04)),br(o+ma*2+cl(),V(.03));
  }else Id(o+ma*2+cl(),V(.03));
}
function $d(){if(!(!W||!vn))for(;Xs<W.currentTime+.7;)h1(To,Xs),To+=1,Xs+=wh}
function qdStart(u=!0){
  if(!qdInit()||vn||!W||!ta)return;
  vn=!0,Ps.forEach(r=>r(!0));
  const o=W,f=ta;
  f.gain.cancelScheduledValues(o.currentTime),f.gain.setValueAtTime(Math.max(1e-4,f.gain.value),o.currentTime),f.gain.linearRampToValueAtTime(1,o.currentTime+2.4),
  Xs=o.currentTime+.14,To=0,$d(),Js=window.setInterval($d,140);
}
function qdStop(){
  vn&&(vn=!1,Js&&(window.clearInterval(Js),Js=0),W&&ta&&(ta.gain.cancelScheduledValues(W.currentTime),ta.gain.setValueAtTime(Math.max(1e-4,ta.gain.value),W.currentTime),ta.gain.linearRampToValueAtTime(1e-4,W.currentTime+.9)),Ps.forEach(u=>u(!1)));
}
function qdSub(u){return Ps.add(u),u(vn),()=>{Ps.delete(u)}}
function qdSetVolFn(u){mj=Math.max(0,Math.min(1,u));try{localStorage.setItem("qd_music_vol",String(mj))}catch{}if(W&&Tt){Tt.gain.cancelScheduledValues(W.currentTime),Tt.gain.setTargetAtTime(mj*.62,W.currentTime,.08)}}
function qdSetMoodFn(u){mM=Math.max(0,Math.min(2,u));try{localStorage.setItem("qd_music_mood",String(mM))}catch{}return mM}
function qdLevelFn(){if(!qdAna||!vn)return 0;const b=new Uint8Array(qdAna.frequencyBinCount);qdAna.getByteFrequencyData(b);let z=0;for(let i=2;i<24;i++)z+=b[i];return Math.min(1,z/(22*165))}

$s=qdInit;eu=qdPan;Mi=qdHz;_s=qdStart;eh=qdStop;p1=qdSub;qdSetVol=qdSetVolFn;qdSetMood=qdSetMoodFn;qdLevel=qdLevelFn;
})();
