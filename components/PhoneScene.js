'use client'
import {useEffect, useRef, useState} from 'react'
import * as THREE from 'three'
import {creators} from '../data/mockData'

const roundShape = (w,h,r) => {
  const s = new THREE.Shape()
  const x=-w/2,y=-h/2
  s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.quadraticCurveTo(x+w,y,x+w,y+r)
  s.lineTo(x+w,y+h-r);s.quadraticCurveTo(x+w,y+h,x+w-r,y+h)
  s.lineTo(x+r,y+h);s.quadraticCurveTo(x,y+h,x,y+h-r);s.lineTo(x,y+r);s.quadraticCurveTo(x,y,x+r,y)
  return s
}
function canvasScreen(type, photo) {
 const c=document.createElement('canvas'); c.width=540;c.height=1120
 const g=c.getContext('2d');g.textBaseline='middle'
 const txt=(t,x,y,size=28,color='#171b15',weight='600')=>{g.font=weight+' '+size+'px Arial';g.fillStyle=color;g.fillText(t,x,y)}
 const rr=(x,y,w,h,r,fill)=>{g.beginPath();g.roundRect(x,y,w,h,r);g.fillStyle=fill;g.fill()}
 const pic=(tile,x,y,w,h,r=0)=>{
   g.save();g.beginPath();g.roundRect(x,y,w,h,r);g.clip()
   const p=creators[tile];g.fillStyle=p.color;g.fillRect(x,y,w,h)
   if(photo?.complete && photo.naturalWidth){let sw=photo.naturalWidth/2,sh=photo.naturalHeight/3;let scale=Math.max(w/sw,h/sh),cw=w/scale,ch=h/scale;g.drawImage(photo,(tile%2)*sw+(sw-cw)/2,Math.floor(tile/2)*sh+(sh-ch)/2,cw,ch,x,y,w,h)}
   else {g.fillStyle='#fff';g.beginPath();g.arc(x+w/2,y+h*.38,w*.16,0,Math.PI*2);g.fill();g.beginPath();g.ellipse(x+w/2,y+h*.87,w*.4,h*.30,0,0,Math.PI*2);g.fill()}
   g.restore()
 }
 if(type==='brand'){
  g.fillStyle='#ff805e';g.fillRect(0,0,540,1120)
  txt('9:41',35,52,23,'#242720','700');txt('loop.',32,138,62,'#242720','900')
  // orbital motif 
  g.lineWidth=2.5;g.strokeStyle='rgba(255,255,255,.74)';for(let i=0;i<15;i++){g.save();g.translate(270,500);g.rotate(i*Math.PI/15);g.beginPath();g.ellipse(0,0,90,226,0,0,Math.PI*2);g.stroke();g.restore();}
  txt('Find your',54,487,66,'#20251b','900');txt('people.',54,557,72,'#20251b','900')
  for(let i=0;i<3;i++){pic(i,45+i*56,772,78,78,39)}
  txt('Make good things happen.',44,892,25,'#242720','700')
  rr(35,958,470,97,48,'#20251b');txt('Get into the loop',145,1009,28,'#fff','700')
 }else{
  g.fillStyle='#fcfcf6';g.fillRect(0,0,540,1120);txt('9:41',35,52,23);txt('loop.',35,128,58,'#20251b','900');txt('♡',470,128,45)
  txt('Your circle',32,204,30,'#20251b','800')
  for(let i=0;i<4;i++){rr(26+i*127,246,104,112,52,'#d6f77b');pic(i,32+i*127,252,92,92,46);txt(['Maya','Jordan','Jules','Leo'][i],38+i*127,383,23)}
  txt('Good to see you!',33,448,37,'#20251b','900')
  pic(2,20,486,500,430,35)
  rr(40,506,159,45,22,'#ffffff');txt('✦  For you',57,528,22)
  g.fillStyle='rgba(25,25,25,.60)';g.fillRect(20,827,500,64)
  txt('The little things ✷',42,859,29,'#fff','700')
  txt('♥',32,965,39,'#ef7259');txt('97',80,965,26);txt('◉',405,965,34);txt('↗',460,965,33)
  g.strokeStyle='#deded7';g.beginPath();g.moveTo(0,1013);g.lineTo(540,1013);g.stroke()
  txt('⌂',44,1064,46);txt('⌕',151,1064,44);rr(238,1033,64,64,20,'#c9f76a');txt('+',257,1065,45);txt('♡',361,1064,39);pic(0,455,1038,55,55,28)
 }
 const texture = new THREE.CanvasTexture(c); texture.colorSpace=THREE.SRGBColorSpace;texture.anisotropy=8
 return texture
}
export default function PhoneScene(){
 const mount=useRef(null); const [fallback,setFallback]=useState(false); const [fallbackScreens,setFallbackScreens]=useState([])
 useEffect(()=>{
  const root=mount.current;if(!root)return
  let renderer,frame,observer,disposed=false,meshes=[],textureList=[]
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const fallbackMode=()=>{
   setFallback(true)
   const photo=new Image();photo.src='/assets/creators.webp'
   const render=()=>{if(disposed)return;const textures=['brand','feed'].map(type=>canvasScreen(type,photo));setFallbackScreens(textures.map(t=>t.image.toDataURL()));textures.forEach(t=>t.dispose())}
   render();photo.onload=render
  }
  const testCanvas=document.createElement('canvas');const webgl=testCanvas.getContext('webgl2')
  if(!webgl){fallbackMode();return()=>{disposed=true}}
  webgl.getExtension('WEBGL_lose_context')?.loseContext()
  try{
   renderer=new THREE.WebGLRenderer({alpha:true,antialias:true});renderer.setPixelRatio(Math.min(window.devicePixelRatio,2));renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.setClearColor(0x000000,0);renderer.shadowMap.enabled=false
   root.appendChild(renderer.domElement)
   const scene=new THREE.Scene(), camera=new THREE.PerspectiveCamera(34,1,0.1,100)
   camera.position.set(0,0,12.6);camera.lookAt(0,0,0)
   scene.add(new THREE.HemisphereLight(0xffffff,0x637443,2.6))
   const key=new THREE.DirectionalLight(0xffffff,3.2);key.position.set(4,7,8);scene.add(key)
   const fill=new THREE.DirectionalLight(0xc6ebff,1.7);fill.position.set(-6,0,3);scene.add(fill)
   const side=new THREE.MeshStandardMaterial({color:0x35392d,metalness:.42,roughness:.29})
   const glass=new THREE.MeshStandardMaterial({color:0x0d100c,metalness:.24,roughness:.26})
   const photo=new Image();photo.src='/assets/creators.webp'
   const phones=[]
   function phone(type,x,y,z,rz,ry){
     const group=new THREE.Group();group.position.set(x,y,z);group.rotation.set(-.07,ry,rz)
     const w=2.15,h=4.42
     const body=new THREE.Mesh(new THREE.ExtrudeGeometry(roundShape(w,h,.29),{depth:.19,bevelEnabled:true,bevelSegments:4,steps:1,bevelSize:.045,bevelThickness:.045}),side);body.position.z=-.16;group.add(body)
     const front=new THREE.Mesh(new THREE.ShapeGeometry(roundShape(w-.09,h-.08,.25)),glass);front.position.z=.088;group.add(front)
     const shape=roundShape(w-.20,h-.19,.22),geometry=new THREE.ShapeGeometry(shape)
     const pos=geometry.attributes.position,uv=geometry.attributes.uv;for(let i=0;i<pos.count;i++)uv.setXY(i,(pos.getX(i)+(w-.20)/2)/(w-.20),(pos.getY(i)+(h-.19)/2)/(h-.19))
     const tex=canvasScreen(type,photo);textureList.push(tex)
     const mat=new THREE.MeshBasicMaterial({map:tex});const screen=new THREE.Mesh(geometry,mat);screen.position.z=.101;group.add(screen)
     const pill=new THREE.Mesh(new THREE.ShapeGeometry(roundShape(.54,.12,.06)),new THREE.MeshBasicMaterial({color:0x1c1f19}));pill.position.set(0,h/2-.25,.113);group.add(pill)
     const button=new THREE.Mesh(new THREE.BoxGeometry(.045,.38,.09),side);button.position.set(w/2+.035,.48,-.04);group.add(button)
     scene.add(group);phones.push({group,x,y,z,rz,ry,type,mat})
   }
   phone('brand',-1.13,-.04,.1,.53,-.23)
   phone('feed',1.16,.22,.50,-.16,.15)
   photo.onload=()=>{if(disposed)return;phones.forEach(p=>{p.mat.map.dispose();p.mat.map=canvasScreen(p.type,photo);textureList.push(p.mat.map);p.mat.needsUpdate=true})}
   let pointerX=0,pointerY=0;const move=e=>{const r=root.getBoundingClientRect();pointerX=(e.clientX-r.left)/r.width-.5;pointerY=(e.clientY-r.top)/r.height-.5};const leave=()=>{pointerX=0;pointerY=0}
   root.addEventListener('pointermove',move);root.addEventListener('pointerleave',leave)
   const resize=()=>{let w=root.clientWidth,h=root.clientHeight;if(!w||!h)return;renderer.setSize(w,h,false);camera.aspect=w/h;camera.position.z=Math.max(9.7,10.3/camera.aspect);camera.updateProjectionMatrix()};observer=new ResizeObserver(resize);observer.observe(root);resize()
   const clock=new THREE.Clock();const loop=()=>{if(disposed)return;let t=clock.getElapsedTime();phones.forEach((p,i)=>{p.group.position.y=p.y+(reduced?0:Math.sin(t*1.3+i*1.4)*.11);p.group.rotation.y+=(p.ry+(reduced?0:pointerX*.24)-p.group.rotation.y)*.07;p.group.rotation.x+=(-.07+(reduced?0:pointerY*.16)-p.group.rotation.x)*.07;});renderer.render(scene,camera);frame=requestAnimationFrame(loop)};loop()
   return ()=>{disposed=true;cancelAnimationFrame(frame);observer.disconnect();root.removeEventListener('pointermove',move);root.removeEventListener('pointerleave',leave);scene.traverse(o=>{o.geometry?.dispose();if(o.material)o.material.dispose()});textureList.forEach(t=>t.dispose());renderer.dispose();renderer.domElement.remove()}
  }catch(e){fallbackMode();renderer?.dispose()}
 },[])
 return <div ref={mount} className="phone-scene" aria-label="Interactive floating Loop app phone mockups">{fallback&&<div className="fallback-phones">{['orange','white'].map((color,i)=><div key={color} className={'mock-phone '+color}><div className="phone-screen" style={{backgroundImage:fallbackScreens[i]?'url('+fallbackScreens[i]+')':undefined}}><div className="phone-notch"/></div></div>)}</div>}</div>
}
