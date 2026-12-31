// Palavras com tempo viram legenda curta, no padrão dos vídeos do Igor: até 4 palavras ou 21 letras por vez.
export const limpa=w=>w.replace(/[.,!?;:"“”…]/g,'');
const NOMES={deus:'Deus',jesus:'Jesus',natal:'Natal',quixeramobim:'Quixeramobim','câmara':'Câmara',igor:'Igor',martins:'Martins','ceará':'Ceará',brasil:'Brasil',legislativo:'Legislativo'};
const FORTES=/^(quixeramobim|popula[çc][ãa]o|conquistas?|gratid[ãa]o|compromisso|trabalho|fam[íi]lias?|sa[úu]de|educa[çc][ãa]o|[áa]gua|comunidades?|obrigad[oa]|futuro|melhorias|mulheres|jovens|agricultores|esperan[çc]a|respeito|uni[ãa]o)$/i;
// O nome da cidade é o que a escuta mais erra.
const conserta=w=>/^(qu?i)?(x|ch|sh|s)e?r[aâã]m[ou]?b[ií][mn]?[.,!?]*$/i.test(w)||/^qui(x|ch|sh)[a-zãâ]*b[ií][mn]?[.,!?]*$/i.test(w)?'Quixeramobim'+(w.match(/[.,!?]+$/)||[''])[0]:w;

// Em trecho só de música, a escuta inventa palavras soltas: somem quando estão longe de qualquer outra fala.
const INVENTA=/^(m[úu]sica|e a[íi]|tchau|[eéoaó]|legendas? .*|.*amara.*|obrigad[oa]|\W*)$/i;
function semInvento(W){const B=[];for(const w of W){const b=B.at(-1);if(b&&w[0]-b.at(-1)[1]<3)b.push(w);else B.push([w])}return B.filter(b=>!INVENTA.test(limpa(b.map(w=>w[2]).join(' ')))).flat()}

export function monta(W,max=4,lim=21){const O=[];W=semInvento(W);
  for(const [i,f,x] of W){const w=conserta(x);if(!limpa(w))continue;if(w[0]==='-'&&O.length){O.at(-1).t+=limpa(w);O.at(-1).f=f;continue}O.push({i,f:Math.max(f,i+.08),t:limpa(w),p:/[.,!?;:…]$/.test(w)})}
  const G=[],txt=g=>g.map(x=>x.t).join(' ');let c=[];
  for(const w of O){const u=c.at(-1);if(u&&(c.length>=max||txt([...c,w]).length>lim||w.i-u.f>.35||u.p)){G.push(c);c=[]}c.push(w)}if(c.length)G.push(c);
  for(let k=0;k<G.length-1;){const g=G[k],h=G[k+1];if(g.length===1&&g[0].t.length<=2&&!g[0].p&&h[0].i-g[0].f<.35){G[k+1]=[...g,...h];G.splice(k,1)}else k++}
  for(let k=0;k<G.length-1;k++){const g=G[k],h=G[k+1],u=g.at(-1);if(g.length>=2&&!u.p&&h[0].i-u.f<.35&&txt([u,...h]).length<=lim+2&&((u.t.length<=2&&txt(g.slice(0,-1)).length>2)||(h.length===1&&g.length>=3)))h.unshift(g.pop())}
  const ja=new Set();const F=G.map(g=>{let deu=false;return {ini:g[0].i,fim:g.at(-1).f,texto:g.map(x=>{const m=x.t.toLowerCase();if(!deu&&FORTES.test(m)&&!ja.has(m)){deu=true;ja.add(m);return `*${x.t.toUpperCase()}*`}return NOMES[m]||m}).join(' ').replace('Câmara municipal','Câmara Municipal')}});
  F.forEach((f,k)=>{const h=F[k+1];if(h&&h.ini-f.fim<.45)f.fim=h.ini;else f.fim=Math.min(f.fim+.25,h?h.ini:1e9)});return F}
