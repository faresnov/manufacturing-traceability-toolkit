import {readFileSync} from 'node:fs';
import {analyze} from './analysis.mjs';
const sample=JSON.parse(readFileSync(process.argv[2]??new URL('./examples/sample.json',import.meta.url),'utf8'));
console.log(JSON.stringify(analyze(sample),null,2));
