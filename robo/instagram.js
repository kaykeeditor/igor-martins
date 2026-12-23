// Contas do relatório do Instagram. Usado no teste e no serviço do Google (radar.gs).
import {mediana,limpa,tema} from './logica.js';
export const arroba=t=>{const m=String(t||'').trim().replace(/^(https?:\/\/)?(www\.)?instagram\.com\//i,'').replace(/^@/,'').split(/[/?#]/)[0].toLowerCase();return /^[a-z0-9._]{1,30}$/.test(m)?m:null};
const DIAS=['domingo','segunda','terça','quarta','quinta','sexta','sábado'];

// Compara cada post com o normal do próprio perfil, vídeo com vídeo e foto com foto.
export function analisa(p){
 const posts=(p.media?.data||[]).map(m=>{
  const video=m.media_type==='VIDEO', eng=(m.like_count||0)+(m.comments_count||0), d=new Date(Date.parse(m.timestamp)-3*36e5); // hora de Brasília
  const leg=(m.caption||'').trim(), usaVis=video&&m.view_count>0;
  return {id:m.id,link:m.permalink,formato:video?'vídeo':m.media_type==='CAROUSEL_ALBUM'?'carrossel':'foto',medida:usaVis?'visualizações':'curtidas e comentários',v:usaVis?m.view_count:eng,
   curtidas:m.like_count??null,comentarios:m.comments_count??null,data:d.toISOString().slice(0,10),dia:DIAS[d.getUTCDay()],hora:d.getUTCHours(),
   frase:leg.split('\n').map(limpa).find(x=>x.length>2)||'(sem legenda)',palavras:leg?leg.split(/\s+/).length:0,hashtags:(leg.match(/#[\p{L}\d_]+/gu)||[]).length,tema:tema(leg.slice(0,300)),video:video?m.media_url:null};
 });
 const normais={}; for(const x of posts)(normais[x.medida]=normais[x.medida]||[]).push(x.v);
 for(const k in normais)normais[k]=normais[k].length>=5?mediana(normais[k]):0;
 const top=posts.filter(x=>normais[x.medida]>0).map(x=>({...x,normal:normais[x.medida],x:x.v/normais[x.medida]})).filter(x=>x.x>=1.2).sort((a,b)=>b.x-a.x).slice(0,3);
 return {seguidores:p.followers_count,normais,lidos:posts.length,top};
}
export function cresceu(hist,hoje){ // compara com a leitura mais próxima de 7 dias atrás (mínimo 5)
 const agora=hist[hist.length-1], antes=hist.filter(h=>(Date.parse(hoje)-Date.parse(h.d))/864e5>=5).pop(); if(!agora||!antes||antes.d===agora.d)return null;
 const dias=Math.round((Date.parse(agora.d)-Date.parse(antes.d))/864e5); return {n:agora.s-antes.s,p:(agora.s-antes.s)/antes.s*100,dias};
}
// Link de um vídeo do Instagram: {i, u quando o @ vem no endereço}
export const linkDe=s=>{const m=String(s||'').trim().match(/^https?:\/\/(?:www\.|m\.)?instagram\.com\/(?:([\w.]+)\/)?(?:p|reels?|tv)\/([\w-]{5,20})(?![\w-])/i); return m?{i:m[2],u:(m[1]||'').toLowerCase()}:null};
