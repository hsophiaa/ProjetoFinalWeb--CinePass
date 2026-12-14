
# CinePass

Sistema Web de Seleção e Reserva de Assentos de Cinema

**HTML5 | CSS3 | Flexbox | JavaScript**

## 1. Sobre o projeto

O CinePass é uma aplicação web de seleção e reserva de assentos de cinema, desenvolvida como trabalho final da disciplina de Desenvolvimento WEB I do IFCE — Campus Maranguape.

O objetivo é simular a experiência de reserva de ingressos de um cinema, permitindo que o usuário escolha um filme e seu horário, selecione os assentos disponíveis, defina os tipos de ingresso e confirme sua reserva.

A aplicação funciona diretamente no navegador, sem necessidade de instalação, autenticação ou banco de dados.

## 2. Acesso à aplicação

Endereço do GitHub Pages:

https://hsophiaa.github.io/ProjetoFinalWeb--CinePass/

## 3. Funcionalidades

- Escolha entre três filmes e horários.
- Visualização do mapa de 70 assentos por sessão.
- Identificação visual dos assentos disponíveis, selecionados e ocupados.
- Seleção e desseleção de assentos.
- Bloqueio de assentos ocupados.
- Limite de seis assentos por reserva.
- Escolha individual do tipo de ingresso.
- Atualização automática da quantidade de assentos.
- Cálculo automático do valor total.
- Limpeza da seleção.
- Confirmação e validação da reserva.
- Controle independente de ocupação por sessão.
- Mensagens de aviso e confirmação.
- Geração de comprovante virtual.
- Interface responsiva.

## 4. Programação das sessões

| Filme | Horário | Sala |
|---|---|---|
| Ainda Estou Aqui | 14h | 01 |
| Oppenheimer | 17h | 01 |
| Que Horas Ela Volta? | 20h | 01 |

Cada sessão possui 70 assentos, sendo 15 inicialmente ocupados e 55 disponíveis.

### Valores dos ingressos

| Tipo | Valor |
|---|---:|
| Inteira | R$ 32,00 |
| Meia-entrada | R$ 16,00 |

É possível combinar diferentes tipos de ingresso em uma mesma reserva.

### Estados dos assentos

| Cor | Estado |
|---|---|
| Bege | Disponível |
| Verde | Selecionado |
| Rosa | Ocupado |

## 5. Como utilizar

1. Acesse a aplicação.
2. Escolha o filme e o horário desejados.
3. Selecione até seis assentos disponíveis.
4. Defina o tipo de ingresso de cada assento.
5. Confira a quantidade e o valor total.
6. Clique em Confirmar reserva.
7. Consulte o comprovante virtual apresentado.

Caso deseje cancelar a seleção antes da confirmação, utilize o botão Limpar seleção.

As reservas confirmadas permanecem armazenadas enquanto a aplicação estiver aberta, inclusive durante a troca de sessões.

Ao recarregar a página, a simulação retorna ao estado inicial.

## 6. Tecnologias utilizadas

| Tecnologia | Aplicação |
|---|---|
| HTML5 | Estrutura semântica da página. |
| CSS3 | Estilização e responsividade. |
| Flexbox | Organização do mapa de assentos e dos elementos da interface. |
| JavaScript | Interatividade, validação e lógica das reservas. |
| Git | Controle de versões. |
| GitHub | Colaboração e armazenamento do código. |
| GitHub Pages | Hospedagem da aplicação. |

O projeto foi desenvolvido sem frameworks ou bibliotecas externas.

## 7. Estrutura do projeto

```text
ProjetoFinalWeb--CinePass/
├── docs/
│   ├── DRI.md
│   ├── planejamento-js.md
│   ├── relatorio-testes.md
│   ├── wireframe.png
│   └── Wireframe de Seleção de Assentos Cinematográficos.png
├── index.html
├── style.css
├── script.js
└── README.md
```

## 8. Executando localmente

Clone o repositório:

```bash
git clone https://github.com/hsophiaa/ProjetoFinalWeb--CinePass.git
```

Acesse a pasta do projeto:

```bash
cd ProjetoFinalWeb--CinePass
```

Abra o arquivo `index.html` no navegador.

Também é possível baixar o projeto em formato ZIP pelo GitHub, extrair os arquivos e abrir diretamente o `index.html`.

Não é necessário instalar dependências ou configurar um servidor.

## 9. Documentação

