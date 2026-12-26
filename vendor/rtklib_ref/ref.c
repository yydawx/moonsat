/*
 * Reference eph2pos implementation for moonsat conformance tests.
 *
 * Extracted from RTKLIB src/ephemeris.c, eph2pos()
 * Copyright (c) 2007-2021, T. Takasu.
 * Licensed under the BSD 2-Clause license (see LICENSE.rtklib).
 *
 * Modifications for this oracle are marked [moonsat]:
 *   - system selection is hard-wired to BDS (SYS_CMP), prn = eph->prn
 *     (mirrors upstream master prn<=5 GEO rule; upstream rtklib_2.4.3 branch
 *     uses prn<=5 || prn>=59)
 *   - the position variance output (var_uraeph) is dropped
 *   - minimal type/macro definitions so this file builds standalone
 *   - ephemeris/epoch times stored as plain double seconds (caller keeps
 *     |t - toe| within half a week; conformance fixtures stay within 3600 s)
 *   - RTOL_KEPLER set to 1E-12 to share tolerance with the MoonBit library
 *     (upstream master uses 1E-14, rtklib_2.4.3 branch uses 1E-13)
 *   - non-positive A or non-converged Kepler solve returns zeroed rs/dts
 *     deterministically (upstream master leaves rs unspecified on overflow)
 * Physical constants and formula structure otherwise mirror upstream RTKLIB.
 */
#include <math.h>
#include <stddef.h>

#include "ref.h"

#define MU_CMP   3.986004418E14   /* earth gravitational constant   ref [9] */
#define OMGE_CMP 7.292115E-5      /* earth angular velocity (rad/s) ref [9] */
#define CLIGHT   299792458.0      /* speed of light (m/s) */
#define SQR(x)   ((x) * (x))
#define SIN_5    -0.0871557427476582 /* sin(-5.0 deg) */
#define COS_5    0.9961946980917456  /* cos(-5.0 deg) */
#define RTOL_KEPLER 1E-12         /* [moonsat] shared with MoonBit (upstream master: 1E-14) */
#define MAX_ITER_KEPLER 30

static double timediff(gtime_t t1, gtime_t t2) {
  return (t1.time + t1.sec) - (t2.time + t2.sec);
}

/* [moonsat] the trimmed eph_t stores times as plain seconds */
static gtime_t sec2g(double sec) {
  gtime_t g;
  g.time = 0.0;
  g.sec = sec;
  return g;
}

/* [moonsat] forked from RTKLIB eph2pos(); BDS only, variance dropped */
static void ref_eph2pos(gtime_t time, const eph_t *eph, double *rs, double *dts) {
  double tk, M, E, Ek, sinE, cosE, u, r, i, O, sin2u, cos2u, x, y, sinO, cosO,
      cosi, mu, omge;
  double xg, yg, zg, sino, coso;
  int n, prn;

  if (eph->A <= 0.0) { /* [moonsat] guard */
    rs[0] = rs[1] = rs[2] = *dts = 0.0;
    return;
  }
  tk = timediff(time, sec2g(eph->toe)); /* [moonsat] */

  prn = eph->prn; /* [moonsat] */
  mu = MU_CMP;
  omge = OMGE_CMP;

  M = eph->M0 + (sqrt(mu / (eph->A * eph->A * eph->A)) + eph->deln) * tk;

  for (n = 0, E = M, Ek = 0.0; fabs(E - Ek) > RTOL_KEPLER && n < MAX_ITER_KEPLER;
       n++) {
    Ek = E;
    E -= (E - eph->e * sin(E) - M) / (1.0 - eph->e * cos(E));
  }
  if (n >= MAX_ITER_KEPLER) { /* [moonsat] deterministic zero on non-convergence */
    rs[0] = rs[1] = rs[2] = *dts = 0.0;
    return;
  }
  sinE = sin(E);
  cosE = cos(E);

  u = atan2(sqrt(1.0 - eph->e * eph->e) * sinE, cosE - eph->e) + eph->omg;
  r = eph->A * (1.0 - eph->e * cosE);
  i = eph->i0 + eph->idot * tk;
  sin2u = sin(2.0 * u);
  cos2u = cos(2.0 * u);
  u += eph->cus * sin2u + eph->cuc * cos2u;
  r += eph->crs * sin2u + eph->crc * cos2u;
  i += eph->cis * sin2u + eph->cic * cos2u;
  x = r * cos(u);
  y = r * sin(u);
  cosi = cos(i);

  /* beidou geo satellite (ref [9]) */
  if (prn <= 5) {
    O = eph->OMG0 + eph->OMGd * tk - omge * eph->toes;
    sinO = sin(O);
    cosO = cos(O);
    xg = x * cosO - y * cosi * sinO;
    yg = x * sinO + y * cosi * cosO;
    zg = y * sin(i);
    sino = sin(omge * tk);
    coso = cos(omge * tk);
    rs[0] = xg * coso + yg * sino * COS_5 + zg * sino * SIN_5;
    rs[1] = -xg * sino + yg * coso * COS_5 + zg * coso * SIN_5;
    rs[2] = -yg * SIN_5 + zg * COS_5;
  } else {
    O = eph->OMG0 + (eph->OMGd - omge) * tk - omge * eph->toes;
    sinO = sin(O);
    cosO = cos(O);
    rs[0] = x * cosO - y * cosi * sinO;
    rs[1] = x * sinO + y * cosi * cosO;
    rs[2] = y * sin(i);
  }
  tk = timediff(time, sec2g(eph->toc)); /* [moonsat] */
  *dts = eph->f0 + eph->f1 * tk + eph->f2 * tk * tk;

  /* relativity correction */
  *dts -= 2.0 * sqrt(mu * eph->A) * eph->e * sinE / SQR(CLIGHT);
}

void ref_state(gtime_t t, const eph_t *eph, double *out) {
  double rs[3], dts, rst[3], dtst, tt = 1E-3;
  gtime_t t1;

  ref_eph2pos(t, eph, rs, &dts);
  t1 = t;
  t1.sec += tt;
  ref_eph2pos(t1, eph, rst, &dtst);

  out[0] = rs[0];
  out[1] = rs[1];
  out[2] = rs[2];
  out[3] = (rst[0] - rs[0]) / tt;
  out[4] = (rst[1] - rs[1]) / tt;
  out[5] = (rst[2] - rs[2]) / tt;
  out[6] = dts;
  out[7] = (dtst - dts) / tt;
}
