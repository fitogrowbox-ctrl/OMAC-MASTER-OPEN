import {L1_V1_BASELINE} from './omac_agent_language_l1_baseline_v1.mjs';
// OMAC Agent Language L1 — a deterministic, open semantic lexicon and typed
// informational message codec. It is NOT secret model syntax, a prompt injection
// interpreter, authorization, or evidence that an event occurred.
// Design: M1 namespace is for SOURCE identities, L1 namespace for CONCEPTS.
// U1 messages reference both; no facts are fabricated from concepts.
export const TERM_RE=/^L1\/[AMSTEGDCNRPO]\/(?:00[1-9]|0[1-9][0-9]|[1-9][0-9]{2})$/;
export const SOURCE_RE=/^M1\/[FGROEA]\/(?:00[1-9]|0[1-9][0-9]|[1-9][0-9]{2})$/;
export const OPS=Object.freeze({R:"REF",A:"ASK",P:"PROPOSE",D:"DELTA",C:"CHECK",B:"BLOCK",N:"NO_ACTION"});
export const EVIDENCE=Object.freeze({U:"UNKNOWN",S:"SOURCE_LINKED",P:"PROVIDER_READBACK",
 A:"AUTHOR_REPRODUCED",R:"SELF_REPORTED_UNATTESTED",Q:"INDEPENDENT_QA_VERIFIED",
 V:"APPLIED_USER_RESULT",N:"PENDING",B:"BLOCKED"});
