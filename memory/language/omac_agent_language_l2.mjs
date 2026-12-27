// OMAC L2 / U3: 3,000 addressable, reversible informational terms.
// 300 immutable atomic terms from L1.1 + 2,700 defined subject/process compounds.
// Not an executable action format, sender authentication or independent scientific claim.
import {OPS,EVIDENCE,ACTORS,termByCode,sourceByCode} from "./omac_agent_language_l1.mjs";
const CATS="AMSTEGDCNRPO";
const UACT={T01:"1",T02:"2",T03:"3",T04:"4",T05:"5","NODE-00":"a","NODE-01":"b","NODE-02":"c",FOUNDER:"f",UNVERIFIED:"u"};
const AREV=Object.fromEntries(Object.entries(UACT).map(([k,v])=>[v,k]));
const full=/^L1\/([AMSTEGDCNRPO])\/(00[1-9]|0[1-9][0-9]|[12][0-9]{2})$/;
const short=/^([AMSTEGDCNRPO])(00[1-9]|0[1-9][0-9]|[12][0-9]{2})$/;
const srcShort=/^[FGROEA]\d{3}$/;
const invalid=code=>{throw Error(code)};
export function termByCodeL2(atomic,rule,id){
 if(typeof id!=="string"||!full.test(id))invalid("L2_MALFORMED_TERM_CODE");
 const [,cat,number]=id.match(full),n=Number(number);
 if(n<=25)return termByCode(atomic,id);
 if(n>250)invalid("L2_UNDEFINED_TERM_CODE");
 const index=n-26,root=rule?.roots?.[cat]?.[Math.floor(index/25)],facet=rule?.facets?.[index%25];
 if(!root||!facet||rule?.schema!=="OMAC_L2_FACTORED_LEXICON_RULES_V1")invalid("L2_MISSING_RULES");
 return {id,slug:root.slug+"-"+facet.slug,ru:root.ru+" — "+facet.ru,
         en:root.en+" "+facet.en,
         definition_en:"For "+root.en+": "+facet.definition_en+" Subject scope: "+root.definition_en,
         kind:"FACTORED_SUBJECT_PROCESS",root_key:root.slug,facet_key:facet.slug};
}
export function expandL2(atomic,rule){
 const terms=[];
 for(const cat of CATS)for(let n=1;n<=250;n++)
  terms.push(termByCodeL2(atomic,rule,"L1/"+cat+"/"+String(n).padStart(3,"0")));
 return terms;
}
export function validateL2(atomic,rule){
 const errors=[],terms=expandL2(atomic,rule);
 if(rule?.version!=="2.0.0"||rule?.parent_git_blob!=="77f2f2a3f7e680505cfadbdf790d086b2e4ad54e")errors.push("WRONG_RULE_VERSION_OR_PARENT");
 if(atomic?.version!=="1.1.0"||atomic?.term_count!==300)errors.push("WRONG_ATOMIC_VERSION");
 const ids=new Set(),slugs=new Set(),ru=new Set(),en=new Set();
 for(const t of terms){
  if(ids.has(t.id))errors.push("DUPLICATE_ID:"+t.id);ids.add(t.id);
  if(slugs.has(t.slug))errors.push("DUPLICATE_SLUG:"+t.slug);slugs.add(t.slug);
  const keyRu=t.ru.trim().normalize("NFC").toLocaleLowerCase("ru");
  const keyEn=t.en.trim().normalize("NFC").toLocaleLowerCase("en");
  if(ru.has(keyRu))errors.push("AMBIGUOUS_RU:"+t.id);ru.add(keyRu);
  if(en.has(keyEn))errors.push("AMBIGUOUS_EN:"+t.id);en.add(keyEn);
  if(typeof t.definition_en!=="string"||t.definition_en.length<35)errors.push("MISSING_DEFINITION:"+t.id);
 }
 if(rule.root_count!==108||rule.facet_count!==25||rule.generated_compositional_terms!==2700||rule.total_defined_semantic_entries!==3000)errors.push("WRONG_RULE_COUNTS");
 if(terms.length!==3000)errors.push("BAD_TERM_COUNT");
 return {ok:errors.length===0,terms:terms.length,atomic:300,composed:2700,ids:ids.size,slugs:slugs.size,ru:ru.size,en:en.size,errors,warning:"Composed terms are defined by subject/process grammar, not individually curated standalone natural-language roots."};
}
export function encodeU3(atomic,rule,book,{op,actor,source,predicate,object:obj,evidence}){
 if(!Object.values(OPS).includes(op))invalid("U3_BAD_OP");
 if(!ACTORS.includes(actor))invalid("U3_BAD_ACTOR");
 if(!Object.values(EVIDENCE).includes(evidence))invalid("U3_BAD_EVIDENCE");
 if(source==="-"&&op!=="NO_ACTION")invalid("U3_SOURCE_REQUIRED");
 if(source!=="-")sourceByCode(book,source);
 termByCodeL2(atomic,rule,predicate);termByCodeL2(atomic,rule,obj);
 if(predicate===obj&&op!=="REF")invalid("U3_DUPLICATE_PREDICATE");
 const opCode=Object.keys(OPS).find(k=>OPS[k]===op);
 const evidenceCode=Object.keys(EVIDENCE).find(k=>EVIDENCE[k]===evidence);
 const sourceCompact=source==="-"?"-":source.replace("M1/","").replace("/","");
 return ["U3",opCode,UACT[actor],sourceCompact,predicate.slice(3).replace("/",""),obj.slice(3).replace("/",""),evidenceCode].join("|");
}
export function decodeU3(atomic,rule,book,input){
 if(typeof input!=="string"||input.length>256)invalid("U3_BAD_SIZE");
 const f=input.split("|");
 if(f.length!==7||f[0]!=="U3")invalid("U3_BAD_GRAMMAR");
 const [,op,who,src,p,obj,e]=f;
 if(!Object.hasOwn(OPS,op)||!Object.hasOwn(EVIDENCE,e)||!Object.hasOwn(AREV,who))invalid("U3_UNKNOWN_OPCODE");
 if(src!=="-"&&!srcShort.test(src))invalid("U3_BAD_SOURCE");
 if(!short.test(p)||!short.test(obj))invalid("U3_BAD_TERM");
 const source=src==="-"?"-":"M1/"+src[0]+"/"+src.slice(1);
 const predicate="L1/"+p[0]+"/"+p.slice(1);
 const object="L1/"+obj[0]+"/"+obj.slice(1);
 const a={op:OPS[op],actor:AREV[who],source,predicate,object,evidence:EVIDENCE[e]};
 const canonical=encodeU3(atomic,rule,book,a);
 if(canonical!==input)invalid("U3_NONCANONICAL");
 const t1=termByCodeL2(atomic,rule,predicate),t2=termByCodeL2(atomic,rule,object);
 return {...a,version:"U3",predicate_en:t1.en,predicate_ru:t1.ru,object_en:t2.en,object_ru:t2.ru,
   source_id:source==="-"?null:sourceByCode(book,source).id,
   warning:"Informational only. Sender/QA labels are unverified; check current authorization and primary sources."};
}
