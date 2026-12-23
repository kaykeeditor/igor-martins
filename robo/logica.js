// Título com briga, crime ou pedido de voto não vira referência no site do Igor.
const FORA = /fl[áa]vio|nikolas|haddad|elmano|esquerdist|direitist|\b22\b|\b13\b|penal|assalt|mult(a|ad)|taxa[çc]|protest|supersal|desmat|enganar|escr[a4]vid|solidariedade|luto|deputados curtem|virando|crim|pris|pres[oa]\b|polícia|\bpf\b|facç|terror|assassin|mort|corrup|esc[âa]ndalo|den[úu]ncia|ataque|atac|odi|ódio|lula|bolsonar|esquerda|direita|\bpt\b|\bpl\b|stf|governo|governador|prefeito|elei[çt]|vot[eo]\b|reelei|candidat|urnas|partid|merda|maconha|drog|pcc|\bcv\b|imposto|golpe|censura|mentir|covard|urgente|investigad|briga|confront|enfrent|guerra|ministro|\b\d{4,5}\b(?!.*20[23]\d)/i;
export const TEMAS = [
 {id:'familia', nome:'Família e fé', re:/fam[íi]lia|pequen[ao]\b|reencontr|\bm[ãa]e|\bpai\b|filh|av[óôo]\b|casa(r|mento)|\bdeus|f[ée]\b|b[êe]n[çc]|gratid|natal|orgulho de voc|bichinha/i, li:'Mostre quem está perto dele, com uma história só.', ideias:[
  {k:'igreja',t:'Quem me ensinou a agradecer',f:'Vídeo, 30 segundos',g:'Quem te ensinou a agradecer?',c:'Ele conta quem foi essa pessoa e passa a pergunta para quem assiste.'},
  {k:'coracao',t:'A mesa de casa',f:'Vídeo, 30 segundos',g:'Na mesa da minha casa não pode faltar isso.',c:'Gravar em casa, sem produção. Um prato, uma lembrança, uma pessoa.',n:'Combinar antes com a família quem pode aparecer.'},
  {k:'rosto',t:'Uma foto antiga',f:'Vídeo, 30 segundos',g:'Essa foto aqui tem uma história.',c:'Mostrar a foto na mão, contar em três frases e terminar perguntando a história de quem assiste.'}]},
 {id:'terra', nome:'Orgulho da terra', re:/cear[áa]|sert[ãa]o|nordest|cidade|interior|a[çc]ude|cultura|forr[óo]|bairro|vaquei|hist[óo]ria|brasil!|\bbeleza|lugar/i, li:'Orgulho do lugar, em frase curta e imagem bonita.', ideias:[
  {k:'eu-amo-quixeramobim',t:'Só quem é daqui sabe',f:'Vídeo, 20 segundos',g:'Só quem é de Quixeramobim entende isso.',c:'Três cortes com coisas que só o povo da cidade reconhece. Pedir a quarta nos comentários.'},
  {k:'ponte',t:'A história deste lugar',f:'Vídeo, 40 segundos',g:'Você passa aqui todo dia e talvez não saiba disso.',c:'Escolher um lugar conhecido e ouvir uma pessoa mais velha contar.',n:'Conferir a história com mais de uma pessoa.'},
  {k:'mapa',t:'Conhece esta comunidade?',f:'Vídeo, 30 segundos',g:'Adivinha em que comunidade eu estou.',c:'Mostrar três pistas e só dizer o nome no fim, com um morador.'}]},
 {id:'humor', nome:'Humor leve', re:/😂|🤣|kkk|humor|piada|reagi|surto|desafio|tentando|conheceu|comida|adivinh|unboxing/i, li:'Rir de si mesmo aproxima. Nunca rir do morador.', ideias:[
  {k:'rosto',t:'Expectativa e realidade',f:'Vídeo de humor, 15 segundos',g:'O que acham que vereador faz.',c:'Corte seco entre a imagem de gabinete e ele empurrando carro no barro.'},
  {k:'vaqueiro',t:'Tradutor do sertão',f:'Vídeo de humor, 20 segundos',g:'Traduzindo o que o povo pede ao vereador.',c:'Ele repete três frases do dia a dia e explica o que cada uma quer dizer.'},
  {k:'tamo-junto',t:'Só mais um cafezinho',f:'Vídeo de humor, 15 segundos',g:'Passei só para dar um oi.',c:'Um café em cada casa. No último corte, ele não aguenta mais café.'}]},
 {id:'servico', nome:'Problema resolvido', re:/obra|hospital|sa[úu]de|[áa]gua|estrada|escola|educa|reform|recurso|entreg|constru|trabalho|emprego|sal[áa]rio|piso|escala|sus\b|garante|aprovad|vit[óo]ria|conquist/i, li:'Um lugar com nome, um problema e o próximo passo.', ideias:[
  {k:'ponte',t:'O que mudou aqui',f:'Vídeo, 40 segundos',g:'Vocês me chamaram aqui. Eu voltei.',c:'Mostrar o antes, o agora e um morador. Se não resolveu, dizer o próximo passo.',n:'Checar a situação no dia.'},
  {k:'tamo-junto',t:'Pedido do comentário',f:'Vídeo, 30 segundos',g:'Você pediu nos comentários. Vim ver.',c:'Mostrar o comentário na tela e ir até o lugar.',n:'Pedir autorização de quem comentou.'},
  {k:'chapeu',t:'Como pedir do jeito certo',f:'Vídeo, 30 segundos',g:'Quer cobrar melhoria na sua rua? Começa assim.',c:'Três passos simples, com o telefone do gabinete na tela.',n:'Conferir o telefone.'}]},
 {id:'explica', nome:'Explicar simples', re:/entend|explic|o que (é|acontece|muda)|como funciona|por ?que|voc[êe] (sab|conhec)|n[ãa]o sabe|projeto|\blei\b|proposta|regula|c[âa]mara|resumo|direito/i, li:'Uma dúvida por vídeo, sem papel na mão.', ideias:[
  {k:'mapa',t:'O que faz um vereador?',f:'Vídeo, 30 segundos',g:'Isso é com o vereador ou com o prefeito?',c:'Três exemplos rápidos. Em cada um, dizer quem resolve.'},
  {k:'ponte',t:'Um projeto em trinta segundos',f:'Vídeo, 30 segundos',g:'O que esse projeto muda na sua semana?',c:'O que é, quem ganha e quando começa. Nada de número de lei no início.',n:'Usar só projeto já apresentado.'},
  {k:'chapeu',t:'Palavra difícil',f:'Vídeo, 20 segundos',g:'Requerimento. O que é isso?',c:'Escolher uma palavra da Câmara e explicar como se fosse para a avó dele.'}]},
 {id:'natureza', nome:'Bicho, chuva e natureza', re:/cachorr|\bpet|animal|animais|\bgat[oa]s?\b|fauna|[áa]rvore|plant|chuva|clima|floresta|rio\b|calor|inc[êe]ndi|incendiad|medina|praia/i, li:'O assunto do dia no lugar onde ele acontece.', ideias:[
  {k:'cacto',t:'Como está o açude?',f:'Vídeo, 20 segundos',g:'Vim ver como está o açude hoje.',c:'Mostrar a água, dizer o dia e pedir notícia das outras comunidades.',n:'Usar só dado oficial do próprio dia.'},
  {k:'sol',t:'Uma sombra a mais',f:'Vídeo, 30 segundos',g:'Lembra da muda que a gente plantou?',c:'Voltar à árvore plantada e mostrar como ela está, com o morador que cuida.'},
  {k:'coracao',t:'O bicho da casa',f:'Vídeo, 20 segundos',g:'Quem manda nesta casa é ele.',c:'Um morador apresenta o bicho dele. Terminar com um cuidado simples.'}]},
];
// Datas que voltam todo ano (mês-dia).
export const DATAS = [
 ['01-06','igreja','Dia de Reis','Quem ainda tira Reis na sua comunidade?'],
 ['03-08','coracao','Dia da Mulher','Que mulher segurou a sua família?'],
 ['03-13','chapeu','Antônio Conselheiro','Um filho de Quixeramobim que o Brasil inteiro conhece.'],
 ['03-19','cacto','São José','Choveu aí hoje?'],
 ['03-25','sol','Data Magna do Ceará','Por que hoje é feriado no Ceará?'],
 ['05-01','tamo-junto','Dia do Trabalhador','Quem acorda antes do sol nesta cidade?'],
 ['06-13','igreja','Santo Antônio','Qual é a sua lembrança da festa de Santo Antônio?'],
 ['06-24','vaqueiro','São João','Milho, forró e fogueira. O que não pode faltar?'],
 ['08-14','eu-amo-quixeramobim','Aniversário da cidade','O que você deseja para Quixeramobim hoje?'],
 ['10-12','coracao','Dia das Crianças','Do que você brincava na rua?'],
 ['10-15','rosto','Dia do Professor','Diga o nome de um professor que marcou você.'],
 ['12-24','coracao','Mensagem de Natal','Que mensagem você deixa para o povo neste Natal?'],
 ['12-31','igreja','Mensagem de Ano Novo','O que você deseja para o povo no ano que vai começar?'],
];
const dia = (d,n)=>{const x=new Date(d+'T12:00Z');x.setUTCDate(x.getUTCDate()+n);return x.toISOString().slice(0,10)};
export const mediana = a=>{const s=[...a].sort((x,y)=>x-y),m=s.length>>1;return s.length%2?s[m]:(s[m-1]+s[m])/2};

