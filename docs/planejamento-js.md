# Planejamento JavaScript — CinePass
## 1. Identificação
- *Nome da aplicação:* CinePass
- *Data de criação:* 07/12/2026
- *Data da última atualização:* 08/12/2026
- *Responsável pela organização:* Júlia de Castro
- --
## 2. Organização Geral e Dados Compartilhados
Para manter a integração entre as partes da equipe sem conflitos, a aplicação armazenará os dados principais em variáveis e arrays no início do arquivo script.js:
- *Sessão atual (let):* guarda qual filme/horário está selecionado no momento ("14h", "17h" ou "20h").
- *Assentos ocupados por sessão (Arrays):* armazena separadamente os assentos já reservados em cada sessão, garantindo que a reserva de um horário não altere os demais.
- *Assentos selecionados (Array):* guarda temporariamente os assentos marcados pelo usuário na reserva atual junto com o tipo de ingresso escolhido ("inteira" ou "meia").
(Observação: o **RF01* não entra nesta tabela porque os 70 assentos de A1 até G10 foram construídos diretamente na estrutura estática do HTML).*
---
## 3. Tabela de Planejamento da Equipe
 RF | Ação do usuário | Elementos HTML | Lógica pretendida | Recursos JS previstos | Responsável 
 *RF02* | Clicar em um assento disponível ou já selecionado. | Botões dos assentos (.assento) no mapa.| Identificar o assento clicado, verificar sua disponibilidade e alternar entre selecionado e disponível, atualizando sua aparência visual. | Funções, addEventListener(), getAttribute(), condicionais (if/else), arrays e classList. | Júlia de Castro |
 *RF03* | Clicar em um assento previamente ocupado. | Botões dos assentos ocupados (.assento.ocupado). | Identificar o assento clicado, verificar se ele consta na lista de ocupados da sessão atual e impedir qualquer alteração de estado ou seleção. | Condicionais (if), arrays (.includes()), leitura de atributos e .disabled. | Júlia de Castro |
 *RF04* | Selecionar ou desmarcar assentos no mapa. | Contador de assentos (#quantidade-assentos) e mensagem de lista vazia (#mensagem-vazia). | Contar quantos assentos estão no array de selecionados e atualizar o número exibido no painel de resumo, ocultando ou mostrando o aviso de seleção vazia. | Propriedade length, getElementById(), textContent e condicionais (if/else). | Nicolas John |
 *RF05* | Selecionar assentos e definir o tipo de ingresso de cada lugar. | Campo de preço total (#preco-total) e seletores de tipo de ingresso. | Percorrer os assentos selecionados, somar R$ 32,00 para cada ingresso inteiro e R$ 16,00 para cada meia-entrada, atualizando o valor total na tela. | Laço for, variáveis (let e const), condicionais (if/else), arrays e textContent. | Nicolas John |
 *RF06* | Clicar no botão "Limpar seleção". | Botão de limpar (#btn-limpar-selecao) e botões dos assentos. | Esvaziar a lista de assentos selecionados, remover a classe de seleção dos assentos no mapa sem alterar os ocupados e zerar a quantidade e o valor total. | Funções, addEventListener(), arrays, for, classList e textContent. | Lívia Aparecida |
 *RF07* | Clicar no botão "Confirmar reserva". | Botão de confirmar (#btn-confirmar-reserva) e botões dos assentos. | Verificar se existe pelo menos um assento selecionado e se todos possuem tipo de ingresso definido. Salvar os assentos como ocupados na sessão atual e limpar a seleção temporária. | Funções, addEventListener(), condicionais (if), laço for, arrays e classList. | Júlia de Castro|
 *RF08* | Tentar clicar em um sétimo assento na mesma reserva. | Botões dos assentos e campo de mensagens (#feedback-reserva). | Antes de marcar um novo lugar, verificar se o array de assentos selecionados já atingiu o tamanho máximo de 6. Caso tenha atingido, bloquear a seleção e exibir aviso. | Condicionais (if), propriedade length, textContent. | Júlia de Castro |
 *RF09* | Escolher outro filme ou horário no seletor de sessões. | Seletor de sessão (#select-sessao) e mapa de assentos. | Identificar o filme/horário escolhido, limpar a seleção não confirmada e atualizar o mapa exibindo os assentos ocupados e disponíveis da nova sessão. | addEventListener(), getElementById(), arrays, laço for e classList. | Hanna Sophia |
 *RF10* | Realizar ações inválidas (passar de 6 assentos, confirmar incompleto) ou concluir uma reserva. | Área de mensagens de feedback (#feedback-reserva). | Exibir mensagens informativas de erro quando uma ação for bloqueada ou de sucesso após a confirmação da reserva, limpando a mensagem nas interações seguintes. | Funções, getElementById(), textContent e manipulação de estilos. | Hanna Sophia |
 *RF11* | Escolher entre ingresso inteiro e meia-entrada para cada assento selecionado. | Lista de assentos selecionados (#lista-assentos-selecionados) e seletores internos. | Criar um item na lista do resumo para cada assento marcado com opção de Inteira ou Meia. Ao alterar a opção, associar o tipo escolhido ao assento correspondente e recalcular o total. | Funções, laço for, arrays, eventos (change) e manipulação do DOM. | Nicolas John |
 *RF12* | Finalizar uma reserva válida com sucesso. | Área do comprovante virtual (#secao-comprovante e #detalhes-comprovante). | Exibir na tela um comprovante virtual contendo o nome do filme, horário, sala, assentos reservados, tipos de ingresso e o valor total da reserva. | Funções, laço for, getElementById(), innerHTML e propriedade .hidden. | Júlia de Castro |
 --
## 4. Revisões

| Data | Requisito | Mudança | Motivo |
| :--- | :--- | :--- | :--- |
| 08/12/2026 | Todos | Elaboração da versão inicial do planejamento JavaScript. | Definir a lógica, os elementos HTML e os recursos JS de cada integrante antes da implementação. |
