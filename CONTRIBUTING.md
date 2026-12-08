# Contributing

Thanks for helping moonsat.

## Workflow

1. Open an issue for non-trivial changes.
2. Branch from `main`, use conventional commit messages
   (`feat(bds): ...`, `fix(orbit): ...`, `test: ...`, `docs: ...`).
3. Before opening a PR:

```bash
moon check --deny-warn
moon test
./scripts/conformance.sh
```

4. Generated files (`testdata/*.csv`,
   `src/bds/conformance_generated_wbtest.mbt`) must be regenerated and
   committed together with source changes. CI regenerates the fixtures and
   verifies them within numerical tolerance (`scripts/check_reproducible.py`),
   because the C oracle inherits platform libm ulp differences.

## Ground rules

- Do not hand-edit generated fixtures.
- Keep the implementation numerically aligned with the RTKLIB oracle; if you
  intentionally diverge, document it in `docs/conformance.md`.
- ICD structure details must be verified against the official B1I ICD PDF.
