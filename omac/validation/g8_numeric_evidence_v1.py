#!/usr/bin/env python3
"""OMAC G8 numeric evidence V1. Offline opt-in; no API writes or watcher changes.
Raw SHA in same artifact is not authenticity or physical-device attestation.
"""
import argparse,hashlib,json,math,os,pathlib,platform
from decimal import Decimal,ROUND_HALF_EVEN
SCHEMA='OMAC_G8_NUMERIC_EVIDENCE_V1'
WORKER_BLOB='2e2d591ea906a137047d3065c2dd32d783801935'
TOLERANCE=5e-4
COMPARE_TOL=1e-9
QUANT=Decimal('0.00000001')
def canonical(x):
 return json.dumps(x,ensure_ascii=True,sort_keys=True,separators=(',',':'),allow_nan=False).encode('utf-8')
def sha(x):return hashlib.sha256(canonical(x)).hexdigest()
def finite(x):return type(x) in (int,float) and math.isfinite(x)
def qstr(x):
 if not finite(x):raise ValueError('NONFINITE_OR_NONNUMERIC')
 return format(Decimal(str(x)).quantize(QUANT,rounding=ROUND_HALF_EVEN),'f')
def source_row(k):
 r=6.1+(k%1000)/100.;h=.001*(1+(k//1000)%100)
 obs=((r+h)**-1.5-(r-h)**-1.5)/(2*h);ref=-1.5*r**-2.5
 error=abs((obs-ref)/ref)
 return {'id':k,'r':r,'h':h,'relative_error':error,'passed':error<TOLERANCE}
def portable(row):
 return {'id':row['id'],'r':qstr(row['r']),'h':qstr(row['h']),
 'relative_error':qstr(row['relative_error']),'passed':row['passed']}
def emit(node,batch):
 if node!='NODE-00' or type(batch) is not int or not 1<=batch<=50000:raise ValueError('INVALID_NODE_BATCH')
 rows=[source_row((batch-1)*100+i) for i in range(100)]
 return {'schema':SCHEMA,'node':node,'batch':batch,'job_id':f'G8-{node}-B{batch:05d}',
 'source_worker_blob':WORKER_BLOB,'execution_scope':'LOCAL_NUMERIC_RECOMPUTATION_NOT_DEVICE_ATTESTATION',
 'platform':{'system':platform.system(),'machine':platform.machine(),'python':platform.python_version(),'implementation':platform.python_implementation()},
 'normalization':{'algorithm':'decimal-string-round-half-even','quantum':str(QUANT),
 'tolerance':TOLERANCE,'compare_tolerance':COMPARE_TOL},'rows':rows,
 'raw_rows_sha256':sha(rows),'portable_rows_sha256':sha([portable(x) for x in rows]),
 'qa':'PENDING_INDEPENDENT'}
def verify(data):
 if type(data) is not dict or data.get('schema')!=SCHEMA:raise ValueError('UNSUPPORTED_SCHEMA')
 node,batch=data.get('node'),data.get('batch')
 if node!='NODE-00' or type(batch) is not int or not 1<=batch<=50000:raise ValueError('INVALID_NODE_BATCH')
 if data.get('job_id')!=f'G8-{node}-B{batch:05d}' or data.get('source_worker_blob')!=WORKER_BLOB:raise ValueError('SOURCE_OR_JOB_ID_MISMATCH')
 if data.get('execution_scope')!='LOCAL_NUMERIC_RECOMPUTATION_NOT_DEVICE_ATTESTATION':raise ValueError('INVALID_SCOPE')
 if data.get('normalization')!={'algorithm':'decimal-string-round-half-even','quantum':str(QUANT),'tolerance':TOLERANCE,'compare_tolerance':COMPARE_TOL}:raise ValueError('NORMALIZATION_VERSION_MISMATCH')
 rows=data.get('rows')
 if type(rows) is not list or len(rows)!=100:raise ValueError('INVALID_ROW_COUNT')
 if sha(rows)!=data.get('raw_rows_sha256'):raise ValueError('RAW_INTEGRITY_MISMATCH')
 if type(data.get('platform')) is not dict or not all(type(data['platform'].get(k)) is str and data['platform'][k] for k in ('system','machine','python','implementation')):raise ValueError('MISSING_PLATFORM_PROVENANCE')
 measured=[]
 for i,row in enumerate(rows):
  k=(batch-1)*100+i
  if type(row) is not dict or set(row)!={'id','r','h','relative_error','passed'}:raise ValueError(f'BAD_ROW_FIELDS_{i}')
  if type(row['id']) is not int or row['id']!=k or type(row['passed']) is not bool:raise ValueError(f'ROW_ID_OR_PASS_MISMATCH_{i}')
  if not all(finite(row[x]) for x in ('r','h','relative_error')):raise ValueError(f'ROW_NONFINITE_{i}')
  expected=source_row(k)
  if abs(row['r']-expected['r'])>1e-12 or abs(row['h']-expected['h'])>1e-12:raise ValueError(f'ROW_PARAMETERS_MISMATCH_{i}')
  if abs(row['relative_error']-expected['relative_error'])>COMPARE_TOL:raise ValueError(f'ROW_NUMERIC_MISMATCH_{i}')
  if row['relative_error']<0 or row['relative_error']>=TOLERANCE or row['passed'] is not True:raise ValueError(f'ROW_THRESHOLD_MISMATCH_{i}')
  measured.append(row['relative_error'])
 p=sha([portable(row) for row in rows])
 if p!=data.get('portable_rows_sha256'):raise ValueError('PORTABLE_DIGEST_MISMATCH')
 return {'status':'NUMERIC_CONTRACT_PASS_UNATTESTED','node':node,'batch':batch,'rows':100,
 'max_relative_error':max(measured),'raw_rows_sha256':data['raw_rows_sha256'],
 'portable_rows_sha256':p,'physical_attestation':'NOT_ESTABLISHED','independent_qa':'PENDING'}
def main():
 p=argparse.ArgumentParser();p.add_argument('action',choices=('emit','verify'))
 p.add_argument('--node',default='NODE-00');p.add_argument('--batch',type=int);p.add_argument('--file',required=True);a=p.parse_args()
 path=pathlib.Path(a.file)
 if a.action=='emit':
  if path.exists():raise SystemExit('REFUSE_OVERWRITE_EXISTING_EVIDENCE')
  data=emit(a.node,a.batch);verify(data);path.parent.mkdir(parents=True,exist_ok=True)
  with path.open('x',encoding='utf-8') as f:
   f.write(canonical(data).decode()+'\n');f.flush();os.fsync(f.fileno())
  print(json.dumps({'created':str(path),'raw_rows_sha256':data['raw_rows_sha256']},sort_keys=True))
 else:print(json.dumps(verify(json.loads(path.read_text(encoding='utf-8'))),sort_keys=True))
if __name__=='__main__':main()
