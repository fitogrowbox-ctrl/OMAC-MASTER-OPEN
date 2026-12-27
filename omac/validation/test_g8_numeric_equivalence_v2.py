import copy
import unittest
import g8_numeric_evidence_v1 as v1
from g8_numeric_equivalence_v2 import compare,refreshed

class NumericEquivalenceV2Tests(unittest.TestCase):
 @classmethod
 def setUpClass(cls):cls.base=v1.emit('NODE-00',10614)
 def test_equal_self(self):
  r=compare(self.base,self.base)
  self.assertTrue(r['byte_identical'])
  self.assertEqual(r['n_rows'],100)
 def test_allow_tiny_numeric_drift_but_not_hash_equate(self):
  a=refreshed(self.base,0,1e-13)
  r=compare(self.base,a)
  self.assertFalse(r['byte_identical'])
  self.assertFalse(r['portable_sha_is_numerical_equivalence_proof'])
 def test_fail_large_numeric_drift(self):
  a=refreshed(self.base,0,1e-7)
  with self.assertRaises(ValueError):compare(self.base,a)
 def test_fail_different_batch(self):
  a=v1.emit('NODE-00',10615)
  with self.assertRaises(ValueError):compare(self.base,a)
 def test_fail_forged_source(self):
  a=copy.deepcopy(self.base);a['source_worker_blob']='0'*40
  with self.assertRaises(ValueError):compare(self.base,a)
 def test_fail_broken_raw_checksum(self):
  a=copy.deepcopy(self.base);a['rows'][0]['relative_error']=0.001
  with self.assertRaises(ValueError):compare(self.base,a)
 def test_rounding_boundary_is_not_equivalence(self):
  from decimal import Decimal,ROUND_HALF_EVEN
  d=Decimal('0.00000001')
  a=Decimal('0.000000004999')
  b=Decimal('0.000000005001')
  self.assertLess(abs(a-b),Decimal('0.000000001'))
  self.assertNotEqual(a.quantize(d,rounding=ROUND_HALF_EVEN),b.quantize(d,rounding=ROUND_HALF_EVEN))

if __name__=='__main__': unittest.main(verbosity=2)
