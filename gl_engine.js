function qdGL(){
  if(window.__qdGL)return window.__qdGL;
  window.__qdGL=!0;
  const cv=document.createElement("canvas");
  cv.setAttribute("aria-hidden","true");
  cv.style.cssText="position:fixed;inset:0;width:100%;height:100%;z-index:0;pointer-events:none";
  document.body.insertBefore(cv,document.body.firstChild);
  const gl=cv.getContext("webgl",{alpha:!0,antialias:!0,premultipliedAlpha:!1,powerPreference:"low-power"});
  if(!gl)return;
  const vsP=`precision mediump float;
attribute vec3 aPos;attribute float aSize;attribute float aPhase;attribute vec3 aColor;
uniform float uTime,uScroll,uAudio,uDpr,uAspect;uniform vec2 uMouse;varying vec3 vColor;varying float vAlpha;
void main(){vec3 p=aPos;p.y=mod(p.y+uTime*0.014+1.6,3.2)-1.6;p.x+=sin(uTime*0.22+aPhase*6.28)*0.035;p.z-=mod(uScroll*0.00045,2.8);if(p.z<0.12)p.z+=2.8;
float mx=uMouse.x*0.16,my=uMouse.y*0.1;float cy=cos(mx),sy=sin(mx),cx=cos(my),sx=sin(my);
p=vec3(cy*p.x+sy*p.z,p.y,-sy*p.x+cy*p.z);p=vec3(p.x,cx*p.y-sx*p.z,sx*p.y+cx*p.z);
float persp=1.0/(p.z+0.65);gl_Position=vec4(p.x*persp*1.5/uAspect,p.y*persp*1.5,0.0,1.0);
gl_PointSize=aSize*persp*uDpr*(1.0+uAudio*0.28);
float fade=clamp(1.25-p.z/3.0,0.12,1.0);float tw=0.6+0.4*sin(uTime*1.5+aPhase*6.28);
vAlpha=fade*tw*(0.5+uAudio*0.25);vColor=aColor;}`;
  const fsP=`precision mediump float;varying vec3 vColor;varying float vAlpha;
void main(){vec2 d=gl_PointCoord-0.5;float r=length(d);if(r>0.5)discard;float a=exp(-r*r*17.0)*vAlpha;gl_FragColor=vec4(vColor,a);}`;
  const vsC=`precision mediump float;
attribute vec3 aPos;attribute vec3 aNorm;
uniform float uTime,uAudio,uScroll,uAspect,uAlpha;uniform vec2 uMouse;varying vec3 vN;varying float vY,vFres,vAlpha;
void main(){float ay=uTime*0.32+uMouse.x*0.4;float ax=0.16+sin(uTime*0.42)*0.07-uMouse.y*0.2;
float cy=cos(ay),sy=sin(ay),cx=cos(ax),sx=sin(ax);vec3 p=aPos,n=aNorm;
p=vec3(cy*p.x+sy*p.z,p.y,-sy*p.x+cy*p.z);n=vec3(cy*n.x+sy*n.z,n.y,-sy*n.x+cy*n.z);
p=vec3(p.x,cx*p.y-sx*p.z,sx*p.y+cx*p.z);n=vec3(n.x,cx*n.y-sx*n.z,sx*n.y+cx*n.z);
p*=0.96+uAudio*0.07;p.y+=sin(uTime*0.75)*0.05+0.16-uScroll*0.001;
float persp=1.7/(2.9+p.z);gl_Position=vec4(p.x*persp/uAspect,p.y*persp+0.27,0.0,1.0);
vN=n;vY=aPos.y;vec3 vd=normalize(vec3(-p.x*0.2,-p.y*0.2,1.0));vFres=pow(1.0-abs(dot(n,vd)),2.0);vAlpha=uAlpha;}`;
  const fsC=`precision mediump float;varying vec3 vN;varying float vY,vFres,vAlpha;uniform float uAudio;
void main(){vec3 L1=normalize(vec3(0.5,0.8,0.9)),L2=normalize(vec3(-0.7,0.25,0.5));
float d=abs(dot(normalize(vN),L1))*0.75+abs(dot(normalize(vN),L2))*0.35;
vec3 gold=vec3(1.0,0.72,0.36),blush=vec3(1.0,0.56,0.68),violet=vec3(0.74,0.62,1.0);
float t=clamp((vY+0.42)/1.3,0.0,1.0);vec3 base=mix(gold,blush,t*0.55);
vec3 col=base*(0.68+0.72*d)+vec3(0.22,0.11,0.03)+mix(gold,violet,t)*vFres*(1.15+uAudio*0.6);
gl_FragColor=vec4(col,vAlpha*(0.34+0.58*vFres+0.22*d));}`;
  function sh(t,src){const o=gl.createShader(t);gl.shaderSource(o,src);gl.compileShader(o);return gl.getShaderParameter(o,gl.COMPILE_STATUS)?o:(console.warn(gl.getShaderInfoLog(o)),null)}
  function pr(a,b){const p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,a));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,b));gl.linkProgram(p);return gl.getProgramParameter(p,gl.LINK_STATUS)?p:null}
  const pP=pr(vsP,fsP),pC=pr(vsC,fsC);
  if(!pP||!pC)return;
  const N=420,pos=new Float32Array(N*3),sz=new Float32Array(N),ph=new Float32Array(N),col=new Float32Array(N*3);
  const pal=[[1,.78,.45],[1,.6,.7],[.78,.66,1],[1,.95,.85],[.7,.85,1]];
  for(let i=0;i<N;i++){
    pos[i*3]=(Math.random()-.5)*4.4;pos[i*3+1]=(Math.random()-.5)*3.2;pos[i*3+2]=.12+Math.random()*2.8;
    sz[i]=2+Math.random()*4.5;ph[i]=Math.random();const c=pal[i%pal.length];
    col[i*3]=c[0];col[i*3+1]=c[1];col[i*3+2]=c[2];
  }
  const bufPos=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,bufPos);gl.bufferData(gl.ARRAY_BUFFER,pos,gl.STATIC_DRAW);
  const bufSz=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,bufSz);gl.bufferData(gl.ARRAY_BUFFER,sz,gl.STATIC_DRAW);
  const bufPh=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,bufPh);gl.bufferData(gl.ARRAY_BUFFER,ph,gl.STATIC_DRAW);
  const bufCol=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,bufCol);gl.bufferData(gl.ARRAY_BUFFER,col,gl.STATIC_DRAW);
  const P=[],NM=[];
  const tri=(a,b,c)=>{const ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],vx=c[0]-a[0],vy=c[1]-a[1],vz=c[2]-a[2];
    let nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;const l=Math.hypot(nx,ny,nz)||1;nx/=l;ny/=l;nz/=l;
    for(const p of[a,b,c]){P.push(p[0],p[1],p[2]);NM.push(nx,ny,nz)}};
  const seg=36,r=.92,y0=-.42,y1=-.16;
  for(let i=0;i<seg;i++){const a=i/seg*Math.PI*2,b=(i+1)/seg*Math.PI*2;
    const A=[Math.cos(a)*r,y0,Math.sin(a)*r],B=[Math.cos(b)*r,y0,Math.sin(b)*r],C=[Math.cos(b)*r,y1,Math.sin(b)*r],D=[Math.cos(a)*r,y1,Math.sin(a)*r];
    tri(A,B,C);tri(A,C,D);
    const A2=[Math.cos(a)*(r+.05),y1,Math.sin(a)*(r+.05)],B2=[Math.cos(b)*(r+.05),y1,Math.sin(b)*(r+.05)];
    tri(D,C,B2);tri(D,B2,A2);
  }
  for(let k=0;k<5;k++){
    const ang=k/5*Math.PI*2+.3,cx=Math.cos(ang)*r,cz=Math.sin(ang)*r,h=k%2?.78:.62,w=.26;
    const base=[];for(let q=0;q<4;q++){const t=q/4*Math.PI*2+Math.PI/4;base.push([cx+Math.cos(t)*w,y1-.01,cz+Math.sin(t)*w])}
    const tip=[cx*1.04,y1+h,cz*1.04];
    for(let q=0;q<4;q++)tri(base[q],base[(q+1)%4],tip);
    const s=.075,up=[tip[0],tip[1]+s,tip[2]],dn=[tip[0],tip[1]-s,tip[2]];
    const rg=[[tip[0]+s,tip[1],tip[2]],[tip[0],tip[1],tip[2]+s],[tip[0]-s,tip[1],tip[2]],[tip[0],tip[1],tip[2]-s]];
    for(let q=0;q<4;q++){tri(rg[q],rg[(q+1)%4],up);tri(rg[(q+1)%4],rg[q],dn)}
  }
  const bCP=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,bCP);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(P),gl.STATIC_DRAW);
  const bCN=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,bCN);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(NM),gl.STATIC_DRAW);
  const CCOUNT=P.length/3;
  const loc=(p,n)=>gl.getUniformLocation(p,n),att=(p,n)=>gl.getAttribLocation(p,n);
  const uP={time:loc(pP,"uTime"),scroll:loc(pP,"uScroll"),audio:loc(pP,"uAudio"),dpr:loc(pP,"uDpr"),aspect:loc(pP,"uAspect"),mouse:loc(pP,"uMouse")};
  const uC={time:loc(pC,"uTime"),audio:loc(pC,"uAudio"),scroll:loc(pC,"uScroll"),aspect:loc(pC,"uAspect"),alpha:loc(pC,"uAlpha"),mouse:loc(pC,"uMouse")};
  let W=0,H=0,dpr=1,raf=0,t0=performance.now(),mx=0,my=0,tmx=0,tmy=0;
  const reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const resize=()=>{dpr=Math.min(window.devicePixelRatio||1,1.5);W=cv.clientWidth;H=cv.clientHeight;
    cv.width=Math.max(1,Math.floor(W*dpr));cv.height=Math.max(1,Math.floor(H*dpr));gl.viewport(0,0,cv.width,cv.height)};
  resize();
  window.addEventListener("resize",resize,{passive:true});
  window.addEventListener("pointermove",e=>{tmx=(e.clientX/Math.max(1,W)-.5)*2;tmy=(e.clientY/Math.max(1,H)-.5)*2},{passive:true});
  gl.enable(gl.BLEND);gl.disable(gl.DEPTH_TEST);gl.disable(gl.CULL_FACE);
  const frame=now=>{
    raf=0;if(document.hidden)return;
    const t=reduce?0:(now-t0)/1000;
    mx+=(tmx-mx)*.05;my+=(tmy-my)*.05;
    const sc=window.scrollY||0,aud=(typeof qdLevel==="function"?qdLevel():0),aspect=Math.max(.4,W/Math.max(1,H));
    gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);
    gl.blendFunc(gl.SRC_ALPHA,gl.ONE);
    gl.useProgram(pP);
    gl.uniform1f(uP.time,t);gl.uniform1f(uP.scroll,sc);gl.uniform1f(uP.audio,aud);gl.uniform1f(uP.dpr,dpr);gl.uniform1f(uP.aspect,aspect);gl.uniform2f(uP.mouse,mx,my);
    gl.bindBuffer(gl.ARRAY_BUFFER,bufPos);gl.enableVertexAttribArray(att(pP,"aPos"));gl.vertexAttribPointer(att(pP,"aPos"),3,gl.FLOAT,!1,0,0);
    gl.bindBuffer(gl.ARRAY_BUFFER,bufSz);gl.enableVertexAttribArray(att(pP,"aSize"));gl.vertexAttribPointer(att(pP,"aSize"),1,gl.FLOAT,!1,0,0);
    gl.bindBuffer(gl.ARRAY_BUFFER,bufPh);gl.enableVertexAttribArray(att(pP,"aPhase"));gl.vertexAttribPointer(att(pP,"aPhase"),1,gl.FLOAT,!1,0,0);
    gl.bindBuffer(gl.ARRAY_BUFFER,bufCol);gl.enableVertexAttribArray(att(pP,"aColor"));gl.vertexAttribPointer(att(pP,"aColor"),3,gl.FLOAT,!1,0,0);
    gl.drawArrays(gl.POINTS,0,N);
    const ca=Math.max(0,Math.min(1,1-sc/850))*.72;
    if(ca>.01){
      gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
      gl.useProgram(pC);
      gl.uniform1f(uC.time,t);gl.uniform1f(uC.audio,aud);gl.uniform1f(uC.scroll,sc);gl.uniform1f(uC.aspect,aspect);gl.uniform1f(uC.alpha,ca);gl.uniform2f(uC.mouse,mx,my);
      gl.bindBuffer(gl.ARRAY_BUFFER,bCP);gl.enableVertexAttribArray(att(pC,"aPos"));gl.vertexAttribPointer(att(pC,"aPos"),3,gl.FLOAT,!1,0,0);
      gl.bindBuffer(gl.ARRAY_BUFFER,bCN);gl.enableVertexAttribArray(att(pC,"aNorm"));gl.vertexAttribPointer(att(pC,"aNorm"),3,gl.FLOAT,!1,0,0);
      gl.drawArrays(gl.TRIANGLES,0,CCOUNT);
    }
    if(!reduce&&!document.hidden)raf=requestAnimationFrame(frame);
  };
  document.addEventListener("visibilitychange",()=>{if(!document.hidden&&!raf&&!reduce)raf=requestAnimationFrame(frame)});
  raf=requestAnimationFrame(frame);
}

