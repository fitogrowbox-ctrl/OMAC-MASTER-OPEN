// OMAC M3 — exact reversible incremental updates to source-anchored machine-state.
// Pure local transformations. Full historical data remains in archived originals.
// REQUIREMENT: a real peer has independently verified and cached BOTH before/after
// source-index Git blob versions and this versioned codebook. No source authenticity,
// user permissions or model token savings are implied by this code alone.
export const M3_SCHEMA = "OMAC_MEMORY_DELTA_V3";
const validSha=s=>typeof s==="string" && /^[0-9a-f]{40}$/.test(s);
function fail(s){throw Error(s)}
function isObj(v){return v!==null&&typeof v==="object"&&!Array.isArray(v)}
function sourceRow(e){
 if(!isObj(e)||typeof e.id!=="string"||typeof e.status!=="string"||
 typeof e.evidence_tier!=="string"||!Array.isArray(e.related_ids)||
 !e.related_ids.every(x=>typeof x==="string")||
 !(e.source_blob_sha===null||typeof e.source_blob_sha==="string"&&validSha(e.source_blob_sha)))
 fail("INVALID_SOURCE_ROW");
 return {id:e.id,status:e.status,evidence_tier:e.evidence_tier,
  related_ids:e.related_ids.slice(),source_blob_sha:e.source_blob_sha};
}
function mapSources(index){
 if(!isObj(index)||!Array.isArray(index.entries))fail("INVALID_SOURCE_INDEX");
 const map=new Map();
 for(const e of index.entries){const row=sourceRow(e);if(map.has(row.id))fail("DUPLICATE_SOURCE_ID");map.set(row.id,row)}
 return map;
}
function codeMaps(book){
 if(!isObj(book)||!Array.isArray(book.records))fail("INVALID_CODEBOOK");
 const toCode=new Map(),toId=new Map();
 for(const e of book.records){
  if(!e||typeof e.id!=="string"||typeof e.code!=="string"||!/^M1\/[FGROEA]\/[0-9]{3}$/.test(e.code))
   fail("BAD_CODEBOOK_PAIR");
  if(toCode.has(e.id)||toId.has(e.code))fail("DUPLICATE_CODEBOOK_PAIR");
  toCode.set(e.id,e.code);toId.set(e.code,e.id);
 }
 return {toCode,toId};
}
const encodeRow=(row,codes)=>{
 const linkCodes=row.related_ids.map(id=>{
  const code=codes.toCode.get(id);
  if(!code)fail("UNMAPPED_RELATION:"+id);
  return code;
 });
 const code=codes.toCode.get(row.id);
 if(!code)fail("UNMAPPED_SOURCE:"+row.id);
 return [code,row.status,row.evidence_tier,linkCodes,row.source_blob_sha];
};
function decodeRow(tuple,codes){
 if(!Array.isArray(tuple)||tuple.length!==5)fail("BAD_DELTA_ROW");
 const [code,status,evidence,links,blob]=tuple;
 const id=codes.toId.get(code);
 if(!id)fail("UNKNOWN_DELTA_CODE:"+code);
 if(typeof status!=="string"||!status||typeof evidence!=="string"||!evidence||
 !Array.isArray(links)||!links.every(x=>typeof x==="string"))
 fail("INVALID_DELTA_VALUE");
 const related_ids=links.map(c=>{
  const out=codes.toId.get(c);if(!out)fail("UNKNOWN_RELATION_CODE:"+c);return out;
 });
 if(new Set(related_ids).size!==related_ids.length)fail("DUPLICATE_RELATION");
 return sourceRow({id,status,evidence_tier:evidence,related_ids,source_blob_sha:blob});
}
const equal=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
function checkManifest(beforeSha,afterSha,bookSha){
 if(!validSha(beforeSha)||!validSha(afterSha)||!validSha(bookSha))fail("INVALID_SOURCE_SHA");
 if(beforeSha===afterSha)fail("NO_SOURCE_REVISION");
}
export function buildM3Delta(before,after,book,{beforeSha,afterSha,bookSha}={}){
 checkManifest(beforeSha,afterSha,bookSha);
 const prior=mapSources(before),next=mapSources(after),codes=codeMaps(book);
 for(const id of [...prior.keys(),...next.keys()])if(!codes.toCode.has(id))fail("MISSING_CODEBOOK_ID:"+id);
 const added=[],updated=[],removed=[];
 for(const [id,row] of next){
  if(!prior.has(id))added.push(encodeRow(row,codes));
  else if(!equal(prior.get(id),row))updated.push(encodeRow(row,codes));
 }
 for(const id of prior.keys())if(!next.has(id))removed.push(codes.toCode.get(id));
 const packet={m:"M3",f:beforeSha,t:afterSha,k:bookSha,n0:prior.size,n1:next.size,
  a:added,u:updated,d:removed};
 return packet;
}
export function applyM3Delta(before,after,book,packet,{beforeSha,afterSha,bookSha}={}){
 checkManifest(beforeSha,afterSha,bookSha);
 if(!isObj(packet)||Object.keys(packet).sort().join(",")!=="a,d,f,k,m,n0,n1,t,u"||
 packet.m!=="M3"||packet.f!==beforeSha||packet.t!==afterSha||packet.k!==bookSha)
 fail("INVALID_M3_ENVELOPE_OR_PIN");
 if(!Number.isInteger(packet.n0)||!Number.isInteger(packet.n1)||
 !Array.isArray(packet.a)||!Array.isArray(packet.u)||!Array.isArray(packet.d))
 fail("INVALID_M3_BODY");
 const prior=mapSources(before),next=mapSources(after),codes=codeMaps(book);
 if(packet.n0!==prior.size||packet.n1!==next.size)fail("RECORD_COUNT_MISMATCH");
 const constructed=new Map(prior);
 const seen=new Set();
 for(const short of packet.d){
  const id=codes.toId.get(short);if(!id||seen.has(id)||!constructed.has(id))fail("INVALID_REMOVE");
  seen.add(id);constructed.delete(id);
 }
 for(const row of packet.u){
  const v=decodeRow(row,codes);if(seen.has(v.id)||!constructed.has(v.id))fail("INVALID_UPDATE");
  seen.add(v.id);constructed.set(v.id,v);
 }
 for(const row of packet.a){
  const v=decodeRow(row,codes);if(seen.has(v.id)||constructed.has(v.id))fail("INVALID_ADD");
  seen.add(v.id);constructed.set(v.id,v);
 }
 if(constructed.size!==next.size)fail("RESULT_COUNT_MISMATCH");
 // Verify every status/evidence/relationship/blob against the independently pinned target.
 for(const [id,row] of next)
  if(!constructed.has(id)||!equal(constructed.get(id),row))fail("TARGET_SOURCE_MISMATCH:"+id);
 return {ok:true,from:beforeSha,to:afterSha,unchanged:prior.size-packet.u.length-packet.d.length,
  added:packet.a.length,updated:packet.u.length,removed:packet.d.length,
  restored:next.size,
  note:"Local source-state match only. Before/after sources and codebook must already be authentically cached."};
}
export function measureM3(before,after,book,manifest){
 const packet=buildM3Delta(before,after,book,manifest);
 const plaintext=JSON.stringify([...mapSources(after).values()]);
 const compressed=JSON.stringify(packet);
 return {schema:M3_SCHEMA,old_records:before.entries.length,new_records:after.entries.length,
  full_new_state_chars:[...plaintext].length,
  m3_delta_chars:[...compressed].length,
  compression_ratio:+([...plaintext].length/[...compressed].length).toFixed(3),
  packet,limits:["Both versions and the codebook are assumed already cached and checked",
   "External fetch, archive history, GPT tokenizer and task-correctness costs excluded"]};
}
