// Leva os materiais de vídeo para a aba Marca. Rode depois de exportar vinhetas ou animações novas:
//   node robo/videos.mjs "<pasta EXPORTADOS do Igor>" [enviar]
// Sem "enviar", só faz as prévias e a lista. Com "enviar", sobe os .mov que faltam na release (o site não guarda arquivo pesado).
import {readdirSync, mkdirSync, existsSync, writeFileSync, statSync, copyFileSync, rmSync} from 'node:fs';
import {execFileSync as roda} from 'node:child_process';
import {join} from 'node:path';
import {tmpdir} from 'node:os';
const [base, enviar] = process.argv.slice(2), REPO = 'kaykeeditor/igor-martins', TAG = 'materiais-de-video', P = 'site/marca/5-video/previa';
if (!base) throw Error('Diga a pasta EXPORTADOS do Igor.');
const movs = d => existsSync(d) ? readdirSync(d).filter(f => f.endsWith('.mov')).sort().map(f => join(d, f)) : [];
const limpo = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
// Animação sem texto na tela sai com o nome dos desenhos: aqui vai o nome que a pessoa entende.
const NOMES = {'2026 2027': 'Calendário 2026 para 2027', 'ano2026 cidade cidadegrande': 'Cidade crescendo', cenacrescimento: 'Crescimento', 'barras maleta': 'Trabalho', 'nuvem chuva broto milho': 'Chuva e plantação', cenaabraco: 'Abraço em Quixeramobim',
  povo: 'Povo', 'manjedoura coracaovivo amanhecer': 'Manjedoura, coração e amanhecer', 'trofeu saude': 'Conquista e saúde', velas: 'Velas', presente: 'Presente'};
const V = join(base, 'VINHETAS EM ALFA'), A = join(base, 'ANIMACOES EM ALFA');
const grupos = [['Aberturas e final, sem fundo', movs(V)], ['Aberturas e final, com o fundo laranja', [...movs(join(V, 'COM PAINEL LARANJA')), ...movs(V).filter(f => !f.includes('SEM FUNDO'))]],
  ...(existsSync(A) ? readdirSync(A) : []).map(p => ['Animações do vídeo ' + p.replace(/^IGOR - /, '').toLowerCase().replace('nova camara', 'novo prédio da Câmara').replace('natal', 'Natal').replace('ano novo', 'Ano Novo'), movs(join(A, p))])];
grupos[0][1] = grupos[0][1].filter(f => f.includes('SEM FUNDO'));
mkdirSync(P, {recursive: true});
const lista = grupos.filter(g => g[1].length).map(([g, fs]) => [g, fs.map(f => {
  const cru = f.split(/[\\/]/).pop().replace(/( - v\d+)?\.mov$/, ''), a = limpo((g.startsWith('Anima') ? g.replace('Animações do vídeo', '') + ' ' : '') + cru), b = cru.replace(/^\d+ - /, '').replace(/ - SEM FUNDO$/, '').replace(' - ', ': ').toLowerCase(), t = NOMES[b] || b.replace('ano novo', 'Ano Novo').replace('natal', 'Natal').replace('câmara', 'Câmara').replace(/^./, c => c.toUpperCase());
  const dur = +roda('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]);
  if (!existsSync(`${P}/${a}.mp4`)) { // fundo neutro só na prévia: o arquivo para baixar é transparente
    const fundo = `color=0x6b5a50:s=270x480:r=30:d=${dur}`;
    roda('ffmpeg', ['-v', 'error', '-y', '-f', 'lavfi', '-i', fundo, '-i', f, '-filter_complex', '[1:v]scale=270:480[v];[0:v][v]overlay=shortest=1,format=yuv420p', '-an', '-c:v', 'libx264', '-crf', '26', '-movflags', '+faststart', `${P}/${a}.mp4`]);
    roda('ffmpeg', ['-v', 'error', '-y', '-ss', String(dur * .62), '-i', `${P}/${a}.mp4`, '-frames:v', '1', '-q:v', '4', `${P}/${a}.jpg`]);
  }
  return {a, t, mb: Math.round(statSync(f).size / 1e6), f};
})]);
const nomes = lista.flatMap(g => g[1].map(v => v.a)); if (new Set(nomes).size !== nomes.length) throw Error('Dois arquivos com o mesmo nome: ' + nomes);
writeFileSync('site/videos.js', '// Gerado por robo/videos.mjs\nconst VIDEOS=' + JSON.stringify(lista.map(([g, vs]) => [g, vs.map(({a, t, mb}) => ({a, t, mb}))]), null, 1) + ';\n');
if (enviar === 'enviar') {
  let tem; try { tem = JSON.parse(roda('gh', ['release', 'view', TAG, '-R', REPO, '--json', 'assets'], {stdio: ['ignore', 'pipe', 'ignore']})).assets.map(x => x.name); }
  catch { roda('gh', ['release', 'create', TAG, '-R', REPO, '--title', 'Materiais de vídeo', '--notes', 'Vinhetas e animações em MOV (ProRes 4444) para usar no editor de vídeo.']); tem = []; }
  for (const v of lista.flatMap(g => g[1])) { if (tem.includes(v.a + '.mov')) continue; const c = join(tmpdir(), v.a + '.mov'); copyFileSync(v.f, c); try { roda('gh', ['release', 'upload', TAG, c, '-R', REPO]); console.log('enviado', v.a); } finally { rmSync(c); } }
}
console.log(lista.map(([g, v]) => `${g}: ${v.length}`).join('\n'));
