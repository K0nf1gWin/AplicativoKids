# Reino do Saber v5.0 — Pets, transformações, casa e bichinho do Davi (design curto)

## Intenção
Os pais acharam o app "sem graça". Queremos que as crianças se apeguem aos personagens e voltem todo dia: personagens que **crescem e se transformam jogando**, mais coisas para colecionar e mais brincadeiras.

## Metas
- Alice: pets de ovo que evoluem em 3 estágios e ajudam na batalha; auras e rastros; formas de transformação por raça; casa decorável; roda da sorte diária.
- Davi: bichinho virtual (alimentar, banho, brincar, dormir) que cresce com estrelas; fantasias novas; minigames sem erro (pintar, quebra-cabeça).
- Mais conquistas ligadas às novidades.

## Não-metas
- Não mexer no motor 3D nem no sistema de perguntas. Sem servidor novo. Sem anúncios nem compras reais.

## Anti-metas
- Nada que assuste ou puna o Davi (sem bichinho que "morre" ou chora com som alto; respeitar o modo calmo).
- Não quebrar saves existentes: tudo novo entra com valores padrão em `DEF` e é mesclado por `merge`.

## Restrições
- Código em JS puro sem build, estilo atual (funções globais, `ACT`, `go(render...)`). Arquivos novos entram em `index.html`, `sw.js` e `scripts/www.js` (a pasta `js` já é copiada).
- Visual com emojis + CSS (sem novos assets binários).

## Abordagens consideradas
1. **Módulos novos independentes** (`pets.js`, `casa.js`, `dpet.js`, `dplay.js`) com ganchos mínimos nos arquivos existentes. Menor risco de regressão, fácil de revisar. **Escolhida.**
2. Reescrever telas existentes para integrar tudo: mais coeso, mas arriscado num código denso e sem testes.
3. Só aumentar catálogos (mais roupas/raças): rápido, mas não muda a sensação do jogo.

## Decisões
- Pets (Alice): `P.pets={eggs:[],list:[],act:''}`; ovo cai de vitórias (chance) e na loja; choca com 3 vitórias; XP por vitória/alimentar; estágios em XP 0/40/120; bônus no estágio 3 (escudo extra no começo da batalha, +moedas). 
- Formas: aura e rastro cosméticos (compra em 💎), "Forma Transformada" ativada na batalha com a mana cheia (6) como poder extra.
- Casa: grade de 6 espaços com móveis comprados em 🪙; rende moedas 1x por dia ao visitar.
- Roda da sorte: 1 giro grátis por dia, prêmio aleatório.
- Davi: `P.dpet={name,kind,xp,fed,clean,fun,rest,last}`; sem morte; necessidades só "pedem" carinho com emoji suave; tile novo na tela inicial; "Pintar" (canvas) e "Quebra-cabeça" (3 a 4 peças).

## Deixado para quem constrói
Valores de balanceamento, textos e emojis exatos; CSS dos novos cartões.
