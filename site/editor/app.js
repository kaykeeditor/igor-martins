import * as M from './lib/mediabunny.min.mjs';
import {carrega,porCima,letreiro,vinheta,icone,abreIcone,FINAL,DURA_ICONE,REGUA} from './desenho.js';
import {monta} from './frases.js';
const $=i=>document.getElementById(i),FPS=30,RADAR='https://script.google.com/macros/s/AKfycbwwWSgKdut80dO66rZUQbwtl7Y0inmCh-CERnyLiw9SFauVP1SxIidrgBg7yOSdjPlT9w/exec';
const NOMES={chapeu:'Chapéu de couro',rosto:'Rosto',cacto:'Cacto','tamo-junto':'Tamo junto','eu-amo-quixeramobim':'Eu amo Quixeramobim',ponte:'Ponte',mapa:'Mapa',vaqueiro:'Vaqueiro',sol:'Sol',igreja:'Igreja',coracao:'Coração'};
const mmss=t=>`${Math.floor(t/60)}:${String(Math.floor(t%60)).padStart(2,'0')}`,limpo=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toUpperCase().replace(/[^A-Z0-9]+/g,' ').trim();
const baixa=(b,nome)=>{const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=nome;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),6e4)};
let ocupado=false;
// Uma gravação por vez: os botões ficam travados e a barra mostra quanto falta.
async function grava(caixa,faz){if(ocupado)return;ocupado=true;const b=[...document.querySelectorAll('.bt')],m=$(caixa);b.forEach(x=>x.disabled=true);m.innerHTML='<progress max="1" value="0"></progress><span role="status"></span>';const ini=performance.now(),[p,s]=m.children;
  const anda=(v,t)=>{p.value=v;const f=(performance.now()-ini)/1000*(1-v)/v;s.textContent=t+(v>.04?`, faltam ${f<60?Math.ceil(f)+' s':Math.ceil(f/60)+' min'}`:'')};
  const trava=await navigator.wakeLock?.request('screen').catch(()=>null);
  try{m.textContent=await faz(anda)}catch(e){console.error(e);m.textContent=e.aviso||'Não deu para gravar. Feche outras abas pesadas e tente de novo.'}
  trava?.release();ocupado=false;b.forEach(x=>x.disabled=false)}
const aviso=t=>Object.assign(Error(t),{aviso:t});

/* ---------- MOV transparente (ProRes 4444) ---------- */
let ff;
async function abreFF(){if(ff)return ff;const {FFmpeg}=await import('./lib/ffmpeg/index.js'),U='https://cdn.jsdelivr.net/npm/@ffmpeg/core@0.13.0/dist/esm/ffmpeg-core.';
  const local=async(e,type)=>{const r=await fetch(U+e);if(!r.ok)throw aviso('Não deu para baixar o gravador. Confira a internet.');return URL.createObjectURL(new Blob([await r.blob()],{type}))};
  const f=new FFmpeg();f.on('log',x=>/error|invalid/i.test(x.message)&&console.warn(x.message));await f.load({coreURL:await local('js','text/javascript'),wasmURL:await local('wasm','application/wasm')});return ff=f}
// Quadros crus em lotes de 15 (o PNG levava quase 1 s por quadro); no fim os pedaços são emendados sem regravar.
async function movAlfa(W,H,dura,desenha,nome,anda){anda(.01,'Preparando o gravador');const f=await abreFF(),n=Math.round(dura*FPS),x=new OffscreenCanvas(W,H).getContext('2d',{willReadFrequently:true}),Q=W*H*4,LOTE=15,partes=[];
  const roda=async a=>{const cod=await f.exec(a);if(cod)throw Error('ffmpeg '+cod)};
  try{for(let i=0;i<n;i+=LOTE){const m=Math.min(LOTE,n-i),cru=new Uint8Array(m*Q);for(let k=0;k<m;k++){x.clearRect(0,0,W,H);x.save();desenha(x,(i+k)/FPS);x.restore();cru.set(x.getImageData(0,0,W,H).data,k*Q)}
      const p=`p${partes.length}.mov`;await f.writeFile('cru',cru);partes.push(p);
      await roda(['-f','rawvideo','-pix_fmt','rgba','-s',W+'x'+H,'-r',''+FPS,'-i','cru','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuva444p10le','-c:v','prores_ks','-profile:v','4444','-alpha_bits','16','-vendor','apl0','-qscale:v','6','-color_primaries','bt709','-color_trc','bt709','-colorspace','bt709',p]);anda(.02+.95*(i+m)/n,'Gravando')}
    await f.writeFile('lista.txt',partes.map(p=>`file ${p}`).join('\n'));await roda(['-f','concat','-safe','0','-i','lista.txt','-c','copy','s.mov']);
    const d=await f.readFile('s.mov');baixa(new Blob([d],{type:'video/quicktime'}),nome+'.mov');return `Pronto: ${nome}.mov, com fundo transparente.`}
  finally{for(const a of ['cru','lista.txt','s.mov',...partes])await f.deleteFile(a).catch(()=>{})}}

