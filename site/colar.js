// Lê um texto colado e separa data, evento, formato e link. `hoje` é AAAA-MM-DD. Teste: node robo/teste.mjs
function identifica(texto,hoje){
 const MES=['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'], SEM=['domingo','segunda','terça','quarta','quinta','sexta','sábado'];
 let t=String(texto||'').trim(); const r={}, tira=re=>{const m=t.match(re);if(m)t=t.replace(m[0],' ');return m};
 const iso=(a,m,d)=>{const x=new Date(Date.UTC(a,m-1,d));return x.getUTCMonth()===m-1&&x.getUTCDate()===+d?x.toISOString().slice(0,10):null}, [A,M]=hoje.split('-').map(Number);
 const semAno=(m,d)=>{const x=iso(A,m,d);return x&&x<hoje?iso(A+1,m,d):x}, soma=n=>new Date(Date.parse(hoje+'T12:00Z')+n*864e5).toISOString().slice(0,10); // dia que já passou vale para o ano que vem
 let m=tira(/https?:\/\/[^\s"'<>]+/i); if(m)r.l=m[0].replace(/[),.;]+$/,'');
 if(m=tira(/\b(\d{4})-(\d\d)-(\d\d)\b/))r.d=iso(+m[1],+m[2],+m[3]);
 else if(m=tira(/(?:\b(?:no )?dia )?\b(\d{1,2})[\/.](\d{1,2})(?:[\/.](\d{4}|\d\d))?\b/i))r.d=m[3]?iso(m[3].length===2?2000+ +m[3]:+m[3],+m[2],+m[1]):semAno(+m[2],+m[1]);
 else if(m=tira(/(?:\b(?:no )?dia )?\b(\d{1,2})(?:º|°)? de (jan|fev|mar|abr|mai|jun|jul|ago|set|out|nov|dez)[a-zç]*(?: (?:de )?(\d{4}))?/i)){const k=MES.indexOf(m[2].toLowerCase())+1;r.d=m[3]?iso(+m[3],k,+m[1]):semAno(k,+m[1])}
 else if(m=tira(/\bdepois de amanhã(?![\p{L}])/iu))r.d=soma(2);
 else if(m=tira(/\bamanhã(?![\p{L}])/iu))r.d=soma(1);
 else if(m=tira(/\bhoje\b/i))r.d=hoje;
 else if(m=tira(/\b(?:no )?dia (\d{1,2})\b/i)){const x=iso(A,M,+m[1]);r.d=x&&x>=hoje?x:iso(M===12?A+1:A,M%12+1,+m[1])}
 const s=tira(/(?:\b(?:na |no |próxim[ao] )?)(domingo|segunda|terça|quarta|quinta|sexta|sábado)(?:-feira| feira)?(?![\p{L}])/iu);
 if(s&&!r.d)r.d=soma((SEM.indexOf(s[1].toLowerCase())-new Date(hoje+'T12:00Z').getUTCDay()+7)%7||7);
 if(!r.d)delete r.d;
 const f=tira(/(?:\bformato\s*:\s*)?(?<![\p{L}])(vídeos?|videos?|reels?|fotos?|carrossel|stor(?:y|ies)|live|cards?|arte)(?![\p{L}])(?: de humor)?/iu), u=tira(/(?:\bde |\bcom |, *)?\b(\d{1,3}) ?(segundos?|seg|s|minutos?|min)\b/i);
 if(f||u){const n=f?f[0].replace(/^\s*formato\s*:\s*/i,'').replace(/^v[ií]deos?/i,'Vídeo').replace(/^reels?/i,'Reel'):'Vídeo';r.f=n[0].toUpperCase()+n.slice(1)+(u?`, ${u[1]} ${/^m/i.test(u[2])?'minuto':'segundo'}${u[1]==='1'?'':'s'}`:'')}
 const linha=t.split('\n').map(x=>x.replace(/^\s*(evento|t[ií]tulo|data|formato|link|quando)\s*:\s*/i,'').replace(/\(\s*\)/g,'').replace(/\s+/g,' ').replace(/^[\s,.;:–—-]+|[\s,;:–—-]+$/g,'').replace(/\s+([,.;])/g,'$1').replace(/[\s,]+(?:em|no|na|dia|de|para)$/i,'')).filter(x=>/[\p{L}]{3}/u.test(x));
 if(linha.length){r.t=linha[0].slice(0,80);if(linha.length>1)r.c=linha.slice(1).join('\n').slice(0,600)}
 return r;
}
