import a from 'node:assert/strict'; import {tema,limpa,monta,mediana} from './logica.js'; import fs from 'node:fs';
a.equal(tema('Minha família e o governador'),null); a.equal(tema('Um abraço da minha mãe'),'familia'); a.equal(limpa('QUE DIA #ceará 😂'),'Que dia'); a.equal(mediana([1,3,2,4]),2.5);
let p=[]; const man=['2027-01-04','2027-01-06','2027-01-08'];
for(let i=0,d=new Date('2026-12-25T12:00Z');i<60;i++,d.setUTCDate(d.getUTCDate()+7)) p=monta([],man,p,d.toISOString().slice(0,10)).posts;
const ds=p.map(x=>x.d); a.equal(new Set(ds).size,ds.length,'dia repetido'); a.ok(!ds.some(x=>man.includes(x)),'pisou em postagem manual');
a.ok(ds.includes('2027-08-14')&&ds.includes('2027-03-13')); a.ok(p.every(x=>x.k&&x.g&&x.c&&fs.existsSync(new URL(`../site/img/${x.k}.webp`,import.meta.url))));
const sem={}; for(const d of ds){const k=Math.floor((Date.parse(d)/864e5+3)/7);sem[k]=(sem[k]||0)+1} a.ok(Math.max(...Object.values(sem))<=4);
for(let i=0;i<p.length;i++)for(let j=i+1;j<p.length&&Date.parse(p[j].d)-Date.parse(p[i].d)<21*864e5;j++)a.notEqual(p[i].t,p[j].t,p[j].d);
console.log('ok',p.length,'postagens em 60 semanas');
import {analisa,cresceu,arroba,linkDe} from './instagram.js';
a.equal(arroba('https://www.instagram.com/DomingosNeto/?x=1'),'domingosneto'); a.equal(arroba('@a.b_1'),'a.b_1'); a.equal(arroba('x){id}'),null);
const vd=(i,v,c='')=>({id:'v'+i,media_type:'VIDEO',view_count:v,like_count:5,comments_count:1,timestamp:'2026-12-20T01:30:00+0000',permalink:'p',caption:c}), ft=(i,l)=>({id:'f'+i,media_type:'IMAGE',like_count:l,comments_count:0,timestamp:'2026-12-20T15:00:00+0000',permalink:'p'});
let q=analisa({followers_count:9,media:{data:[vd(1,100),vd(2,100),vd(3,100),vd(4,100),vd(5,900,'Minha mãe #fé\nresto'),ft(1,10),ft(2,10),ft(3,10),ft(4,10),ft(5,50)]}});
a.deepEqual(q.top.map(x=>[x.id,x.x]),[['v5',9],['f5',5]]); a.equal(q.top[0].frase,'Minha mãe'); a.equal(q.top[0].tema,'familia'); a.equal(q.top[0].dia,'sábado'); a.equal(q.top[0].hora,22);
a.equal(analisa({media:{data:[vd(1,1),vd(2,99)]}}).top.length,0); a.equal(cresceu([{d:'2026-12-25',s:100}],'2026-12-25'),null);
a.deepEqual(cresceu([{d:'2026-12-18',s:100},{d:'2026-12-25',s:110}],'2026-12-25'),{n:10,p:10,dias:7});
console.log('ok Instagram');
for(const [l,e] of [['https://www.instagram.com/reel/DAbc_-12/?igsh=1',{i:'DAbc_-12',u:''}],['https://www.instagram.com/Fulano.x/reel/DAbc12/',{i:'DAbc12',u:'fulano.x'}],['https://mal.com/?https://instagram.com/reel/DAbc12',null],['https://youtu.be/abcdefghijk',null],['',null]])a.deepEqual(linkDe(l),e,l);
console.log('ok links');
const tp={link:'https://www.instagram.com/reel/A/',frase:'Minha mãe',v:900,normal:100,tema:'familia'}, m=monta([{u:'x',nome:'Fulana',top:[tp,{...tp,tema:null}]},{u:'igormartinsqxb',nome:'Igor',top:[{...tp,v:9999}]}],man,[],'2026-12-25');
a.deepEqual(m.temas.map(x=>[x.id,x.n,x.x]),[['familia',1,9]]); a.equal(m.posts.find(x=>x.tema==='familia').ref.quem,'Fulana');
console.log('ok calendário pelo Instagram');
import {serve,temaP,escolhe} from './projetos.js';
const lei=(id,e,c='Sobral',mais={})=>({id,c,uf:'CE',t:'Lei nº 1',d:'2026-05-01',pdf:'p',e,...mais}), P1='Institui o Programa "Sorriso na Escola" de saúde bucal nas comunidades rurais do município';
a.ok(serve(lei(1,P1))); for(const e of ['Denomina de João da Silva a rua projetada no bairro Centro e dá outras providências','Autoriza a abertura de crédito adicional suplementar para programa de saúde','Institui o dia municipal do agricultor familiar no calendário oficial de eventos'])a.ok(!serve(lei(2,e)),e);
a.ok(!serve({...lei(3,P1),pdf:null})); a.equal(temaP('Institui política de alfabetização de Lagoa Seca','Lagoa Seca')[0],'escola'); a.notEqual(temaP('Descarte de resíduos sólidos')?.[0],'idosos');
const pr=escolhe([lei(1,P1),lei(4,P1,'Crato'),lei(5,'Institui o Programa Banco de Sementes para o agricultor familiar da zona rural','Crato')],[],'2026-12-23'); a.deepEqual([pr.length,pr[0].n],[2,2]); a.equal(escolhe([lei(1,P1)],pr,'2028-12-23').length,0);
console.log('ok projetos');
import {resumo} from './projetos.js';
a.equal(resumo('INSTITUI O PROGRAMA MUNICIPAL "QUEM CUIDA", DESTINADO ÀS MÃES NO ÂMBITO DO MUNICÍPIO DE NOVA CRUZ/RN E DÁ OUTRAS PROVIDÊNCIAS.','Nova Cruz','RN'),'Institui o programa municipal "Quem Cuida", destinado às mães.');
a.equal(resumo('Institui, no âmbito do Município de Natal, o “Selo Azul”.','Natal','RN'),'Institui o “Selo Azul”.');
const identifica=new Function(fs.readFileSync(new URL('../site/colar.js',import.meta.url),'utf8')+';return identifica')(), H='2026-12-27'; // domingo
for(const [t,e] of [
 ['Missa de Santo Antônio dia 13/06, vídeo de 30 segundos',{d:'2027-06-13',f:'Vídeo, 30 segundos',t:'Missa de Santo Antônio'}],
 ['Evento: Cavalgada da Várzea Grande\nData: 5 de janeiro de 2027\nFormato: carrossel',{d:'2027-01-05',f:'Carrossel',t:'Cavalgada da Várzea Grande'}],
 ['https://www.instagram.com/reel/DAbc12/',{l:'https://www.instagram.com/reel/DAbc12/'}],
 ['Visita à feira amanhã',{d:'2026-12-28',t:'Visita à feira'}],['Reunião na sexta-feira',{d:'2027-01-01',t:'Reunião'}],
 ['Sessão 31/02',{t:'Sessão'}],['Entrega 28.12.26',{d:'2026-12-28',t:'Entrega'}],['Reunião dia 5',{d:'2027-01-05',t:'Reunião'}],['',{}]])a.deepEqual(identifica(t,H),e,t);
console.log('ok texto colado');
import {monta as legenda} from '../site/editor/frases.js';
const fala=(t,i=10)=>t.split(' ').map((w,k)=>[i+k*.3,i+k*.3+.28,w]), lg=legenda([[1,2,'Música'],...fala('Olá, população de Cherambim, a Câmara municipal é de toda a população.'),[60,61,'E'],[61,62,'aí']]);
a.deepEqual(lg.map(x=>x.texto),['olá','*POPULAÇÃO*','de *QUIXERAMOBIM*','a Câmara Municipal','é de toda a população']); a.ok(lg.every((f,k)=>f.fim>f.ini&&(!lg[k+1]||f.fim<=lg[k+1].ini)),'legenda sobreposta');
console.log('ok legenda do editor');
