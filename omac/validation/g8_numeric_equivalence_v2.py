#!/usr/bin/env python3
"""OMAC G8: compare row-level numerical equivalence, not SHA equality.
Read-only and offline; no physical device attestation or watcher integration.
"""
from decimal import Decimal,ROUND_HALF_EVEN
import copy
import g8_numeric_evidence_v1 as v1

def compare(left,right):
    a=v1.verify(left)
    b=v1.verify(right)
    if (left['node'],left['batch'],left['job_id'],left['source_worker_blob']) != (
        right['node'],right['batch'],right['job_id'],right['source_worker_blob']):
        raise ValueError('DIFFERENT_JOB_OR_SOURCE')
    max_difference=0.0
    for ra,rb in zip(left['rows'],right['rows']):
        if ra['id']!=rb['id'] or ra['passed']!=rb['passed']:
            raise ValueError('MISMATCHED_ROW_ID_OR_THRESHOLD')
        for field in ('r','h'):
            if abs(ra[field]-rb[field])>1e-12:raise ValueError('MISMATCHED_INPUT_PARAMETERS')
        d=abs(ra['relative_error']-rb['relative_error'])
        if d>v1.COMPARE_TOL:raise ValueError('NUMERIC_INEQUIVALENCE')
        max_difference=max(max_difference,d)
    return {
      'status':'NUMERICALLY_EQUIVALENT_UNATTESTED',
      'same_job':True,
      'n_rows':len(left['rows']),
      'max_relative_error_difference':max_difference,
      'tolerance':v1.COMPARE_TOL,
      'byte_identical':a['raw_rows_sha256']==b['raw_rows_sha256'],
      'portable_sha_equal':a['portable_rows_sha256']==b['portable_rows_sha256'],
      'portable_sha_is_numerical_equivalence_proof':False,
      'physical_attestation':'NOT_ESTABLISHED',
      'qa':'INDEPENDENT_PENDING'
    }

def refreshed(data,index,delta):
    """Synthetic local drift test; not a way to alter or replace real receipts."""
    result=copy.deepcopy(data)
    result['rows'][index]['relative_error'] += delta
    result['raw_rows_sha256']=v1.sha(result['rows'])
    result['portable_rows_sha256']=v1.sha([v1.portable(r) for r in result['rows']])
    return result
