# DiscoveryRMM — landing page e documentação

Landing page oficial e portal de documentação do **DiscoveryRMM**, uma plataforma open source de RMM e service desk para endpoints Windows. O site é uma SPA em React publicada no GitHub Pages, com páginas de documentação pré-renderizadas para indexação e rotas em português e inglês.

[![Licença: MIT](https://img.shields.io/badge/licen%C3%A7a-MIT-16a34a?style=flat-square)](LICENSE)
[![React 19](https://img.shields.io/badge/React-19-149eca?style=flat-square&logo=react&logoColor=white)](https://react.dev/)
[![TypeScript 7](https://img.shields.io/badge/TypeScript-7-3178c6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite 8](https://img.shields.io/badge/Vite-8-646cff?style=flat-square&logo=vite&logoColor=white)](https://vite.dev/)

## Estado atual

- A branch **`dev`** é o único canal disponível para avaliação e homologação. Os canais `beta`, `release` e `LTS` ainda não foram publicados e não devem ser usados em produção.
- O site é estático e não executa código do produto. Para usar o DiscoveryRMM, consulte os repositórios do [servidor/API](https://github.com/pedrostefanogv/DiscoveryRMM_API) e do [Agent Windows](https://github.com/pedrostefanogv/DiscoveryRMM_Agent/releases).
- O conteúdo editorial é bilíngue (pt-BR e en-US). A documentação interativa está disponível em `#/docs`.

## Prévia

| Página inicial | Portal de documentação |
| --- | --- |
| ![Página inicial da landing do DiscoveryRMM](docs/images/landing-home.png) | ![Portal de documentação do DiscoveryRMM](docs/images/docs-portal.png) |

## O que o site oferece

### Página inicial

- **Hero** com posicionamento do projeto, aviso de pré-lançamento e acesso direto à interface, ao Agent, à instalação e à documentação.
- **Interface do produto**: galeria com onze imagens do Console Web e do Agent Windows, filtros por componente, abas acessíveis, lightbox e alternância entre os temas claro e escuro do site.
- **Discovery Agent no endpoint**: simulação interativa de avisos de atualização, convite para chat, consentimento de acesso remoto e conclusão de instalação de aplicativo.
- **Service desk e IA**: visão do autoatendimento no endpoint e do atendimento no Console Web, com os estágios de triagem, resolução e CSAT.
- **Funcionalidades**: doze áreas funcionais filtráveis, além dos destaques de provisionamento Zero-Touch, recuperação de identidade e automação de aplicativos.
- **Fluxo de implantação e arquitetura**: quatro etapas de operação, quatro camadas do ecossistema, stack tecnológica e canais de release.
- **Instalação**: comando de bootstrap Linux para a branch `dev`, variações de execução, requisitos de servidor e endpoints Windows e links para os guias completos.
- **Páginas legais**: Política de Privacidade e LGPD e Termos de Uso em pt-BR e en-US.
- **Experiência**: layout responsivo, temas claro/escuro, troca de idioma com persistência local, navegação por teclado, foco gerenciado, lightbox e animações compatíveis com `prefers-reduced-motion`.

### Portal de documentação

- 36 capítulos em cada idioma, organizados em três partes: **Instalação e implantação**, **Operação do parque** e **Suporte e usuário final**.
- Busca local por capítulo, label, título, texto, código, tabela, rota e imagem; sem envio do termo ao servidor.
- Blocos de parágrafos, callouts, código copiável, tabelas responsivas, cards, passos, acordeões e imagens temáticas.
- Navegação anterior/próximo, atalhos móveis, foco no título ao trocar de capítulo e páginas estáticas por capítulo em `/docs/<id>/` (pt-BR) e `/docs/en/<id>/` (en-US), além de sitemap.
- Capítulos com exemplos aplicáveis, limites, pré-requisitos e rotas reais do produto; o capítulo de visão geral traz uma matriz de cobertura funcional.

## Cobertura funcional

A tabela abaixo relaciona as áreas apresentadas na landing aos capítulos e exemplos da documentação. Consulte `#/docs/overview` para a matriz completa, com limites e observações.

| Área | Onde está documentada | Exemplos e pontos de atenção |
| --- | --- | --- |
| Autenticação, MFA e IAM | 1.5, 2.16, 2.17 (visibilidade por departamento) e 2.19 (IAM) | Primeiro acesso, MFA TOTP/FIDO2/WebAuthn, Argon2id, JWT, tokens de API, papéis e grupos, teste com usuário piloto |
| Inventário de endpoints | 1.12, 2.2 e 2.11 | Coleta automática e sob demanda, hardware/software/rede, inventário de Windows Server e uso em relatórios |
| Suporte assistido por IA | 2.12 e 2.13 | Provedores compatíveis com OpenAI, Ollama local, triagem, sugestões, MCP, guardrails e controle de custos |
| Chamados e SLA | 2.11, 2.12 e 2.17 | Filas, macros, templates, calendários de SLA, escalonamento, CSAT e visibilidade por departamento |
| Abertura automática de chamados | 2.12 | Política, regras, deduplicação, dry-run, modos de IA e orçamento |
| Acesso remoto | 2.4 e 2.14 | Tela, ConPTY, arquivos, processos, proxy LAN, WebRDP/WebRTC, consentimento, direitos e gravação |
| Scripts e tarefas de automação | 2.5 e 2.6 | Scripts versionados, parâmetros, campos personalizados, tarefas, gatilhos, ordem e experiência do usuário |
| Distribuição P2P | 2.6 e 2.18 | Pré-requisitos de rede, pré-carga com `p2ppreload`, validação e fallback |
| Loja de aplicativos, Zero-Touch e atualizações | 1.10, 1.11, 1.12, 2.7 e 2.8 | Pacotes Winget/Chocolatey/customizados, provisionamento, recuperação de identidade e rollout do Agent |
| Relatórios e auditoria | 2.11, 2.16 e 2.18 | XLSX/CSV/Markdown, agendamento, presets de filtro, histórico de execuções e cadeia de auditoria |
| Base de conhecimento e MCP | 2.13 | Artigos, busca semântica com pgvector, ferramentas MCP, A2UI e auditoria de execução |
| Multi-cliente e governança | 1.6, 1.7, 2.16, 2.17 e 2.19 | Cliente → Site → Agent, departamentos, tokens de API, auditoria, segundo plano e limites operacionais |

## Estrutura do projeto

```text
.
├── .github/workflows/        # CI, CodeQL e deploy no GitHub Pages
├── docs/images/              # capturas usadas neste README
├── public/
│   ├── screenshots/          # imagens do produto: light/, dark/ e OG image
│   ├── robots.txt, sitemap.xml, ícones e favicon
├── scripts/
│   └── prerender-docs.mjs    # gera páginas estáticas das docs e o sitemap
├── src/
│   ├── components/           # seções da home, DocsPage, páginas legais e UI
│   ├── data/docs/            # conteúdo estruturado das docs (pt-BR e en-US)
│   ├── hooks/                # roteamento por hash e tema
│   ├── analytics/            # tags de idioma, rota e tema para o Clarity
│   ├── i18n.tsx              # textos da landing, SEO, acessibilidade e páginas legais
│   ├── App.tsx               # composição das rotas: home, docs e legal
│   └── index.tsx             # entrada da SPA
├── tests/e2e/                # testes de contrato, SSR, build e integração do workspace
├── index.html                # metadados, GTM, Clarity, fontes e JSON-LD
├── package.json
└── vite.config.ts            # base /DiscoveryRMM/ e build
```

### Como o conteúdo é renderizado

1. A home e as páginas legais são renderizadas pela SPA. O idioma e o tema ficam em `localStorage`; título, descrição, Open Graph, Twitter e `og:locale` são sincronizados com o idioma ativo.
2. A documentação é carregada sob demanda por rota `#/docs/<id>`; o mesmo componente React é usado para os dois idiomas.
3. Após o `vite build`, o script `scripts/prerender-docs.mjs` percorre os dados de `src/data/docs` e gera HTML estático para o índice e para cada capítulo nos dois idiomas, além de `<picture>` com variantes clara e escura das imagens e do `sitemap.xml`.
4. O site é publicado no GitHub Pages com o base path `/DiscoveryRMM/`; em desenvolvimento, a URL local é `http://localhost:5173/DiscoveryRMM/`.

## Execução local

### Pré-requisitos

- Node.js 22.6 ou superior (o script de testes usa `--experimental-strip-types`)
- npm 10 ou superior

### Instalação e desenvolvimento

```bash
npm ci
npm run dev
# abra http://localhost:5173/DiscoveryRMM/
```

### Scripts

| Comando | Descrição |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento do Vite. |
| `npm run build` | Executa `tsc`, gera o bundle de produção e pré-renderiza as páginas de documentação. |
| `npm run preview` | Serve localmente o conteúdo de `dist/` para validação. |
| `npm test` | Executa os testes F24 da landing (SSR, i18n, SEO, acessibilidade, build e imagens). |
| `npm run test:e2e` | Executa todos os testes, incluindo os contratos F25 que leem os repositórios irmãos `DiscoveryRMM_API`, `DiscoveryRMM_Site` e `Discovery`. Exige o workspace completo no layout esperado pelos testes. |

## Documentação: como manter

### Fonte de verdade

- `src/data/docs/docsPt.ts` e `src/data/docs/docsEn.ts` definem as partes, os textos da interface das docs e a ordem dos capítulos.
- `src/data/docs/parts/install.*.ts`, `operation.*.ts` e `support.*.ts` contêm os blocos de cada capítulo.
- `src/hooks/useHashRoute.ts` mantém a união `DocSectionId` e a lista `DOC_SECTION_IDS`; toda nova seção precisa ser adicionada nos dois lugares e nos dois idiomas.
- `src/data/docs/types.ts` descreve os tipos de bloco disponíveis. A pré-renderização em `scripts/prerender-docs.mjs` precisa suportar qualquer novo tipo de bloco.

### Adicionar ou revisar um capítulo

1. Adicione o mesmo `id` e a mesma posição no array das versões pt-BR e en-US; mantenha a mesma quantidade e sequência de blocos nos dois idiomas.
2. Prefira linguagem técnica e direta: explique **o que é**, **como funciona**, **como configurar**, **como validar** e **quais são os limites**. Evite superlativos, emojis, exclamações e promessas não verificáveis.
3. Use rotas, comandos, nomes de campos e permissões verificados no código do produto; quando o comportamento depender de licença, canal ou configuração, declare a condição.
4. Inclua ao menos um exemplo aplicável em capítulos operacionais (passos, tabela de decisão, snippet comentado ou checklist de validação).
5. Atualize a matriz de cobertura funcional no capítulo `overview` quando a capacidade ou o capítulo de referência mudar.
6. Rode `npx tsc --noEmit`, `npm test` e `npm run build`; revise a página em `#/docs/<id>` nos dois idiomas e nos dois temas.

### Imagens e capturas

- As imagens de produto ficam em `public/screenshots/light/` e `public/screenshots/dark/`. Um bloco `image` referencia apenas o nome do arquivo (por exemplo, `console-login.png`); a interface escolhe a variante pelo tema ativo e o pré-render gera `<picture>` para `prefers-color-scheme: dark`.
- Cada imagem deve existir nos dois temas, ter 1280 × 800 px e alt descritivo. Não use o mesmo arquivo com textos ou dados diferentes entre os temas.
- Dados de exemplo devem ser coerentes entre as telas e identificados como demonstração nas legendas. Montagens e ilustrações (como os avisos e o banner remoto do Agent) devem ser rotuladas como **ilustração**, não como captura literal do produto.
- O card Open Graph `public/og-image.png` tem 1200 × 630 px e está em português; o texto alternativo correspondente fica em `index.html`.
- Ao atualizar uma tela do produto, prefira recapturar o mesmo estado nos dois temas. O roteiro pendente de recaptura do console e do Agent (versões mais recentes, dados consistentes e telas de acesso remoto, patches, sensores e relatórios) deve ser tratado com o produto em execução; não gere imagens sintéticas apresentadas como capturas reais.

### Idiomas, rotas e SEO

- Os textos da landing ficam em `src/i18n.tsx`; as duas traduções devem manter a mesma estrutura de chaves.
- Rotas: `#/docs/<id>` e `#/documentacao/<id>` para a documentação; `#/privacidade`/`#/privacy` e `#/termos`/`#/terms` para as páginas legais. Rotas antigas de documentação são redirecionadas em `useHashRoute.ts`.
- As páginas estáticas de documentação têm URLs próprias em `/docs/<id>/` e `/docs/en/<id>/`, com `hreflang` recíproco e `x-default` para português. A home não declara alternates de idioma para a mesma URL; o idioma ativo atualiza título, descrição, Open Graph, Twitter e locale.
- `index.html` concentra GTM (`GTM-T8PF2DQF`), Microsoft Clarity, JSON-LD, metadados e fontes. O snippet do GTM e o do Clarity são copiados pelo pré-render para as páginas de docs; não duplique os carregadores.

### Privacidade e medição

- A Política de Privacidade descreve o tratamento de dados do site e as responsabilidades de quem opera instâncias self-hosted. O site não tem cadastro nem login; a busca da documentação é local e não deve receber dados pessoais ou credenciais.
- Preferências de idioma e tema ficam apenas no navegador do visitante. GTM e Clarity são as únicas ferramentas de medição divulgadas; mantenha a política e os snippets sincronizados.

## Testes e CI

- `.github/workflows/ci.yml` executa instalação, checagem de tipos, `npm test` e build em pull requests contra `main` e em pushes.
- `.github/workflows/codeql.yml` faz a análise de segurança do código.
- `.github/workflows/deploy.yml` publica `dist/` no GitHub Pages a cada push na branch `main`.
- Os testes em `tests/e2e/` cobrem SSR em pt-BR/en-US, paridade de conteúdo, metadados, contraste, navegação móvel, links, build, imagens e contratos entre os repositórios do ecossistema. Testes que dependem de outros repositórios só passam no workspace completo com as branches e os arquivos esperados.

## Limitações conhecidas

- A maior parte das imagens do console e do Agent foi capturada em 01/12/2026 e antecede mudanças recentes do produto. Nesta revisão foram atualizados o login real do Console e o card Open Graph; as telas de acesso remoto, patches, sensores, relatórios e IAM ainda não têm captura própria na documentação.
- `agent-consent-prompts.png` e `agent-remote-banner.png` são ilustrações de marketing e estão identificadas como tais. Não as trate como evidência de comportamento em runtime.
- Não há script de captura de ponta a ponta nem instância local do console/API no repositório. As instruções em *Imagens e capturas* descrevem o procedimento esperado para uma próxima atualização.
- O canal de release e o status de pré-lançamento descritos no site devem ser revisados pelos mantenedores antes da publicação de novos canais.

## Repositórios relacionados

- [DiscoveryRMM_API](https://github.com/pedrostefanogv/DiscoveryRMM_API) — servidor/API e bootstrap Linux.
- [DiscoveryRMM_Agent Releases](https://github.com/pedrostefanogv/DiscoveryRMM_Agent/releases) — artefatos do Agent Windows.
- [Documentação da API](https://github.com/pedrostefanogv/DiscoveryRMM_API/tree/release/docs) — guias técnicos do servidor/API.
- [DiscoveryRMM_Site](https://github.com/pedrostefanogv/DiscoveryRMM_Site) — console web.

## Licença

Distribuído sob a licença [MIT](LICENSE). Dependências de terceiros mantêm suas próprias licenças.
