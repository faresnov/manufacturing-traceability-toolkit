export function analyze({route,events}){
 if(!Array.isArray(route)||!route.length||new Set(route).size!==route.length||route.some(s=>typeof s!=='string'||!s.trim()))throw Error('Route must contain unique station names');
 const serials=new Map(),ids=new Map(),duplicates=[],conflicts=[],conflictedSerials=new Set();
 for(const e of events){
  if(typeof e.id!=='string'||!e.id.trim()||typeof e.serial!=='string'||!e.serial.trim()||!route.includes(e.station)||!['PASS','FAIL'].includes(e.status)||typeof e.timestamp!=='string'||!/(?:Z|[+-]\d{2}:\d{2})$/i.test(e.timestamp)||!Number.isFinite(Date.parse(e.timestamp)))throw Error('Invalid event');
  if(ids.has(e.id)){duplicates.push(e.id);const old=ids.get(e.id);if(['serial','station','status','timestamp'].some(k=>old[k]!==e[k])){conflicts.push(e.id);conflictedSerials.add(e.serial);conflictedSerials.add(old.serial);}continue;}ids.set(e.id,e);
  if(!serials.has(e.serial))serials.set(e.serial,[]);serials.get(e.serial).push(e);
 }
 const units=[...serials].sort(([a],[b])=>a.localeCompare(b)).map(([serial,ev])=>{
  const history=[...ev].sort((a,b)=>Date.parse(a.timestamp)-Date.parse(b.timestamp)||a.id.localeCompare(b.id)),passed=new Set(),last=new Map(),outOfOrder=[];let highest=-1;
  for(const e of history){const i=route.indexOf(e.station);if(i>highest+1)outOfOrder.push({id:e.id,station:e.station,expected:route[highest+1]});if(e.status==='PASS'){passed.add(e.station);if(i===highest+1)while(passed.has(route[highest+1]))highest++;}last.set(e.station,e.status);}
  const stationAttempts=Object.fromEntries(route.map(s=>[s,history.filter(e=>e.station===s).length]));
  const tiedTimestamps=history.slice(1).filter((e,i)=>Date.parse(e.timestamp)===Date.parse(history[i].timestamp)).map(e=>e.id);
  const identityConflict=conflictedSerials.has(serial);
  const missing=route.filter(s=>!last.has(s)),failed=route.filter(s=>last.get(s)==='FAIL');
  return {serial,missing,failed,outOfOrder,stationAttempts,tiedTimestamps,identityConflict,complete:!missing.length&&!failed.length&&!outOfOrder.length&&!tiedTimestamps.length&&!identityConflict,history};
 });
 return {duplicateIds:[...new Set(duplicates)],conflictingIds:[...new Set(conflicts)],summary:{units:units.length,complete:units.filter(u=>u.complete).length,incomplete:units.filter(u=>!u.complete).length},units};
}