/* ---------- Letreiro sozinho ---------- */
const dadosL=()=>({texto:[$('l1').value,$('l2').value].map(x=>x.trim().toUpperCase()).filter(Boolean).join('|'),ini:0,fim:+$('ld').value,pos:$('lp').value});
const [LW,LH]=[1080,1920],medidaL=()=>$('lf').value.split('x').map(Number);
$('lb').onclick=()=>grava('lm',async a=>{const l=dadosL();if(!l.texto)throw aviso('Escreva o texto primeiro.');const [W,H]=medidaL();return movAlfa(W,H,l.fim,(c,t)=>letreiro(c,W,H,t,l),'LETREIRO - '+limpo(l.texto.replace('|',' ')),a)});
/* ---------- Ícones ---------- */
let ic='chapeu';$('il').append(...[...REGUA,'coracao'].map(n=>{const b=document.createElement('button');b.type='button';b.innerHTML=`<img src="../img/${n}.webp" alt="" width="90" height="90">${NOMES[n]}`;b.ariaPressed=n===ic;b.onclick=()=>{ic=n;for(const x of $('il').children)x.ariaPressed=x===b};return b}));
const modoI=()=>$('iv').value,quadroI=()=>$('if').value==='quadro',duraI=()=>DURA_ICONE[modoI()];
$('ib').onclick=()=>grava('im',async a=>{const g=await abreIcone(ic,quadroI()),m=modoI();return movAlfa(1080,1080,duraI(),(c,t)=>icone(c,1080,t,g,m),`ICONE - ${limpo(NOMES[ic])} - ${m==='laco'?'EM REPETICAO':'ENTRA E SAI'}`,a)});

/* ---------- Vídeo pronto ---------- */
let V=null; // {arq,W,H,dur,ent,vt,at,som,sr,canais}
const vid=$('vid');
const pv=()=>{const t=[$('v1').value,$('v2').value].map(x=>x.trim().toUpperCase()).filter(Boolean).join('|'),ini=+$('vi').value||0;
  return {marca:$('cm').checked,legenda:$('cl').checked,frases:V.frases,letreiro:t?{texto:t,ini,fim:Math.min(V.dur,ini+(+$('vd').value||4)),pos:$('vp').value}:null,final:$('cf').checked?V.dur-V.adianta:null}};
const total=()=>$('cf').checked?V.dur-V.adianta+FINAL:V.dur;
// A vinheta entra junto com o fim do vídeo, mas nunca por cima da última palavra.
const encaixa=()=>{const u=V.frases.at(-1);V.adianta=Math.max(0,Math.min(2,V.dur-1,V.dur-(u?u.fim:V.escutou?0:V.dur)-.15))};
async function abre(arq){if(ocupado)return;$('vm').textContent='Abrindo o vídeo.';$('ed').hidden=true;V=null;
  try{const ent=new M.Input({source:new M.BlobSource(arq),formats:M.ALL_FORMATS}),vt=await ent.getPrimaryVideoTrack(),at=await ent.getPrimaryAudioTrack();if(!vt)throw aviso('Esse arquivo não tem vídeo.');
    if(!await vt.canDecode())throw aviso('Este navegador não abre esse vídeo. Exporte em H.264 (MP4) e tente de novo.');
    const w=vt.displayWidth??await vt.getDisplayWidth(),h=vt.displayHeight??await vt.getDisplayHeight(),k=1080/Math.min(w,h),dur=await vt.computeDuration();
    if(dur>1200)throw aviso('O vídeo passa de 20 minutos. Divida em partes.');
    // Fora do vídeo em pé, o rosto fica no alto: o letreiro começa embaixo.
    V={arq,ent,vt,at,dur,W:2*Math.round(w*k/2),H:2*Math.round(h*k/2),frases:[],adianta:0,escutou:!at,baixo:Math.min(w,h)<1080};
    vid.src=URL.createObjectURL(arq);tela.width=V.W;tela.height=V.H;t0=0;toca=false;$('vp').value=V.H>V.W*1.2?'alto':'baixo';$('ed').hidden=false;lista();$('vm').textContent=`${arq.name}, ${mmss(dur)}, ${w} x ${h}.${V.baixo?' Ele está abaixo de 1080: se tiver a versão original, use ela para ficar mais nítido.':''}`;
    if(at){await leSom();escuta()}else{$('es').textContent='O vídeo não tem som, então não há legenda.'}
  }catch(e){console.error(e);$('vm').textContent=e.aviso||'Não deu para abrir esse vídeo. Use MP4 ou MOV.'}}
