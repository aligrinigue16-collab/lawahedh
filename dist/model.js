import {tr} from './language.js';
// Four separately movable solids. Object space has Y up. UVs index a 2x2 food texture.
const layers = [
  {height:.28, texture:1, top:0, lift:1.5, label:'Feuilletage', note:'Des feuilles très fines et dorées qui craquent sous la dent.'},
  {height:.47, texture:2, top:2, lift:.5, label:'Pistache', note:'Des éclats de pistache au cœur de la bouchée.'},
  {height:.53, texture:3, top:3, lift:-.5, label:'Fruits secs', note:'Une couche plus dense de fruits secs finement moulus.'},
  {height:.19, texture:1, top:1, lift:-1.5}
];
const $ = id=>document.getElementById(id);
const clamp = (v,a,b)=>Math.max(a,Math.min(b,v));
const radians = deg => deg*Math.PI/180;
let y = layers.reduce((sum,l)=>sum+l.height,0)/2;
for(const l of layers){l.y=y-l.height/2;y-=l.height}

export function pastryMesh() {
  const verts=[],indices=[];
  const noise=(x,y,z)=>Math.sin(42*x+32*y+5*z)*Math.cos(34*z-9*x)+.5*Math.sin(19*x+21*z+12*y);
  for(const [id,l] of layers.entries()){
    const half=[1,l.height/2,1];
    for(const [axis,a,b] of [[0,2,1],[1,0,2],[2,0,1]]) for(const sign of [-1,1]){
      const tile=axis===1?l.top:l.texture;
      const start=verts.length/10,cols=44,rows=axis===1?44:10;
      for(let j=0;j<=rows;j++) for(let i=0;i<=cols;i++){
        const u=i/cols,v=j/rows;
        const p=[0,0,0];
        p[axis]=sign*half[axis];
        p[a]=(2*u-1)*half[a];p[b]=(1-2*v)*half[b];
        // Project a cube onto a rounded box. Adjacent faces share edge coordinates.
        const radius=.073;
        const center=p.map((n,k)=>clamp(n,radius-half[k],half[k]-radius));
        const delta=p.map((n,k)=>n-center[k]);
        const length=Math.hypot(...delta);
        const normal=delta.map(n=>n/length);
        const ripple=noise(...p)*(id===1?.028:.013);
        const pt=center.map((n,k)=>n+normal[k]*(radius+ripple));
        pt[1]+=l.y+.012*Math.sin(p[0]*8+4*p[2]);
        const grain=axis===1?1:l.height*.58;
        verts.push(...pt,...normal,(tile%2+.012+.976*u)/2,
          (Math.floor(tile/2)+.5+(v-.5)*grain*.97)/2,l.lift,id);
        if(i&&j){
          const d=start+j*(cols+1)+i;
          indices.push(d-cols-2,d-cols-1,d,d-cols-2,d,d-1);
        }
      }
    }
  }
  return {verts:new Float32Array(verts),indices:new Uint16Array(indices)};
}
const vertex=`
attribute vec3 pos, norm;
attribute vec2 uv, layer;
uniform vec4 pose;
varying vec2 coord;
varying vec3 normal;
varying float lit;
void main(){
 float spread=pose.z;
 float a=pose.x+layer.x*spread*.055;
 float b=pose.y;
 mat3 rot=mat3(1.,0.,0.,0.,cos(b),sin(b),0.,-sin(b),cos(b))*
          mat3(cos(a),0.,-sin(a),0.,1.,0.,sin(a),0.,cos(a));
 vec3 point=rot*(pos+vec3(0.,layer.x*spread*.65,0.));
 float zoom=1.82+spread*.74;
 float w=1.-point.z*.068;
 gl_Position=vec4(point.xy/zoom,-point.z*.22,w);
 normal=rot*norm;
 coord=uv;
 lit=pose.w<0.||abs(layer.y-pose.w)<.1||(pose.w==0.&&layer.y>2.9)?1.:.55;
}`;
const fragment=`
precision mediump float;
uniform sampler2D atlas;
varying vec2 coord;
varying vec3 normal;
varying float lit;
void main(){
 vec3 albedo=texture2D(atlas,coord).rgb;
 vec3 n=normalize(normal);
 vec3 l=normalize(vec3(-.65,.92,.6));
 float shine=pow(max(0.,dot(n,normalize(l+vec3(0.,0.,1.)))),18.);
 float rim=pow(1.-abs(n.z),3.);
 vec3 rgb=albedo*(.54+.62*max(dot(n,l),0.))+vec3(1.,.81,.42)*(.18*shine+.21*rim);
 gl_FragColor=vec4(rgb*lit,1.);
}`;

function renderer(canvas,texture) {
  const gl=canvas.getContext('webgl',{alpha:true,antialias:true});
  if(!gl) return null;
  const prog=gl.createProgram();
  for(const [type,src] of [[gl.VERTEX_SHADER,vertex],[gl.FRAGMENT_SHADER,fragment]]){
    const shader=gl.createShader(type);
    gl.shaderSource(shader,src);gl.compileShader(shader);
    if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))return null;
    gl.attachShader(prog,shader);
  }
  gl.linkProgram(prog);
  if(!gl.getProgramParameter(prog,gl.LINK_STATUS))return null;
  gl.useProgram(prog);
  const {verts,indices}=pastryMesh();
  for(const [target,data] of [[gl.ARRAY_BUFFER,verts],[gl.ELEMENT_ARRAY_BUFFER,indices]]){
    gl.bindBuffer(target,gl.createBuffer());gl.bufferData(target,data,gl.STATIC_DRAW);
  }
  for(const [name,size,offset] of [['pos',3,0],['norm',3,3],['uv',2,6],['layer',2,8]]){
    const location=gl.getAttribLocation(prog,name);
    gl.enableVertexAttribArray(location);
    gl.vertexAttribPointer(location,size,gl.FLOAT,false,40,offset*4);
  }
  gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,texture);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
  for(const side of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,side,gl.CLAMP_TO_EDGE);
  gl.enable(gl.DEPTH_TEST);
  const pose=gl.getUniformLocation(prog,'pose');
  return (a,b,s,id)=>{
    gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
    gl.uniform4f(pose,radians(a),radians(b),s,id);
    gl.drawElements(gl.TRIANGLES,indices.length,gl.UNSIGNED_SHORT,0);
  };
}

