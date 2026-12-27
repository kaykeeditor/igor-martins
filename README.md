# Igor Martins: calendário, referências e marca
O site fica em `site/`. Todo dia, até as 8h, o Radar lê o Instagram e, em seguida, o robô usa esses relatórios para alongar o calendário em `site/semana.json`.

- **Mudar quem é monitorado:** no próprio site, em Referências.
- **Instagram e estudo de links:** feitos pelo serviço Radar Parlamentar, um Google Apps Script preso à planilha dos dados. Código em `robo/radar.gs` e permissões em `robo/appsscript.json`. Para atualizar, rode `node robo/radar-monta.mjs`, cole o resultado em `Código.gs` e publique uma nova versão da implantação existente. As chaves ficam só nas propriedades do script.
- **Item da equipe no calendário:** colocado no próprio site, sem senha (decisão de 27/12/2026). O serviço limita 40 análises e 150 mudanças por dia, e o que sai ou é trocado vai para a aba Lixeira. Fica na aba Calendário da planilha e aparece no lugar da sugestão daquele dia.
- **Varrer agora:** aba Actions, "Varredura diária", "Run workflow".
