
# Planejamento JavaScript — CinePass

## 1. Identificação

- **Nome da aplicação:** CinePass
- **Data de criação:** 07/12/2026
- **Data da última atualização:** 13/12/2026
- **Versão:** 2.0
- **Responsável pela organização:** Júlia de Castro

---

## 2. Organização geral e dados compartilhados

Para manter a integração entre as partes da equipe, os dados principais da aplicação são armazenados no arquivo `script.js`.

| Variável ou constante | Tipo | Finalidade |
|---|---|---|
| `LIMITE_MAXIMO` | Constante | Define o limite de seis assentos por reserva. |
| `PRECO_INTEIRA` | Constante | Armazena o valor de R$ 32,00. |
| `PRECO_MEIA` | Constante | Armazena o valor de R$ 16,00. |
| `ocupadosPorSessao` | Objeto com arrays | Armazena os assentos ocupados individualmente por sessão. |
| `nomesFilmes` | Objeto | Associa cada horário ao respectivo filme. |
| `sessaoAtual` | Variável let | Armazena o horário da sessão selecionada. |
| `assentosSelecionados` | Array | Armazena temporariamente os assentos selecionados e seus tipos de ingresso. |

O RF01 não está incluído na tabela de planejamento JavaScript porque os 70 assentos foram construídos diretamente na estrutura estática do HTML.

### 2.1. Ocupação inicial dos assentos

Cada sessão possui 70 assentos, sendo 15 inicialmente ocupados e 55 disponíveis.

| Filme | Horário | Assentos inicialmente ocupados |
|---|---|---|
| Ainda Estou Aqui | 14h | A2, A3, B4, B5, B6, C2, C7, D4, D5, D8, E1, E9, F3, F7, G10 |
| Oppenheimer | 17h | A4, A5, B1, B8, C3, C4, C9, D2, D7, E5, E6, F1, F10, G4, G8 |
| Que Horas Ela Volta? | 20h | A1, A7, B2, B9, C5, C6, D1, D9, E3, E4, F2, F5, G3, G6, G7 |

Os assentos ocupados são armazenados separadamente para cada sessão, garantindo que uma reserva não altere a disponibilidade dos demais horários.

---

## 3. Tabela de planejamento da equipe

| RF | Ação do usuário | Elementos HTML | Lógica planejada | Recursos JavaScript | Responsável |
|---|---|---|---|---|---|
| RF02 | Clicar em um assento disponível ou selecionado. | Botões `.assento`. | Identificar o assento clicado e alternar entre disponível e selecionado. | Funções, addEventListener(), getAttribute(), condicionais, arrays e classList. | Júlia de Castro |
| RF03 | Tentar selecionar um assento ocupado. | Botões `.assento.ocupado`. | Verificar a lista de ocupados da sessão atual e impedir a seleção. | Arrays, includes(), condicionais e disabled. | Júlia de Castro |
| RF04 | Selecionar ou desmarcar assentos. | `#quantidade-assentos` e `#mensagem-vazia`. | Atualizar a quantidade selecionada e a mensagem de seleção vazia. | length, getElementById(), textContent e condicionais. | Nicolas John |
| RF05 | Definir os tipos de ingresso. | `#preco-total` e seletores de ingresso. | Somar R$ 32,00 por inteira e R$ 16,00 por meia-entrada. | Laço for, variáveis, condicionais, arrays e textContent. | Nicolas John |
| RF06 | Clicar em Limpar seleção. | `#btn-limpar-selecao`. | Esvaziar a seleção, atualizar o mapa e zerar a quantidade e o valor total, preservando os ocupados. | Funções, arrays, addEventListener() e manipulação do DOM. | Lívia Aparecida |
| RF07 | Clicar em Confirmar reserva. | `#btn-confirmar-reserva`. | Validar a seleção e os tipos de ingresso, registrar os assentos como ocupados e limpar a seleção temporária. | Funções, condicionais, arrays, push() e eventos. | Júlia de Castro |
| RF08 | Tentar selecionar um sétimo assento. | Botões dos assentos e `#feedback-reserva`. | Impedir a seleção quando o limite de seis assentos for atingido. | Condicionais, length e textContent. | Júlia de Castro |
| RF09 | Escolher outro filme ou horário. | `#select-sessao` e mapa de assentos. | Alterar a sessão atual, limpar a seleção temporária e atualizar o mapa. | Eventos change, arrays, objetos, funções e classList. | Hanna Sophia |
| RF10 | Realizar ações inválidas ou confirmar uma reserva. | `#feedback-reserva`. | Apresentar mensagens de aviso ou confirmação conforme a ação realizada. | Funções, textContent e manipulação de estilos. | Hanna Sophia |
| RF11 | Escolher inteira ou meia-entrada. | `#lista-assentos-selecionados` e seletores internos. | Associar individualmente o tipo de ingresso ao assento e recalcular o total. | Funções, arrays, laços, eventos e manipulação do DOM. | Nicolas John |
| RF12 | Finalizar uma reserva válida. | `#secao-comprovante` e `#detalhes-comprovante`. | Apresentar filme, horário, sala, assentos, tipos de ingresso e valor total. | Funções, laços, innerHTML e propriedade hidden. | Júlia de Castro |

