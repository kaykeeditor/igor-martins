// Peças do Igor desenhadas em canvas: letreiro, legenda, régua, logo, vinheta final e ícones.
// Mesmas medidas e tempos do modelo dos vídeos (Igor.tsx). Tudo é função do tempo, para a prévia e a gravação saírem iguais.
// O lado menor do quadro é sempre 1080, então as peças servem em pé, quadrado ou deitado.
export const LARANJA='#FF5A00', AMARELO='#FFB81E', ESCURO='#1E120A', REGUA=['chapeu','rosto','cacto','tamo-junto','eu-amo-quixeramobim','ponte','mapa','vaqueiro','sol','igreja'];
export const FINAL=2.4;

const E={in1:x=>x*x,out1:x=>1-(1-x)**2,in2:x=>x**3,out2:x=>1-(1-x)**3,io3:x=>x<.5?8*x**4:1-8*(1-x)**4,volta:s=>x=>1+(s+1)*(x-1)**3+s*(x-1)**2};
// Movimentos em sequência: cada um parte de onde o anterior parou.
function trilha(t,ini,segs){const v={...ini};for(const [s,d,e,alvo] of segs){if(t<s)break;const k=e(Math.min(1,(t-s)/d));for(const c in alvo)v[c]+=(alvo[c]-v[c])*k}return v}
// Peso real: cai acelerando, amassa ao bater, quica baixo e assenta. Altura negativa: vem de baixo.
const cai=(t,h)=>trilha(t,{y:-h,sx:.93,sy:1.09},[[0,.3,E.in2,{y:0}],[.3,.06,E.out1,{sx:1.13,sy:.84}],[.36,.13,E.out2,{y:-Math.sign(h)*Math.min(60,Math.abs(h)*.07),sx:.97,sy:1.04}],[.49,.11,E.in2,{y:0}],[.6,.05,E.out1,{sx:1.04,sy:.96}],[.65,.14,E.out2,{sx:1,sy:1}]]);
const rampa=(t,a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a)));

const lona=(w,h)=>new OffscreenCanvas(w,h);
let A=null;
const foto=async u=>createImageBitmap(await (await pega(u)).blob());
// O SVG precisa de medida para virar imagem nítida: vai direto no tamanho final.
// Uma falha passageira de rede não pode derrubar a página.
const pega=(u,n=3)=>fetch(u).catch(async e=>{if(!n)throw e;await new Promise(r=>setTimeout(r,600));return pega(u,n-1)});
async function vetor(u,lado){let s=await (await pega(u)).text();const [,,w,h]=s.match(/viewBox="([^"]+)"/)[1].split(/[\s,]+/).map(Number),k=lado/Math.max(w,h),W=Math.round(w*k),H=Math.round(h*k);
  const o=URL.createObjectURL(new Blob([s.replace('<svg',`<svg width="${W}" height="${H}"`)],{type:'image/svg+xml'})),i=new Image();i.src=o;await i.decode();const c=lona(W,H);c.getContext('2d').drawImage(i,0,0,W,H);URL.revokeObjectURL(o);return c}
const QUAD='../marca/3-quadradinhos-dos-destaques/svg/', SOLTO='../marca/2-icones-fundo-transparente/svg/';
export async function carrega(){if(A)return;
  const f=[new FontFace('Bebas','url(BebasNeue-Regular.otf)'),new FontFace('Barlow','url(Barlow-ExtraBold.ttf)')];for(const x of f)document.fonts.add(await x.load());
  const [logo,...q]=await Promise.all([foto('logo.png'),...REGUA.map(n=>vetor(QUAD+n+'.svg',216))]);A={logo,q,ic:{}}}
export const abreIcone=async(n,quadro)=>A.ic[n+!!quadro]??=await vetor((quadro?QUAD:SOLTO)+n+'.svg',quadro?700:780);

