// Lê as leis aprovadas nas câmaras que usam o SAPL, sistema público do Interlegis, e grava as melhores em site/projetos.json.
// Um sétimo das câmaras por dia, devagar: a maioria mora no mesmo servidor, que recusa quem pergunta demais. Rodar: node robo/projetos.mjs
import fs from 'node:fs'; import {escolhe} from './projetos.js';
const aqui=f=>new URL(f,import.meta.url), ler=(f,p)=>fs.existsSync(aqui(f))?JSON.parse(fs.readFileSync(aqui(f),'utf8')):p;
const hoje=new Date().toISOString().slice(0,10), S='../site/projetos.json', antes=ler(S,{itens:[],lidas:{}});
const espera=ms=>new Promise(r=>setTimeout(r,ms)), T0=Date.now(), LIM=9*60e3, velha=new Date(Date.now()-400*864e5).toISOString().slice(0,10);
const fila=ler('./camaras.json',[]).sort((a,b)=>(antes.lidas[a[2]]||'')<(antes.lidas[b[2]]||'')?-1:1).slice(0,190).values(), novas=[], conta={ok:0,erro:0}; let recusas=0;
async function pega(h){let e;for(const p of ['https','http'])try{const r=await fetch(`${p}://${h}/api/norma/normajuridica/?page_size=60&o=-data`,{signal:AbortSignal.timeout(20000),headers:{'user-agent':'leitor-de-leis-municipais/1.0'}});if(r.status===403||r.status===429)recusas++;if(!r.ok)throw Error(r.status);return await r.json()}catch(x){e=x;if(/^\d+$/.test(x.message))break}throw e}
await Promise.all([1,2,3].map(async()=>{for(const [c,uf,h] of fila){
 if(Date.now()-T0>LIM||recusas>=12)return;
 try{const j=await pega(h);conta.ok++;antes.lidas[h]=hoje;for(const x of j.results||[])if(x.ementa&&x.data>=velha&&x.data<=hoje)novas.push({id:h.split('.').slice(1,3).join('-')+'-'+x.id,c,uf,t:String(x.__str__).split(',')[0].slice(0,60),d:x.data,e:x.ementa,pdf:x.texto_integral,link:`https://${h}/norma/${x.id}`})}
 catch(e){conta.erro++;if(!/^(403|429)$/.test(e.message))antes.lidas[h]=antes.lidas[h]||'0'+hoje} // fora do ar: vai para o fim da fila
 await espera(900)}}));
if(!conta.ok){console.error('Nenhuma câmara respondeu hoje.',conta);process.exit(1)}
const itens=escolhe(novas,antes.itens,hoje); fs.writeFileSync(aqui(S),JSON.stringify({em:hoje,total:Object.values(antes.lidas).filter(d=>!d.startsWith('0')).length,itens,lidas:antes.lidas}));
console.log(conta,'recusas',recusas,novas.length,'leis novas,',itens.length,'escolhidas');
