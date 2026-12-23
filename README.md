# Igor Martins: calendário, referências e marca
O site fica em `site/`. Toda sexta-feira o robô lê os canais do YouTube e atualiza `site/semana.json` sozinho.

- **Mudar quem é monitorado:** edite `robo/perfis.json`. Cada linha tem o @ do canal, o nome e o cargo.
- **Analisar um perfil do Instagram:** aba Actions, "Varredura de sexta", "Run workflow", escreva o @. Ele entra na lista de `robo/instagram.json`.
- **Varrer agora:** aba Actions, "Varredura de sexta", "Run workflow".
