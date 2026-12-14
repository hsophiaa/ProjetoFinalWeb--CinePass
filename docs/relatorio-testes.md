
# Relatório de Validação e Testes — CinePass

## Identificação

- **Aplicação:** CinePass
- **Instituição:** IFCE — Campus Maranguape
- **Disciplina:** Desenvolvimento WEB I
- **Professor:** Thomaz Maia
- **Data da última atualização:** 13/12/2026
- **Versão:** 2.0
- **Responsável pela organização:** Júlia de Castro
- **Versão inicial testada:** Commit `fe549dc`
- **Versão da reexecução dos testes funcionais:** Commit `b4cd798`
- **Última correção registrada:** Commit `c0cc4d5`
- **Branch:** main

### Equipe

| Integrante | GitHub |
|---|---|
| Hanna Sophia | @hsophiaa |
| Lívia Aparecida | @livia-aas |
| Júlia de Castro | @juliacastro13 |
| Nicolas John | @niccjohn |

### Ambiente de testes

Os testes iniciais foram executados com auxílio do ChatGPT, utilizando automação de interações no navegador Chromium, em resolução de 1366 × 900.

A segunda etapa de validação foi realizada manualmente por Hanna Sophia, em 13/12/2026, utilizando o Google Chrome no Windows, com auxílio das ferramentas de desenvolvimento do navegador.

Foram utilizadas cópias locais dos arquivos HTML, CSS e JavaScript disponíveis no repositório oficial.

Os testes tiveram como objetivo verificar se as funcionalidades implementadas correspondem aos requisitos definidos no Documento de Requisitos Iniciais (DRI).

---

## 1. Registro dos testes iniciais

| ID | RF | Data | Procedimento | Resultado esperado | Resultado obtido | Situação | Responsável |
|---|---|---|---|---|---|---|---|
| T01 | RF01 | 12/12/2026 | Abrir a aplicação e conferir o mapa de assentos. | Apresentar 70 assentos identificados de A1 até G10. | Foram encontrados 70 assentos com identificações únicas. | Aprovado | Nicolas |
| T02 | RF02 | 12/12/2026 | Selecionar e desmarcar o assento A1. | Alternar entre disponível e selecionado. | O assento apresentou os estados corretamente. | Aprovado | Júlia |
| T03 | RF02 | 12/12/2026 | Clicar repetidamente no mesmo assento. | Alternar os estados sem duplicar o assento na seleção. | Nenhuma duplicação ocorreu. | Aprovado | Júlia |
| T04 | RF03 | 12/12/2026 | Verificar os assentos inicialmente ocupados. | Apresentar 15 assentos ocupados e 55 disponíveis. | Todos os 70 assentos estavam disponíveis. | Reprovado | Júlia |
| T05 | RF03 | 12/12/2026 | Reservar um assento e tentar selecioná-lo novamente. | Impedir a seleção do assento reservado. | O assento permaneceu ocupado e bloqueado. | Aprovado | Júlia |
| T06 | RF04 | 12/12/2026 | Selecionar e desmarcar diferentes assentos. | Atualizar automaticamente a quantidade selecionada. | O contador foi atualizado corretamente. | Aprovado | Nicolas |
| T07 | RF05 | 12/12/2026 | Selecionar ingressos inteiros e meias-entradas e alterar os tipos. | Calcular corretamente os valores de R$ 32,00 e R$ 16,00. | Os valores totais corresponderam aos esperados. | Aprovado | Nicolas |
| T08 | RF06 | 12/12/2026 | Selecionar assentos e clicar em Limpar seleção. | Remover a seleção e zerar a quantidade e o valor total, preservando os ocupados. | Os assentos permaneceram selecionados. | Reprovado | Lívia |
| T09 | RF07 | 12/12/2026 | Selecionar dois assentos, definir os ingressos e confirmar. | Confirmar a reserva e tornar os assentos ocupados. | A reserva foi confirmada e os assentos ficaram bloqueados. | Aprovado | Júlia |
| T10 | RF07 | 12/12/2026 | Tentar confirmar uma reserva sem selecionar assentos. | Impedir a confirmação. | O botão permaneceu desabilitado. | Aprovado | Júlia |
| T11 | RF07 | 12/12/2026 | Selecionar assentos sem definir todos os tipos de ingresso e tentar confirmar. | Impedir a reserva incompleta e preservar a seleção. | A aplicação bloqueou a reserva e apresentou um aviso. | Aprovado | Júlia |
| T12 | RF08 | 12/12/2026 | Selecionar seis assentos e tentar selecionar um sétimo. | Impedir a seleção e apresentar uma mensagem de aviso. | O sétimo assento não foi selecionado e o aviso foi apresentado. | Aprovado | Júlia |
| T13 | RF09 | 12/12/2026 | Procurar as opções de filmes e sessões. | Permitir escolher entre os três filmes e seus respectivos horários. | A interface ainda não apresentava opções de escolha de sessão. | Reprovado | Hanna |
| T14 | RF10 | 12/12/2026 | Realizar uma tentativa de reserva inválida e posteriormente uma reserva válida. | Apresentar mensagens de erro e confirmação. | As mensagens foram exibidas corretamente nos cenários testados. | Aprovado | Hanna |
| T15 | RF11 | 12/12/2026 | Selecionar dois assentos e atribuir tipos diferentes de ingresso. | Permitir combinar inteira e meia-entrada na mesma reserva. | Os tipos foram associados individualmente aos assentos. | Aprovado | Nicolas |
| T16 | RF12 | 12/12/2026 | Confirmar uma reserva válida e verificar o comprovante. | Apresentar filme, horário, assentos, tipos de ingresso e valor total. | A reserva foi confirmada, mas o comprovante não foi apresentado. | Reprovado | Júlia |
| T17 | RF07 | 12/12/2026 | Confirmar uma reserva e reiniciar a aplicação. | Retornar ao estado inicial da simulação. | Os assentos reservados voltaram a ficar disponíveis após a reinicialização. | Aprovado | Júlia |
| T18 | RF07 e RF09 | — | Reservar um assento, trocar de sessão e retornar à sessão anterior. | Preservar as reservas de cada sessão e limpar a seleção não confirmada. | Não foi possível executar devido à ausência da troca de sessões. | Não executado | Hanna e Júlia |

