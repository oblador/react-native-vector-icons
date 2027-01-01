import { type ChildProcess, execFile } from 'node:child_process';

// Runs jscodeshift in the current directory, which src/index.ts has set to the project.
// There is no shell, because cmd.exe keeps single quotes as part of the ignore pattern and
// every shell splits a path with a space in it. The path is '.', because jscodeshift 17.4
// does not match an ignore pattern with an absolute path on Windows.
export const runTransform = (transformFilePath: string): ChildProcess =>
  execFile(
    process.execPath,
    [
      require.resolve('jscodeshift/bin/jscodeshift.js'),
      '--transform',
      transformFilePath,
      '--extensions',
      'js,ts,jsx,tsx',
      '--parser',
      'tsx',
      '--ignore-pattern',
      '**/node_modules/**',
      '.',
    ],
    { env: { ...process.env, FORCE_COLOR: 'true' } },
  );