async function leSom(){const s=new M.AudioBufferSink(V.at),sr=V.at.sampleRate??await V.at.getSampleRate(),n=Math.min(2,V.at.numberOfChannels??await V.at.getNumberOfChannels()),L=Math.ceil(V.dur*sr);V.sr=sr;V.canais=Array.from({length:n},()=>new Float32Array(L));
  for await(const {buffer:b,timestamp:t} of s.buffers()){const i=Math.round(t*sr);V.canais.forEach((c,k)=>{const x=b.getChannelData(Math.min(k,b.numberOfChannels-1)),de=Math.max(0,-i);if(i+de<L)c.set(x.subarray(de,Math.min(x.length,L-i)),i+de)})}
  if(sr!==44100&&sr!==48000){V.canais=await noTom(n,48000);V.sr=48000}} // o AAC do Windows só aceita esses dois
async function noTom(canais,sr){const o=new OfflineAudioContext(canais,Math.ceil(V.dur*sr),sr),b=o.createBuffer(V.canais.length,V.canais[0].length,V.sr);V.canais.forEach((c,k)=>b.copyToChannel(c,k));const s=o.createBufferSource();s.buffer=b;s.connect(o.destination);s.start();const r=await o.startRendering();return Array.from({length:canais},(_,k)=>r.getChannelData(k))}
let ouvidor;
async function escuta(){const meu=V,[som]=await noTom(1,16000),es=$('es');V.som=som;es.textContent='Preparando a escuta.';
  ouvidor?.terminate();ouvidor=new Worker('escuta.js',{type:'module'});ouvidor.onerror=e=>{es.textContent='A escuta não abriu. Atualize a página e tente de novo.';console.error(e.message)};
  ouvidor.onmessage=async({data:{tipo,v}})=>{if(meu!==V)return;
    if(tipo==='baixa')es.textContent=`Baixando a escuta (só na primeira vez): ${Math.round(v[0]/1e6)} de ${Math.round(v[1]/1e6)} MB.`;
    if(tipo==='ouve')es.textContent='Ouvindo a fala.';if(tipo==='anda')es.textContent=`Ouvindo a fala: ${v[0]} de ${v[1]} partes.`;
    if(tipo==='erro'){console.error(v);es.textContent='A escuta falhou. O vídeo ainda pode ser gravado sem legenda.'}
    if(tipo==='pronto'){V.escutou=true;V.frases=monta(v);encaixa();lista();if(V.frases.length)await confere(meu);else es.textContent='Não ouvi fala neste vídeo.'}};
  ouvidor.postMessage({som,forte:!!navigator.gpu&&!/Android|iPhone|iPad/.test(navigator.userAgent)})}
// Segunda conferência: a IA do site ouve o som e corrige palavra, acento e nome, sem mexer no tempo.
function wav(s){const b=new DataView(new ArrayBuffer(44+s.length*2)),e=(o,t)=>[...t].forEach((c,i)=>b.setUint8(o+i,c.charCodeAt()));e(0,'RIFF');b.setUint32(4,36+s.length*2,true);e(8,'WAVEfmt ');b.setUint32(16,16,true);b.setUint16(20,1,true);b.setUint16(22,1,true);b.setUint32(24,16000,true);b.setUint32(28,32000,true);b.setUint16(32,2,true);b.setUint16(34,16,true);e(36,'data');b.setUint32(40,s.length*2,true);s.forEach((v,i)=>b.setInt16(44+i*2,Math.max(-1,Math.min(1,v))*32767,true));return new Blob([b])}
const b64=v=>new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(r.result.split(',')[1]);r.onerror=no;r.readAsDataURL(v)});
async function confere(meu){const es=$('es'),so='Legenda pronta, sem a segunda conferência. Leia antes de gravar.';
  if(/^(localhost|127)/.test(location.hostname)){es.textContent=so+' (Na prévia, a IA do site não é chamada.)';return}
  es.textContent='Conferindo cada palavra com a IA.';const antes=V.frases.map(f=>f.texto);
  try{const j=await (await fetch(RADAR,{method:'POST',body:JSON.stringify({conferir:{som:await b64(wav(V.som)),frases:antes}})})).json();if(meu!==V)return;if(j.erro||j.frases?.length!==antes.length)throw Error(j.erro||'tamanho');
    let n=0;V.frases.forEach((f,i)=>{if(f.texto===antes[i]&&j.frases[i]!==antes[i]){f.texto=j.frases[i];f.mudou=true;n++}});V.frases=V.frases.filter(f=>f.texto.trim());
    if(j.letreiro&&!$('v1').value&&!$('v2').value)[$('v1').value,$('v2').value]=[...j.letreiro.split('|'),''].slice(0,2);
    lista();es.textContent=`Legenda conferida pela IA${n?`: ${n} ${n>1?'frases corrigidas, marcadas':'frase corrigida, marcada'} abaixo`:', sem correções'}. Dê uma última lida antes de gravar.`}
  catch(e){console.warn(e.message);es.textContent=so}}
