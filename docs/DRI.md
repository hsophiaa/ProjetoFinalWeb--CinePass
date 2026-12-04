# Documento de Requisitos Iniciais — DRI

## 1. Identificação

- **Nome da aplicação:** CinePass
- **Contexto:** Sistema Web de Seleção e Reserva de Assentos de Cinema
- **Instituição:** IFCE — Campus Maranguape
- **Disciplina:** Desenvolvimento WEB I
- **Professor:** Thomaz Maia
- **Data de criação:** 03/12/2026
- **Última atualização:** 04/12/2026
- **Versão:** 1.0

| Integrante | GitHub | Responsabilidade principal |
|---|---|---|
| Hanna Sophia | @hsophiaa | Planejamento, documentação e integração |
| Nicolas John | @niccjohn | Estrutura HTML e organização dos elementos |
| Lívia Aparecida | @livia-aas | Wireframe, CSS e identidade visual |
| Júlia de Castro | @juliacastro13 | JavaScript, validação e testes |

## 2. Descrição da aplicação

O CinePass é uma aplicação web que simula a seleção e a reserva de assentos em um cinema. É destinada a pessoas interessadas em assistir a filmes e escolher seus lugares de maneira simples e interativa. A aplicação disponibilizará três filmes em horários diferentes, em uma única sala com capacidade para 70 pessoas.

O usuário poderá escolher um filme e sua sessão, selecionar até seis assentos disponíveis, definir o tipo de ingresso de cada lugar, consultar o valor total e confirmar a reserva. Após a confirmação, será apresentado um comprovante virtual. A aplicação funcionará diretamente no navegador, sem pagamentos, autenticação, banco de dados ou reservas comerciais reais.

## 3. Requisitos funcionais

| ID | Descrição |
|---|---|
| RF01 | Apresentar um mapa de 70 lugares identificados individualmente, de A1 até G10. |
| RF02 | Permitir selecionar e desmarcar lugares disponíveis por meio de cliques. |
| RF03 | Impedir a seleção de lugares previamente ocupados ou reservados. |
| RF04 | Exibir e atualizar automaticamente a quantidade de assentos selecionados. |
| RF05 | Calcular e atualizar automaticamente o valor total da seleção, considerando R$ 32,00 por ingresso inteiro e R$ 16,00 por meia-entrada. |
| RF06 | Permitir limpar todos os assentos selecionados e seus tipos de ingresso, sem alterar os lugares ocupados. |
| RF07 | Permitir confirmar uma reserva somente quando houver pelo menos um assento selecionado e o tipo de ingresso de cada lugar estiver definido. Após a confirmação, os lugares reservados deverão ficar ocupados na sessão correspondente enquanto a aplicação permanecer aberta, inclusive ao trocar de sessão e retornar. |
| RF08 | Impedir a seleção de mais de seis assentos por reserva. |
| RF09 | Permitir escolher um dos três filmes e sua respectiva sessão, exibindo o mapa de lugares correspondente. Ao trocar de sessão, limpar a seleção não confirmada sem alterar as reservas já realizadas. |
| RF10 | Exibir mensagens ao confirmar uma reserva ou tentar realizar ações inválidas, como ultrapassar o limite de assentos ou confirmar uma reserva incompleta. |
| RF11 | Permitir escolher entre ingresso inteiro e meia-entrada para cada assento selecionado, possibilitando combinar os dois tipos em uma mesma reserva. |
| RF12 | Apresentar um comprovante virtual após a confirmação da reserva, contendo filme, horário, assentos reservados, tipos de ingresso e valor total. |

## 4. Requisitos técnicos

| ID | Tecnologia | Descrição |
|---|---|---|
| RT01 | HTML | Utilizar tags semânticas para estruturar e organizar a página. |
| RT02 | CSS | Utilizar Flexbox na construção e organização do mapa de lugares. |
| RT03 | JavaScript | Implementar toda a lógica de funcionamento e interatividade da aplicação. |