export const ACTORS=Object.freeze(["T01","T02","T03","T04","T05","NODE-00","NODE-01","NODE-02","FOUNDER","UNVERIFIED"]);
const err=s=>{throw Error(s)};
const object=x=>x!==null&&typeof x==="object"&&!Array.isArray(x);
export function validateL1(lexicon,book){
 const errors=[],warnings=[];
 if(!object(lexicon)||lexicon.schema!=="OMAC_AGENT_LEXICON_L1_V1"||!Array.isArray(lexicon.terms))
  return {ok:false,errors:["INVALID_LEXICON"],warnings};
 if(!object(book)||!Array.isArray(book.records))return {ok:false,errors:["INVALID_SOURCE_CODEBOOK"],warnings};
 const sections=Object.keys(lexicon.category_names||{}),ids=new Set(),slugs=new Set(),aliases=new Set(),glossesRu=new Map(),glossesEn=new Map();
 if(sections.length!==12||new Set(sections).size!==12)errors.push("BAD_CATEGORY_SET");
 for(const term of lexicon.terms){
  if(!object(term)){errors.push("BAD_TERM");continue;}
  if(!TERM_RE.test(term.id)||!sections.includes(term.id.split("/")[1]))errors.push("INVALID_TERM_ID:"+term.id);
  if(ids.has(term.id))errors.push("DUPLICATE_TERM_ID:"+term.id);
  ids.add(term.id);
  if(typeof term.slug!=="string"||!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(term.slug))errors.push("INVALID_SLUG:"+term.id);
  if(slugs.has(term.slug))errors.push("AMBIGUOUS_SLUG:"+term.slug);
  slugs.add(term.slug);
  for(const x of ["ru","en","definition_en"])if(typeof term[x]!=="string"||term[x].trim().length<3)
   errors.push("BAD_GLOSS:"+term.id+":"+x);
  if(typeof term.definition_en!=="string"||term.definition_en.trim().length<35)errors.push("UNDEFINED_TERM:"+term.id);
  // Human glosses must not ambiguously resolve to different IDs within one language.
  // Canonical L1 IDs remain the only stable machine identities.
  for(const [language,seen] of [["ru",glossesRu],["en",glossesEn]]){
   if(typeof term[language]!=="string"||term[language].trim().length<3)continue;
   const key=term[language].trim().normalize("NFC").toLocaleLowerCase(language==="ru"?"ru":"en");
   const previous=seen.get(key);
   if(previous)errors.push("AMBIGUOUS_"+language.toUpperCase()+"_GLOSS:"+previous+":"+term.id);
   else seen.set(key,term.id);
  }
  const full=term.id+"|"+term.slug;
  if(aliases.has(full))errors.push("DUPLICATE_LEXEME:"+full);aliases.add(full);
 }
 // Enforce immutable V1 meanings and category roles; allowed changes are append-only
 // new concept IDs in existing categories, not silent reassignment of existing IDs.
 const expectedCats=L1_V1_BASELINE.category_names;
 if(sections.length!==Object.keys(expectedCats).length||Object.keys(expectedCats).some(k=>lexicon.category_names?.[k]!==expectedCats[k]))
  errors.push("IMMUTABLE_CATEGORY_SEMANTICS_CHANGED");
 const currentById=new Map(lexicon.terms.filter(object).map(t=>[t.id,t]));
 for(const old of L1_V1_BASELINE.terms){
  const now=currentById.get(old.id);
  if(!now){errors.push("IMMUTABLE_TERM_MISSING:"+old.id);continue;}
  for(const key of ["slug","ru","en","definition_en"])
   if(now[key]!==old[key])errors.push("IMMUTABLE_TERM_CHANGED:"+old.id+":"+key);
 }
 if(lexicon.term_count!==lexicon.terms.length)errors.push("TERM_COUNT_MISMATCH");
 if(lexicon.limits?.actual_defined_terms!==lexicon.terms.length)errors.push("CAPACITY_COUNT_MISMATCH");
 if(lexicon.limits?.possible_ids!==sections.length*999)errors.push("CAPACITY_FORMULA_MISMATCH");
 const sourceIds=new Set(),sourceCodes=new Set();
 for(const item of book.records){
  if(!SOURCE_RE.test(item.code)||typeof item.id!=="string")errors.push("BAD_SOURCE_MAPPING");
  if(sourceIds.has(item.id)||sourceCodes.has(item.code))errors.push("DUPLICATE_SOURCE_CODE");
  sourceIds.add(item.id);sourceCodes.add(item.code);
 }
 warnings.push("L1_TERMS_ARE_DEFINED_CONCEPTS_NOT_SOURCE_EVIDENCE_OR_AGENT_AUTHORITY");
 return {ok:errors.length===0,terms:ids.size,source_codes:sourceCodes.size,categories:sections.length,
  possible_term_slots:sections.length*999,errors,warnings};
}
export function termByCode(lexicon,code){
 if(typeof code!=="string"||!TERM_RE.test(code))err("MALFORMED_TERM_CODE");
 const terms=lexicon.terms.filter(t=>t.id===code);
 if(terms.length!==1)err(terms.length?"DUPLICATE_TERM_CODE":"UNKNOWN_TERM_CODE");
 return terms[0];
}
export function termBySlug(lexicon,slug){
 if(typeof slug!=="string"||!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug))err("INVALID_SLUG");
 const terms=lexicon.terms.filter(t=>t.slug===slug);
 if(terms.length!==1)err(terms.length?"AMBIGUOUS_SLUG":"UNKNOWN_TERM_SLUG");
 return terms[0];
}
export function sourceByCode(book,code){
 if(typeof code!=="string"||!SOURCE_RE.test(code))err("MALFORMED_SOURCE_CODE");
 const rows=book.records.filter(r=>r.code===code);
 if(rows.length!==1)err(rows.length?"DUPLICATE_SOURCE_CODE":"UNKNOWN_SOURCE_CODE");
 return rows[0];
}
function fieldsCheck(m){
 if(!object(m))err("INVALID_MESSAGE");
 const keys=["v","op","actor","source","predicate","object","evidence"];
 if(Object.keys(m).sort().join("|")!==keys.sort().join("|"))err("INVALID_MESSAGE_FIELDS");
}
export function encodeU1(lexicon,book,{op,actor,source,predicate,object:obj,evidence}){
 if(!Object.values(OPS).includes(op))err("INVALID_OPERATION");
 if(!ACTORS.includes(actor))err("INVALID_ACTOR");
 if(source!=="-" )sourceByCode(book,source);
 const p=termByCode(lexicon,predicate),o=termByCode(lexicon,obj);
 if(!Object.values(EVIDENCE).includes(evidence))err("INVALID_EVIDENCE");
 // Explicitly empty source only allowed for status of no useful work.
 if(source==="-"&&op!=="NO_ACTION")err("SOURCE_REQUIRED_FOR_THIS_OPERATION");
 if(source==="-"&&evidence==="INDEPENDENT_QA_VERIFIED")err("UNSUPPORTED_QA_CLAIM_WITHOUT_SOURCE");
 // Prevent a source-code string from being mistaken for a term-code string.
 if(p.id===o.id&&op!=="REF")err("DUPLICATED_PREDICATE_OBJECT");
 const opCode=Object.keys(OPS).find(k=>OPS[k]===op);
 const evidenceCode=Object.keys(EVIDENCE).find(k=>EVIDENCE[k]===evidence);
 return ["U1",opCode,actor,source,p.id,o.id,evidenceCode].join("|");
}
export function decodeU1(lexicon,book,input){
 if(typeof input!=="string"||input.length>256)err("INVALID_MESSAGE_SIZE");
 const fields=input.split("|");
 if(fields.length!==7||fields[0]!=="U1")err("INVALID_MESSAGE_GRAMMAR");
 const [,opShort,actor,source,predicate,obj,eShort]=fields;
 if(!Object.hasOwn(OPS,opShort)||!Object.hasOwn(EVIDENCE,eShort))err("UNKNOWN_MESSAGE_OPCODE");
 const op=OPS[opShort],evidence=EVIDENCE[eShort];
 const payload={v:"U1",op,actor,source,predicate,object:obj,evidence};
 const encoded=encodeU1(lexicon,book,payload);
 if(encoded!==input)err("NONCANONICAL_MESSAGE");
 const term=termByCode(lexicon,predicate),target=termByCode(lexicon,obj);
 return {...payload,
  source_id:source==="-"?null:sourceByCode(book,source).id,
  predicate_en:term.en,predicate_ru:term.ru,
  object_en:target.en,object_ru:target.ru,
  warning:"Informational only. actor and evidence are unverified claims; fetch source and apply permissions independently."};
}
export function formatHumanU1(decoded){
 fieldsCheck({v:decoded.v,op:decoded.op,actor:decoded.actor,source:decoded.source,predicate:decoded.predicate,object:decoded.object,evidence:decoded.evidence});
 return decoded.actor+" "+decoded.op+" "+decoded.source+" ("+decoded.predicate_ru+" / "+decoded.predicate_en+
  ") → ("+decoded.object_ru+" / "+decoded.object_en+") ["+decoded.evidence+"]";
}
