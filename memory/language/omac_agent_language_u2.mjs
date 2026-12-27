// OMAC U2 compact informational message transport — opt-in, not auth or executable commands.
// No executable payloads; L1 identifiers preserve append-only semantics. Requires shared lexicon version.
import {encodeU1,decodeU1} from "./omac_agent_language_l1.mjs";
const ACTORS={T01:"1",T02:"2",T03:"3",T04:"4",T05:"5","NODE-00":"a","NODE-01":"b","NODE-02":"c",FOUNDER:"f",UNVERIFIED:"u"};
const REVERSE=Object.fromEntries(Object.entries(ACTORS).map(([k,v])=>[v,k]));
const SHORT=/^[A-Z][0-9]{3}$/;
const SOURCE=/^M1\/[FGROEA]\/\d{3}$/;
const TERM=/^L1\/[AMSTEGDCNRPO]\/\d{3}$/;
const plain=(code,prefix,re)=>{if(!re.test(code))throw Error("U2_BAD_CANONICAL_ID");return code.replace(prefix,"").replace("/","");};
const expand=(short,prefix,alphabet)=>{
 if(short==="-"&&prefix==="M1")return "-";
 if(typeof short!=="string"||!SHORT.test(short)||!alphabet.includes(short[0]))throw Error("U2_BAD_COMPACT_CODE");
 return prefix+"/"+short[0]+"/"+short.slice(1);
};
export function encodeU2(lexicon,book,payload){
 const legacy=encodeU1(lexicon,book,payload);
 const f=legacy.split("|");
 const actor=ACTORS[f[2]];
 if(!actor)throw Error("U2_UNKNOWN_ACTOR");
 const source=f[3]==="-"?"-":plain(f[3],"M1/",SOURCE);
 return ["U2",f[1],actor,source,plain(f[4],"L1/",TERM),plain(f[5],"L1/",TERM),f[6]].join("|");
}
export function decodeU2(lexicon,book,packet){
 if(typeof packet!=="string"||packet.length>192)throw Error("U2_BAD_SIZE");
 const f=packet.split("|");
 if(f.length!==7||f[0]!=="U2")throw Error("U2_BAD_GRAMMAR");
 const actor=REVERSE[f[2]];
 if(!actor)throw Error("U2_UNKNOWN_ACTOR");
 const source=expand(f[3],"M1","FGROEA");
 const predicate=expand(f[4],"L1","AMSTEGDCNRPO");
 const object=expand(f[5],"L1","AMSTEGDCNRPO");
 const u1=["U1",f[1],actor,source,predicate,object,f[6]].join("|");
 const decoded=decodeU1(lexicon,book,u1);
 if(encodeU2(lexicon,book,decoded)!==packet)throw Error("U2_NONCANONICAL");
 return {...decoded,v:"U2",legacy_u1:u1,notice:"U2 data only; actor and evidence are unverified claims; validate primary source and current permission."};
}
export const U2_LEGACY="U1";
export const U2_ACTOR_CODES=Object.freeze({...ACTORS});
