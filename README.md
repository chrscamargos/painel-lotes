# painel de controle de lotes industriais

atividade da unidade curricular de desenvolvimento web front-end i (técnico em desenvolvimento de sistemas, senai). o projeto evolui um contador genérico para um módulo de controle de lotes de paletes, com regras de negócio e feedback visual para o operador.

## contexto

o protótipo inicial de contagem de caixas por palete permitia lotes negativos, ultrapassava a capacidade física de 50 caixas, não sinalizava o estado do palete e perdia o último lote ao zerar a contagem. este componente corrige esses quatro problemas.

## funcionalidades

- **travas de segurança:** a quantidade fica sempre entre 0 e 50. os botões de incrementar e decrementar são desabilitados com o atributo `disabled` quando a ação ultrapassaria o limite.
- **status visual:** de 0 a 39 caixas o display fica azul (normal). a partir de 40 fica amarelo com o aviso "capacidade quase atingida". com 50 fica vermelho com o badge "lote fechado".
- **validação do passo:** o campo aceita apenas valores de 1 a 10. valores fora da faixa são ajustados para o limite mais próximo, e campo vazio ou inválido volta para 1.
- **último lote registrado:** ao clicar em "finalizar lote", se a quantidade for maior que zero, o valor é salvo no estado `ultimoLoteRegistrado` e exibido em tela antes de zerar a contagem.

## tecnologias

react, vite, css e eslint.

## como rodar

```bash
npm install
npm run dev
```

o vite mostra o endereço local no terminal, normalmente `http://localhost:5173`.

para verificar o código com o linter:

```bash
npm run lint
```

## estrutura

```
painel-lotes/
├── src/
│   ├── componentes/
│   │   └── contador/
│   │       ├── index.jsx
│   │       └── contador.css
│   ├── app.jsx
│   └── main.jsx
├── eslint.config.js
├── package.json
└── readme.md
```

## como testar os desafios

1. chegue a 40 caixas e confirme o fundo amarelo com o aviso.
2. chegue a 50 e confirme o fundo vermelho, o badge "lote fechado" e o botão de + desabilitado.
3. volte a 0 e confirme que o botão de - fica desabilitado.
4. digite 99, 0 ou deixe o passo vazio e confira o ajuste automático.
5. clique em "finalizar lote" com a quantidade maior que zero e veja o último lote aparecer.

## observação sobre o enunciado

a faixa normal vai de 0 a 39 e o alerta é descrito como "> 40", o que deixaria o 40 sem faixa. a implementação usa `>= 40` para o alerta.

## autor

christian, aluno do senai.