Os arquivos HTML, CSS e JavaScript serão mantidos separadamente, com indentação adequada e nomes significativos para variáveis, funções, classes e identificadores. Não serão utilizadas bibliotecas externas ou frameworks de CSS ou JavaScript. O projeto será mantido em um único repositório público no GitHub e publicado no GitHub Pages.

## 5. Decisões iniciais da equipe

| Questão | Decisão |
|---|---|
| Quantos lugares haverá no mapa? | 70 assentos por sessão. |
| Como serão identificados? | Sistema alfanumérico: fileiras A até G e assentos de 1 até 10, de A1 até G10. |
| Como serão organizados? | Sete fileiras com dez assentos cada, utilizando Flexbox. |
| Haverá corredor central? | Sim, entre os assentos 5 e 6. |
| Como o usuário identificará os estados dos lugares? | Por uma legenda e indicações visuais dos estados disponível, selecionado e ocupado. As cores serão definidas por Lívia durante a elaboração da interface. |
| Qual será o valor do ingresso inteiro? | R$ 32,00. |
| Qual será o valor da meia-entrada? | R$ 16,00. |
| Será possível combinar inteira e meia-entrada? | Sim, na mesma reserva. |
| Qual será o limite de assentos por reserva? | Seis assentos. |
| Quantos filmes serão disponibilizados? | Três filmes. |
| Quantas salas existirão? | Uma sala compartilhada pelos três filmes, com um filme por horário. |
| Quantos lugares estarão inicialmente ocupados? | 15 em cada sessão, restando 55 disponíveis. As identificações específicas dos lugares ocupados serão definidas no planejamento JavaScript. |
| O que acontecerá ao trocar de sessão? | A seleção não confirmada será limpa, preservando as reservas confirmadas de cada sessão. |
| As reservas serão mantidas? | Sim, enquanto a aplicação permanecer aberta. Ao recarregar a página, a simulação retornará ao estado inicial. |
| Haverá comprovante? | Sim, um comprovante virtual, sem validade comercial. |
| Quais informações serão apresentadas na página? | Filmes, horários, mapa de assentos, legenda, quantidade selecionada, tipos de ingresso, valor total, mensagens e comprovante. |
| Qual será a identidade visual? | Será definida por Lívia durante a elaboração do wireframe e da interface. |

### 5.1. Programação das sessões

| Filme | Horário | Sala | Capacidade | Ocupados inicialmente | Disponíveis inicialmente |
|---|---|---|---:|---:|---:|
| Ainda Estou Aqui | 14h | 01 | 70 | 15 | 55 |
| Oppenheimer | 17h | 01 | 70 | 15 | 55 |
| Que Horas Ela Volta? | 20h | 01 | 70 | 15 | 55 |

Cada sessão terá seu próprio controle de ocupação. A reserva de um assento em uma sessão não afetará a disponibilidade desse mesmo assento nas demais sessões.

### 5.2. Distribuição das funcionalidades

| Integrante | Requisitos sob sua responsabilidade |
|---|---|
| Hanna Sophia | RF09 e RF10 |
| Nicolas John | RF01, RF04, RF05 e RF11 |
| Lívia Aparecida | RF06 e organização visual do mapa (RT02) |
| Júlia de Castro | RF02, RF03, RF07, RF08 e RF12 |

Todos os integrantes participarão da revisão, integração e validação das funcionalidades.

## 6. Histórico de alterações

| Data | Alteração realizada | Motivo |
|---|---|---|
| 03/12/2026 | Preparação da proposta inicial e definição dos requisitos e regras principais. | Organizar o projeto antes da implementação. |
| 04/12/2026 | Definição dos filmes, horários, sala compartilhada e quantidade inicial de lugares ocupados por sessão. | Consolidar as decisões da equipe para a primeira versão do DRI. |
