// Varredura de sexta: lê os canais de perfis.json e grava site/semana.json. Rodar: node robo/varre.mjs
import fs from 'node:fs'; import {leCanal,candidatos,monta} from './logica.js';
const aqui=f=>new URL(f,import.meta.url), YT='https://www.youtube.com', IDIOMA='gl=BR&hl=pt-BR', SAIDA=aqui('../site/semana.json');
const hoje=new Date().toISOString().slice(0,10), lim=new Date(Date.now()-60*864e5).toISOString().slice(0,10);
const perfis=JSON.parse(fs.readFileSync(aqui('perfis.json'),'utf8')), antes=fs.existsSync(SAIDA)?JSON.parse(fs.readFileSync(SAIDA,'utf8')):null;
if(antes?.em===hoje&&antes.canais===antes.total&&process.argv[2]!=='forcar'){console.log('já varrido hoje');process.exit(0)}
const espera=ms=>new Promise(r=>setTimeout(r,ms));
async function pega(u){for(let i=0;;i++){try{const r=await fetch(u,{headers:{'accept-language':'pt-BR,pt;q=0.9'},signal:AbortSignal.timeout(20000)});if(!r.ok)throw Error('resposta '+r.status);return await r.text()}catch(e){if(i>1)throw e;await espera(3000)}}}
const quando=async id=>(await pega(`${YT}/shorts/${id}?${IDIOMA}`)).match(/"publishDate":"(\d{4}-\d\d-\d\d)/)?.[1];
const canais={};
for(const [h] of perfis){
 try{
  const vs=leCanal(await pega(`${YT}/@${encodeURIComponent(h)}/shorts?${IDIOMA}`)); if(vs.length<8)throw Error('só '+vs.length+' vídeos lidos');
  const {normal,lista}=candidatos(vs), c={normal,achados:[],ultimo:await quando(vs[0].id)}; if(!c.ultimo)throw Error('sem data do vídeo');
  if(c.ultimo>=lim)for(const x of lista.slice(0,8)){const d=await quando(x.id);if(d>=lim)c.achados.push({...x,data:d});if(c.achados.length>=2)break}
  canais[h]={...c,ok:true}; console.log(h,c.achados.length,'achados');
 }catch(e){canais[h]={ok:false};console.log('::warning::'+h+': '+e.message)}
 await espera(500);
}
const ok=perfis.filter(([h])=>canais[h].ok).length;
if(!ok||ok<perfis.length/2){console.error(`Só ${ok} de ${perfis.length} canais lidos. Mantive a semana anterior.`);process.exit(1)}
const manuais=[...fs.readFileSync(aqui('../site/dados.js'),'utf8').matchAll(/\{d:'(\d{4}-\d\d-\d\d)'/g)].map(m=>m[1]); if(!manuais.length)throw Error('dados.js sem postagens');
const novo=monta(canais,manuais,antes?.posts||[],hoje,perfis); if(!novo.refs.length&&antes)novo.refs=antes.refs,novo.temas=antes.temas;
novo.perfis=perfis; fs.writeFileSync(SAIDA,JSON.stringify(novo,null,1)); console.log(ok+'/'+perfis.length,'canais,',novo.refs.length,'referências');
