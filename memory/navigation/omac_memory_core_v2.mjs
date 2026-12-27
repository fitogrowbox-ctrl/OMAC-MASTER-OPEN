// OMAC MEMORY SEARCH CORE V2. Pure offline metadata retrieval, no network or file access.
// Index hits cannot certify truth, present-day permissions, device state or archival completeness.
const LAYERS=["F0","F1","R1","O1","E1","A1"];
const STOP=new Set(["где","найти","что","как","когда","для","какая","какие","какой","какую","мне","нам","по","про","об","из","во","со","и","а","с","в","к","о","от","или","это","есть","ли","здесь","сейчас","покажи","после","who","what","where","how","the","and","for","with","of","is","in","to"]);
const ROOTS=[
[/^(черн|чёрн|дыр|bhpa|blackhole)/u,"bhpa"],[/^(эир|эйр|eyra)/u,"eyra"],
[/^(реинкар|перерожд|восстанов|преем|reincarn|recover|successor)/u,"recovery"],
[/^(памят|memory|memories)/u,"memory"],[/^(архив|archive|источн|source)/u,"archive"],
[/^(нод|node|узел|узлов)/u,"node"],[/^(провер|вериф|аудит|валид|attest|verify|qa|validation|review)/u,"qa"],
[/^(ошиб|исправ|error|bug|fix|коррекц)/u,"error"],[/^(саморазв|обуч|learning|teach|evohuman)/u,"learning"],
[/^(правил|закон|полномоч|разреш|permission|governance|law)/u,"rule"],
[/^(решен|измен|почему|было|стало|decision|delta|причин)/u,"decision"],
[/^(отлож|останов|заморож|hold|pause|defer)/u,"hold"],
[/^(валер|эксод|exsodus|valerik)/u,"exsodus"],
[/^(доказ|результ|evidence|result|proof)/u,"result"],
[/^(времен|дат|time|temporal|timestamp)/u,"time"]];
export function normalizeText(value) {
 return String(value??"").normalize("NFKC").toLocaleLowerCase("ru-RU").replace(/ё/g,"е")
  .replace(/(?:node|нода|ноды|нод)[ -]?(0[012])\b/gu,"node $1")
  .replace(/[^\p{L}\p{N}]+/gu," ").replace(/\s+/g," ").trim();
}
export function words(value){
 const normalize=t=>{for(const [pattern,root] of ROOTS)if(pattern.test(t))return root;return t;};
 return [...new Set(normalizeText(value).split(" ").filter(t=>t&&!STOP.has(t)).map(normalize).filter(t=>t.length>1))];
}
function sourceSafe(value) {
 const url=String(value||"");
 if(/[\s?#\\@]/.test(url))return false;
 return /^https:\/\/github\.com\/fitogrowbox-ctrl\/OMAC-MASTER\/(?:issues|blob|pull|commit|tree)\/[a-zA-Z0-9_./-]+$/.test(url)
 || /^https:\/\/docs\.google\.com\/document\/d\/[a-zA-Z0-9_-]+\/?(?:edit)?$/.test(url);
}
export function validateIndex(index){
 const errors=[],warnings=[];
 if(!index||typeof index!=="object"||Array.isArray(index))return {ok:false,count:0,errors:["INVALID_ROOT"],warnings};
 if(index.schema_version!=="OMAC_MEMORY_INDEX_V1")errors.push("UNSUPPORTED_SCHEMA");
 if(!Array.isArray(index.entries))return {ok:false,count:0,errors:[...errors,"ENTRIES_NOT_ARRAY"],warnings};
 const ids=new Set(),topics=new Set(),layers=new Set();
 for(const e of index.entries){
  if(!e||typeof e!=="object"||Array.isArray(e)){errors.push("INVALID_ENTRY");continue;}
  if(typeof e.id!=="string"||!e.id||ids.has(e.id))errors.push("DUPLICATE_OR_BAD_ID:"+e.id);
  ids.add(e.id);topics.add(e.topic);layers.add(e.layer);
  if(!LAYERS.includes(e.layer))errors.push("BAD_LAYER:"+e.id);
  for(const field of ["title","topic","status","source_uri","privacy","evidence_tier"])
   if(typeof e[field]!=="string"||!e[field].trim())errors.push("BAD_FIELD:"+e.id+":"+field);
  if(!sourceSafe(e.source_uri))errors.push("UNSAFE_SOURCE:"+e.id);
  if(!Array.isArray(e.tags)||e.tags.some(x=>typeof x!=="string"))errors.push("BAD_TAGS:"+e.id);
  if(!Array.isArray(e.related_ids)||e.related_ids.some(x=>typeof x!=="string"))errors.push("BAD_LINKS:"+e.id);
  if(e.source_blob_sha!=null&&!/^[a-f0-9]{40}$/i.test(e.source_blob_sha))errors.push("BAD_BLOB:"+e.id);
  if(index.schema_revision>=2){
   if(typeof e.summary_ru!=="string"||e.summary_ru.length<15)errors.push("MISSING_SUMMARY:"+e.id);
   if(!Array.isArray(e.aliases)||!e.aliases.length||e.aliases.some(x=>typeof x!=="string"||!x.trim()))errors.push("BAD_ALIASES:"+e.id);
   if(!Number.isInteger(e.priority)||e.priority<0||e.priority>100)errors.push("BAD_PRIORITY:"+e.id);
   if(!["VERIFY_LIVE_BEFORE_CLAIM","VERIFY_SOURCE_ON_USE"].includes(e.refresh_policy))errors.push("BAD_REFRESH:"+e.id);
  }
  if(index.schema_revision>=3){
   if(index.identity_protocol!=="OMAC_MEMORY_IDENTITY_V1")errors.push("UNSUPPORTED_IDENTITY_PROTOCOL");
   if(!/^OMAC\.[A-Z0-9_]+(?:\.[A-Z0-9_]+)+$/.test(e.id))errors.push("BAD_CANONICAL_ID:"+e.id);
   for(const field of ["label_ru","label_en","summary_en"])
    if(typeof e[field]!=="string"||e[field].trim().length<8)errors.push("MISSING_BILINGUAL_FIELD:"+e.id+":"+field);
  }
  for(const field of ["event_at","observed_at"])
   if(e[field]!=null&&(typeof e[field]!=="string"||!Number.isFinite(Date.parse(e[field]))))errors.push("BAD_DATE:"+e.id+":"+field);
 }
 if(index.entry_count!==index.entries.length)errors.push("BAD_ENTRY_COUNT");
 for(const e of index.entries)if(e&&Array.isArray(e.related_ids))
  for(const ref of e.related_ids)if(!ids.has(ref))errors.push("BROKEN_RELATION:"+e.id+"->"+ref);
 if(index.routes!==undefined){
  if(!index.routes||typeof index.routes!=="object"||Array.isArray(index.routes))errors.push("INVALID_ROUTES");
  else for(const [name,route] of Object.entries(index.routes)){
   if(!route||!Array.isArray(route.ids)||!route.ids.length)errors.push("EMPTY_ROUTE:"+name);
   else for(const id of route.ids)if(!ids.has(id))errors.push("BROKEN_ROUTE:"+name+"->"+id);
  }
 }
 if(index.quick_queries!==undefined){
  if(!Array.isArray(index.quick_queries))errors.push("BAD_QUICK_QUERIES");
  else for(const q of index.quick_queries)if(!q.query||!index.routes?.[q.route])errors.push("BAD_QUICK_QUERY");
 }
 if(index.entries.some(e=>e?.observed_at==null))warnings.push("INCOMPLETE_TEMPORAL_METADATA");
 return {ok:errors.length===0,count:ids.size,topics:topics.size,layers:[...layers].sort(),errors,warnings};
}
const fieldWords=value=>words(Array.isArray(value)?value.join(" "):value);
export function rankEntry(e,query,{role=null,routeIds=[]}={}){
 const terms=words(query);if(!terms.length)return {score:0,matched:[],reason:"NO_QUERY"};
 const fields=[["aliases",28,fieldWords(e.aliases||[])],["label_ru",26,fieldWords(e.label_ru||"")],["label_en",26,fieldWords(e.label_en||"")],["title",23,fieldWords(e.title)],
  ["id",19,fieldWords(e.id)],["tags",18,fieldWords(e.tags||[])],
  ["summary",15,fieldWords(e.summary_ru||"")],["summary_en",15,fieldWords(e.summary_en||"")],["topic",16,fieldWords(e.topic)],["status",7,fieldWords(e.status)]];
 let score=0;const matched=[],reasons=[];
 for(const t of terms){
  const field=fields.find(([,weight,ww])=>ww.some(w=>w===t||(t.length>3&&w.startsWith(t))));
  if(field){score+=field[1];matched.push(t);reasons.push(field[0]+":"+t);}
 }
 if(!matched.length)return {score:0,matched:[],reason:"NO_MATCH"};
 const raw=normalizeText(query);
 if(raw.length>3&&(e.aliases||[]).some(a=>normalizeText(a)===raw))score+=50;
 if(raw.length>4&&(e.aliases||[]).some(a=>normalizeText(a).includes(raw)))score+=22;
 if(raw.length>4&&normalizeText(e.title).includes(raw))score+=35;
 if(normalizeText(e.id)===raw)score+=110;
 if(terms.includes("recovery")&&terms.includes("eyra")&&e.id==="OMAC.ARCHIVE.EYRA_G9_RECOVERY")score+=45;
 score+=Math.round(30*matched.length/terms.length)-12*(terms.length-matched.length)+Math.round((e.priority||40)/13);
 if(role&&routeIds.includes(e.id))score+=15;
 return {score,matched,coverage:matched.length/terms.length,reason:reasons.join(", ")};
}
export function linksFor(data,id,depth=1){
 if(!Number.isInteger(depth)||depth<1||depth>3)throw Error("DEPTH_MUST_BE_1_TO_3");
 const byId=new Map(data.entries.map(e=>[e.id,e]));
 if(!byId.has(id))throw Error("UNKNOWN_ID:"+id);
 const seen=new Map([[id,0]]),queue=[id];
 while(queue.length){
  const current=queue.shift(),dist=seen.get(current);
  if(dist>=depth)continue;
  const forward=byId.get(current).related_ids||[];
  const reverse=data.entries.filter(e=>(e.related_ids||[]).includes(current)).map(e=>e.id);
  for(const next of new Set([...forward,...reverse]))if(!seen.has(next)){seen.set(next,dist+1);queue.push(next);}
 }
 return [...seen].map(([id,distance])=>({...byId.get(id),distance}))
  .sort((a,b)=>a.distance-b.distance||b.priority-a.priority||a.id.localeCompare(b.id));
}
function asOfDate(text) {
 if(!/^\d{4}-\d{2}-\d{2}$/.test(text||""))throw Error("AS_OF_MUST_BE_YYYY-MM-DD");
 const d=new Date(text+"T23:59:59.999Z");
 if(!Number.isFinite(d.getTime())||d.toISOString().slice(0,10)!==text)throw Error("INVALID_AS_OF_DAY");
 return d.getTime();
}
export function searchIndex(data,opts={}){
 if(!data||!Array.isArray(data.entries))throw Error("INVALID_INDEX");
 const role=opts.role?String(opts.role).toUpperCase():null,route=opts.route?String(opts.route).toUpperCase():null;
 const routeName=route||role,routeIds=data.routes?.[routeName]?.ids||[];
 if(routeName&&!data.routes?.[routeName])throw Error("UNKNOWN_ROUTE:"+routeName);
 const limit=opts.limit==null?20:Number(opts.limit);
 if(!Number.isInteger(limit)||limit<1||limit>100)throw Error("LIMIT_MUST_BE_1_TO_100");
 const end=opts.asOf?asOfDate(opts.asOf):null;
 let candidates=opts.related?linksFor(data,String(opts.related),opts.depth||1):data.entries.slice();
 if(route)candidates=candidates.filter(e=>routeIds.includes(e.id));
 for(const field of ["layer","topic","status","id"])if(opts[field])candidates=candidates.filter(e=>e[field]===opts[field]);
 const query=String(opts.query||""),terms=words(query);
 let rows=candidates.map(e=>({...e,match:rankEntry(e,query,{role,routeIds})}))
  .filter(e=>!terms.length||e.match.score>0);
 if(end!=null)rows=rows.filter(e=>!e.observed_at||Date.parse(e.observed_at)<=end);
 rows.sort((a,b)=>{
  if(opts.related)return (a.distance||0)-(b.distance||0)||b.priority-a.priority;
  if(route&&!terms.length)return routeIds.indexOf(a.id)-routeIds.indexOf(b.id);
  if(terms.length)return b.match.score-a.match.score||b.priority-a.priority||a.id.localeCompare(b.id);
  if(role){
   const aa=routeIds.indexOf(a.id),bb=routeIds.indexOf(b.id);
   if(aa>=0&&bb<0)return -1;if(bb>=0&&aa<0)return 1;
   if(aa>=0&&bb>=0)return aa-bb;
  }
  return b.priority-a.priority||a.id.localeCompare(b.id);
 });
 rows=rows.slice(0,limit).map(e=>({...e,as_of_status:end==null?"NOT_REQUESTED":
  e.observed_at?"INDEX_DATE_FILTERED":"UNKNOWN_FROM_INDEX",
  source_freshness:e.refresh_policy==="VERIFY_LIVE_BEFORE_CLAIM"?"FETCH_LIVE_BEFORE_CLAIM":"INDEX_SNAPSHOT_ONLY"}));
 const warnings=[];
 if(data.coverage?.entire_allowed_history_indexed===false)warnings.push("PARTIAL_INDEX: a source can exist outside this index.");
 if(end!=null){
  warnings.push("AS_OF_IS_METADATA_ONLY: inspect event_at and observed_at in primary documents.");
  if(rows.some(e=>!e.observed_at))warnings.push("AS_OF_UNKNOWN: some sources lack observation timestamps.");
 }
 return {query,filters:{role,route,layer:opts.layer||null,topic:opts.topic||null,status:opts.status||null,
  id:opts.id||null,related:opts.related||null,as_of:opts.asOf||null},
  total_index_entries:data.entries.length,returned:rows.length,warnings,results:rows};
}
export function stats(data){
 const group=k=>Object.fromEntries([...new Set(data.entries.map(e=>e[k]))].sort()
  .map(val=>[val,data.entries.filter(e=>e[k]===val).length]));
 return {total:data.entries.length,coverage:data.coverage?.scope||"UNKNOWN",
  entire_allowed_history_indexed:data.coverage?.entire_allowed_history_indexed??null,
  layers:group("layer"),topics:group("topic"),statuses:group("status"),roles:Object.keys(data.routes||{})};
}
export function inspectDecision(data,id){
 const e=data.entries.find(e=>e.id===id);if(!e)throw Error("UNKNOWN_ID:"+id);
 return {id,title:e.title,label_ru:e.label_ru||e.title,label_en:e.label_en||e.title,status:e.status,decision_delta:e.decision_delta||null,
  note:e.decision_delta?"Follow primary sources for before/after/why.":"No explicit causal delta recorded; do not invent it.",
  source_uri:e.source_uri,rule_id:"OMAC.MEMORY.DECISION_DELTA"};
}
