// Visualizações lidas no Instagram em 23/12/2026. "normal" = mediana dos vídeos recentes da mesma página do perfil.
const REFS = [
 {id:'domingos-taua', quem:'Domingos Neto', cargo:'deputado federal, PSD, CE', v:99.1, normal:25.3, data:'03/10', o:'De volta às raízes, em Tauá', li:'Voltar à terra natal e agradecer pelo nome.', u:'DeDXTskMk1M'},
 {id:'domingos-diploma', quem:'Domingos Neto', cargo:'deputado federal, PSD, CE', v:79.6, normal:25.3, data:'18/12', o:'Quinta diplomação, agora com os filhos', li:'O ato oficial com a família no centro.', u:'DhGnXPwxcU1'},
 {id:'celio-idosos', quem:'Célio Studart', cargo:'deputado federal, CE', v:611, normal:72.6, data:'10/12', o:'Homenagem aos idosos que já partiram', li:'Emoção com história contada, sem falar de cargo.', u:'DgyUsR1tQeS'},
 {id:'leo-ceara', quem:'Leo Suricate', cargo:'deputado estadual eleito, CE', v:378, normal:77.6, data:'26/11', o:'"Vai Brasil, bora Ceará!!!"', li:'Orgulho da terra em frase curta.', u:'DgOhAw7MHJP'},
 {id:'gabriel-lagoa', quem:'Gabriel Biologia', cargo:'vereador de Fortaleza, CE', v:360, normal:81.5, data:'15/12', o:'Votação sobre a Lagoa do Colosso', li:'Um lugar com nome, um problema e um prazo.', u:'Dg968_gxvKH'},
 {id:'joao-diploma', quem:'João Campos', cargo:'PSB, PE', v:1100, normal:301, data:'18/12', o:'Diplomação de Tabata Amaral', li:'O ato oficial contado pelo lado da família.', u:'DhGg6PTR-eU'},
 {id:'rick-rua', quem:'Rick Azevedo', cargo:'vereador', v:918, normal:301, data:'16/12', o:'Na rua, conferindo a nova escala 5x2', li:'Mostrar o mandato acontecendo, não anunciar.', u:'DhAjz_wAROS'},
 {id:'joao-plabio', quem:'João Campos', cargo:'PSB, PE', v:895, normal:301, data:'15/12', o:'Seu Plábio na formatura do filho', li:'O personagem é o morador, não o político.', u:'Dg_Da2FxtBq'},
 {id:'tancredo-emprego', quem:'Tancredo dos Santos', cargo:'vereador de Caucaia, CE', v:661, normal:228, data:'12/12', o:'Pedido de uma grande loja para a cidade', li:'Emprego na cidade é assunto que todo mundo entende.', u:'Dg2tTMkSGiR'},
 {id:'joao-irmaos', quem:'João Campos', cargo:'PSB, PE', v:864, normal:301, data:'12/12', o:'Irmãos na apresentação da escola', li:'Família e memória, com cena de verdade.', u:'Dg3R26DxF_-'},
 {id:'gabriel-arvore', quem:'Gabriel Biologia', cargo:'vereador de Fortaleza, CE', v:197, normal:81.5, data:'14/12', o:'Vencer o calor plantando', li:'Ação simples que o morador pode repetir.', u:'Dg7PGNihmyq'},
 {id:'nikolas-curta', quem:'Nikolas Ferreira', cargo:'deputado federal, MG', v:65400, normal:28500, data:'28/10', o:'Legenda de duas palavras: "Plantou, colheu"', li:'Legenda curta. O vídeo faz o trabalho.', u:'DfCvFrPRo0p'},
 {id:'tabata-chuva', quem:'Tabata Amaral', cargo:'deputada federal, PSB, SP', v:813, normal:362, data:'17/12', o:'Chuva forte e alagamento', li:'Falar do clima no dia em que ele afeta as pessoas.', u:'DhDrAkjBn9h'},
 {id:'tabata-mae', quem:'Tabata Amaral', cargo:'deputada federal, PSB, SP', v:526, normal:362, data:'20/12', o:'Promessa paga com a mãe', li:'Fé e família no fim de ano.', u:'DhL7c6qvfvm'},
 {id:'igor-bolo', eu:1, quem:'Igor Martins', cargo:'vereador de Quixeramobim, CE', v:22.1, normal:7, data:'14/08', o:'O bolo dos 237 anos da cidade', li:'Humor leve com a família funciona para ele.', u:'DcChRYJSdU-'},
 {id:'igor-varzea', eu:1, quem:'Igor Martins', cargo:'vereador de Quixeramobim, CE', v:19.1, normal:7, data:'23/09', o:'Encontro na Várzea Grande', li:'Comunidade com nome rende mais que agenda genérica.', u:'DdprclOy6Lx'}
];
const TREND = {u:'https://chatfuel.com/blog/instagram-reels-trends', quem:'Trend da semana no Instagram'};
const POSTS = [
 {d:'2026-12-24', k:'coracao', t:'Mensagem de Natal', f:'Vídeo, 25 a 30 segundos', g:'Igor, que mensagem você deixa para o povo de Quixeramobim neste Natal?', c:'Uma pergunta feita fora do quadro, na varanda ou à mesa de casa. A resposta fala de gratidão, família e de quem faz falta na mesa.', r:'tabata-mae'},
 {d:'2026-12-28', k:'sol', t:'O que a gente deixa em 2026', f:'Vídeo, 20 segundos', g:'Coisas que Quixeramobim deixa em 2026.', c:'Quatro cortes rápidos, um item em cada. Exemplos: resolver no grito, reclamar sem avisar o vereador, faltar à consulta marcada. O último é piada: a dieta que ia começar segunda.', trend:'Lista do que fica em 2026'},
 {d:'2026-12-30', k:'mapa', t:'O ano em doze fotos', f:'Vídeo de fotos, 20 segundos', g:'Doze meses, doze encontros.', c:'Uma foto por mês, sempre com gente e com o nome do lugar escrito. Nada de foto de mesa de reunião.', trend:'O ano em grade de fotos'},
 {d:'2026-12-31', k:'igreja', t:'Mensagem de Ano Novo', f:'Vídeo, 25 a 30 segundos', g:'Igor, o que você deseja para o povo de Quixeramobim em 2027?', c:'Vídeo separado do de Natal, com outra roupa e outro lugar. A resposta fala de continuar, saúde, paz e oportunidade para os jovens. Legenda de uma linha só.', r:'nikolas-curta'},
 {d:'2027-01-04', k:'chapeu', t:'Sigo vereador', f:'Vídeo, 30 segundos', g:'Muda a cadeira. O trabalho é o mesmo.', c:'Ele saindo da sala da presidência e chegando em uma comunidade. Um agradecimento curto à equipe e um desejo de bom trabalho à nova Mesa.', r:'joao-diploma', n:'Confirmar a data da posse da nova Mesa antes de publicar.'},
 {d:'2027-01-06', k:'igreja', t:'Dia de Reis', f:'Vídeo ou fotos', g:'Quem ainda tira Reis na sua comunidade?', c:'Ouvir uma pessoa mais velha contar como era a festa. Ele pergunta, ela conta.', r:'leo-ceara', n:'Confirmar se há reisado ou missa marcada.'},
 {d:'2027-01-08', k:'tamo-junto', t:'Cadeira na calçada 1', f:'Vídeo, 40 segundos', g:'Senta aqui. O que você perguntaria ao seu vereador?', c:'Duas cadeiras na calçada de um morador. Uma pergunta, uma resposta curta. Vira série quinzenal.', r:'joao-plabio'},
 {d:'2027-01-12', k:'ponte', t:'O que mudou? Belo Monte', f:'Vídeo, 45 segundos', g:'Eu cobrei água para Belo Monte. Voltei para ver.', c:'Mostrar a torneira, o reservatório e um morador. Se não resolveu, dizer isso e o próximo passo.', r:'gabriel-lagoa', n:'Checar a situação do abastecimento no dia.'},
 {d:'2027-01-15', k:'rosto', t:'Dentista de vereador', f:'Vídeo de humor, 20 segundos', g:'Abre a boca e fala: o que falta na sua rua?', c:'Ele de jaleco, um amigo na cadeira tentando reclamar da rua de boca aberta.', r:'igor-bolo'},
 {d:'2027-01-19', k:'cacto', t:'Chegou chuva no sertão?', f:'Vídeo, 30 segundos', g:'Quanto choveu aí na sua comunidade?', c:'Gravar no açude ou no roçado, com um agricultor. Pedir que respondam com o nome da comunidade.', r:'tabata-chuva', n:'Usar só dado da Funceme do próprio dia.'},
 {d:'2027-01-22', k:'rosto', t:'O que meu pai me ensinou', f:'Vídeo, 45 segundos', g:'Meu pai me ensinou uma coisa sobre política.', c:'Em um lugar ligado ao professor Osvaldo. Uma lembrança só, contada devagar, com uma foto antiga.', r:'joao-irmaos'},
 {d:'2027-01-26', k:'tamo-junto', t:'Cadeira na calçada 2', f:'Vídeo, 40 segundos', g:'Hoje a cadeira veio para a zona rural.', c:'Usar uma pergunta deixada nos comentários do primeiro episódio e citar o nome de quem mandou.', r:'joao-plabio'},
 {d:'2027-01-29', k:'mapa', t:'Volta às aulas na Várzea Grande', f:'Vídeo, 30 segundos', g:'Pedi a reforma desta escola. Vamos ver como ela está?', c:'Entrar na escola com uma pessoa da comunidade e mostrar sala por sala.', r:'igor-varzea', n:'Pedir autorização da escola. Não mostrar criança sem autorização da família.'},
 {d:'2027-02-02', k:'ponte', t:'Para que serve esse projeto?', f:'Vídeo, 30 segundos', g:'Um projeto da Câmara em trinta segundos.', c:'Ele fora do plenário, sem papel. O que é, quem ganha e o que muda na semana de quem assiste.', r:'rick-rua', n:'Confirmar o dia em que as sessões voltam.'},
 {d:'2027-02-05', k:'vaqueiro', t:'Meu carnaval é forró', f:'Vídeo de humor, 15 segundos', g:'Eu tentando pular carnaval.', c:'Ele começa no hit do carnaval e termina no cavalo, com forró. Desejar festa com segurança. O carnaval é na terça, dia 9.', r:'igor-bolo'},
 {d:'2027-02-12', k:'tamo-junto', t:'Cadeira na calçada 3', f:'Vídeo, 40 segundos', g:'Essa pergunta foi a mais difícil até agora.', c:'Escolher a pergunta mais dura dos comentários. Responder sem fugir.', r:'joao-plabio'},
 {d:'2027-02-16', k:'cacto', t:'Uma sombra por rua', f:'Vídeo, 30 segundos', g:'Essa rua não tem uma sombra. Hoje vai ter.', c:'Plantar uma muda com um morador que aceite cuidar dela. Voltar em três meses.', r:'gabriel-arvore', n:'Pedir autorização e a espécie certa à prefeitura.'},
 {d:'2027-02-19', k:'chapeu', t:'Emprego para quem é daqui', f:'Vídeo, 40 segundos', g:'O Porto Seco vai precisar de quê? De gente preparada.', c:'Um jovem pergunta que curso fazer. Ele responde com um caminho que já existe na cidade.', r:'tancredo-emprego', n:'Levantar cursos com inscrição aberta.'},
 {d:'2027-02-23', k:'sol', t:'Um dia de vereador', f:'Vídeo, 45 segundos', g:'Seis da manhã. Vem comigo.', c:'Cinco cenas com a hora na tela, da primeira visita à última ligação. Sem discurso.', r:'rick-rua'},
 {d:'2027-02-26', k:'eu-amo-quixeramobim', t:'O mês em três números', f:'Carrossel, 4 telas', g:'Fevereiro do nosso mandato em três números.', c:'Visitas, pedidos feitos e pedidos respondidos. Se um número foi baixo, explicar.', r:'gabriel-lagoa', n:'Usar só número que o gabinete possa comprovar.'}
];
// Datas da cidade no calendário: mês-dia, ícone em img/datas (Phosphor Icons, licença MIT), nome e por que importa.
const DATAS = [
 ['03-08','flower-tulip','Dia da Mulher','Dia de ouvir e homenagear as mulheres da cidade.'],
 ['03-13','hands-praying','Antônio Conselheiro','Ele nasceu em Quixeramobim, em 13 de março de 1830.'],
 ['03-19','cloud-rain','São José','Padroeiro do Ceará. No sertão, chuva neste dia é sinal de bom inverno.'],
 ['03-25','link-break','Data Magna do Ceará','Em 1884, o Ceará acabou com a escravidão, quatro anos antes do Brasil.'],
 ['06-13','church','Santo Antônio','Padroeiro de Quixeramobim.'],
 ['08-14','cake','Aniversário da cidade','Dia de festa em Quixeramobim.'],
];
// Ideia para o Igor quando a IA não pôde assistir ao post: primeiro pelo tema, depois pelo formato.
const IDEIAS = {
 familia:['Contar quem ensinou o Igor a agradecer e fazer a mesma pergunta a quem assiste.','Mostrar uma foto antiga da família e contar a história dela em três frases.'],
 terra:['Mostrar a força de uma comunidade de Quixeramobim, com moradores reunidos e depoimentos curtos.','Gravar três cenas que só quem é de Quixeramobim reconhece e pedir a quarta nos comentários.'],
 humor:['Brincar com a própria rotina: um cafezinho em cada casa, até não aguentar mais.','Traduzir com humor três frases que o povo do sertão diz ao vereador.'],
 servico:['Voltar a um lugar onde o Igor fez um pedido e mostrar como está hoje, com um morador.','Responder a um comentário indo até o local e dizer qual é o próximo passo.'],
 explica:['Explicar em trinta segundos o que é com o vereador e o que é com o prefeito.','Escolher uma palavra difícil da Câmara e explicar como se fosse para a avó.'],
 natureza:['Mostrar como está o açude hoje e pedir notícia das outras comunidades.','Plantar uma muda com um morador e voltar em três meses para mostrar.'],
 'foto':['Uma foto do Igor com um morador, com o nome da pessoa e uma frase dita por ela.','Uma foto de um lugar conhecido da cidade, com a lembrança que o Igor tem dali.'],
 'carrossel':['Quatro telas: uma dúvida do morador, duas respostas simples e um convite para comentar.','Uma visita contada em cinco fotos, cada uma com o nome de quem aparece.'],
 'vídeo':['Abrir com a pergunta de um morador e responder em até trinta segundos, no próprio lugar.','Mostrar um trabalhador da cidade em ação, com ele mesmo contando o que faz.'],
};
