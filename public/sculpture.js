// A continuous trefoil tube. The light rig stays in world space as it turns.
(()=>{
 const canvas=document.getElementById('knot'),hero=document.querySelector('.hero');
 const {sin,cos,PI}=Math;
 const curve=t=>[sin(t)+2*sin(2*t),cos(t)-2*cos(2*t),1.08*sin(3*t)];
 const unit=a=>a.map(v=>v/Math.hypot(...a));
 const cross=([a,b,c],[d,e,f])=>[b*f-c*e,c*d-a*f,a*e-b*d];
 const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0);
 const seg=360,sides=64,vertices=[],indices=[],ring=Array.from({length:54},(_,i)=>curve(i*PI/27));
 for(let i=0;i<=seg;i++){
  const t=i*2*PI/seg,p=curve(t);
  const tangent=unit([cos(t)+4*cos(2*t),-sin(t)+4*sin(2*t),3.24*cos(3*t)]);
  const axis=unit(cross(tangent,[0,0,1])),up=cross(tangent,axis);
  for(let j=0;j<=sides;j++){
   const a=j*2*PI/sides,n=axis.map((v,k)=>v*cos(a)+up[k]*sin(a));
   const pos=p.map((v,k)=>v+.72*n[k]);
   let shadow=0;
   for(const center of ring){
    const d=center.map((v,k)=>v-pos[k]),len=Math.hypot(...d);
    shadow+=Math.max(0,dot(n,d))/(len*len*len);
   }
   vertices.push(...pos,...n,1/(1+.43*shadow));
   if(i<seg&&j<sides){
    const k=i*(sides+1)+j,b=k+sides+1;
    indices.push(k,b,k+1,b,b+1,k+1);
   }
  }
 }
 const gl=canvas.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:true});
 if(!gl){
  const c=canvas.getContext('2d');
  if(!c)return;
  let id,theta=0,prev=0;
  function paint(){
   c.clearRect(0,0,840,840);
   c.save();c.translate(420,420);c.rotate(theta);
   const points=Array.from({length:550},(_,i)=>curve(i*PI/275)).sort((a,b)=>a[2]-b[2]);
   for(const [x,y,z] of points){
    const k=108/(1-z*.04),r=.72*k;
    const fill=c.createRadialGradient(x*k-r*.42,-y*k-r*.36,0,x*k,-y*k,r);
    for(const [stop,color] of [[0,'#ffffff'],[.11,'#8bdfff'],[.45,'#204eff'],[.75,'#001194'],[.94,'#081b5a'],[1,'#92dcff']])fill.addColorStop(stop,color);
    c.beginPath();c.arc(x*k,-y*k,r,0,2*PI);c.fillStyle=fill;c.fill();
   }
   c.restore();
  }
  function spin(now){
   if(document.body.classList.contains('stopped')||hero.getBoundingClientRect().bottom<0)return;
   if(now-prev>50){theta+=.012;paint();prev=now}
   id=requestAnimationFrame(spin);
  }
  function play(){cancelAnimationFrame(id);id=requestAnimationFrame(spin)}
  new IntersectionObserver(play).observe(hero);
  document.addEventListener('motionchange',play);paint();return;
 }
 const program=gl.createProgram();
 function attach(type,source){
  const shader=gl.createShader(type);
  gl.shaderSource(shader,source);gl.compileShader(shader);
  if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(shader));
  gl.attachShader(program,shader);
 }
 attach(gl.VERTEX_SHADER,`
 attribute vec3 pos,normal;
 attribute float shade;
 uniform vec3 angle;
 varying vec3 vN,vP;
 varying float ao;
 mat2 rot(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
 vec3 turn(vec3 p){
  p.xz=rot(angle.x)*p.xz;
  p.yz=rot(angle.y)*p.yz;
  p.xy=rot(angle.z)*p.xy;
  return p;
 }
 void main(){
  vP=turn(pos);vN=turn(normal);ao=shade;
  gl_Position=vec4(vP.xy/3.85,-vP.z*.12,1.-vP.z*.042);
 }`);
 attach(gl.FRAGMENT_SHADER,`
 precision highp float;
 varying vec3 vN,vP;
 varying float ao;
 float softbox(vec3 r,vec3 dir,vec3 side,vec2 size,float blur){
  vec3 n=normalize(dir),a=normalize(cross(n,side)),b=cross(n,a);
  vec2 uv=abs(vec2(dot(r,a),dot(r,b)))/max(.001,dot(r,n));
  return (1.-smoothstep(size.x-blur,size.x+blur,uv.x))*(1.-smoothstep(size.y-blur,size.y+blur,uv.y));
 }
 void main(){
  vec3 n=normalize(vN),v=normalize(vec3(0.,0.,23.8)-vP),r=reflect(-v,n);
  float f=pow(1.-max(0.,dot(n,v)),3.5);
  vec3 tint=mix(vec3(.019,.063,.67),vec3(.71,.92,1.),f);
  float y=r.y+.07*sin(r.x*6.+r.z*3.);
  vec3 env=mix(vec3(.035,.061,.16),vec3(.38,.72,1.1),smoothstep(-.01,.53,y));
  env+=vec3(.9,1.,1.2)*smoothstep(.04,.9,-y);
  env+=.8*exp(-abs(y+.24)*13.);
  vec3 d=normalize(r+vP*.056);
  float key=softbox(d,vec3(-.6,1.,.3),vec3(.2,0.,1.),vec2(.9,.42),.055);
  float bar=softbox(d,vec3(.8,.22,.75),vec3(0.,1.,-.3),vec2(.115,.93),.026);
  float rim=softbox(d,vec3(.25,.43,-1.),vec3(1.,.1,0.),vec2(.13,1.8),.032);
  float fill=softbox(d,vec3(-1.,-.55,-.25),vec3(.1,.95,.6),vec2(.2,.68),.06);
  vec3 color=tint*env;
  color+=vec3(.68,.86,1.)*(key*1.6+bar*.93+rim*1.85+fill*.55);
  color+=vec3(.05,.18,1.)*pow(max(0.,dot(d,normalize(vec3(-1.,.1,.6)))),6.);
  color*=ao*ao;
  color+=vec3(.11,.28,.38)*f;
  gl_FragColor=vec4(pow(max(color,vec3(0.)),vec3(.49)),1.);
 }`);
 gl.linkProgram(program);
 if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
 gl.useProgram(program);
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());
 gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(vertices),gl.STATIC_DRAW);
 for(const [name,count,offset] of [['pos',3,0],['normal',3,12],['shade',1,24]]){
  const a=gl.getAttribLocation(program,name);
  gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,count,gl.FLOAT,false,28,offset);
 }
 gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());
 gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(indices),gl.STATIC_DRAW);
 gl.enable(gl.DEPTH_TEST);
 const angle=gl.getUniformLocation(program,'angle');
 let px=0,py=0,x=0,y=0,t=0,prev=0,frame,visible=true;
 hero.addEventListener('pointermove',e=>{
  const b=hero.getBoundingClientRect();
  px=(e.clientX-b.left)/b.width-.5;py=(e.clientY-b.top)/b.height-.5;
 });
 hero.addEventListener('pointerleave',()=>{px=py=0});
 function render(){
  gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  gl.uniform3f(angle,.36*sin(t*.62)+x,.22*cos(t*.5)-y,t*.19+.25);
  gl.drawElements(gl.TRIANGLES,indices.length,gl.UNSIGNED_SHORT,0);
 }
 function tick(now){
  if(document.hidden||!visible||document.body.classList.contains('stopped'))return;
  frame=requestAnimationFrame(tick);
  if(now-prev<16)return;
  t+=Math.min(50,now-prev)*.001;prev=now;
  x+=(px-x)*.07;y+=(py-y)*.07;render();
 }
 function resume(){cancelAnimationFrame(frame);prev=performance.now();frame=requestAnimationFrame(tick)}
 new IntersectionObserver(([e])=>{visible=e.isIntersecting;resume()}).observe(hero);
 document.addEventListener('motionchange',resume);
 document.addEventListener('visibilitychange',resume);
 canvas.addEventListener('webglcontextlost',()=>canvas.classList.remove('ready'));
 render();canvas.classList.add('ready');resume();
})();
