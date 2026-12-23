// Junta as contas e o serviço em um arquivo só, para colar no Google Apps Script: node robo/radar-monta.mjs > destino
import fs from 'node:fs'; const le=f=>fs.readFileSync(new URL(f,import.meta.url),'utf8').replace(/^import .*$/gm,'').replace(/^export /gm,'');
const l=le('logica.js'), sem=l.slice(0,l.indexOf('export function monta')<0?l.indexOf('function monta('):undefined);
process.stdout.write(sem+le('instagram.js')+le('radar.gs'));
