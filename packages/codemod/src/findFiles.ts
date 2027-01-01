import fs from 'node:fs';
import path from 'node:path';

// Lists the files below a directory whose name matches, without the `find` of a Unix shell.
export const findFiles = (dir: string, matches: (fileName: string) => boolean): string[] =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const file = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      return findFiles(file, matches);
    }

    return matches(entry.name) ? [file] : [];
  });
