// Todo dia, depois da leitura do Instagram: usa os relatórios do Radar para alongar o calendário em site/semana.json. Rodar: node robo/varre.mjs
import fs from 'node:fs'; import {monta} from './logica.js';
const aqui=f=>new URL(f,import.meta.url), SAIDA=aqui('../site/semana.json'), hoje=new Date().toISOString().slice(0,10);
const antes=fs.existsSync(SAIDA)?JSON.parse(fs.readFileSync(SAIDA,'utf8')):null;
if(antes?.em===hoje&&process.argv[2]!=='forcar'){console.log('já feito hoje');process.exit(0)}
const RADAR=fs.readFileSync(aqui('../site/index.html'),'utf8').match(/const RADAR='([^']+)'/)[1];
const {perfis,agenda=[]}=await (await fetch(RADAR,{signal:AbortSignal.timeout(60000)})).json();
// Foto de cada perfil: o endereço do Instagram vence em poucos dias, então o site usa esta cópia quando a original não abre
fs.mkdirSync(aqui('../site/fotos/'),{recursive:true});
for(const p of perfis)if(/^https:\/\//.test(p.foto||'')&&/^[a-z0-9._]{1,30}$/.test(p.u))try{const r=await fetch(p.foto,{signal:AbortSignal.timeout(20000)}),b=Buffer.from(await r.arrayBuffer());if(r.ok&&r.headers.get('content-type')?.startsWith('image/')&&b.length<4e5)fs.writeFileSync(aqui(`../site/fotos/${p.u}.jpg`),b)}catch(e){console.warn('foto '+p.u+': '+e.message)}
const novos=perfis.filter(p=>!p.erro&&Date.parse(hoje)-Date.parse(p.em)<2*864e5);
if(!novos.length||novos.length<perfis.length/2){console.error(`Só ${novos.length} de ${perfis.length} perfis lidos desde ontem. Mantive o calendário anterior.`);process.exit(1)}
const manuais=[...fs.readFileSync(aqui('../site/dados.js'),'utf8').matchAll(/\{d:'(\d{4}-\d\d-\d\d)'/g)].map(m=>m[1]); if(!manuais.length)throw Error('dados.js sem postagens');
manuais.push(...agenda.map(x=>x.d)); // o robô não sugere nada em dia que a equipe já ocupou
const novo=monta(novos,manuais,antes?.posts||[],hoje); if(!novo.temas.length&&antes)novo.temas=antes.temas;
fs.writeFileSync(SAIDA,JSON.stringify(novo,null,1)); console.log(novos.length+'/'+perfis.length,'perfis,',novo.temas.length,'temas,',novo.posts.length,'sugestões');
