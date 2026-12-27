#!/usr/bin/env python3
"""Author regression tests for opt-in numeric evidence. No device execution."""
import copy,math,unittest
import g8_numeric_evidence_v1 as m
class NumericEvidenceTests(unittest.TestCase):
 @classmethod
 def setUpClass(cls):cls.good=m.emit('NODE-00',10614)
 def altered(self,fn,recompute=False):
  v=copy.deepcopy(self.good);fn(v)
  if recompute:
   v['raw_rows_sha256']=m.sha(v['rows'])
   try:v['portable_rows_sha256']=m.sha([m.portable(r) for r in v['rows']])
   except ValueError:pass
  return v
 def reject(self,v):
  with self.assertRaises(ValueError):m.verify(v)
 def test_01_valid(self):self.assertEqual(m.verify(self.good)['rows'],100)
 def test_02_tiny_drift(self):
  v=self.altered(lambda v:v['rows'][0].__setitem__('relative_error',v['rows'][0]['relative_error']+1e-13),True)
  self.assertEqual(m.verify(v)['rows'],100)
 def test_03_tamper_raw(self):self.reject(self.altered(lambda v:v['rows'][0].__setitem__('relative_error',0.01)))
 def test_04_tamper_rehashed(self):self.reject(self.altered(lambda v:v['rows'][0].__setitem__('relative_error',0.01),True))
 def test_05_wrong_id(self):self.reject(self.altered(lambda v:v['rows'][0].__setitem__('id',0),True))
 def test_06_false_pass(self):self.reject(self.altered(lambda v:v['rows'][0].__setitem__('passed',False),True))
 def test_07_missing_row(self):self.reject(self.altered(lambda v:v['rows'].pop(),True))
 def test_08_nonfinite(self):self.reject(self.altered(lambda v:v['rows'][0].__setitem__('relative_error',math.nan)))
 def test_09_wrong_norm(self):self.reject(self.altered(lambda v:v['normalization'].__setitem__('quantum','0.01')))
 def test_10_missing_provenance(self):self.reject(self.altered(lambda v:v.pop('platform')))
 def test_11_wrong_worker(self):self.reject(self.altered(lambda v:v.__setitem__('source_worker_blob','0'*40)))
 def test_12_bad_precision(self):self.reject(self.altered(lambda v:v['rows'][0].__setitem__('relative_error',v['rows'][0]['relative_error']+1e-7),True))
 def test_13_bool_id(self):self.reject(self.altered(lambda v:v['rows'][0].__setitem__('id',True),True))
 def test_14_portable_digest(self):self.reject(self.altered(lambda v:v.__setitem__('portable_rows_sha256','f'*64)))
 def test_15_wrong_batch(self):self.reject(self.altered(lambda v:v.__setitem__('batch',10615)))
 def test_16_wrong_type(self):self.reject(self.altered(lambda v:v['rows'][0].__setitem__('relative_error','0.1')))
if __name__=='__main__':unittest.main(verbosity=2)
