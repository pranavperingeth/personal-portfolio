import {Projects,Contact,useJourney} from './Journey'
import {Project} from './projects'
import Race from './Race'
import {Terminal} from './Terminal'
import {Intro} from "./Intro"
import {useCallback,lazy,Suspense,useState,useEffect} from 'react'
import {createRoot} from 'react-dom/client'
import {ArrowDown,ArrowUpRight,Github,Linkedin,Mail,Layers,SquareTerminal,Menu,X,MousePointer2} from 'lucide-react'
import './style.css'
const Graph=lazy(()=>import('./Graph'))
const links=['Home','About','Projects','Playground','Contact']
const github='https://github.com/pranavperingeth', linkedin='https://linkedin.com/in/pranavperingeth', email='mailto:pranavperingeth@gmail.com'
function Social(){return <div className="social"><a aria-label="GitHub" href={github}><Github/></a><a aria-label="LinkedIn" href={linkedin}><Linkedin/></a><a aria-label="Email" href={email}><Mail/></a></div>}
function App(){
 const [simple,setSimple]=useState(matchMedia('(prefers-reduced-motion: reduce)').matches),[menu,toggle]=useState(false),[active,set]=useState(0)
 const [project,select]=useState<Project>()
 useJourney(set,simple)
 const [terminal,show]=useState(false),[request,start]=useState(0)
 useEffect(()=>{
 let buffer=''
 function key(e:KeyboardEvent){
 if(e.ctrlKey||e.metaKey||e.altKey||e.repeat)return
 if((e.key==='~'||e.key==='`')&&!project){e.preventDefault();show(t=>!t)}
 buffer=(buffer+e.key.toLowerCase()).slice(-4)
 if(buffer==='siuu'){
 for(let i=0;i<(innerWidth<800?55:140);i++){
 const dot=document.createElement('i')
 dot.className='burst';dot.style.background=i%2?'#ff334d':'#18ff87'
 ;(document.querySelector('dialog[open]')||document.body).append(dot)
 const a=i*2.4,d=matchMedia('(prefers-reduced-motion: reduce)').matches?70:Math.random()*innerWidth*.65
 dot.animate([{transform:'translate(0,0)'},{transform:'translate('+d*Math.cos(a)+'px,'+d*Math.sin(a)+'px) rotate(400deg)',opacity:0}],{duration:1100,easing:'ease-out'}).onfinish=()=>dot.remove()
 }
 }
 }
 window.addEventListener('keydown',key)
 return ()=>window.removeEventListener('keydown',key)
 },[project])
 const [intro,reveal]=useState(()=>{
 if(simple||location.hash)return false
 try{return !sessionStorage.getItem('visited')}catch{return true}
 })
 const done=useCallback(()=>{
 reveal(false)
 try{sessionStorage.setItem('visited','1')}catch{}
 },[])
 useEffect(()=>{
 const section=document.getElementById(location.hash.slice(1))
 if(section)requestAnimationFrame(()=>section.scrollIntoView({behavior:'instant'}))
 },[])
 return <div className={simple?'simple':''}>
 {intro&&<Intro done={done}/>}<header><a href="#home" className="brand" aria-label="Pranav home"><svg width="42" height="44" viewBox="0 0 44 44"><path d="M7 36V12L20 5 34 13V25L21 32 7 24 34 13" fill="none" stroke="currentColor" strokeWidth="3"/>{[[7,36],[7,12],[20,5],[34,13],[34,25],[21,32]].map(([x,y],i)=><circle key={i} cx={x} cy={y} r="4" fill={i===3?'#ffb21c':i===0?'#2fd4b5':'currentColor'}/>)}</svg></a>
 <nav className={menu?'show':''}>{links.map((s,i)=><a className={active===i?'active':''} key={s} href={'#'+s.toLowerCase()} onClick={()=>toggle(false)}>{s}</a>)}</nav>
 <button className="switch" onClick={()=>{setSimple(!simple);requestAnimationFrame(()=>document.querySelectorAll('section')[active].scrollIntoView({behavior:'instant'}))}}><Layers size={16}/>{simple?'Graph view':'Simple view'}</button><button className="menu" aria-label="Toggle navigation" onClick={()=>toggle(!menu)}>{menu?<X/>:<Menu/>}</button></header>
 {!simple&&<Suspense><Graph/></Suspense>}
 <main><section id="home">
 <article><div className="eyebrow"><i/> CSE STUDENT <b>/</b> NIT CALICUT</div>
 <h1>Pranav<br/>Peringeth<span>.</span></h1>
 <p>Competitive programmer exploring backend<br className="wide"/> systems and machine learning.</p>
 <div className="actions"><a className="primary" href="#projects">Explore work <ArrowUpRight size={19}/></a><Social/></div></article>
 {!simple&&<small className="hint"><MousePointer2 size={15}/> Drag nodes · Click to explore</small>}
 </section>
 <section id="about"><article><div className="eyebrow">01 / ABOUT ME</div><h2>Hi, I’m Pranav<span>.</span></h2><p>I study Computer Science and Engineering at NIT Calicut. C++ is my go-to language for competitive programming.</p><p>Beyond contests, I’m interested in how backend systems handle requests and how machine learning models learn from data.</p><a href="#projects" className="primary">Explore work <ArrowDown size={18}/></a></article></section>
 <Projects project={project} select={select}/>
 <section id="playground"><article><div className="eyebrow">03 / COMPETITIVE PROGRAMMING</div><h2>Playground<span>.</span></h2><p>I solve problems on Codeforces and LeetCode. Try a graph problem here.</p><Race request={request}/></article></section>
 <section id="contact"><article><div className="eyebrow">04 / CONTACT</div><h2>Let’s connect<span>.</span></h2><Contact/><Social/></article></section></main>
 <footer><a href={'#'+links[(active+1)%5].toLowerCase()}><ArrowDown style={{transform:active===4?'rotate(180deg)':''}} size={17}/> {active===4?'Back to top':'Scroll to traverse'}</a><div className="steps">0{active+1} {links.map((l,i)=><a key={l} href={'#'+l.toLowerCase()} aria-label={l} className={i===active?'on':''}/>)} 05</div><button className="term" onClick={()=>show(true)}><SquareTerminal size={17}/> Terminal <kbd>~</kbd></button></footer>{terminal&&<Terminal close={()=>show(false)} open={select} race={()=>start(n=>n+1)}/ >}
 </div>
}
createRoot(document.getElementById('root')!).render(<App/>)



