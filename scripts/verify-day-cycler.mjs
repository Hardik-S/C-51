import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';
import { pathToFileURL } from 'node:url';

const root = process.cwd();
const requiredFiles = [
  'src/index.js',
  'src/App.js',
  'src/App.css',
  'src/dayCycle.mjs',
];

const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));

if (pkg.homepage !== 'https://hardik-s.github.io/C-51') {
  throw new Error(`Expected package homepage to target GitHub Pages, got ${pkg.homepage}`);
}

for (const file of requiredFiles) {
  if (!fs.existsSync(path.join(root, file))) {
    throw new Error(`Missing required Day Cycler source file: ${file}`);
  }
}

const dayCycle = await import(pathToFileURL(path.join(root, 'src/dayCycle.mjs')).href);

if (!Array.isArray(dayCycle.DAYS) || dayCycle.DAYS.length !== 7) {
  throw new Error('DAYS should list the seven day labels');
}

if (dayCycle.getNextDay('Sunday') !== 'Monday') {
  throw new Error('Sunday should advance to Monday');
}

if (dayCycle.getNextDay('Saturday') !== 'Sunday') {
  throw new Error('Saturday should wrap to Sunday');
}

if (dayCycle.getNextDay('Notaday') !== 'Sunday') {
  throw new Error('Unknown day input should reset to Sunday');
}

console.log('Day Cycler source contract verified');
