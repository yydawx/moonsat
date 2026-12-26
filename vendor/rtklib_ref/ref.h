#ifndef MOONSAT_REF_H
#define MOONSAT_REF_H

/* Minimal RTKLIB-compatible types for the conformance oracle. */

typedef struct {
  double time;
  double sec;
} gtime_t;

typedef struct {
  int prn; /* [moonsat] BDS PRN (1..63); oracle GEO rule prn<=5 (upstream master) */
  double toe, toes, toc;
  double A, e, i0, OMG0, omg, M0, deln, OMGd, idot;
  double cuc, cus, crc, crs, cic, cis;
  double f0, f1, f2;
} eph_t;

/* out: x, y, z, vx, vy, vz, clock_bias, clock_drift */
void ref_state(gtime_t t, const eph_t *eph, double *out);

#endif