export function leCanal(html){
 const re=/"shorts-shelf-item-([\w-]{11})","accessibilityText":("(?:[^"\\]|\\.)*")/g, o=[]; let m;
 while(m=re.exec(html)){
  const v=JSON.parse(m[2]).match(/^([\s\S]*), ([\d.,]+)(?:\s(mil|mi|bi))?(?:\sde)?\svisualiza/);
  if(v)o.push({id:m[1],t:v[1].trim(),v:Math.round(parseFloat(v[2].replace(/\./g,'').replace(',','.'))*({mil:1e3,mi:1e6,bi:1e9}[v[3]]||1))});
 }
 return o;
}
export const tema = t=>FORA.test(t)?null:TEMAS.find(x=>x.re.test(x.id==='humor'?t:limpa(t)))?.id||null;
export const limpa = t=>{let s=t.replace(/#[\p{L}\d_]+/gu,'').replace(/[\p{Extended_Pictographic}\u{1F1E6}-\u{1F1FF}\u{1F3FB}-\u{1F3FF}\u200d\ufe0f\u20e3￼]/gu,'').replace(/\s+/g,' ').trim();
 if(s===s.toUpperCase())s=s.charAt(0)+s.slice(1).toLowerCase(); return s.length>90?s.slice(0,88).replace(/\s\S*$/,'')+'…':s};

// Candidatos do canal: acima do normal dele e em um tema que serve para o Igor.
export function candidatos(videos){
 if(videos.length<8)return {normal:0,lista:[]};
 const normal=mediana(videos.map(x=>x.v));
 return {normal,lista:videos.map(x=>({...x,tema:tema(x.t)})).filter(x=>x.tema&&x.v>normal*1.2&&limpa(x.t).length>7).sort((a,b)=>b.v-a.v)};
}

export function monta(canais, manuais, antes, hoje, perfis){
 const refs=perfis.flatMap(([h,quem,cargo])=>(canais[h]?.achados||[]).slice(0,2).map(a=>({...a,t:limpa(a.t),quem,cargo,normal:canais[h].normal,li:TEMAS.find(x=>x.id===a.tema).li}))).sort((a,b)=>b.v/b.normal-a.v/a.normal).slice(0,12);
 const temas=TEMAS.map(x=>{const r=refs.filter(y=>y.tema===x.id);return {id:x.id,nome:x.nome,li:x.li,n:r.length,x:r.length?mediana(r.map(y=>y.v/y.normal)):0}}).filter(x=>x.n).sort((a,b)=>b.x*Math.sqrt(b.n)-a.x*Math.sqrt(a.n));
 const posts=[...antes], ocup=()=>[...manuais,...posts.map(p=>p.d)];
 const seg=dia(hoje,(8-new Date(hoje+'T12:00Z').getUTCDay())%7||7); // próxima segunda
 for(let s=0;s<2;s++){
  const ini=dia(seg,s*7), sem=Array.from({length:7},(_,i)=>dia(ini,i)), qtd=()=>ocup().filter(d=>sem.includes(d)).length;
  for(const d of sem){const x=DATAS.find(y=>y[0]===d.slice(5)); if(x&&!ocup().includes(d))posts.push({d,k:x[1],t:x[2],f:'Vídeo, 30 segundos',g:x[3],c:'Uma pergunta simples para uma pessoa da cidade. Ele ouve primeiro e fala depois.',robo:1})}
  const ordem=[...temas.map(x=>x.id),...TEMAS.map(x=>x.id)].filter((x,i,a)=>a.indexOf(x)===i);
  for(const d of [sem[0],sem[2],sem[4]]){
   if(qtd()>=3)break; if(ocup().includes(d))continue;
   const uso=t=>posts.findLast(p=>p.t===t)?.d||'', rec=posts.filter(p=>p.tema&&p.d>=dia(d,-10)).map(p=>p.tema);
   const id=ordem.find(x=>!rec.includes(x))||ordem[0];
   const i=[...TEMAS.find(x=>x.id===id).ideias].sort((a,b)=>uso(a.t)<uso(b.t)?-1:uso(a.t)>uso(b.t)?1:0)[0], r=refs.find(x=>x.tema===id);
   posts.push({...i,d,tema:id,robo:1,...(r&&{ref:{id:r.id,quem:r.quem,t:r.t,li:r.li}})});
  }
 }
 return {em:hoje,refs,temas,posts:posts.sort((a,b)=>a.d<b.d?-1:1).filter(p=>p.d>=dia(hoje,-400)),canais:perfis.filter(([h])=>canais[h]?.ok).length,total:perfis.length,
  parados:Object.fromEntries(perfis.filter(([h])=>canais[h]?.ultimo<dia(hoje,-60)).map(([h])=>[h,canais[h].ultimo]))};
}
