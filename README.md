# Organizador de Escalas de Posto

Projeto de estudo em JavaScript para criar escalas de trabalho de postos de combustível, começando pela lógica das regras em JavaScript puro.

A ideia central é montar a escala de um período respeitando as regras trabalhistas e as necessidades de cada setor e turno. Se uma vaga não puder ser preenchida sem quebrar uma regra, o aplicativo deve mostrar um alerta em vez de fechar a escala em silêncio.

## Estado atual

- Fase 0: lógica de domínio em JavaScript puro.
- Nenhuma interface, servidor ou banco de dados por enquanto.
- Primeira peça em construção: `temAptidao`, em `src/regras.js`.
- Os demais arquivos da arquitetura serão criados quando suas primeiras funções forem construídas.

## Estrutura inicial

```text
organizador-de-escalas/
├── README.md
└── src/
    └── regras.js
```

## Arquitetura planejada

```text
organizador-de-escalas/
├── README.md
├── src/
│   ├── dados-exemplo.js
│   ├── regras.js
│   ├── escala.js
│   └── cobertura.js
└── testes/
    └── exemplos.js
```

Responsabilidades planejadas:

- `dados-exemplo.js`: empresa, setores, turnos e funcionários fictícios.
- `regras.js`: perguntas pequenas de sim ou não sobre um funcionário.
- `escala.js`: montagem do dia, da semana e do mês.
- `cobertura.js`: faltas, candidatos e aplicação de coberturas.
- `testes/exemplos.js`: casos de teste executados no console.

## Decisões de desenho

- **Configurável, não fixo:** setores, turnos, horários, mínimos e aptidões são dados cadastrados pelo usuário, não valores fixos no código.
- **Quantidade de funcionários:** derivada da lista de funcionários com `.length`, sem um campo separado.
- **Aptidões em lista:** cada funcionário guarda uma lista de nomes de setores, como `["Pista", "Loja"]`. Assim, um setor novo pode entrar sem criar um campo novo no código.
- **Modelo combinado:** cada funcionário tem um turno habitual com folgas rotativas como base. O aplicativo pode mover alguém para outro turno quando necessário e válido.
- **Equilíbrio:** fins de semana e horas são equilibrados primeiro dentro do próprio turno. Alguém só é deslocado do turno habitual para fechar a cobertura mínima.
- **Exceções previstas:** falta coberta por quem estava de folga e hora extra de quem trabalhou de manhã para cobrir ao menos o intervalo da tarde.
- **Separação de conceitos:** cadastro do funcionário, escala de um dia e ocorrências/exceções são coisas diferentes.

## Cobertura e limite de dias

- Contando o dia da cobertura, um funcionário não pode passar de cinco dias trabalhados.
- Se a cobertura completar exatamente cinco dias, o dia seguinte deve ser folga obrigatória.
- Se o funcionário já estiver escalado nesse dia seguinte, ele é bloqueado como candidato à cobertura. O aplicativo não propõe troca automática de folga na primeira versão.

As regras trabalhistas devem continuar parametrizadas e ser verificadas antes de qualquer uso real.

## Regras duras e preferências

Regras que nunca devem ser quebradas:

- aptidão para o setor;
- ausência de choque de horário;
- limites de dias e horas;
- folga obrigatória.

Preferência forte:

- manter o funcionário em seu turno habitual sempre que possível;
- quando houver deslocamento, deixá-lo visível no resultado.

## Ordem de construção

1. `temAptidao`
2. `contarDiasTrabalhados`
3. `temChoqueDeHorario`
4. `respeitaLimiteEFolga`
5. `podeTrabalhar`
6. Montar um dia
7. Montar uma semana
8. Montar o mês
9. Cobertura de faltas

## Primeira peça: `temAptidao`

Pergunta que a função responde:

> O setor procurado está na lista de aptidões do funcionário?

Entradas:

- o funcionário, com sua lista de aptidões;
- o setor específico que está sendo perguntado.

Saída:

- `true`, se o setor estiver na lista de aptidões;
- `false`, se o setor não estiver na lista.

Passos em português:

1. Percorrer a lista de aptidões do funcionário, uma aptidão por vez.
2. Comparar cada aptidão com o setor procurado.
3. Se encontrar o setor, encerrar a busca e responder `true`.
4. Se a lista terminar sem encontrar o setor, responder `false`.

## Método de construção

Cada função é escrita pelo método da tradução:

1. Escrever os passos em português, como comentários.
2. Traduzir um passo por vez para código.
3. Executar e conferir o resultado.
4. Apagar e reescrever para fixar o raciocínio.

## Futuro

Visão de produto para depois da lógica básica:

- perfil da empresa para cadastrar, montar e aprovar escalas;
- perfil do funcionário para acompanhar a própria escala e aceitar ou recusar coberturas;
- servidor, banco de dados e notificações em tempo real.

A intenção é um sistema só, com perfis e permissões diferentes, compartilhando as mesmas regras.