function lista(){$('fr').replaceChildren(...(V?.frases||[]).map(f=>{const li=document.createElement('li'),b=document.createElement('button'),i=document.createElement('input');b.type='button';b.textContent=mmss(f.ini);b.ariaLabel='Ver em '+mmss(f.ini);b.onclick=()=>vaiPara(f.ini+.05);i.value=f.texto;i.ariaLabel='Legenda em '+mmss(f.ini);i.oninput=()=>{f.texto=i.value};i.onfocus=()=>!toca&&vaiPara(f.ini+.05);if(f.mudou)li.className='mu';f.li=li;li.append(b,i);return li}));$('lg').hidden=!V?.frases.length}

$('arq').onchange=e=>e.target.files[0]&&abre(e.target.files[0]);
const cx=$('cx');['dragover','dragleave','drop'].forEach(n=>cx.addEventListener(n,e=>{e.preventDefault();cx.classList.toggle('on',n==='dragover');if(n==='drop'&&e.dataTransfer.files[0])abre(e.dataTransfer.files[0])}));

// Prévia do vídeo
const tela=$('tv'),ct=tela.getContext('2d');let toca=false,t0=0,ult=0;
const vaiPara=t=>{t0=Math.max(0,Math.min(total(),t));vid.currentTime=Math.min(t0,V.dur-.04);ult=performance.now()};
$('pl').onclick=()=>{if(!V)return;if(!toca&&t0>=total()-.05)vaiPara(0);toca=!toca;ult=performance.now();if(toca&&t0<V.dur-.05)vid.play();else vid.pause()};
$('ba').oninput=()=>{toca=false;vid.pause();vaiPara(+$('ba').value)};
function quadroV(){if(!V)return;const agora=performance.now();if(toca){if(!vid.paused&&!vid.ended)t0=vid.currentTime;else t0+=(agora-ult)/1000;if(t0>=total()){t0=total();toca=false}}ult=agora;
  const p=pv();ct.fillStyle='#000';ct.fillRect(0,0,V.W,V.H);if(vid.readyState>1)ct.drawImage(vid,0,0,V.W,V.H);porCima(ct,V.W,V.H,Math.min(t0,total()-.001),p,1);
  $('ba').max=total();$('ba').value=t0;$('tp').textContent=`${mmss(t0)} / ${mmss(total())}`;$('pl').textContent=toca?'Pausar':'Tocar';for(const f of V.frases)f.li?.classList.toggle('ag',t0>=f.ini&&t0<f.fim)}