| Documento | Descrição |
|---|---|
| [Documento de Requisitos Iniciais](docs/DRI.md) | Requisitos funcionais, técnicos e decisões da equipe. |
| [Planejamento JavaScript](docs/planejamento-js.md) | Organização dos dados, funções e lógica da aplicação. |
| [Relatório de Validação e Testes](docs/relatorio-testes.md) | Testes realizados, problemas identificados, correções e resultados. |
| [Wireframe inicial](docs/wireframe.png) | Planejamento inicial da estrutura visual da aplicação. |
| [Wireframe final](docs/Wireframe%20de%20Sele%C3%A7%C3%A3o%20de%20Assentos%20Cinematogr%C3%A1ficos.png) | Representação da interface final da aplicação. |

## 10. Validação e testes

A aplicação foi submetida a 18 casos de teste, contemplando os 12 requisitos funcionais e diferentes situações de limite.

| Indicador | Resultado |
|---|---:|
| Requisitos funcionais atendidos | 12/12 |
| Requisitos técnicos implementados | 3/3 |
| Testes funcionais executados | 18 |
| Testes aprovados | 18 |
| Testes reprovados na reexecução | 0 |
| Taxa de aprovação funcional | 100% |

Também foram realizadas verificações da interface, responsividade e funcionamento no navegador.

Os resultados detalhados estão disponíveis no relatório de testes.

## 11. Integrantes e responsabilidades

| Integrante | GitHub | Responsabilidade principal |
|---|---|---|
| Hanna Sophia | [@hsophiaa](https://github.com/hsophiaa) | Planejamento, documentação e integração |
| Nicolas John | [@niccjohn](https://github.com/niccjohn) | Estrutura HTML e organização dos elementos |
| Lívia Aparecida | [@livia-aas](https://github.com/livia-aas) | Wireframe, CSS e identidade visual |
| Júlia de Castro | [@juliacastro13](https://github.com/juliacastro13) | JavaScript, validação e testes |

### Hanna Sophia

- Organização do repositório.
- Elaboração do README e do DRI.
- Acompanhamento dos prazos.
- Implementação da seleção de sessões e das mensagens.
- Integração e publicação da aplicação.

### Nicolas John

- Desenvolvimento da estrutura HTML.
- Construção do mapa de assentos.
- Organização dos elementos da página.
- Contagem de assentos selecionados.
- Cálculo dos valores e escolha dos tipos de ingresso.

### Lívia Aparecida

- Elaboração do wireframe.
- Definição da identidade visual.
- Estilização da aplicação com CSS.
- Organização dos assentos utilizando Flexbox.
- Responsividade da interface.
- Implementação da limpeza da seleção.

### Júlia de Castro

- Coordenação do planejamento JavaScript.
- Implementação da seleção e desseleção dos assentos.
- Controle dos assentos ocupados.
- Validação e confirmação das reservas.
- Controle do limite de assentos.
- Geração do comprovante virtual.
- Coordenação dos testes e correções.

## 12. Informações acadêmicas

- **Instituição:** IFCE — Campus Maranguape
- **Disciplina:** Desenvolvimento WEB I
- **Professor:** Thomaz Maia
- **Projeto:** Trabalho Final
- **Entrega final:** 15/12/2026

## 13. Status do projeto

- [x] Definição dos requisitos.
- [x] Elaboração do wireframe inicial.
- [x] Planejamento JavaScript.
- [x] Desenvolvimento da estrutura HTML.
- [x] Desenvolvimento da interface CSS.
- [x] Implementação das funcionalidades JavaScript.
- [x] Integração dos componentes.
- [x] Execução dos testes funcionais.
- [x] Correção das falhas identificadas.
- [x] Validação da responsividade.
- [x] Atualização da documentação principal.
- [x] Revisão final do wireframe.
- [x] Validação da aplicação publicada.

**Status: Projeto concluído.**

## 14. Considerações finais

O CinePass foi desenvolvido exclusivamente para fins acadêmicos, com o objetivo de aplicar os conhecimentos adquiridos durante a disciplina de Desenvolvimento WEB I.

A aplicação representa uma simulação de reserva de assentos, não realizando pagamentos, emissão de ingressos comerciais ou reservas reais.

---

© 2026 CinePass — Hanna Sophia, Nicolas John, Lívia Aparecida e Júlia de Castro.

IFCE — Campus Maranguape.
