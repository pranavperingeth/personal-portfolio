import {travel} from './Journey'
import {search} from './search'
import {useEffect,useRef} from 'react'
import {Canvas,useFrame} from '@react-three/fiber'
import {Stars} from '@react-three/drei/core/Stars'
import {PerspectiveCamera,Vector3} from 'three'
const colors=['#ffb21c','#2fd4b5','#b09aff','#ffb21c','#49dfd3','#918eff']
const names=['Home','About','Projects','Playground','Contact']
const anchors=[[0,0,0],[-.51,.54,.12],[.59,.32,.24],[-.46,-.51,.26],[.46,-.63,-.1],[.13,.81,-.1],[-.87,-.07,-.2],[.87,-.16,-.16],[-.08,-.86,-.25]]
function scene(canvas:HTMLCanvasElement){
 const ctx=canvas.getContext('2d')!,camera=new PerspectiveCamera(45,1,.01,100)
 let seed=134
 const rand=()=> (seed=seed*16807%2147483647)/2147483647
 const points=Array.from({length:68},(_,i)=>{
 let a=rand()*6.28,r=.35+rand()*.8
 let [x,y,z]=anchors[i]||[Math.cos(a)*r,Math.sin(a)*r,rand()-.55]
 return {base:new Vector3(x,y,z),pos:new Vector3(),offset:new Vector3(),vel:new Vector3(),x:0,y:0,r:i===0?36:i<5?17:i<9?6:1+rand()**3*5,c:colors[i<5?i:rand()<.78?5:Math.floor(rand()*5)]}
 })
 const edges:number[][]=[]
 points.forEach((p,i)=>{
 const near=points.map((q,j)=>({j,d:p.base.distanceTo(q.base)})).filter(n=>n.j!==i).sort((a,b)=>a.d-b.d)
 for(const {j} of near.slice(0,i<5?8:4))if(!edges.some(e=>e[0]===j&&e[1]===i))edges.push([i,j])
 })
 for(let i=1;i<=8;i++)edges.push([0,i],[i,[0,5,7,6,8,2,1,4,3][i]])
 const dust=Array.from({length:innerWidth<=800?370:1400},()=>[rand(),rand(),rand(),rand()])
 let w=0,h=0,s=1,cx=0,cy=0,mx=0,my=0,hover=-1,drag=-1,dx=0,dy=0,moved=false,frame=0
 const mobile=()=>innerWidth<=800
 function resize(){
 w=innerWidth;h=innerHeight
 const dpr=Math.min(devicePixelRatio,mobile()?1.5:2)
 canvas.width=w*dpr;canvas.height=h*dpr;ctx.scale(dpr,dpr)
 s=mobile()?Math.min(w*.408,Math.max(130,(Math.max(780,h)-480)*.46)):Math.min(w*.226,h*.377)
 cx=w*(mobile()?.5:.728);cy=mobile()?(Math.max(780,h)+Math.min(370,w*.32+237))/2: h*.485
 }
 resize()
 function hit(x:number,y:number){
 return points.findIndex((p,i)=>Math.hypot(x-p.x,y-p.y)<Math.max(9,p.r*s/300+6)||(i>0&&i<5&&Math.abs(x-p.x)<42&&Math.abs(y-p.y-p.r*s/300-17)<14))
 }
 function move(e:PointerEvent){
 mx=e.clientX/w-.5;my=e.clientY/h-.5;hover=hit(e.clientX,e.clientY)
 if(travel.step>.18)hover=-1;canvas.style.cursor=drag>=0?'grabbing':hover>=0?'grab':'default'
 canvas.style.touchAction=drag>=0?'none':'pan-y'
 if(drag>=0){
 let x=e.clientX-dx,y=e.clientY-dy
 if(Math.hypot(x,y)>4)moved=true
 points[drag].offset.set(x/s,-y/s,0)
 }}
 canvas.onpointerdown=e=>{if(travel.step>.18)return;drag=hit(e.clientX,e.clientY);dx=e.clientX;dy=e.clientY;moved=false;if(drag>=0)canvas.setPointerCapture(e.pointerId)}
 canvas.onpointerup=()=>{if(!moved&&drag>=0&&drag<5)location.hash=names[drag].toLowerCase();drag=-1}
 canvas.onpointercancel=()=>drag=-1
 const touch=(e:TouchEvent)=>{const p=e.touches[0];if(travel.step<.18&&hit(p.clientX,p.clientY)>=0)e.preventDefault()}
 canvas.addEventListener('touchstart',touch,{passive:false})
 window.addEventListener('pointermove',move);window.addEventListener('resize',resize)
 function dot(x:number,y:number,r:number,c:string|CanvasGradient){
 ctx.fillStyle=c;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill()
 }
 const focus=new Vector3()
 const routes=anchors.slice(0,4).map((_,i)=>search(i,i+1,n=>edges.flatMap(([a,b])=>a===n?[b]:b===n?[a]:[])).path)
 const target=new Vector3()
 function draw(ms:number){
 const t=ms*.001
 ctx.clearRect(0,0,w,h)
 for(const [x,y,r,a] of dust){
 ctx.fillStyle='rgba(190,187,255,'+(a*.55)+')';ctx.fillRect(x*w+mx*r*12,y*h+my*r*12,r*1.7,r*1.7)
 }
 const step=Math.min(4,travel.step),k=Math.min(3,Math.floor(step)),route=routes[k],progress=(step-k)*(route.length-1),idx=Math.min(route.length-2,Math.floor(progress))
 const from=route[idx],to=route[idx+1]
 target.copy(points[from].base).lerp(points[to].base,progress-idx)
 focus.lerp(target,.09)
 ctx.lineWidth=.8
 ctx.globalAlpha=mobile()?Math.max(.115,1-step*1.8):1
 camera.position.set(.43*Math.sin(t*.29)+mx*1.2,.2*Math.cos(t*.35)-my*.9,2.55-.58*Math.min(1,step)-.65*Math.sin(Math.PI*(step-k))).add(focus)
 camera.lookAt(focus);camera.updateMatrixWorld()
 points.forEach((p,i)=>{
 if(drag!==i){p.vel.addScaledVector(p.offset,-.085).multiplyScalar(.84);p.offset.add(p.vel)}
 p.pos.copy(p.base);p.pos.y+=.024*Math.sin(t*.68+i);p.pos.x+=.023*Math.cos(t*.63+i);p.pos.add(p.offset).project(camera)
 p.x=cx+s*p.pos.x;p.y=cy-s*p.pos.y
 })
 const hub=points[0]
 ctx.save();ctx.translate(hub.x,hub.y)
 for(let i=0;i<4;i++){
 ctx.beginPath();ctx.ellipse(0,0,s*(1.13+i*.05),s*(.32+i*.055),-.53+.09*i+.1*Math.sin(t*.3),0,7);ctx.strokeStyle=i===1?'#bcb4ff50':'#a9aaff25';ctx.setLineDash(i%2?[2,5]:[]);ctx.stroke()
 }
 ctx.restore()
 edges.forEach(([a,b],i)=>{
 const u=points[a],v=points[b],hot=a===hover||b===hover||(step%1!==0&&((from===a&&to===b)||(from===b&&to===a)))
 ctx.beginPath();ctx.moveTo(u.x,u.y);ctx.lineTo(v.x,v.y);ctx.strokeStyle=hot?'#fcf3c0aa':a===0&&b<9?'#ffcf8088':a<5||b<5?'#babaff70':'#989afb38';ctx.lineWidth=hot?1.6:.85;ctx.stroke()
 if(i%8===0||hot){let f=(t*.28+i*.131)%1;dot(u.x+(v.x-u.x)*f,u.y+(v.y-u.y)*f,1.55,'#fff9dc')}
 })
 for(let i=points.length-1;i>=0;i--){
 const {x,y,c,r}=points[i],radius=r*Math.max(.62,s/310)*(hover===i?1.22:1)
 ctx.save();ctx.translate(x,y);ctx.scale(radius,radius)
 const glow=ctx.createRadialGradient(0,0,0,0,0,4)
 glow.addColorStop(0,c+'bd');glow.addColorStop(.33,c+'44');glow.addColorStop(1,c+'00');dot(0,0,4,glow)
 const orb=ctx.createRadialGradient(-.28,-.34,.03,0,0,1)
 orb.addColorStop(0,'white');orb.addColorStop(.38,c);orb.addColorStop(.8,c+'88');orb.addColorStop(1,'white');dot(0,0,1,orb)
 if(i<5){
 ctx.strokeStyle=c;ctx.lineWidth=.85/radius
 for(let j=0;j<3;j++){
 ctx.beginPath();ctx.ellipse(0,0,1.32+j*.18,1.32-j*.39,t*(.4+j*.13)+i,0,Math.PI*2);ctx.stroke()
 }
 if(!i){for(let j=0;j<90;j++){const a=j*2.4+t*.6,r=Math.sqrt(j/90);dot(Math.cos(a)*r,Math.sin(a)*r,.022,'#ffffffcb')}}
 }
 ctx.restore()
 }
 ctx.textAlign='center';ctx.font=(mobile()?'11':'13')+'px Menlo,monospace'
 if(step<.18)for(let i=1;i<5;i++){
 let {x,y,r,c}=points[i];y+=r*s/310+21
 ctx.lineWidth=5;ctx.strokeStyle='#1a1746';ctx.strokeText(names[i],x,y);ctx.fillStyle=hover===i?c:'#f5f4ff';ctx.fillText(names[i],x,y)
 }
 ctx.globalAlpha=1;frame=requestAnimationFrame(draw)
 }
 frame=requestAnimationFrame(draw)
 return ()=>{cancelAnimationFrame(frame);window.removeEventListener('resize',resize);window.removeEventListener('pointermove',move)}
}
function Sky(){
 useFrame(({camera,pointer})=>{camera.rotation.y=pointer.x*.12;camera.rotation.x=-pointer.y*.12})
 return <Stars radius={40} depth={40} count={innerWidth<800?400:1800} factor={1.55} fade speed={.5}/>
}
const capable=!!document.createElement('canvas').getContext('webgl2')
export default function Graph(){
 const ref=useRef<HTMLCanvasElement>(null)
 useEffect(()=>scene(ref.current!),[])
 return <div className="world" aria-hidden>{capable&&<Canvas dpr={1}><Sky/></Canvas>}<canvas ref={ref}/></div>
}


