
import fs from 'fs';
import path from 'path';
import { DATA_DIR } from '../config.js';
if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
export const readJson = (file) => {
  const fp = path.join(DATA_DIR, file);
  if (!fs.existsSync(fp)) return null;
  return JSON.parse(fs.readFileSync(fp,'utf-8') || 'null');
};
export const writeJson = (file, data) => {
  const fp = path.join(DATA_DIR, file);
  fs.writeFileSync(fp, JSON.stringify(data, null, 2), 'utf-8');
};
