// OMAC HOT MEMORY CAPSULE V2 — strict, source-anchored, reversible state snapshots.
// Purpose: reduce repeated HOT context while keeping permanent archival originals unchanged.
// NOT a tokenizer, agent consciousness, runtime permission or an independent QA result.
export const SCHEMA="OMAC_HOT_CAPSULE_V2";
const mapEvidence=Object.freeze({
 SOURCE_LINKED:"S",PROVIDER_READBACK:"P",AUTHOR_REPRODUCED:"A",
 SELF_REPORTED_UNATTESTED:"R",INDEPENDENT_QA_VERIFIED:"Q",
 APPLIED_USER_RESULT:"V",UNKNOWN:"U",PENDING:"N",BLOCKED:"B"
});
const inverseEvidence=Object.freeze(Object.fromEntries(Object.entries(mapEvidence).map(([k,v])=>[v,k])));
const shaOK=x=>x===null||(typeof x==="string"&&/^[0-9a-f]{40}$/i.test(x));
const obj=x=>x!==null&&typeof x==="object"&&!Array.isArray(x);
const unique=xs=>new Set(xs).size===xs.length;
function fail(s){throw Error(s);}
function mapping(book,index){
 if(!obj(book)||!Array.isArray(book.records)||!obj(index)||!Array.isArray(index.entries))
  fail("INVALID_BOOK_OR_INDEX");
 const c2i=new Map(),i2c=new Map(),entries=new Map();
 for(const r of book.records){
  if(typeof r.code!=="string"||!/^M1\/[FGROEA]\/[0-9]{3}$/.test(r.code))fail("INVALID_CODEBOOK_CODE");
  if(c2i.has(r.code)||i2c.has(r.id))fail("DUPLICATE_CODEBOOK_ASSIGNMENT");
  c2i.set(r.code,r.id);i2c.set(r.id,r.code);
 }
 for(const e of index.entries){
  if(!e||typeof e.id!=="string"||entries.has(e.id))fail("INVALID_INDEX_ENTRY_OR_DUPLICATE");
  entries.set(e.id,e);
  if(!i2c.has(e.id))fail("UNMAPPED_INDEX_ENTRY:"+e.id);
  if(!Object.hasOwn(mapEvidence,e.evidence_tier))fail("UNKNOWN_EVIDENCE_TIER:"+e.id);
 }
 for(const id of i2c.keys())if(!entries.has(id))fail("STALE_CODEBOOK_ID:"+id);
 return {c2i,i2c,entries};
}
function originalProjection(entry){
 return {id:entry.id,status:entry.status,evidence_tier:entry.evidence_tier,
  related_ids:entry.related_ids.slice(),source_blob_sha:entry.source_blob_sha??null};
}
export function plainSnapshot(book,index,ids){
 const {entries}=mapping(book,index);
 if(!Array.isArray(ids)||!unique(ids))fail("INVALID_SELECTED_IDS");
 return ids.map(id=>{const e=entries.get(id);if(!e)fail("UNKNOWN_ID:"+id);return originalProjection(e);});
}
export function routeIds(index,role="ALL"){
 if(role==="ALL")return index.entries.map(e=>e.id);
 const route=index.routes?.[role];
 if(!route||!Array.isArray(route.ids))fail("UNKNOWN_ROUTE:"+role);
 return route.ids.slice();
}
export function packCapsule(book,index,{route="ALL",ids=null,indexBlob,codebookBlob}={}){
 if(!shaOK(indexBlob)||indexBlob===null||!shaOK(codebookBlob)||codebookBlob===null)
  fail("SOURCE_SNAPSHOT_SHA_REQUIRED");
 const {i2c}=mapping(book,index);
 const selected=ids||routeIds(index,route);
 const plain=plainSnapshot(book,index,selected);
 const statuses=[...new Set(plain.map(e=>e.status))].sort();
 const rows=plain.map(e=>{
  if(!Array.isArray(e.related_ids)||!unique(e.related_ids))fail("INVALID_RELATION_IDS:"+e.id);
  const related=e.related_ids.map(id=>{const code=i2c.get(id);if(!code)fail("UNKNOWN_RELATED_ID:"+id);return code;});
  if(!shaOK(e.source_blob_sha))fail("INVALID_SOURCE_BLOB:"+e.id);
  return [i2c.get(e.id),statuses.indexOf(e.status),mapEvidence[e.evidence_tier],related,e.source_blob_sha];
 });
 return {schema:SCHEMA,version:2,route,index_blob:indexBlob,book_blob:codebookBlob,statuses,rows};
}
export function unpackCapsule(book,index,capsule,{indexBlob,codebookBlob}={}){
 const {c2i,entries}=mapping(book,index);
 if(!obj(capsule)||capsule.schema!==SCHEMA||capsule.version!==2)fail("INVALID_CAPSULE_SCHEMA");
 if(indexBlob && capsule.index_blob!==indexBlob)fail("INDEX_SNAPSHOT_MISMATCH");
 if(codebookBlob && capsule.book_blob!==codebookBlob)fail("CODEBOOK_SNAPSHOT_MISMATCH");
 if(!shaOK(capsule.index_blob)||capsule.index_blob===null||
    !shaOK(capsule.book_blob)||capsule.book_blob===null)fail("BAD_CAPSULE_SOURCE_SHA");
 if(!Array.isArray(capsule.statuses)||!unique(capsule.statuses)||
   capsule.statuses.some(x=>typeof x!=="string"||!x.length))fail("BAD_STATUS_DICTIONARY");
 if(!Array.isArray(capsule.rows)||capsule.rows.length>1000)fail("BAD_ROWS");
 const out=[],seen=new Set();
 for(const row of capsule.rows){
  if(!Array.isArray(row)||row.length!==5)fail("BAD_ROW_SHAPE");
  const [code,stat,evidence,links,blob]=row;
  const id=c2i.get(code);
  if(!id)fail("UNKNOWN_SOURCE_CODE:"+code);
  if(seen.has(id))fail("DUPLICATE_CAPSULE_ID:"+id);
  seen.add(id);
  if(!Number.isInteger(stat)||stat<0||stat>=capsule.statuses.length)fail("BAD_STATUS_INDEX:"+code);
  if(!Object.hasOwn(inverseEvidence,evidence))fail("BAD_EVIDENCE_CODE:"+code);
  if(!Array.isArray(links)||!unique(links))fail("BAD_RELATIONS:"+code);
  const related_ids=links.map(ref=>{const xid=c2i.get(ref);if(!xid)fail("UNKNOWN_RELATION_CODE:"+ref);return xid;});
  if(!shaOK(blob))fail("BAD_SOURCE_BLOB:"+code);
  const resolved={id,status:capsule.statuses[stat],evidence_tier:inverseEvidence[evidence],related_ids,source_blob_sha:blob};
  // A successful decode does NOT prove a source is current or truthful.
  if(!entries.has(id))fail("INDEX_SOURCE_MISSING:"+id);
  out.push(resolved);
 }
 return out;
}
export function verifyAgainstIndex(book,index,capsule,expected={}){
 const decoded=unpackCapsule(book,index,capsule,expected);
 const expectedIds=routeIds(index,capsule.route);
 if(decoded.length!==expectedIds.length||decoded.some((r,i)=>r.id!==expectedIds[i]))
  fail("ROUTE_COVERAGE_OR_ORDER_MISMATCH");
 const canonical=plainSnapshot(book,index,expectedIds);
 if(JSON.stringify(decoded)!==JSON.stringify(canonical))fail("SNAPSHOT_CONTENT_MISMATCH");
 return {ok:true,records:decoded.length,unchanged_fields:["id","status","evidence_tier","related_ids","source_blob_sha"],
   warning:"Author-level deterministic consistency only; not agent cognition, live source validity or independent QA"};
}
function utf8Length(value) {
 let bytes=0;
 for(const c of value){const n=c.codePointAt(0);bytes+=n<=127?1:n<=2047?2:n<=65535?3:4;}
 return bytes;
}
export function compareSizes(book,index,params){
 const capsule=packCapsule(book,index,params);
 const plain=plainSnapshot(book,index,routeIds(index,params.route||"ALL"));
 const full=JSON.stringify(plain),hot=JSON.stringify(capsule);
 return {route:params.route||"ALL",records:plain.length,baseline_chars:Array.from(full).length,
  capsule_chars:Array.from(hot).length,ratio:Array.from(full).length/Array.from(hot).length,
  chars_saved:Array.from(full).length-Array.from(hot).length,
  baseline_utf8_bytes:utf8Length(full),
  capsule_utf8_bytes:utf8Length(hot),
  caveat:"Equal state/provenance fields only. Cold dictionary and original source fetch overhead excluded; not GPT token count."};
}
