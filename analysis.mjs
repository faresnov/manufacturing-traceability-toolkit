export function analyze({route,events}){
 if(!Array.isArray(route)||!route.length||new Set(route).size!==route.length)throw Error('Route must contain unique station names');
 const serials=new Map(),ids=new Set(),duplicates=[];
 for(const e of events){
  if(!e.id||!e.serial||!route.includes(e.station)||!['PASS','FAIL'].includes(e.status)||!Number.isFinite(Date.parse(e.timestamp)))throw Error('Invalid event');
  if(ids.has(e.id)){duplicates.push(e.id);continue;}ids.add(e.id);
  if(!serials.has(e.serial))serials.set(e.serial,[]);serials.get(e.serial).push(e);
 }
 return {duplicateIds:[...new Set(duplicates)],units:[...serials].sort(([a],[b])=>a.localeCompare(b)).map(([serial,ev])=>{
  const history=[...ev].sort((a,b)=>Date.parse(a.timestamp)-Date.parse(b.timestamp)||a.id.localeCompare(b.id)),passed=new Set(),last=new Map(),outOfOrder=[];let highest=-1;
  for(const e of history){const i=route.indexOf(e.station);if(i>highest+1)outOfOrder.push({id:e.id,station:e.station,expected:route[highest+1]});if(e.status==='PASS'){passed.add(e.station);if(i===highest+1)while(passed.has(route[highest+1]))highest++;}last.set(e.station,e.status);}
  const missing=route.filter(s=>!last.has(s)),failed=route.filter(s=>last.get(s)==='FAIL');
  return {serial,missing,failed,outOfOrder,complete:!missing.length&&!failed.length&&!outOfOrder.length,history};
 })};
}