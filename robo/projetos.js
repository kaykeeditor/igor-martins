// Escolhe, entre as leis aprovadas em outras câmaras, as que dão um bom projeto para o Igor. Usado no robô e no teste.
const lisa=t=>String(t||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/\s+/g,' ');
// Rotina da prefeitura e da Câmara, homenagem e nome de rua não viram bandeira de mandato
const FORA=/credito|orcament|diretrizes|plurianual|denomina|nome d[aeo] |utilidade publica|cidada?o? (honor|bene)|honorari|vencimento|remunera|subsidi|servidor|cargo|gratifica|reajuste|revisao geral|salari|pessoal|contrata|temporari|\bdoa|alien|permuta|desafeta|cessao|imove(l|is)|area de|terreno|convenio|ratifica|consorcio|estrutura|organiza[cd]|reorganiza|altera|modifica|revoga|acrescenta|nova redacao|\binclui|abertura|suplementa|parcelamento|divida|previd|rpps|tribut|iptu|issqn|\btaxa|refis|feriado|\bdia (municipal|d[aeo])|calendario|semana|\bmes\b|logradouro|\brua |avenida|medalha|comenda|homenage|patrimonio|perimetro|loteamento|zoneamento|plano diretor|diarias|adiantamento|vale.alimenta|conselho|fundo municipal|subvenc|termo de|concessao|concede|autoriza|financiamento|frota|verba|indenizat|prorroga|plano municipal de educacao|controle interno|diario oficial|adicional|premiacao|bonifica|prestacao de contas|ouvidoria|arma|licita|codigo|carreira|estagio|regimento|evangel|religio|fut[ue]bol amador/;
const DENTRO=/program|politica municipal|\bselo\b|banco de|projeto |campanha|institui|\bcria\b|obrigat|garant|assegura|direito/;
// peso: quanto o assunto combina com a história e a base do Igor (dentista, zona rural, leite, cultura, mulheres, jovens)
export const TEMAS_P=[
 ['bucal','Saúde bucal',5,/bucal|odonto|sorriso|dentista|dental/],['campo','Campo e agricultura familiar',5,/agricult|agroecolog|\brural|produtor|leite|pecuari|apicult|feira livre|feira do produtor|semente|hortas?\b|agronegocio/],
 ['agua','Água e convivência com a seca',5,/\bagua|cisterna|seca\b|semiarid|recursos hidricos|poco|reuso|nascente|caatinga/],['renda','Emprego, renda e negócio local',5,/empreend|emprego|renda|qualifica|capacita|comercio local|artesan|startup|primeira oportunidade|costura/],
 ['mulheres','Mulheres',4,/mulher|feminicid|mae[s]? |maes|gestante|materna|menstrual|violencia domestica/],['jovens','Jovens e cidadania',4,/jovem|jovens|juventude|estudante|eleitor|parlamentar|cidadania|gremio/],
 ['cultura','Cultura, história e turismo',4,/cultur|turis|memoria|musica|quadrilha|vaqueir|artista|leitura|biblioteca|livro/],['autismo','Autismo e inclusão',4,/autis|atipic|deficien|inclus|libras|acessib|neurodiver|down|ostomiz/],
 ['idosos','Pessoa idosa',4,/\bidos[oa]|terceira idade|envelhec|alzheimer/],['saude','Saúde',3,/saude|vacina|cancer|fibromialgia|diabet|hospital|prevencao|paciente|doenca|sangue/],
 ['escola','Escola e aprendizagem',3,/escola|educa|alfabetiz|ensino|aluno|professor|robotica/],['ambiente','Limpeza e meio ambiente',3,/recicl|lixo|residuo|arboriza|arvore|ambient|sustentab|climat|compostagem|coleta seletiva/],
 ['animais','Animais',3,/anima(l|is)|caes|gatos|castra|\bpet\b/],['seguranca','Trânsito e segurança',3,/transito|motocicl|seguranca|fios|cabos|ilumina|golpe|defesa civil/],
 ['esporte','Esporte',3,/esport|atlet|corrida|academia/],['transparencia','Serviço claro e transparente',3,/transparen|placa|aplicativo|digital|fila|agendamento|simplifica/]];