---

## 4. Funções implementadas

| Função | Finalidade |
|---|---|
| `atualizarMapa()` | Atualiza os estados visuais dos assentos conforme a sessão e a seleção atual. |
| `clicarNoAssento(evento)` | Controla a seleção, a desseleção e o limite máximo de assentos. |
| `atualizarResumo()` | Atualiza a lista de assentos selecionados, os campos de ingresso, a quantidade e o valor total. |
| `mudarTipoIngresso(codigoAssento, novoTipo)` | Associa o tipo de ingresso ao assento correspondente e atualiza o resumo. |
| `confirmarReserva()` | Valida a reserva, registra os assentos ocupados e apresenta o comprovante virtual. |
| `limparSelecao()` | Remove os assentos selecionados e atualiza a interface. |
| `mudarSessao()` | Altera a sessão atual, limpa a seleção temporária e oculta o comprovante anterior. |

---

## 5. Fluxo de funcionamento

1. A aplicação é inicializada na sessão das 14h.
2. O mapa apresenta os assentos disponíveis e ocupados.
3. O usuário escolhe o filme e o horário desejados.
4. O usuário seleciona até seis assentos disponíveis.
5. O painel de resumo apresenta os assentos selecionados.
6. O usuário define o tipo de ingresso de cada assento.
7. O valor total é calculado automaticamente.
8. O usuário confirma a reserva.
9. A aplicação valida os dados informados.
10. Os assentos reservados passam para o estado ocupado.
11. O comprovante virtual é apresentado.
12. O usuário pode iniciar uma nova reserva.

Caso o usuário altere a sessão antes de confirmar a reserva, a seleção temporária será descartada.

As reservas confirmadas permanecem armazenadas na sessão correspondente enquanto a aplicação estiver aberta. Ao recarregar a página, a simulação retorna ao estado inicial.

---

## 6. Validação e tratamento de situações inválidas

| Situação | Comportamento implementado |
|---|---|
| Selecionar um assento ocupado. | A seleção é impedida. |
| Clicar repetidamente no mesmo assento. | O estado é alternado sem duplicação. |
| Selecionar mais de seis assentos. | A seleção é bloqueada e uma mensagem é apresentada. |
| Confirmar sem selecionar assentos. | O botão de confirmação permanece desabilitado. |
| Confirmar sem definir todos os ingressos. | A reserva é bloqueada e uma mensagem é apresentada. |
| Limpar a seleção. | Os assentos selecionados são liberados e os valores retornam a zero. |
| Trocar de sessão. | A seleção temporária é descartada e as reservas confirmadas são preservadas. |
| Recarregar a página. | A aplicação retorna ao estado inicial. |

---

## 7. Identificação e acessibilidade dos campos

Os seletores de tipo de ingresso são gerados dinamicamente para cada assento selecionado.

Durante a validação, foram adicionados os atributos:

- `id`: identificação individual do campo.
- `name`: identificação do campo de formulário.
- `aria-label`: descrição acessível do seletor de ingresso.

Essa alteração foi registrada no commit `c0cc4d5`, sem modificar as regras de seleção, cálculo ou confirmação das reservas.

---

## 8. Situação da implementação

| Requisito | Situação |
|---|---|
| RF01 | Implementado no HTML e validado |
| RF02 | Implementado e validado |
| RF03 | Implementado e validado |
| RF04 | Implementado e validado |
| RF05 | Implementado e validado |
| RF06 | Implementado e validado |
| RF07 | Implementado e validado |
| RF08 | Implementado e validado |
| RF09 | Implementado e validado |
| RF10 | Implementado e validado |
| RF11 | Implementado e validado |
| RF12 | Implementado e validado |

A implementação foi submetida aos 18 casos de teste registrados no documento `relatorio-testes.md`, com aprovação de todos os cenários funcionais na reexecução.

---

## 9. Histórico de revisões

| Data | Versão | Mudança | Motivo |
|---|---|---|---|
| 08/12/2026 | 1.0 | Elaboração da versão inicial do planejamento JavaScript. | Definir a lógica, os elementos HTML e os recursos JavaScript antes da implementação. |
| 13/12/2026 | 2.0 | Correção da formatação da tabela, documentação das variáveis, ocupação inicial, funções implementadas, validações e acessibilidade. | Atualizar o planejamento conforme a implementação e os resultados dos testes funcionais. |
