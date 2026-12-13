# Relatório de Validação e Testes — CinePass

## Identificação

- **Aplicação:** CinePass
- **Instituição:** IFCE — Campus Maranguape
- **Disciplina:** Desenvolvimento WEB I
- **Professor:** Thomaz Maia
- **Data da última atualização:** 12/12/2026
- **Versão:** 1.0 — Relatório inicial
- **Responsável pela organização:** Júlia de Castro
- **Versão testada:** Commit `fe549dc` da branch main.

### Equipe

| Integrante | GitHub |
|---|---|
| Hanna Sophia | @hsophiaa |
| Lívia Aparecida | @livia-aas |
| Júlia de Castro | @juliacastro13 |
| Nicolas John | @niccjohn |

### Ambiente de testes

Os testes iniciais foram executados com auxílio do ChatGPT, utilizando automação de interações no navegador Chromium, em resolução de 1366 × 900.

Foram utilizadas cópias locais dos arquivos HTML, CSS e JavaScript disponíveis na versão testada do repositório.

Os testes tiveram como objetivo verificar se as funcionalidades implementadas correspondem aos requisitos definidos no Documento de Requisitos Iniciais (DRI).

Os responsáveis indicados nas tabelas correspondem aos integrantes encarregados de cada funcionalidade. A equipe deverá reproduzir e validar os resultados antes da entrega final.

---

## 1. Registro dos testes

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
| T13 | RF09 | 12/12/2026 | Procurar as opções de filmes e sessões. | Permitir escolher entre os três filmes e seus respectivos horários. | A interface ainda não apresenta opções de escolha de sessão. | Reprovado | Hanna |
| T14 | RF10 | 12/12/2026 | Realizar uma tentativa de reserva inválida e posteriormente uma reserva válida. | Apresentar mensagens de erro e confirmação. | As mensagens foram exibidas corretamente nos cenários testados. | Aprovado | Hanna |
| T15 | RF11 | 12/12/2026 | Selecionar dois assentos e atribuir tipos diferentes de ingresso. | Permitir combinar inteira e meia-entrada na mesma reserva. | Os tipos foram associados individualmente aos assentos. | Aprovado | Nicolas |
| T16 | RF12 | 12/12/2026 | Confirmar uma reserva válida e verificar o comprovante. | Apresentar filme, horário, assentos, tipos de ingresso e valor total. | A reserva foi confirmada, mas o comprovante não foi apresentado. | Reprovado | Júlia |
| T17 | RF07 | 12/12/2026 | Confirmar uma reserva e reiniciar a aplicação. | Retornar ao estado inicial da simulação. | Os assentos reservados voltaram a ficar disponíveis após a reinicialização. | Aprovado | Júlia |
| T18 | RF07 e RF09 | — | Reservar um assento, trocar de sessão e retornar à sessão anterior. | Preservar as reservas de cada sessão e limpar a seleção não confirmada. | Não foi possível executar devido à ausência da troca de sessões. | Não executado | Hanna e Júlia |

---

## 2. Resumo dos resultados

| Situação | Quantidade |
|---|---:|
| Testes aprovados | 13 |
| Testes reprovados | 4 |
| Testes não executados | 1 |
| **Total de casos de teste** | **18** |

Dos 18 casos planejados, 17 foram executados e 13 apresentaram o comportamento esperado.

A aprovação de um caso de teste não representa a aprovação integral de um requisito quando existem outros cenários reprovados ou ainda não executados.

### 2.1. Testes de situações de limite

Além dos testes de funcionamento normal, foram verificadas situações que poderiam gerar comportamentos inesperados na aplicação.

| Teste | Situação de limite | Resultado |
|---|---|---|
| T03 | Clicar repetidamente no mesmo assento. | Aprovado |
| T10 | Tentar confirmar uma reserva vazia. | Aprovado |
| T11 | Tentar confirmar sem definir todos os tipos de ingresso. | Aprovado |
| T12 | Tentar selecionar mais de seis assentos. | Aprovado |

---

## 3. Problemas identificados e propostas de correção

Durante a validação inicial, foram identificados problemas relacionados às funcionalidades ainda incompletas e à integração entre o HTML e o JavaScript.

As correções abaixo são propostas e ainda não foram implementadas ou validadas nesta versão do relatório.

| Teste | Problema identificado | Causa | Correção proposta | Responsável | Commit |
|---|---|---|---|---|---|
| T04 | Ausência de assentos inicialmente ocupados. | Os arrays de assentos ocupados começam vazios. | Definir 15 assentos inicialmente ocupados em cada sessão. | Júlia | Pendente |
| T08 | Botão Limpar seleção sem funcionamento. | Ausência de um evento de clique associado à função de limpeza. | Implementar a limpeza do array de selecionados e atualizar o mapa, a quantidade e o valor total. | Lívia | Pendente |
| T13 | Ausência da escolha de filmes e sessões. | Não existem controles de sessão no HTML nem eventos de troca no JavaScript. | Adicionar as opções de filmes e horários e implementar a troca de sessão. | Hanna | Pendente |
| T16 | Comprovante virtual não apresentado. | Os elementos destinados ao comprovante ainda não existem no HTML. | Adicionar a estrutura do comprovante e integrá-la à função de confirmação da reserva. | Júlia | Pendente |

O teste T18 depende da implementação da troca de sessões e deverá ser executado após essa funcionalidade estar disponível.

---

## 4. Reexecução dos testes

Após a implementação das correções, os testes reprovados deverão ser executados novamente para verificar se os problemas foram solucionados.

| Teste | Data da reexecução | Resultado após correção | Situação |
|---|---|---|---|
| T04 | — | Aguardando implementação da ocupação inicial. | Pendente |
| T08 | — | Aguardando implementação da limpeza da seleção. | Pendente |
| T13 | — | Aguardando implementação da troca de sessões. | Pendente |
| T16 | — | Aguardando integração do comprovante virtual. | Pendente |
| T18 | — | Aguardando implementação da troca de sessões. | Pendente |

Também deverão ser repetidos os testes das funcionalidades anteriormente aprovadas, garantindo que as alterações não comprometam o funcionamento da aplicação.

---

## 5. Conclusão inicial

A validação inicial demonstrou que o CinePass já apresenta parte significativa das funcionalidades previstas no Documento de Requisitos Iniciais.

A seleção de assentos, a contagem de lugares, o cálculo dos valores, a escolha dos tipos de ingresso, o limite de seis assentos e a confirmação de reservas apresentaram resultados positivos nos cenários executados.

Entretanto, ainda existem funcionalidades que precisam ser finalizadas, principalmente a ocupação inicial dos assentos, a limpeza da seleção, a escolha de sessões e a apresentação do comprovante virtual.

Os testes realizados permitiram identificar problemas e estabelecer propostas de correção antes da entrega final.

A equipe deverá reproduzir os testes, implementar as correções necessárias e atualizar este documento com os resultados das novas validações e os aprendizados obtidos durante o desenvolvimento.

---

## 6. Histórico de alterações

| Data | Versão | Alteração | Motivo |
|---|---|---|---|
| 12/12/2026 | 1.0 | Elaboração do relatório inicial de validação e testes. | Verificar as funcionalidades implementadas e identificar problemas antes da entrega final. |