// Sem o nome da cidade: Lagoa Seca não é projeto sobre seca
export const temaP=(e,c='')=>{const t=lisa(e).replaceAll(lisa(c)||'\0',' ');return TEMAS_P.find(x=>x[3].test(t))||null};
export const serve=x=>{const t=lisa(x.e);return /^lei/i.test(x.t)&&!!x.pdf&&t.length>40&&DENTRO.test(t)&&!FORA.test(t)&&!!temaP(x.e,x.c)};
// Resumo legível: sem CAIXA ALTA, sem número da lei repetido e sem "no âmbito do Município de Fulano"
const fuga=t=>t.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'), nome=t=>t.toLowerCase().replace(/(^|[\s("“])(?!(?:d[aeo]s?|e|em|que|para|no|na|com|a|o)\s)(\p{L})/gu,(m,a,b)=>a+b.toUpperCase()).replace(/^./,c=>c.toUpperCase());
export function resumo(e,c,uf){
 let t=String(e).replace(/\s+/g,' ').replace(/^(ementa:?|lei .{0,60}?\d{4}\s*-)\s*/i,'').trim().replace(/^["“](.*)["”]$/,'$1');
 const l=t.replace(/[^\p{L}]/gu,''); if((l.match(/\p{Lu}/gu)||[]).length>l.length*.6)t=t.toLowerCase().replace(/["“‘']{1,2}([^"”’']{3,80})["”’']{1,2}/g,(m,x)=>'"'+nome(x)+'"').replace(/^./,x=>x.toUpperCase());
 t=t.replace(new RegExp('(,\\s*)?\\b(no âmbito d[oe]|no|do) município (de|do|da) '+fuga(c)+'(\\s*[-/–]\\s*'+uf+')?(\\s*,)?','i'),'').replace(/,?\s*e d[áa]\s+outras provid[êe]ncias\.?/i,'').replace(new RegExp(fuga(c),'gi'),c).replace(/\s+([,.])/g,'$1').replace(/^\s+|[\s,.]+$/g,'');
 return (t.length>300?t.slice(0,300).replace(/\s\S*$/,'')+'...':t+'.').replace(/^./,x=>x.toUpperCase());
}
const NE=/^(CE|RN|PB|PE|PI|BA|AL|SE|MA)$/;
// Junta as leis novas às que já estavam na lista. O mesmo assunto em várias cidades pesa a favor: já foi testado.
export function escolhe(novas,antes=[],hoje){
 const tudo=new Map(); for(const x of [...antes,...novas.filter(serve).map(x=>({...x,e:resumo(x.e,x.c,x.uf)}))])if(temaP(x.e,x.c)&&Date.parse(hoje)-Date.parse(x.d)<500*864e5)tudo.set(x.id,x);
 const l=[...tudo.values()], cid={}; for(const x of l){const t=temaP(x.e,x.c);x.tema=t[0];(cid[t[0]]=cid[t[0]]||new Set()).add(x.c+x.uf)}
 for(const x of l){const s=lisa(x.e); x.n=cid[x.tema].size; x.nota=TEMAS_P.find(t=>t[0]===x.tema)[2]*2+(NE.test(x.uf)?2:0)+(/["“][^"”]{4,50}["”]/.test(x.e)?2:0)+(/program|selo|banco de|projeto /.test(s)?2:0)+(/^(institui|cria)/.test(s)?1:0)-(/plano|diretriz|campanha|conscientiz/.test(s)?2:0)}
 l.sort((a,b)=>b.nota-a.nota||(a.d<b.d?1:-1)); const porTema={}, porCidade={}, visto=new Set(), sai=[];
 for(const x of l){const k=lisa(x.e).replace(/[^a-z ]/g,'').split(' ').filter(p=>p.length>4).slice(0,6).join(' '); if(visto.has(k))continue;
  if((porTema[x.tema]=porTema[x.tema]||0)>=9||(porCidade[x.c]=porCidade[x.c]||0)>=6)continue; visto.add(k);porTema[x.tema]++;porCidade[x.c]++;sai.push(x)}
 return sai.slice(0,110);
}
