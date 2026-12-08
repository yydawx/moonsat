/*
 * Conformance harness: read CSV cases on stdin, print expected states.
 *
 * CSV columns (one case per line, '#' comments skipped):
 *   prn,toe,toes,toc,a,e,i0,omega0,omega,m0,delta_n,omega_dot,i_dot,
 *   cuc,cus,crc,crs,cic,cis,af0,af1,af2,t
 * Output columns:
 *   x,y,z,vx,vy,vz,clock_bias,clock_drift
 */
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#include "ref.h"

#define NCOL 23

static int parse_line(const char *line, double *f) {
  const char *p = line;
  char *end;
  int i;
  for (i = 0; i < NCOL; i++) {
    f[i] = strtod(p, &end);
    if (end == p) {
      return 0;
    }
    p = end;
    while (*p == ',' || *p == ' ' || *p == '\t') {
      p++;
    }
  }
  return 1;
}

int main(void) {
  char line[4096];
  while (fgets(line, sizeof(line), stdin)) {
    if (line[0] == '#' || line[0] == '\n' || line[0] == '\r') {
      continue;
    }
    double f[NCOL];
    if (!parse_line(line, f)) {
      fprintf(stderr, "bad csv line: %s", line);
      return 1;
    }
    eph_t eph;
    memset(&eph, 0, sizeof(eph));
    eph.prn = (int)f[0];
    eph.toe = f[1];
    eph.toes = f[2];
    eph.toc = f[3];
    eph.A = f[4];
    eph.e = f[5];
    eph.i0 = f[6];
    eph.OMG0 = f[7];
    eph.omg = f[8];
    eph.M0 = f[9];
    eph.deln = f[10];
    eph.OMGd = f[11];
    eph.idot = f[12];
    eph.cuc = f[13];
    eph.cus = f[14];
    eph.crc = f[15];
    eph.crs = f[16];
    eph.cic = f[17];
    eph.cis = f[18];
    eph.f0 = f[19];
    eph.f1 = f[20];
    eph.f2 = f[21];
    double t = f[22];

    gtime_t gt;
    gt.time = 0.0;
    gt.sec = t;
    double out[8];
    ref_state(gt, &eph, out);
    printf("%.17g,%.17g,%.17g,%.17g,%.17g,%.17g,%.17g,%.17g\n", out[0], out[1],
           out[2], out[3], out[4], out[5], out[6], out[7]);
  }
  return 0;
}