// Gravação do MP4: quadro a quadro, do arquivo original, com desfoque de movimento.
$('vb').onclick=()=>V&&grava('vg',async anda=>{toca=false;vid.pause();const {W,H,dur,sr}=V,p=pv(),T=total(),n=Math.round(T*FPS),c=new OffscreenCanvas(W,H),x=c.getContext('2d');
  const sai=new M.Output({format:new M.Mp4OutputFormat({fastStart:'in-memory'}),target:new M.BufferTarget()}),bv=Math.round(12e6*W*H/(1080*1920)),fv=new M.CanvasSource(c,{codec:'avc',bitrate:bv,keyFrameInterval:2});
  if(!await M.canEncodeVideo('avc',{width:W,height:H,bitrate:bv}))throw aviso('Este navegador não grava MP4. Use o Chrome, o Edge ou o Brave no computador.');
  sai.addVideoTrack(fv,{frameRate:FPS});let fa;if(V.at){if(!await M.canEncodeAudio('aac',{numberOfChannels:V.canais.length,sampleRate:sr,bitrate:192e3}))throw aviso('Este navegador não grava o som em AAC. Use o Chrome, o Edge ou o Brave no computador.');fa=new M.AudioBufferSource({codec:'aac',bitrate:192e3});sai.addAudioTrack(fa)}
  await sai.start();
  const som=fa&&await mixa(p,T),passo=sr;let feito=0;const ateSom=async s=>{while(som&&feito<som[0].length&&feito/sr<=s){const m=Math.min(passo,som[0].length-feito),b=new AudioBuffer({length:m,numberOfChannels:som.length,sampleRate:sr});som.forEach((q,k)=>b.copyToChannel(q.subarray(feito,feito+m),k));await fa.add(b);feito+=m}};
  const nv=p.final!=null?Math.min(n,Math.ceil((p.final+.6)*FPS)):n,sink=new M.VideoSampleSink(V.vt),ini0=await V.vt.getFirstTimestamp();
  const tempos=function*(){for(let i=0;i<nv;i++)yield Math.max(ini0,Math.min(i/FPS,dur-1/FPS))};
  let i=0;for await(const q of sink.samplesAtTimestamps(tempos())){if(q){x.fillStyle='#000';x.fillRect(0,0,W,H);q.draw(x,0,0,W,H);q.close()}await poe()}while(i<n)await poe();
  async function poe(){porCima(x,W,H,i/FPS,p);await fv.add(i/FPS,1/FPS);await ateSom(i/FPS+1);i++;if(i%5===0||i===n)anda(i/n*.99,'Gravando o vídeo')}
  await ateSom(1e9);await sai.finalize();const nome=V.arq.name.replace(/\.[^.]+$/,'')+' - PRONTO.mp4';window.ultimo=new Blob([sai.target.buffer],{type:'video/mp4'});baixa(window.ultimo,nome);return `Pronto: ${nome}, ${Math.round(window.ultimo.size/1e6)} MB.`});
// O som do vídeo não muda. Só some no fim, quando a vinheta entra, com a batida da logo.
async function mixa(p,T){const n=Math.round(T*V.sr),R=V.canais.map(c=>{const s=new Float32Array(n);s.set(c.subarray(0,n));return s});if(p.final==null)return R;
  const fim=Math.min(V.dur,T),k=Math.round(fim*V.sr),q=Math.round(Math.min(.9,Math.max(.12,V.adianta))*V.sr);for(const s of R)for(let i=Math.max(0,k-q);i<k&&i<n;i++)s[i]*=(k-i)/q;
  const o=new OfflineAudioContext(1,V.sr*2,V.sr),b=await o.decodeAudioData(await (await fetch('impacto.wav')).arrayBuffer()),x=b.getChannelData(0),em=Math.round((p.final+.7)*V.sr);
  for(const s of R)for(let i=0;i<x.length&&em+i<n;i++)s[em+i]=Math.max(-1,Math.min(1,s[em+i]+x[i]*.6));return R}

/* ---------- Abas e laço da prévia ---------- */
const ABAS=['video','letreiro','icones'];const vai=()=>{const h=ABAS.includes(location.hash.slice(1))?location.hash.slice(1):'video';for(const a of ABAS)$('t-'+a).hidden=a!==h;document.querySelectorAll('.abas a').forEach(a=>a.getAttribute('href')==='#'+h?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));if(h!=='video'){toca=false;vid.pause()}};
addEventListener('hashchange',vai);vai();
const cl=$('tl').getContext('2d'),ci=$('ti').getContext('2d');let gI={};
addEventListener('beforeunload',e=>{if(ocupado)e.preventDefault()});
try{await carrega()}catch(e){$('vm').textContent='O editor não abriu por completo. Confira a internet e atualize a página.';throw e}
(function gira(){requestAnimationFrame(gira);if(ocupado)return;const s=performance.now()/1000;
  if(!$('t-video').hidden)quadroV();
  if(!$('t-letreiro').hidden){const l=dadosL(),[W,H]=medidaL();if($('tl').width!==W||$('tl').height!==H){$('tl').width=W;$('tl').height=H}cl.clearRect(0,0,W,H);letreiro(cl,W,H,s%(l.fim+.5),l,1)}
  if(!$('t-icones').hidden){const k=ic+quadroI();if(gI.k!==k){gI={k};abreIcone(ic,quadroI()).then(g=>{if(gI.k===k)gI.g=g})}ci.clearRect(0,0,1080,1080);if(gI.g){ci.save();icone(ci,1080,s%duraI(),gI.g,modoI(),1);ci.restore()}}
})();
window.editor={abre,get V(){return V},vaiPara};
