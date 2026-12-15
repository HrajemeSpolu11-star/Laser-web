import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { updatePage } from './brand-layout.mjs';
async function walk(dir){for(const e of await readdir(dir,{withFileTypes:true})){const p=join(dir,e.name);if(e.isDirectory())await walk(p);else if(e.name.endsWith('.html')){const path=p.replaceAll('\\','/'),s=await readFile(p,'utf8'),next=updatePage(s,path);if(s!==next)await writeFile(p,next,'utf8');}}}
await walk('public');