---

## 2. Resumo dos resultados iniciais

| Situação | Quantidade |
|---|---:|
| Testes aprovados | 13 |
| Testes reprovados | 4 |
| Testes não executados | 1 |
| Total de casos de teste | 18 |

Dos 18 casos planejados, 17 foram executados inicialmente e 13 apresentaram o comportamento esperado.

A aprovação de um caso de teste não representa a aprovação integral de um requisito quando existem outros cenários reprovados ou ainda não executados.

### 2.1. Testes de situações de limite

| Teste | Situação de limite | Resultado inicial |
|---|---|---|
| T03 | Clicar repetidamente no mesmo assento. | Aprovado |
| T10 | Tentar confirmar uma reserva vazia. | Aprovado |
| T11 | Tentar confirmar sem definir todos os tipos de ingresso. | Aprovado |
| T12 | Tentar selecionar mais de seis assentos. | Aprovado |

---

## 3. Problemas identificados e correções realizadas

Durante a validação inicial, foram identificados problemas relacionados às funcionalidades incompletas e à integração entre HTML e JavaScript.

Após a identificação dessas falhas, foram realizadas as seguintes correções:

| Teste | Problema identificado | Causa | Correção realizada | Responsável pelo requisito | Commit |
|---|---|---|---|---|---|
| T04 | Ausência de assentos inicialmente ocupados. | Arrays de ocupação inicialmente vazios. | Definição de 15 assentos inicialmente ocupados em cada sessão. | Júlia | `b4cd798` |
| T08 | Botão Limpar seleção sem funcionamento. | Ausência de evento associado à função de limpeza. | Implementação da limpeza da seleção e atualização do mapa, quantidade e valor total. | Lívia | `7f68fa6` |
| T13 | Ausência da escolha de filmes e sessões. | Falta de integração entre os controles HTML e a lógica JavaScript. | Inclusão do seletor de sessões e implementação da troca de filmes e horários. | Hanna | `50884fa` e `6ce5644` |
| T16 | Comprovante virtual não apresentado. | Ausência da estrutura HTML necessária para apresentar o comprovante. | Inclusão dos elementos HTML e integração com a confirmação da reserva. | Júlia | `50884fa` |
| T18 | Impossibilidade de testar a independência das sessões. | Ausência da funcionalidade de troca de sessões. | Implementação do controle individual de ocupação e da troca de sessões. | Hanna e Júlia | `6ce5644` e `b4cd798` |

