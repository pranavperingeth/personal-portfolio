import {useEffect,useRef} from 'react'
import {search} from './search'
const letters=[
 [30,17,17,30,16,16,16],
 [30,17,17,30,20,18,17],
 [14,17,17,31,17,17,17],
 [17,25,25,21,19,19,17],
 [14,17,17,31,17,17,17],
 [17,17,17,17,17,10,4]
]
export function Intro({done}:{done:()=>void}){
 const ref=useRef<HTMLCanvasElement>(null)
 useEffect(()=>{
 const el=ref.current!,g=el.getContext('2d')!,w=innerWidth,h=innerHeight
 const d=Math.min(2,devicePixelRatio)
 el.width=w*d;el.height=h*d;g.scale(d,d)
 const cols=51,rows=25,size=Math.min(w/42,h/17,26)
 const order=search(cols*12+1,-1,i=>[i+1,i-1,i+cols,i-cols].filter(j=>j>=0&&j<cols*rows&&(Math.abs(i-j)===cols||Math.floor(i/cols)===Math.floor(j/cols)))).order
 const cells=order.map(i=>{
 const x=i%cols,y=Math.floor(i/cols),col=x-8,row=y-9
 const lit=col>=0&&col<35&&row>=0&&row<7&&(letters[Math.floor(col/6)][row]&(16>>(col%6)))
 return {x:(x-25)*size,y:(y-12)*size,lit,delay:Math.abs(x-1)+Math.abs(y-12),speed:1+Math.random()*6}
 })
 let frame=0
 const start=performance.now()
 function draw(now:number){
 const t=now-start
 if(t>=2350){done();return}
 const burst=Math.max(0,(t-1510)/840)
 el.style.opacity=String(1-burst**2)
 g.clearRect(0,0,w,h)
 for(const p of cells){
 const age=t-p.delay*20
 if(age<0)continue
 g.globalAlpha=p.lit?1:Math.max(0,.65-age/420)
 if(!g.globalAlpha)continue
 g.fillStyle=age<75?'#ffb21c':p.lit?'#eef0ff':'#2fd4b5'
 const k=1+burst**2*p.speed,l=size*.8*(1-burst)
 g.fillRect(w/2+p.x*k-l/2,h/2+p.y*k-l/2,l,l)
 }
 frame=requestAnimationFrame(draw)
 }
 frame=requestAnimationFrame(draw)
 const skip=(e:KeyboardEvent)=>{if(e.key==='Escape')done()}
 window.addEventListener('keydown',skip)
 return ()=>{cancelAnimationFrame(frame);window.removeEventListener('keydown',skip)}
 },[done])
 return <div className="intro"><canvas ref={ref}/><button autoFocus onClick={done}>Skip intro ↗</button></div>
}