// Retain the same drag and separation controls without GPU acceleration.
function cssModel(node){
  const blocks=layers.map(l=>{
    const block=document.createElement('div');
    block.className='slice';
    for(let f=0;f<6;f++){
      const face=document.createElement('div');
      const t=f===4?l.top:l.texture;
      face.style.backgroundPosition=(t%2*100)+'% '+(t>1?100:0)+'%';
      face.style.height=(f<4?l.height*50:100)+'%';
      if(f<4){
        face.style.backgroundSize="201% "+400/l.height+"%";
        face.style.backgroundPositionY=t>1?"78%":"22%";
      }
      face.style.transform=f<4?'rotateY('+f*90+'deg) translateZ(.5em)':
        'rotateX('+(f===4?90:-90)+'deg) translateZ('+l.height/4+'em)';
      block.append(face);
    }
    node.append(block);
    return block;
  });
  return (a,b,s,id)=>{
    node.style.transform='rotateX('+(-b)+'deg) rotateY('+a+'deg) scale3d('+Array(3).fill(1-s*.28).join(',')+')';
    blocks.forEach((block,i)=>{
      const l=layers[i];
      block.style.transform='translateY('+(-(l.y+l.lift*s*.65)/2)+'em)';
      [...block.children].forEach((f,k)=>{
        const light=k===4?1:k===5?.6:.77+.28*Math.cos(radians(a+k*90+35));
        f.style.filter='brightness('+light*(id<0||i===id||id===0&&i===3?1:.53)+')';
      });
    });
  };
}

export function setupModel(){
  const stage=$('turntable'),model=$('pastry'),slider=$('split');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let yaw=-33,pitch=22,spread=0,active=-1,drag,raf,draw;
  const texture=new Image();
  function load(){
    const canvas=document.createElement('canvas');
    canvas.width=canvas.height=Math.max(640,Math.min(1024,Math.ceil(stage.clientWidth*devicePixelRatio)));
    const gpu=renderer(canvas,texture);
    if(!gpu)return;
    model.hidden=true;
    stage.append(canvas);
    draw=gpu;paint();
    canvas.onwebglcontextlost=()=>{
      canvas.remove();model.hidden=false;draw=cssModelFallback;paint();
    };
  }
  const cssModelFallback=cssModel(model);
  draw=cssModelFallback;
  const labels=layers.slice(0,3).map((l,i)=>{
    const el=document.createElement('button');
    el.textContent=tr(l.label);
    el.onclick=()=>{highlight(active===i?-1:i);animate(1)};
    document.querySelector('.tasting').append(el);
    return el;
  });
  function highlight(id){
    active=id;
    labels.forEach((el,i)=>el.setAttribute('aria-pressed',i===id));
    $('tastingNote').textContent=tr(id<0?'Sélectionnez une couche pour découvrir sa texture.':layers[id].note);
  }
  function paint(){
    stage.setAttribute('aria-valuenow',(Math.round(yaw)%360+360)%360);
    slider.value=Math.round(100*spread);
    draw(yaw,pitch,spread,active);
  }
  function animate(target,intro=false){
    cancelAnimationFrame(raf);
    const time=performance.now(),from=spread,angle=yaw,tilt=pitch;
    function tick(now){
      const t=reduced.matches?1:clamp((now-time)/(intro?1500:640),0,1);
      const v=.5-.5*Math.cos(t*Math.PI);
      spread=from+v*(target-from);
      pitch=tilt+v*((target?18:24)-tilt);
      yaw=angle+v*(intro?92:24);
      paint();
      if(t<1)raf=requestAnimationFrame(tick);
    }
    tick(time);
  }
  slider.oninput=()=>{cancelAnimationFrame(raf);highlight(-1);spread=slider.value/100;pitch=24-spread*6;paint()};
  $('together').onclick=()=>{highlight(-1);animate(0)};
  $('apart').onclick=()=>{highlight(-1);animate(1)};
  stage.onpointerdown=e=>{
    cancelAnimationFrame(raf);
    stage.setPointerCapture(e.pointerId);
    drag={x:e.clientX,y:e.clientY,yaw,pitch};
  };
  stage.onpointermove=e=>{
    if(!drag)return;
    yaw=drag.yaw+(e.clientX-drag.x)*360/stage.clientWidth;
    pitch=clamp(drag.pitch+(e.clientY-drag.y)*.4,0,64);
    paint();
  };
  stage.onlostpointercapture=()=>{drag=null};
  stage.onkeydown=e=>{
    if(!e.key.startsWith('Arrow'))return;
    e.preventDefault();cancelAnimationFrame(raf);
    yaw+=e.key==='ArrowLeft'?-12:e.key==='ArrowRight'?12:0;
    pitch=clamp(pitch+(e.key==='ArrowUp'?5:e.key==='ArrowDown'?-5:0),0,64);
    paint();
  };
  return ()=>{
    if(!texture.src){texture.onload=load;texture.src='./assets/layers.webp'}
    yaw=-124;pitch=26;spread=0;highlight(-1);animate(1,true);
  };
}
