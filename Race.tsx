import {useEffect,useRef,useState} from 'react'
import {search} from './search'
const modes=['BFS','Dijkstra','A*'], cells=Array.from({length:153},(_,i)=>i)
const terrain=cells.map(i=>i%17===5&&i<102||i%17===11&&i>50?1:i>=104&&i<=106?5:0)
export default function Race({request}:{request:number}){
 const [grid,set]=useState<number[]>(terrain),[tool,choose]=useState(1),[start,S]=useState(69),[end,E]=useState(83)
 const [runs,show]=useState<ReturnType<typeof search>[]>([]),[tick,step]=useState(0),[view,look]=useState(0)
 const paint=useRef(-1)
 function edit(i:number){
 if(i<0||i===start||i===end||paint.current<0)return
 show([])
 if(paint.current===2)S(i)
 else if(paint.current===3)E(i)
 else {const value=paint.current;set(old=>old.map((x,n)=>i===n?value:x))}
 }
 function race(){
 const results=modes.map(m=>search(start,end,i=>[i+17,i-17,i-1,i+1].filter(j=>j>=0&&j<153&&grid[j]!==1&&(Math.abs(j-i)===17||Math.floor(i/17)===Math.floor(j/17))),m,i=>Math.abs(i%17-end%17)+Math.abs(Math.floor(i/17)-Math.floor(end/17)),i=>grid[i]||1))
 show(results);step(matchMedia('(prefers-reduced-motion: reduce)').matches?155:0)
 }
 useEffect(()=>{if(request){look(0);race()}},[request])
 useEffect(()=>{
 if(!runs.length)return
 const timer=setInterval(()=>step(t=>{if(t>=153)clearInterval(timer);return t+1}),20)
 return ()=>clearInterval(timer)
 },[runs])
 const complete=runs.length>0&&runs.every(r=>r.order.length<=tick)
 const selected=runs[view],finished=selected&&tick>=selected.order.length
 return <div className="race">
 <div className="tools">{[[1,'Wall'],[5,'Cost ×5'],[0,'Erase']].map(([n,label])=><button key={n} aria-pressed={tool===n} onClick={()=>choose(+n)}>{label}</button>)}<button onClick={()=>{set(cells.map(()=>0));S(69);E(83);show([])}}>Clear</button></div>
 <div className={complete?"grid complete":"grid"} onPointerDown={e=>{
 const i=Number((e.target as HTMLElement).dataset.i)
 if(!Number.isInteger(i))return
 paint.current=i===start?2:i===end?3:grid[i]===tool?0:tool
 e.currentTarget.setPointerCapture(e.pointerId);edit(i)
 }} onPointerMove={e=>{
 if(paint.current<0)return
 const i=Number((document.elementFromPoint(e.clientX,e.clientY) as HTMLElement)?.dataset.i)
 if(Number.isInteger(i))edit(i)
 }} onLostPointerCapture={()=>paint.current=-1}>
 {cells.map(i=><button key={i} tabIndex={i===start?0:-1} onKeyDown={e=>{
 const move=({ArrowLeft:-1,ArrowRight:1,ArrowDown:17,ArrowUp:-17} as Record<string,number>)[e.key]
 if(move){e.preventDefault();document.querySelector<HTMLButtonElement>('[data-i="'+(i+move)+'"]')?.focus()}
 }} aria-label={'Cell '+i+(i===start?' start':i===end?' end':grid[i]===1?' wall':grid[i]===5?' weight five':'')} data-i={i} onClick={e=>{if(!e.detail){paint.current=grid[i]===tool?0:tool;edit(i);paint.current=-1}}}
 className={i===start||i===end?'pin':grid[i]===1?'wall':finished&&selected.path.includes(i)?'path':modes.map((_,j)=>j).filter(j=>(!complete||j===view)&&runs[j]?.order.slice(0,tick).includes(i)).map(j=>'v'+j).join(' ')}>{i===start?'S':i===end?'E':grid[i]===5?'5':''}</button>)}</div>
 <div className="results">{modes.map((m,i)=>{
 const run=runs[i],done=run&&tick>=run.order.length
 return <button key={m} aria-pressed={view===i} onClick={()=>look(i)}>{m}<small>{run?Math.min(tick,run.order.length)+' visited':'—'}</small><small>{done&&run.path.length?run.path.length-1+' steps':' '}</small><small>{done?run.path.length?'Cost '+run.cost:'No path':' '}</small></button>
 })}</div>
 <div className="actions"><button className="primary" onClick={race}>Race all ↗</button><small>{runs.length?'Select an algorithm to see its path.':'Draw walls or drag S and E.'}</small></div></div>
}


