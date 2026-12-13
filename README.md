# Portfólio de Clayverth Escorcio

Entrega parcial do projeto final de React. A adaptação reaproveita o portfólio existente, incluindo os textos, as imagens, a navegação por pastas, a roleta de projetos e o currículo.

- [Repositório no GitHub](https://github.com/Clay-hush/Portfolio)
- [Branch da entrega](https://github.com/Clay-hush/Portfolio/tree/entrega-parcial-react)

## Planejamento do escopo

1. Separar as seções do portfólio em páginas, com menu compartilhado e links diretos.
2. Reaproveitar os estilos originais e integrar Tailwind aos componentes `Button` e `Card`.
3. Carregar as certificações na página Formação por uma requisição HTTP, validar os dados e tratar falhas.
4. Alternar entre tema claro e escuro em qualquer página e manter a preferência ao recarregar.
5. Gerar a versão de produção para publicação estática. Novos projetos e conteúdos ficam para etapas futuras.

## Como executar

Use Node.js 20.19+ na série 20 ou Node.js 22.12+.

```bash
npm ci
npm run dev
```

Use `npm run build` para gerar a pasta `dist/` e `npm run preview` para conferir a versão de produção localmente. O roteamento por hash permite abrir uma seção diretamente em hospedagem estática. A publicação deve servir o conteúdo de `dist/`.

## Estrutura

| Pasta | Responsabilidade |
| --- | --- |
| `src/components` | Layout com Header, Footer e Outlet, além de Button, Card e elementos comuns. |
| `src/pages` | Início, Sobre, Projetos, Habilidades, Formação, Currículo e Contato. |
| `src/services` | Requisição HTTP e validação da resposta. |
| `src/contexts` | Estado global do tema e persistência em localStorage. |
| `src/hooks` | Acesso ao tema e ciclo da requisição de certificações. |
| `src/data` | Conteúdo original usado pelas páginas. |
| `public/api` | Endpoint estático de certificações em JSON. |
| `public/media` | Imagens e currículo do portfólio. |

Em Formação, o serviço faz `GET api/certificacoes.json`, servido pelo Vite no desenvolvimento e pela hospedagem estática após o build. Ele verifica o status HTTP, confere se a resposta é uma lista e valida os campos de cada certificação. A página mostra os estados de carregamento e erro e permite ver as seis primeiras certificações ou a lista completa. O endpoint funciona sem um servidor de aplicação separado.

## Reflexão

> Qual a importância de separar as páginas (`pages`) dos componentes reutilizáveis (`components`) e da lógica de API (`services`) em um projeto React que está crescendo?

As páginas montam cada tela e coordenam o que o usuário vê. Os componentes reutilizáveis concentram a aparência e o comportamento de elementos que aparecem em várias telas. Os serviços centralizam as requisições e a validação das respostas. Assim, uma mudança no estilo dos cartões pode ser feita em um único componente, e uma mudança no endereço ou no formato da API pode ser tratada no serviço. Essa divisão reduz a duplicação e facilita testar cada responsabilidade conforme o projeto cresce.