### 3.1. Correção adicional de acessibilidade

Durante a segunda etapa de validação, as ferramentas de desenvolvimento do Google Chrome apresentaram avisos relacionados à ausência dos atributos `id` e `name` nos campos de seleção dos tipos de ingresso.

A ocorrência não impedia o funcionamento da aplicação, mas representava uma oportunidade de melhoria na identificação dos campos e na acessibilidade.

A correção consistiu na inclusão dos atributos `id`, `name` e `aria-label` nos elementos `select` gerados dinamicamente pelo JavaScript.

- **Arquivo alterado:** `script.js`
- **Função alterada:** `atualizarResumo()`
- **Commit:** `c0cc4d5`
- **Situação:** Correção publicada e reteste informado como concluído.

---

## 4. Reexecução dos testes

Em 13/12/2026, os 18 casos de teste foram repetidos manualmente para verificar as correções realizadas e identificar possíveis regressões nas funcionalidades anteriormente aprovadas.

| Teste | Data da reexecução | Resultado obtido | Situação |
|---|---|---|---|
| T01 | 13/12/2026 | O mapa apresentou 70 assentos distribuídos em sete fileiras com dez lugares. | Aprovado |
| T02 | 13/12/2026 | O assento selecionado mudou de estado e pôde ser desmarcado corretamente. | Aprovado |
| T03 | 13/12/2026 | Cliques repetidos não provocaram duplicação de assentos. | Aprovado |
| T04 | 13/12/2026 | As sessões apresentaram 15 assentos inicialmente ocupados e 55 disponíveis. | Aprovado |
| T05 | 13/12/2026 | Os assentos reservados permaneceram ocupados e indisponíveis para nova seleção. | Aprovado |
| T06 | 13/12/2026 | A quantidade de assentos foi atualizada automaticamente. | Aprovado |
| T07 | 13/12/2026 | O cálculo de uma inteira e uma meia-entrada apresentou o total de R$ 48,00. | Aprovado |
| T08 | 13/12/2026 | A seleção foi removida e a quantidade e o preço total retornaram a zero. | Aprovado |
| T09 | 13/12/2026 | A reserva dos assentos A1 e A4 foi confirmada corretamente. | Aprovado |
| T10 | 13/12/2026 | O botão de confirmação permaneceu desabilitado sem assentos selecionados. | Aprovado |
| T11 | 13/12/2026 | A reserva sem definição dos tipos de ingresso foi bloqueada. | Aprovado |
| T12 | 13/12/2026 | A seleção do sétimo assento foi impedida e uma mensagem de aviso foi apresentada. | Aprovado |
| T13 | 13/12/2026 | Foi possível alternar entre os três filmes e seus respectivos horários. | Aprovado |
| T14 | 13/12/2026 | As mensagens de aviso e confirmação foram apresentadas corretamente. | Aprovado |
| T15 | 13/12/2026 | Foi possível combinar ingresso inteiro e meia-entrada na mesma reserva. | Aprovado |
| T16 | 13/12/2026 | O comprovante apresentou filme, horário, sala, assentos, tipos de ingresso e valor total. | Aprovado |
| T17 | 13/12/2026 | A aplicação retornou ao estado inicial após o recarregamento da página. | Aprovado |
| T18 | 13/12/2026 | As reservas confirmadas foram preservadas por sessão e a seleção não confirmada foi descartada durante a troca. | Aprovado |

### 4.1. Exemplo de reserva validada

| Informação | Resultado |
|---|---|
| Filme | Ainda Estou Aqui |
| Horário | 14h |
| Sala | 01 |
| Assento A1 | Inteira — R$ 32,00 |
| Assento A4 | Meia-entrada — R$ 16,00 |
| Quantidade de assentos | 2 |
| Valor total | R$ 48,00 |
| Comprovante virtual | Apresentado corretamente |
| Mensagem de confirmação | Reserva confirmada com sucesso! |

---

