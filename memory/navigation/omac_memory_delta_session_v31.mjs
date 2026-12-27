// OMAC M3.1: session-relative compact transport of exact M3 source-state deltas.
// This deliberately does NOT claim full end-to-end/token economy. Receiver must have
// locally pinned the FULL baseline Git SHA and codebook SHA, and independently
// verified the FULL target source before a final SOURCE_MATCH claim.
import {buildM3Delta,applyM3Delta} from "./omac_memory_delta_v3.mjs";
const SHA=/^[a-f0-9]{40}$/;
const SESSION_SCHEMA="OMAC_M31_SESSION_V1";
const isObject=x=>x!==null&&typeof x==="object"&&!Array.isArray(x);
const exactKeys=(x,keys)=>Object.keys(x).sort().join("|")===keys.slice().sort().join("|");
const fail=s=>{throw Error(s);};
export function makeM31Session(beforeSha,bookSha){
 if(!SHA.test(beforeSha||"")||!SHA.test(bookSha||""))fail("INVALID_SOURCE_PIN");
 // Short tag is only a lookup hint, NOT authentication; full SHAs remain in session.
 return {schema:SESSION_SCHEMA,session_id:"S"+beforeSha.slice(0,8)+bookSha.slice(0,8),
  baseline_sha:beforeSha,codebook_sha:bookSha};
}
function checkSession(s){
 if(!isObject(s)||!exactKeys(s,["schema","session_id","baseline_sha","codebook_sha"])||
 s.schema!==SESSION_SCHEMA||!SHA.test(s.baseline_sha||"")||!SHA.test(s.codebook_sha||"")||
 s.session_id!=="S"+s.baseline_sha.slice(0,8)+s.codebook_sha.slice(0,8))
 fail("BAD_M31_SESSION");
}
export function packM31(before,after,book,session,targetSha){
 checkSession(session);
 if(!SHA.test(targetSha||"")||targetSha===session.baseline_sha)fail("BAD_TARGET_SHA");
 const old=buildM3Delta(before,after,book,{
  beforeSha:session.baseline_sha,afterSha:targetSha,bookSha:session.codebook_sha});
 return {v:31,s:session.session_id,t:targetSha,a:old.a,u:old.u,d:old.d};
}
export function unpackM31(before,after,book,session,packet,sourcePins={}){
 checkSession(session);
 if(!isObject(packet)||!exactKeys(packet,["v","s","t","a","u","d"])||
  packet.v!==31||packet.s!==session.session_id||!SHA.test(packet.t||"")||
  !Array.isArray(packet.a)||!Array.isArray(packet.u)||!Array.isArray(packet.d))
 fail("BAD_M31_PACKET");
 // Full independent pin assertions are REQUIRED, not merely session-prefix checks.
 if(sourcePins.baseline_sha!==session.baseline_sha||
    sourcePins.codebook_sha!==session.codebook_sha||
    sourcePins.target_sha!==packet.t)
 fail("UNVERIFIED_SOURCE_PIN_OR_CACHE_MISS");
 // The underlying M3 checks the EXACT contents against the already retrieved target.
 const verified=applyM3Delta(before,after,book,{
  m:"M3",f:session.baseline_sha,t:packet.t,k:session.codebook_sha,
  n0:before.entries.length,n1:after.entries.length,
  a:packet.a,u:packet.u,d:packet.d
 },{beforeSha:session.baseline_sha,afterSha:packet.t,bookSha:session.codebook_sha});
 return {...verified,transport_version:31,
  confidence:"SOURCE_STATE_MATCH_ONLY",
  warning:"Source Git blobs and codebook must be independently verified; full cold fetch and tokenizer costs are EXCLUDED."};
}
export function measureM31(before,after,book,session,targetSha){
 const delta=packM31(before,after,book,session,targetSha);
 const baseline=JSON.stringify(after.entries.map(({id,status,evidence_tier,related_ids,source_blob_sha})=>
  ({id,status,evidence_tier,related_ids,source_blob_sha})));
 const packet=JSON.stringify(delta),setup=JSON.stringify(session);
 return {schema:"OMAC_M31_SIZE_V1",baseline_chars:[...baseline].length,
  packet_chars:[...packet].length,
  ratio_warm_only:+([...baseline].length/[...packet].length).toFixed(3),
  session_setup_chars:[...setup].length,
  first_use_total_chars:[...packet].length+[...setup].length,
  ratio_first_use:+([...baseline].length/([...packet].length+[...setup].length)).toFixed(3),
  saved_warm_only_chars:[...baseline].length-[...packet].length,
  limitations:["Only complete comparable source-state projection is counted",
   "Session setup only amortizes if reused with fully pinned versions",
   "Both old and target sources plus codebook independently available; no implicit permissions",
   "True end-to-end bytes, model tokens and useful agent lifespan NOT measured"],
  packet};
}
