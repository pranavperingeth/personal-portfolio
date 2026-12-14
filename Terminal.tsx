import {useEffect,useRef,useState} from 'react'
import {X} from 'lucide-react'
import {projects,Project} from './projects'
export function Terminal({close,open,race}:{close:()=>void,open:(p:Project)=>void,race:()=>void}){
 const ref=useRef<HTMLDialogElement>(null)
 const [log,add]=useState(['Type help for commands.']),[cmd,type]=useState('')
 const history=useRef<string[]>([]),cursor=useRef(0)
 useEffect(()=>{ref.current?.showModal()},[])
 useEffect(()=>{const el=ref.current!.querySelector('pre')!;el.scrollTop=el.scrollHeight},[log])
 function run(){
 const v=cmd.trim().toLowerCase(),arg=v.slice(5),item=projects.find(p=>[p.title.toLowerCase(),p.id].includes(arg))
 history.current.push(cmd);cursor.current=history.current.length
 let result='Unknown command. Try help.'
 if(v==='help')result='ls · open <project> · bfs · sudo hire pranav'
 if(v==='ls')result=projects.map(p=>p.id+'  '+p.title).join('\n')
 if(v.startsWith('open ')){
 if(item){close();location.hash='projects';open(item);return}
 result='No such project. Try ls.'
 }
 if(v==='bfs'){close();location.hash='playground';race();return}
 if(v==='sudo hire pranav'){close();location.hash='contact';return}
 add([...log,'$ '+cmd,result]);type('')
 }
 return <dialog ref={ref} className="console" onClose={close}><button className="close" aria-label="Close terminal" onClick={close}><X/></button>pranav@graph ~<pre aria-live="polite">{log.join('\n')}</pre><form onSubmit={e=>{e.preventDefault();run()}}>$ <input aria-label="Command" autoCapitalize="off" autoComplete="off" spellCheck={false} autoFocus value={cmd} onChange={e=>type(e.target.value)} onKeyDown={e=>{
 if(e.key.startsWith('Arrow')&&['ArrowUp','ArrowDown'].includes(e.key)){e.preventDefault();cursor.current=Math.max(0,Math.min(history.current.length,cursor.current+(e.key==='ArrowUp'?-1:1)));type(history.current[cursor.current]||'')}
 }}/></form></dialog>
}