// Desfoque de movimento: soma 8 instantes do mesmo desenho dentro do quadro.
function borra(c,W,H,t,desenha,n){if(n<2)return desenha(c,t);
  const chave=W+'x'+H;if(borra.k!==chave){borra.k=chave;borra.a=lona(W,H);borra.b=lona(W,H)}
  const a=borra.a.getContext('2d'),b=borra.b.getContext('2d');a.globalCompositeOperation='source-over';a.globalAlpha=1;a.clearRect(0,0,W,H);a.globalCompositeOperation='lighter';a.globalAlpha=1/n;
  for(let i=0;i<n;i++){b.clearRect(0,0,W,H);b.save();desenha(b,Math.max(0,t-.6*i/n/30));b.restore();a.drawImage(borra.b,0,0)}
  c.drawImage(borra.a,0,0)}
const mole=(c,v,x,y)=>{c.translate(x,y+v.y);c.scale(v.sx,v.sy);c.translate(-x,-y)};

const YS={alto:.1365,meio:.42},YL=.6927; // YL: topo da legenda
export function letreiro(c,W,H,t,l,n=8){const d=l.fim-l.ini,s=t-l.ini;if(s<0||s>=d||!l.texto)return;
  const sobe=l.pos==='baixo'?-1:1; // embaixo, entra e sai por baixo, para não passar na frente do rosto
  borra(c,W,H,s,(c,s)=>{const b=trilha(s,{y:0},[[d-.34,.09,E.out1,{y:30*sobe}],[d-.25,.25,E.in2,{y:-sobe*(H*.47)}]]).y;const L=l.texto.split('|').map(x=>{let tam=Math.min(l.tam||130,Math.floor(2150/Math.max(6,x.length)));c.font=`${tam}px Bebas`;const cabe=(W-70)/(c.measureText(x).width+tam*.48);if(cabe<1){tam=Math.floor(tam*cabe);c.font=`${tam}px Bebas`}return [x,tam]});
    let y=(l.pos==='baixo'?H*YL-26-L.reduce((a,[,z])=>a+z*1.12-8,8):(YS[l.pos]||YS.alto)*H)+b;
    L.forEach(([x,tam],i)=>{c.font=`${tam}px Bebas`;const w=c.measureText(x).width+tam*.48,h=tam*1.12;if(i)y-=8;c.save();c.translate(W/2,y+h/2);c.rotate((i%2?1.4:-2)*Math.PI/180);if(s<i*.12)c.globalAlpha=0;mole(c,cai(s-i*.12,sobe*H*.365),0,h/2);
      c.fillStyle=i%2?LARANJA:'#fff';c.fillRect(-w/2,-h/2,w,h);c.fillStyle=i%2?'#fff':LARANJA;c.textAlign='center';c.textBaseline='alphabetic';c.fillText(x,0,-h/2+tam*.91);c.restore();y+=h})},
    s<1||s>d-.36?n:1)}

export function legenda(c,W,H,t,f){const p=f.texto.split(/(\*[^*]+\*)/).map(x=>x.trim()).filter(Boolean);if(!p.length)return;
  let tam=Math.min(82,Math.floor(1560/f.texto.length));c.save();
  const mede=()=>{c.font=`${tam}px Barlow`;return p.map(x=>x[0]==='*'?c.measureText(x.slice(1,-1)).width+tam*.4:c.measureText(x).width)};
  let w=mede(),tot=w.reduce((a,b)=>a+b)+(p.length-1)*tam*.26;if(tot>W-60){tam=Math.floor(tam*(W-60)/tot);w=mede();tot=w.reduce((a,b)=>a+b)+(p.length-1)*tam*.26}
  const y=H*YL,k=.94+.06*rampa(t-f.ini,0,.12);c.translate(W/2,y+tam*.55);c.scale(k,k);let x=-tot/2;const base=tam*.4;c.lineJoin='round';c.textAlign='left';c.textBaseline='alphabetic';
  p.forEach((q,i)=>{if(q[0]==='*'){c.fillStyle=AMARELO;c.fillRect(x,-tam*.59,w[i],tam*1.18);c.fillStyle=ESCURO;c.fillText(q.slice(1,-1),x+tam*.2,base)}else{c.strokeStyle=ESCURO;c.lineWidth=10;c.strokeText(q,x,base);c.fillStyle='#fff';c.fillText(q,x,base)}x+=w[i]+tam*.26});c.restore()}