## 5. Comparação dos resultados

| Situação | Testes iniciais | Reexecução |
|---|---:|---:|
| Aprovados | 13 | 18 |
| Reprovados | 4 | 0 |
| Não executados | 1 | 0 |
| Total | 18 | 18 |
| Percentual de aprovação | 72,22% | 100% |

As quatro falhas funcionais identificadas inicialmente foram corrigidas. O teste que não havia sido executado também foi realizado com resultado positivo.

---

## 6. Validação dos requisitos funcionais

| Requisito | Funcionalidade | Testes associados | Situação |
|---|---|---|---|
| RF01 | Mapa de 70 assentos | T01 | Atendido |
| RF02 | Seleção e desseleção | T02 e T03 | Atendido |
| RF03 | Controle de assentos ocupados | T04 e T05 | Atendido |
| RF04 | Quantidade de assentos selecionados | T06 | Atendido |
| RF05 | Cálculo do valor total | T07 | Atendido |
| RF06 | Limpeza da seleção | T08 | Atendido |
| RF07 | Confirmação e controle das reservas | T09, T10, T11, T17 e T18 | Atendido |
| RF08 | Limite de seis assentos | T12 | Atendido |
| RF09 | Escolha de filmes e sessões | T13 e T18 | Atendido |
| RF10 | Mensagens de feedback | T14 | Atendido |
| RF11 | Escolha dos tipos de ingresso | T15 | Atendido |
| RF12 | Comprovante virtual | T16 | Atendido |

---

## 7. Verificações complementares

| Verificação | Situação |
|---|---|
| Organização visual do mapa de assentos | Verificada |
| Diferenciação visual dos estados dos assentos | Verificada |
| Atualização do resumo da seleção | Verificada |
| Mensagens de erro e confirmação | Verificadas |
| Erros de execução no console durante os testes | Nenhum observado |
| Identificação dos campos de ingresso | Correção publicada |
| Responsividade em dispositivos móveis | Aguardando validação específica |
| Funcionamento no GitHub Pages | Aguardando validação da publicação |

---

## 8. Aprendizados durante o desenvolvimento

O desenvolvimento e a validação do CinePass permitiram compreender a importância do planejamento, da divisão de responsabilidades e da integração entre HTML, CSS e JavaScript.

A equipe identificou que a implementação isolada de uma funcionalidade não garante seu funcionamento após a integração com os demais componentes da aplicação.

Os testes também demonstraram a importância de verificar situações de limite, como tentativas de reservas incompletas, seleção excessiva de assentos e troca de sessões durante uma reserva.

A utilização do GitHub possibilitou acompanhar as alterações, identificar as contribuições individuais e registrar as correções realizadas ao longo do desenvolvimento.

Além disso, as ferramentas de desenvolvimento do navegador auxiliaram na identificação de problemas que não eram perceptíveis durante a utilização normal da interface.

---

## 9. Conclusão

A etapa inicial de validação permitiu identificar quatro falhas funcionais e um cenário que ainda não podia ser executado.

Após a implementação das correções, os 18 casos de teste foram reexecutados, alcançando 100% de aprovação nos cenários funcionais avaliados.

Os 12 requisitos funcionais definidos no Documento de Requisitos Iniciais foram atendidos nos testes realizados.

A aplicação permite escolher filmes e sessões, selecionar assentos disponíveis, definir os tipos de ingresso, calcular o valor total, confirmar reservas e apresentar um comprovante virtual.

As reservas são controladas individualmente por sessão enquanto a aplicação permanece aberta, respeitando as regras estabelecidas durante o planejamento.

Os resultados demonstram que o CinePass atende ao objetivo funcional proposto. A validação da responsividade e do ambiente publicado deverá complementar a revisão antes da entrega definitiva.

---

## 10. Histórico de alterações

| Data | Versão | Alteração | Motivo |
|---|---|---|---|
| 12/12/2026 | 1.0 | Elaboração do relatório inicial de validação e testes. | Verificar as funcionalidades implementadas e identificar problemas antes da entrega final. |
| 13/12/2026 | 2.0 | Registro das correções, commits, reexecução dos 18 testes, validação dos requisitos e conclusão funcional. | Documentar os resultados após a integração e correção das funcionalidades. |
