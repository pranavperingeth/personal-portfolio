export function search(start:number,end:number,neighbors:(i:number)=>number[],mode='BFS',heuristic=(i:number)=>0,cost=(i:number)=>1){
 const queue=[start],parent=new Map<number,number>(),distance=new Map([[start,0]]),visited=new Set<number>()
 const score=(i:number)=>distance.get(i)!+(mode==='A*'?heuristic(i):0)
 while(queue.length){
 if(mode!=='BFS')queue.sort((a,b)=>score(a)-score(b))
 const u=queue.shift()!
 if(visited.has(u))continue
 visited.add(u)
 if(u===end)break
 for(const v of neighbors(u)){
 const d=distance.get(u)!+(mode==='BFS'?1:cost(v))
 if(d<(distance.get(v)??Infinity)){parent.set(v,u);distance.set(v,d);queue.push(v)}
 }
 }
 const path:number[]=[]
 if(visited.has(end))for(let i=end;;i=parent.get(i)!){path.unshift(i);if(i===start)break}
 return {order:[...visited],path,cost:path.slice(1).reduce((a,b)=>a+cost(b),0)}
}
