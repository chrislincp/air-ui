// Build once, then install the exact same package in each independent repository.
import { execFileSync } from 'node:child_process';
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const staging = mkdtempSync(join(tmpdir(), 'air-ui-'));
try {
  const pkg = JSON.parse(readFileSync('package.json', 'utf8'));
  for (const dir of ['src', 'dist']) cpSync(dir, join(staging, dir), { recursive: true });
  cpSync('LICENSE', join(staging, 'LICENSE'));
  const {
    name,
    license,
    version,
    type,
    sideEffects,
    main,
    module,
    types,
    exports,
    peerDependencies,
  } = pkg;
  writeFileSync(
    join(staging, 'package.json'),
    JSON.stringify(
      {
        name,
        license,
        version,
        private: true,
        type,
        sideEffects,
        main,
        module,
        types,
        exports,
        peerDependencies,
      },
      null,
      2,
    ),
  );
  execFileSync('npm', ['pack', '--silent', '--pack-destination', process.cwd()], {
    cwd: staging,
    stdio: 'inherit',
  });
} finally {
  rmSync(staging, { recursive: true, force: true });
}