// A régua sempre fecha a largura com peças inteiras.
const pecas=W=>{const n=Math.round(W/108);return Array.from({length:n},(_,i)=>[A.q[i%10],i*W/n,W/n])};
export function marca(c,W,H,t){const g=c.createLinearGradient(0,0,0,380);g.addColorStop(0,'rgba(0,0,0,.5)');g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(0,0,W,380);
  c.save();c.globalAlpha=.7*rampa(t,.1,.6);c.shadowColor='rgba(0,0,0,.45)';c.shadowBlur=6;c.shadowOffsetY=2;c.drawImage(A.logo,60,H>W?H*.0573:48,200,200*A.logo.height/A.logo.width);c.restore();
  const y=130*(1-rampa(t,.2,.6));for(const [q,x,l] of pecas(W))c.drawImage(q,x,H-l+y,l+.6,l)}

export function vinheta(c,W,H,t,n=8){if(t<0)return;borra(c,W,H,t,(c,t)=>{
  [[AMARELO,0],[LARANJA,.1]].forEach(([k,em])=>{c.fillStyle=k;c.fillRect(0,H*1.05*(1-E.io3(rampa(t,em,em+.42))),W,H*1.1)});
  const lw=780,lh=lw*A.logo.height/A.logo.width,ly=(H-lh)/2-36;if(t>=.4){c.save();mole(c,cai(t-.4,H*.78),W/2,ly+lh);c.drawImage(A.logo,(W-lw)/2,ly,lw,lh);c.restore()}
  pecas(W).forEach(([q,x,l],i)=>{const e=.75+i*.4/(W/108);if(t>=e)c.drawImage(q,x,H-l+240*(1-E.volta(2)(rampa(t,e,e+.5))),l+.6,l)})},t<1.75?n:1)}

// Tudo que vai por cima do vídeo no instante t.
export function porCima(c,W,H,t,p,n=8){const f=p.legenda&&p.frases.find(x=>t>=x.ini&&t<x.fim);
  if(p.marca)marca(c,W,H,t);if(p.letreiro)letreiro(c,W,H,t,p.letreiro,n);if(f)legenda(c,W,H,t,f);if(p.final!=null)vinheta(c,W,H,t-p.final,n)}

export const DURA_ICONE={laco:2,entra:3};
export function icone(c,L,t,img,modo,n=8){const w=img.width,h=img.height,chao=L/2+h/2+(modo==='laco'?40:0),d=DURA_ICONE.entra;
  borra(c,L,L,t,(c,t)=>{let v,g=0;
    if(modo==='laco'){const u=t%1,ar=.72,a=u<ar?u/ar:0,b=u<ar?0:(u-ar)/(1-ar),am=Math.sin(Math.PI*b);v={y:-130*4*a*(1-a),sx:1+.09*am,sy:1-.11*am};g=u<ar?(t%2<1?5:-5)*Math.sin(Math.PI*a):0}
    else{v=cai(t,L);if(t>.8&&t<d-.36){const k=Math.sin((t-.8)*Math.PI*2/((d-1.16)/2));v.sy+=.02*k;v.sx-=.015*k}const s=trilha(t,{y:0},[[d-.34,.09,E.out1,{y:30}],[d-.25,.25,E.in2,{y:-L}]]).y;v.y+=s}
    c.translate(L/2,chao+v.y);c.rotate(g*Math.PI/180);c.scale(v.sx,v.sy);c.drawImage(img,-w/2,-h)},n)}
