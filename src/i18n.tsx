import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { useHashLocation, type ActiveRoute, type DocSectionId } from './hooks/useHashRoute';

export type Language = 'pt-BR' | 'en-US';

type LanguageOption = {
  code: Language;
  label: string;
};

const DEFAULT_LANGUAGE: Language = 'pt-BR';
const STORAGE_KEY = 'discoveryrmm-language';
const LINUX_BOOTSTRAP_COMMAND = 'bash -c "$(curl -fsSL https://raw.githubusercontent.com/pedrostefanogv/DiscoveryRMM_API/dev/scripts/linux/bootstrap_install_discovery.sh)"';

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  { code: 'pt-BR', label: 'Português' },
  { code: 'en-US', label: 'English' },
];

const translations = {
  'pt-BR': {
    meta: {
      title: 'DiscoveryRMM — RMM open source para operações de TI',
      privacyTitle: 'Política de Privacidade (LGPD) — DiscoveryRMM',
      termsTitle: 'Termos de Uso — DiscoveryRMM',
      docsTitle: 'Documentação Completa — DiscoveryRMM',
      description:
        'DiscoveryRMM é uma plataforma RMM open source para operações de TI: inventário de endpoints, monitoramento, acesso remoto, proxy LAN, RDP/WebRDP, automação e chamados com SLA, com suporte assistido por IA.',
    },
    common: {
      skipToContent: 'Pular para o conteúdo principal',
      backToTop: 'Voltar ao topo',
      loadingDocs: 'Carregando documentação…',
    },
    navbar: {
      navAriaLabel: 'Principal',
      links: [
        { label: 'Interface', href: '#showcase' },
        { label: 'Agent', href: '#agent-experience' },
        { label: 'Suporte & IA', href: '#support-ai' },
        { label: 'Funcionalidades', href: '#features' },
        { label: 'Instalação', href: '#quickstart' },
        { label: 'GitHub', href: 'https://github.com/pedrostefanogv/DiscoveryRMM_API', external: true },
      ],
      docsLink: 'Documentação',
      cta: 'Comece Agora',
      openMenuLabel: 'Abrir menu de navegação',
      closeMenuLabel: 'Fechar menu de navegação',
      languageSwitcherLabel: 'Selecionar idioma',
      languageOptionLabel: 'Ativar idioma',
      switchToLightLabel: 'Alternar para tema claro',
      switchToDarkLabel: 'Alternar para tema escuro',
    },
    hero: {
      rotatingItems: ['Windows 10/11', 'Windows Server', 'estações', 'servidores'],
      badge: 'RMM + Service Desk com IA · Open Source',
      titlePrefix: 'Operação de TI e suporte',
      titleAccentPrimary: 'inteligente',
      titleMiddle: 'para seus',
      titleAccentSecondary: 'endpoints',
      subtitlePrefix: 'Do dia a dia do colaborador ao controle total do NOC: o DiscoveryRMM unifica monitoramento de',
      subtitleSuffix:
        ', chamados com triagem e copiloto de IA, acesso remoto nativo, loja corporativa self-service e notificações transparentes no Windows.',
      noticeAriaLabel: 'Aviso sobre o estado do projeto',
      noticeBadge: 'Pré-lançamento · Branch dev',
      noticeText:
        'No momento, apenas a versão da branch dev está disponível para testes antes do lançamento oficial. Os canais release, beta e lts serão liberados após a estabilização — utilize o ambiente dev apenas para homologação e avaliação.',
      primaryCta: 'Ver o Produto na Prática',
      agentCta: 'Conhecer o Agent',
      installCta: 'Instalar Agora',
      docsCta: 'Ler Documentação',
      previewTabsAriaLabel: 'Prévia interativa do produto',
      themeLightBadge: 'Tema Claro · Sincronizado',
      themeDarkBadge: 'Tema Escuro · Sincronizado',
      previewTabs: [
        {
          id: 'console-dashboard',
          label: 'Console Web · Dashboard',
          file: 'console-dashboard.png',
          alt: 'Dashboard operacional do Console Web DiscoveryRMM exibindo agentes online, chamados, SLA e conformidade de patches.',
          highlight: '142/148 agentes online · SLA e patches em tempo real',
        },
        {
          id: 'console-tickets-ai',
          label: 'Chamados & IA',
          file: 'console-tickets-ai.png',
          alt: 'Tela de Chamados do Console Web DiscoveryRMM com fila de atendimento, prioridades e métricas de SLA.',
          highlight: 'Triagem e respostas assistidas por IA + SLA',
        },
        {
          id: 'agent-chat',
          label: 'Discovery Agent · Chat IA',
          file: 'agent-chat.png',
          alt: 'Discovery Agent no Windows executando diagnóstico automático via Chat IA com ferramentas MCP.',
          highlight: 'IA resolveu 1º nível no endpoint em 1,8s',
        },
      ],
    },
    features: {
      label: 'Funcionalidades',
      titlePrefix: 'Uma plataforma',
      titleAccent: 'completa',
      titleSuffix: 'para sua operação',
      statusBadge: '🧪 Pré-estável',
      description:
        'Do inventário ao atendimento com IA, o DiscoveryRMM reúne 12+ módulos integrados: RMM, ITSM, automação, distribuição de software e observabilidade no mesmo servidor.',
      filterLabel: 'Filtrar módulos por área',
      filters: [
        { id: 'all', label: 'Todos (12)' },
        { id: 'security', label: 'Segurança & IAM' },
        { id: 'remote', label: 'Operação & Remoto' },
        { id: 'itsm', label: 'IA & ITSM' },
        { id: 'automation', label: 'Automação & Deploy' },
      ],
      docsCta: 'Ver configuração e integração entre módulos',
      items: [
        {
          title: 'Autenticação Robusta',
          description: 'JWT + API Keys + MFA com suporte a TOTP, FIDO2 e WebAuthn. Hashing Argon2 para senhas e rate limiting nos endpoints críticos.',
        },
        {
          title: 'Inventário Completo',
          description: 'Coleta automática de hardware, software e rede de cada endpoint (coletores nativos + osquery/PowerShell), com relatórios e auditoria de ativos.',
        },
        {
          title: 'Suporte com IA',
          description: 'IA como primeiro nível de atendimento via OpenRouter (ou Ollama local): triagem, sugestão de respostas com busca semântica e chat com ferramentas MCP, com guardrails e controle de custo por modelo.',
        },
        {
          title: 'Chamados & SLA',
          description: 'Filas, templates e campos customizados para tickets, calendários de SLA, escalonamento automático, macros, pesquisa de satisfação (CSAT) e notificações por e-mail, webhook e push no navegador.',
        },
        {
          title: 'Auto-Tickets',
          description: 'Motor automático de abertura de chamados baseado em eventos e thresholds. Dispare scripts e notificações sem intervenção manual.',
        },
        {
          title: 'Acesso Remoto',
          description: 'Suporte remoto nativo transportado por NATS: tela em tempo real (WebP/JPEG), RDP/WebRDP, terminal interativo (ConPTY), transferência binária de arquivos, processos, proxy LAN (HTTP/TCP), debug remoto e gravação de sessão.',
        },
        {
          title: 'Automação de Scripts & Apps',
          description: 'Execute PowerShell/CMD, pacotes customizados e instalações silenciosas de aplicativos sob demanda ou agendados, com biblioteca versionada, gatilhos e trilha de auditoria.',
        },
        {
          title: 'Distribuição P2P',
          description: 'Os agents distribuem arquivos e artefatos entre si (libp2p) para acelerar instalações, reduzir a carga no servidor e economizar banda.',
        },
        {
          title: 'App Store, Zero-Touch & Updates',
          description: 'Catálogo com Winget, Chocolatey e pacotes customizados, implantação Zero-Touch (Unattend/GPO), recovery pós-formatação via TPM 2.0/SMBIOS e self-update do agent.',
        },
        {
          title: 'Relatórios & Auditoria',
          description: 'Relatórios em XLSX, CSV e Markdown com agendamento, histórico de execuções, presets de filtro e auditoria de configuração.',
        },
        {
          title: 'Base de Conhecimento & MCP',
          description: 'Artigos versionados com busca semântica por embeddings (pgvector, habilitável) e execução de ferramentas MCP com políticas de permissão para a IA.',
        },
        {
          title: 'Multi-tenant & IAM',
          description: 'Modelo Client → Site → Agent, departamentos, grupos, papéis e permissões granulares, campos customizados e tokens de implantação por escopo.',
        },
      ],
      highlightsTitle: 'Provisionamento, Continuidade & Entrega de Software',
      highlights: [
        {
          badge: 'Zero-Touch',
          title: 'Implantação Zero-Touch (Unattend / GPO / Intune)',
          description: 'Provisione endpoints Windows sem intervenção manual com Deploy Tokens por Cliente/Site, configuração automática do serviço SYSTEM e registro imediato no console.',
        },
        {
          badge: 'Recovery',
          title: 'Recovery Automático Pós-Formatação',
          description: 'Ao reinstalar o Windows, a identidade de hardware (TPM 2.0 EK + SMBIOS UUID) reassocia o endpoint ao cadastro original, preservando histórico, políticas e reaplicando apps.',
        },
        {
          badge: 'App Automation',
          title: 'Automação de Apps & Self-Service',
          description: 'Orquestre instalações silenciosas, upgrades em lote (Winget, Chocolatey e pacotes customizados) e libere aplicativos aprovados na Loja do Agent sem exigir senha de administrador.',
        },
      ],
    },
    showcase: {
      label: 'Interface Real',
      titlePrefix: 'Conheça o',
      titleAccent: 'produto em operação',
      description:
        'Capturas reais do Console Web (React 19) e do Discovery Agent (Windows / Wails v3), sincronizadas automaticamente com o tema claro ou escuro do site.',
      filterAriaLabel: 'Filtrar capturas por componente',
      filters: [
        { id: 'all', label: 'Todos (11)' },
        { id: 'console', label: 'Console Web (5)' },
        { id: 'agent', label: 'Discovery Agent (6)' },
      ],
      themeLightLabel: 'Prints no Tema Claro (alternar)',
      themeDarkLabel: 'Prints no Tema Escuro (alternar)',
      tablistLabel: 'Capturas de tela do DiscoveryRMM',
      expandLabel: 'Ampliar imagem',
      closeLightboxLabel: 'Fechar visualização ampliada',
      lightboxLabel: 'Visualização ampliada da captura de tela',
      sourceBadges: {
        console: 'Console Web · React 19',
        agent: 'Windows Agent · Wails v3',
      },
      items: [
        {
          id: 'console-dashboard',
          tabLabel: 'Dashboard',
          title: 'Console Web — Dashboard Operacional',
          caption: 'Visão em tempo real da frota Windows: agentes online, chamados abertos, conformidade de patches e atualizações.',
          alt: 'Dashboard operacional do Console Web DiscoveryRMM com indicadores de agentes, chamados e conformidade de patches.',
          file: 'console-dashboard.png',
          sourceType: 'console',
        },
        {
          id: 'console-tickets-ai',
          tabLabel: 'Chamados & SLA',
          title: 'Console Web — Fila de Chamados & SLA',
          caption: 'Gestão completa de tickets com métricas de FRT, alertas de SLA, visões salvas, filtros por time e assistência de IA.',
          alt: 'Tela de Chamados do Console Web DiscoveryRMM exibindo métricas de SLA, filtros salvos e tabela de tickets.',
          file: 'console-tickets-ai.png',
          sourceType: 'console',
        },
        {
          id: 'console-agents',
          tabLabel: 'Frota de Agentes',
          title: 'Console Web — Gestão de Agentes',
          caption: 'Lista de equipamentos Windows monitorados com status online em tempo real, cliente, site, usuário logado e acesso rápido.',
          alt: 'Tela de Agentes do Console Web DiscoveryRMM exibindo cartões de endpoints Windows online.',
          file: 'console-agents.png',
          sourceType: 'console',
        },
        {
          id: 'console-modules',
          tabLabel: 'Automação',
          title: 'Console Web — Navegação & Automação',
          caption: 'Estrutura modular completa com Scripts reutilizáveis, Tarefas agendadas, Operações em lote, Auditoria e Labels Automáticas.',
          alt: 'Painel de Automação do Console Web DiscoveryRMM exibindo menu lateral de módulos e cartões de Scripts, Tarefas, Operações e Auditoria.',
          file: 'console-modules.png',
          sourceType: 'console',
        },
        {
          id: 'console-login',
          tabLabel: 'Login & MFA',
          title: 'Console Web — Autenticação Segura',
          caption: 'Fluxo de login com suporte a MFA (TOTP, FIDO2 e WebAuthn), primeiro acesso guiado e seleção de tema claro/escuro.',
          alt: 'Tela de autenticação do Console Web DiscoveryRMM com campos de login, senha e orientações de MFA.',
          file: 'console-login.png',
          sourceType: 'console',
        },
        {
          id: 'agent-chat',
          tabLabel: 'Agent Chat IA',
          title: 'Discovery Agent — Chat IA em Modo Normal',
          caption: 'Atendimento de 1º nível no endpoint em modo normal: o colaborador descreve o problema e a IA executa ferramentas MCP (métricas, impressoras, spooler) com explicação clara.',
          alt: 'Interface do Discovery Agent em modo normal exibindo conversa simulada no Chat IA com diagnóstico MCP concluído.',
          file: 'agent-chat.png',
          sourceType: 'agent',
        },
        {
          id: 'agent-store',
          tabLabel: 'Loja de Apps',
          title: 'Discovery Agent — Loja Corporativa Self-Service',
          caption: 'Catálogo de aplicativos aprovados pela TI (Winget, Chocolatey e pacotes customizados) para instalação e atualização com um clique sem privilégios administrativos.',
          alt: 'Interface do Discovery Agent exibindo a Loja com seis aplicativos corporativos simulados.',
          file: 'agent-store.png',
          sourceType: 'agent',
        },
        {
          id: 'agent-tickets',
          tabLabel: 'Agent Chamados',
          title: 'Discovery Agent — Chamados do Equipamento',
          caption: 'Lista de chamados vinculados ao endpoint com filtros, prioridade, SLA, avaliação por estrelas e histórico de reassociação Zero-Touch.',
          alt: 'Interface do Discovery Agent em modo normal exibindo a tela de Suporte com chamados simulados.',
          file: 'agent-tickets.png',
          sourceType: 'agent',
        },
        {
          id: 'agent-support-chat',
          tabLabel: 'Chat com Suporte',
          title: 'Discovery Agent — Atendimento ao Vivo',
          caption: 'Conversa direta em tempo real entre o colaborador e o técnico do NOC vinculada ao chamado, com suporte a anexos e captura de tela.',
          alt: 'Interface do Discovery Agent exibindo a aba Atendimento ao vivo com conversa simulada entre usuário e técnico.',
          file: 'agent-support-chat.png',
          sourceType: 'agent',
        },
        {
          id: 'agent-consent-prompts',
          tabLabel: 'Avisos & Consentimento',
          title: 'Discovery Agent — Atualizações, Chat & Acesso Remoto',
          caption: 'Notificações interativas na tela do colaborador antes de atualizar/reinstalar apps, abrir chat ao vivo ou iniciar acesso remoto.',
          alt: 'Simulação de tela Windows exibindo os avisos de atualização de app, pedido de chat do suporte e solicitação de conexão remota do Discovery Agent.',
          file: 'agent-consent-prompts.png',
          sourceType: 'agent',
        },
        {
          id: 'agent-remote-banner',
          tabLabel: 'Banner Remoto Ativo',
          title: 'Discovery Agent — Banner de Sessão Remota',
          caption: 'Cartão flutuante informativo e click-through no topo da tela durante toda a sessão remota (excluído da captura do técnico), exibindo o operador e o tempo ativo sem interceptar cliques; o encerramento pelo usuário fica no ícone da bandeja do sistema.',
          alt: 'Área de trabalho Windows 11 exibindo no topo o banner flutuante informativo de sessão remota em andamento do Discovery Agent.',
          file: 'agent-remote-banner.png',
          sourceType: 'agent',
        },
      ],
    },
    agentExperience: {
      label: 'Discovery Agent no Dia a Dia',
      titlePrefix: 'Um agente que ajuda o',
      titleAccent: 'colaborador e a TI',
      description:
        'Longe de ser apenas um serviço oculto, o Discovery Agent oferece loja corporativa, chat com IA, abertura de chamados e notificações transparentes no Windows.',
      simulatorBadge: 'Simulador Interativo',
      simulatorTitle: 'Veja como o Agent notifica o usuário no Windows',
      simulatorTabsLabel: 'Cenários de notificação do Discovery Agent',
      pauseLabel: 'Pausar troca automática',
      resumeLabel: 'Retomar troca automática',
      nextLabel: 'Próxima notificação',
      countdownPrefix: 'Execução automática em',
      capabilities: [
        {
          title: 'Loja Corporativa Self-Service',
          description: 'O colaborador instala e atualiza softwares aprovados (Winget, Chocolatey ou pacotes internos) com 1 clique, sem precisar de senha de administrador.',
        },
        {
          title: 'Chat IA com Diagnóstico MCP',
          description: 'Antes de abrir chamado, o usuário conversa com a IA no próprio Agent, que verifica CPU, impressoras, serviços e aplica correções seguras.',
        },
        {
          title: 'Avisos de Atualização & Reinstalação',
          description: 'Antes de fechar ou reinstalar um aplicativo em segundo plano, o Agent exibe um cartão claro com opção de adiar ou atualizar na hora.',
        },
        {
          title: 'Consentimento & Banner Remoto',
          description: 'Pedidos de chat e acesso remoto exigem aprovação explícita (quando configurado) e exibem um banner transparente durante toda a sessão.',
        },
      ],
      scenarios: [
        {
          id: 'app-update',
          chipLabel: 'Atualização de App',
          tone: 'update' as const,
          sourceTag: 'Discovery Agent · Atualização Programada',
          title: 'Google Chrome Enterprise será atualizado (v132 → v133)',
          message: 'Uma atualização de segurança homologada pela TI está pronta. O navegador será fechado e reinstalado automaticamente ao fim da contagem.',
          details: [
            { label: 'Aplicativo', value: 'Google Chrome Enterprise' },
            { label: 'Ação', value: 'Atualizar & Reinstalar' },
            { label: 'Política', value: 'Permite adiar 15 min' },
          ],
          hasCountdown: true,
          initialCountdown: 45,
          primaryAction: 'Atualizar Agora',
          primaryFeedback: '✓ Atualização iniciada em segundo plano — o usuário receberá aviso quando concluir.',
          secondaryAction: 'Adiar 15 min',
          secondaryFeedback: '✓ Atualização adiada por 15 minutos — o Agent reagendou automaticamente.',
          previewFile: 'agent-consent-prompts.png',
          previewAlt: 'Avisos interativos do Discovery Agent no Windows para atualização de aplicativos, chat e acesso remoto.',
        },
        {
          id: 'app-reinstall',
          chipLabel: 'Reinstalação de App',
          tone: 'update' as const,
          sourceTag: 'Discovery Agent · Reparo & Reinstalação',
          title: 'FortiClient VPN será reinstalado pela política de TI',
          message: 'Detectamos falha na integridade do cliente VPN. O Agent vai reinstalar o pacote corporativo v7.4.1 preservando seus perfis de conexão.',
          details: [
            { label: 'Pacote', value: 'FortiClient VPN v7.4.1' },
            { label: 'Origem', value: 'Distribuição P2P + Loja' },
            { label: 'Impacto', value: 'Reconecta em ~20s' },
          ],
          hasCountdown: true,
          initialCountdown: 30,
          primaryAction: 'Reinstalar Agora',
          primaryFeedback: '✓ Reinstalação iniciada — perfis corporativos preservados e log enviado ao chamado #TK-2048.',
          secondaryAction: 'Adiar 15 min',
          secondaryFeedback: '✓ Reinstalação adiada — será executada na próxima janela livre.',
          previewFile: 'agent-store.png',
          previewAlt: 'Loja Corporativa do Discovery Agent exibindo pacotes gerenciados e atualizações.',
        },
        {
          id: 'chat-invite',
          chipLabel: 'Pedido de Chat',
          tone: 'chat' as const,
          sourceTag: 'Discovery Agent · Atendimento ao Vivo',
          title: 'Suporte Técnico quer iniciar um chat com você',
          message: 'O analista Lucas Mendes (NOC) solicitou abrir uma conversa ao vivo vinculada ao chamado #TK-2048 sobre a VPN corporativa.',
          details: [
            { label: 'Analista', value: 'Lucas Mendes (NOC)' },
            { label: 'Chamado', value: '#TK-2048' },
            { label: 'Registro', value: 'Salvo no histórico' },
          ],
          hasCountdown: true,
          initialCountdown: 35,
          primaryAction: 'Aceitar Chat',
          primaryFeedback: '✓ Janela de atendimento ao vivo aberta no Agent com histórico sincronizado ao chamado.',
          secondaryAction: 'Agora não',
          secondaryFeedback: '✓ Convite recusado — o técnico foi notificado para tentar outro horário.',
          previewFile: 'agent-support-chat.png',
          previewAlt: 'Janela de Atendimento ao Vivo no Discovery Agent.',
        },
        {
          id: 'remote-consent',
          chipLabel: 'Acesso Remoto',
          tone: 'remote' as const,
          sourceTag: 'Discovery Agent · Consentimento Remoto',
          title: 'Solicitação de Acesso Remoto ao seu computador',
          message: 'Lucas Mendes (NOC) solicita acesso remoto (Tela + Teclado e Mouse). Nenhuma imagem ou comando é liberado sem a sua aprovação.',
          details: [
            { label: 'Permissão', value: 'Tela + Teclado/Mouse' },
            { label: 'Motivo', value: 'Ajuste VPN (#TK-2048)' },
            { label: 'Transparência', value: 'Banner visível no topo' },
          ],
          hasCountdown: true,
          initialCountdown: 29,
          primaryAction: 'Permitir Acesso',
          primaryFeedback: '✓ Sessão remota autorizada — banner flutuante exibido no topo da tela durante todo o atendimento.',
          secondaryAction: 'Recusar',
          secondaryFeedback: '✓ Acesso negado — nenhuma captura de tela foi iniciada.',
          previewFile: 'agent-remote-banner.png',
          previewAlt: 'Área de trabalho Windows com o banner flutuante de sessão remota ativa do Discovery Agent.',
        },
        {
          id: 'store-done',
          chipLabel: 'App Instalado',
          tone: 'update' as const,
          sourceTag: 'Discovery Agent · Loja Corporativa',
          title: 'Power BI Desktop instalado com sucesso!',
          message: 'O aplicativo solicitado na Loja Corporativa foi instalado silenciosamente via Winget e já está disponível no Menu Iniciar.',
          details: [
            { label: 'Aplicativo', value: 'Power BI Desktop' },
            { label: 'Fonte', value: 'Winget Homologado' },
            { label: 'Privilégios', value: 'Sem senha de admin' },
          ],
          hasCountdown: false,
          initialCountdown: 0,
          primaryAction: 'Abrir Loja do Agent',
          primaryFeedback: '✓ Catálogo atualizado — 6 aplicativos corporativos disponíveis para o usuário.',
          secondaryAction: '',
          secondaryFeedback: '',
          previewFile: 'agent-store.png',
          previewAlt: 'Loja Corporativa Self-Service do Discovery Agent.',
        },
      ],
    },
    supportAi: {
      label: 'Chamados & Suporte com IA',
      titlePrefix: 'Menos chamados repetitivos,',
      titleAccent: 'resoluções muito mais rápidas',
      description:
        'A inteligência artificial atua nas duas pontas: resolve dúvidas e falhas comuns direto no computador do colaborador e entrega contexto completo ao técnico no Console Web.',
      perspectiveLabel: 'Alternar visão do suporte',
      stages: [
        {
          step: '01',
          badge: 'No Endpoint (Agent)',
          title: 'Auto-atendimento com IA & MCP',
          description: 'O colaborador descreve o problema no Chat IA do Agent. Com ferramentas MCP autorizadas, a IA checa CPU, rede, impressoras e spooler antes mesmo de abrir um ticket.',
        },
        {
          step: '02',
          badge: 'Triagem & SLA',
          title: 'Copiloto no Console Web',
          description: 'Quando o caso precisa de um humano, o chamado já chega classificado com inventário da máquina, busca semântica na Base de Conhecimento (pgvector) e rascunho de resposta.',
        },
        {
          step: '03',
          badge: 'Resolução & CSAT',
          title: 'Chat ao Vivo, Remoto & Automação',
          description: 'O técnico inicia chat ao vivo ou acesso remoto com 1 clique, dispara scripts ou atualizações de software e encerra o chamado com pesquisa de satisfação (CSAT).',
        },
      ],
      perspectives: {
        employee: {
          tabLabel: 'Visão do Colaborador (Agent)',
          badge: 'Discovery Agent · 1º Nível',
          title: 'Diagnóstico instantâneo sem esperar fila',
          description: 'Em vez de abrir um chamado e aguardar atendimento para problemas simples, o colaborador resolve em segundos pelo Chat IA ou acompanha seus tickets direto no Agent.',
          highlights: [
            'Executa ferramentas MCP seguras (métricas, impressoras, reinício de spooler)',
            'Sugere artigos da Base de Conhecimento em linguagem simples',
            'Abre chamado já com anexos, print anotado e contexto do equipamento',
          ],
          file: 'agent-chat.png',
          alt: 'Discovery Agent exibindo atendimento de 1º nível no Chat IA com ferramentas MCP.',
        },
        technician: {
          tabLabel: 'Visão do Técnico (Console Web)',
          badge: 'Console Web · Service Desk',
          title: 'Fila organizada, SLA visível e ação em 1 clique',
          description: 'No Console Web, a equipe de TI acompanha SLA em tempo real, usa macros e templates, recebe sugestões da IA e age diretamente no endpoint vinculado ao chamado.',
          highlights: [
            'Métricas de abertos, SLA em alerta, FRT e visões salvas por time',
            'Auto-Tickets abertos automaticamente por sensores e thresholds',
            'Disparo direto de Chat ao Vivo, Acesso Remoto ou atualização de app',
          ],
          file: 'console-tickets-ai.png',
          alt: 'Console Web DiscoveryRMM exibindo a fila de Chamados, SLA e filtros salvos.',
        },
      },
    },
    agentToast: {
      regionLabel: 'Simulação de notificações do Discovery Agent',
      closeLabel: 'Fechar notificação simulada',
      countdownLabel: 'Tempo restante:',
      hintLabel: 'Simulação · Esc fecha',
      actionLabel: 'Simulador completo',
      pauseLabel: 'Pausar avisos',
      items: [
        {
          tone: 'chat' as const,
          subtitle: 'Discovery Agent · Atendimento ao Vivo',
          title: 'Suporte Técnico quer iniciar um chat',
          body: 'Lucas Mendes (NOC) solicitou abrir uma janela de atendimento ao vivo referente ao chamado #TK-2048.',
          processLine: '',
          countdownSeconds: 35,
          primaryAction: 'Aceitar Chat',
          primaryFeedback: '✓ Chat ao vivo aberto com Lucas Mendes (NOC) — Chamado #TK-2048.',
          secondaryAction: 'Agora não',
          secondaryFeedback: 'Convite recusado — o técnico foi notificado.',
        },
        {
          tone: 'remote' as const,
          subtitle: 'Discovery Agent · Consentimento Remoto',
          title: 'Solicitação de Acesso Remoto',
          body: 'Lucas Mendes (NOC) solicita acesso (Tela + Teclado e Mouse). Se não responder, o acesso será negado automaticamente.',
          processLine: '',
          countdownSeconds: 29,
          primaryAction: 'Permitir Acesso',
          primaryFeedback: '✓ Acesso remoto autorizado — banner flutuante exibido no topo da tela.',
          secondaryAction: 'Recusar',
          secondaryFeedback: 'Acesso remoto negado — nenhuma captura foi iniciada.',
        },
        {
          tone: 'update' as const,
          subtitle: 'Discovery Agent · Atualização Programada',
          title: 'Google Chrome será atualizado',
          body: 'Nova versão homologada (v133.0) pronta. O navegador em execução será fechado e reinstalado automaticamente.',
          processLine: 'chrome.exe — Google Chrome Enterprise',
          countdownSeconds: 45,
          primaryAction: 'Atualizar Agora',
          primaryFeedback: '✓ Atualização iniciada em segundo plano.',
          secondaryAction: 'Adiar 15 min',
          secondaryFeedback: '✓ Atualização adiada por 15 minutos.',
        },
        {
          tone: 'update' as const,
          subtitle: 'Discovery Agent · Reparo Automático',
          title: 'FortiClient VPN será reinstalado',
          body: 'A política de TI agendou a reinstalação do pacote v7.4.1 preservando seus perfis corporativos.',
          processLine: 'FortiClient.exe — FortiClient VPN',
          countdownSeconds: 30,
          primaryAction: 'Reinstalar Agora',
          primaryFeedback: '✓ Reinstalação iniciada com perfis preservados.',
          secondaryAction: 'Adiar 15 min',
          secondaryFeedback: '✓ Reinstalação adiada para a próxima janela livre.',
        },
      ],
    },
    architecture: {
      label: 'Arquitetura',
      titlePrefix: 'Quatro camadas,',
      titleAccent: 'domínio total',
      description:
        'O DiscoveryRMM separa claramente agent, servidor, console web e infraestrutura, garantindo escalabilidade horizontal e segurança em cada camada.',
      components: [
        {
          name: 'Discovery Agent',
          description: 'Agente leve instalado nos endpoints Windows. Coleta inventário de hardware/software (coletores nativos + osquery/PowerShell), executa scripts remotamente, participa da malha P2P e mantém heartbeat com o servidor via NATS (com fallback REST/SSE). Auto-update integrado.',
          tech: ['Go 1.26', 'Wails v3', 'NATS', 'libp2p'],
        },
        {
          name: 'DiscoveryRMM Server',
          description: 'Backend em .NET 10 / ASP.NET Core. Expõe API REST versionada documentada via Scalar, SSE para streams HTTP em tempo real, NATS/JetStream para mensageria e jobs agendados (Quartz.NET), chat com IA (OpenAI/Ollama + pgvector) e motor de auto-tickets.',
          tech: ['.NET 10', 'ASP.NET Core', 'NATS/JetStream', 'REST + SSE'],
        },
        {
          name: 'Console Web',
          description: 'SPA administrativa e operacional em React 19 para dashboards, inventário, tickets, automação, relatórios e sessões remotas (tela, ConPTY, arquivos, proxy LAN e RDP/WebRDP). Consome a API REST e o realtime via NATS over WebSocket e SSE, com fallback offline para leitura.',
          tech: ['React 19', 'TypeScript 7', 'Vite 8', 'Tailwind 4'],
        },
        {
          name: 'Infraestrutura',
          description: 'PostgreSQL 15+ com pgvector para embeddings de IA e NATS 2.x com JetStream para mensageria assíncrona. Redis para cache, storage local, MinIO ou S3-compatible e OpenTelemetry opcional para observabilidade.',
          tech: ['PostgreSQL', 'Redis', 'NATS', 'MinIO/S3'],
        },
      ],
      stackTitle: 'Stack Tecnológica',
      stackGroups: [
        {
          title: 'Agente Windows',
          items: [
            { label: 'Go 1.26', layer: 'Runtime' },
            { label: 'Wails v3', layer: 'UI desktop' },
            { label: 'Win32 / osquery', layer: 'Inventário' },
            { label: 'libp2p', layer: 'Malha P2P' },
            { label: 'modernc SQLite', layer: 'Cache local' },
          ],
        },
        {
          title: 'Servidor',
          items: [
            { label: '.NET 10', layer: 'Runtime' },
            { label: 'ASP.NET Core', layer: 'API REST v1' },
            { label: 'MediatR', layer: 'CQRS' },
            { label: 'FluentValidation', layer: 'Validação' },
            { label: 'SSE + REST', layer: 'Streaming HTTP' },
            { label: 'NATS.NET + JetStream', layer: 'Mensageria' },
            { label: 'Quartz.NET', layer: 'Jobs agendados' },
            { label: 'Scalar', layer: 'Docs de API' },
            { label: 'Argon2 + FIDO2', layer: 'Autenticação' },
          ],
        },
        {
          title: 'Console Web',
          items: [
            { label: 'React 19', layer: 'Interface' },
            { label: 'TypeScript 7', layer: 'Tipagem' },
            { label: 'Vite 8', layer: 'Build' },
            { label: 'Tailwind 4', layer: 'Estilo' },
            { label: 'TanStack Query', layer: 'Dados' },
            { label: 'xterm.js', layer: 'Terminal' },
            { label: 'PWA + Web Push', layer: 'App instalável' },
          ],
        },
        {
          title: 'Dados, IA e Infraestrutura',
          items: [
            { label: 'PostgreSQL 15+', layer: 'Banco de dados' },
            { label: 'pgvector', layer: 'Embeddings' },
            { label: 'Redis', layer: 'Cache' },
            { label: 'FluentMigrator', layer: 'Migrações' },
            { label: 'EF Core 10', layer: 'ORM' },
            { label: 'OpenRouter / OpenAI-compat.', layer: 'IA' },
            { label: 'MinIO / S3', layer: 'Storage' },
            { label: 'OpenTelemetry', layer: 'Observabilidade (opcional)' },
          ],
        },
      ],
      channelsTitle: 'Canais de Release',
      channels: [
        { name: 'Dev', branch: 'dev', description: 'Disponível para testes' },
        { name: 'Beta', branch: 'beta', description: 'Em breve' },
        { name: 'Estável', branch: 'release', description: 'Em breve' },
        { name: 'LTS', branch: 'lts', description: 'Em breve' },
      ],
    },
    quickstart: {
      label: 'Instalação',
      titlePrefix: 'Do clone ao primeiro',
      titleAccent: 'deploy',
      titleSuffix: 'em minutos',
      description:
        'No momento, apenas a branch dev está utilizável para testes pré-lançamento. O bootstrap abaixo baixa o instalador da branch dev para homologação em Ubuntu/Debian; as atualizações de servidor são sempre manuais.',
      bootstrapTitle: 'Linux One-Liner (Branch dev)',
      bootstrapDescription:
        'Instalação para testes e avaliação em um único comando em Ubuntu/Debian usando a branch dev. O script clona o repositório, instala dependências e provisiona os serviços automaticamente.',
      terminalLabel: 'Linux · Bash',
      command: LINUX_BOOTSTRAP_COMMAND,
      copyLabel: 'Copiar comando',
      copiedLabel: 'Copiado',
      copyErrorLabel: 'Falha ao copiar',
      copyAriaLabel: 'Copiar comando completo de bootstrap Linux',
      channelsLabel: 'Canais e atualização:',
      channelSelectedHint: 'Clique em um canal para atualizar o comando acima:',
      channels: [
        'DISCOVERY_RELEASE_CHANNEL=dev',
        '--branch dev',
        'DISCOVERY_RELEASE_CHANNEL=beta',
        'DISCOVERY_RELEASE_CHANNEL=lts',
        'install_discovery_server.sh --mode update',
      ],
      docsInstallLink: 'Guia completo de instalação do servidor',
      docsRequirementsLink: 'Requisitos e matriz de portas',
      prerequisitesTitle: 'Pré-requisitos',
      prerequisites: [
        { name: 'Ubuntu / Debian', icon: '🐧', extra: 'x64 ou arm64' },
        { name: 'Acesso root ou sudo', icon: '🔐', extra: 'instala serviços' },
        { name: '.NET 10 SDK', icon: '⚡', extra: 'instalado pelo bootstrap' },
        { name: 'PostgreSQL 15+', icon: '🐘', extra: 'com pgvector' },
        { name: 'NATS Server 2.x', icon: '📡', extra: 'com JetStream' },
        { name: 'Redis', icon: '⚙️', extra: 'cache, opcional' },
      ],
    },
    howItWorks: {
      label: 'Fluxo de Trabalho',
      titlePrefix: 'Simples, rápido e',
      titleAccent: 'poderoso',
      description: 'Em apenas quatro passos, sua infraestrutura estará totalmente monitorada e sob controle, com IA integrada.',
      steps: [
        {
          step: '01',
          title: 'Deploy do Agent',
          description: 'Instale o agente .exe nos endpoints Windows em segundos. Compatível com Windows 10/11 e Windows Server. Autenticação mútua com o servidor via JWT + API Key.',
        },
        {
          step: '02',
          title: 'Conexão Segura via NATS',
          description: 'O agent estabelece conexão com o servidor via NATS 2.x com JetStream. Fallback automático via HTTPS REST/SSE. Autenticação com auth callout e credenciais dedicadas.',
        },
        {
          step: '03',
          title: 'Coleta & Monitoramento',
          description: 'Inventário completo de hardware (CPU, RAM, disco, rede), software instalado e métricas de sistema são coletados e enviados em tempo real, alimentando os dashboards do console web.',
        },
        {
          step: '04',
          title: 'Ação & Automação',
          description: 'Execute scripts PowerShell/CMD e pacotes remotamente, abra sessões de acesso remoto (tela, terminal, proxy LAN ou RDP/WebRDP) e deixe o motor de auto-tickets e a IA cuidarem da triagem inicial.',
        },
      ],
    },
    stats: {
      items: [
        { value: '12+', label: 'Módulos Integrados', icon: '📦' },
        { value: '4', label: 'Canais de Release', icon: '🔄' },
        { value: '100%', label: 'Open Source (MIT)', icon: '🔓' },
        { value: '.NET 10', label: 'Runtime do Servidor', icon: '⚡' },
      ],
    },
    cta: {
      title: 'Pronto para testar o DiscoveryRMM?',
      description:
        'O DiscoveryRMM é open source e, no momento, a versão da branch dev está disponível para quem quiser testar antes do lançamento oficial. Explore o repositório, contribua ou suba seu ambiente de avaliação.',
      primaryButton: 'Ver no GitHub',
      secondaryButton: 'Guia de Instalação',
      docsButton: 'Documentação Completa',
      links: ['Servidor (API)', 'Discovery Agent', 'Documentação'],
    },
    footer: {
      tagline:
        'Plataforma open source de Remote Monitoring & Management. .NET 10 · PostgreSQL · NATS · Redis · IA integrada.',
      projectTitle: 'Projeto',
      projectLinks: ['Servidor (API)', 'Agent Windows', 'Configuração'],
      docsLink: 'Portal de Documentação',
      resourcesTitle: 'Recursos',
      resourcesLinks: ['Funcionalidades', 'Interface', 'Arquitetura', 'Instalação', 'Fluxo de Trabalho'],
      channelsTitle: 'Canais',
      channels: {
        dev: 'dev · Disponível para testes',
        beta: 'beta · Em breve',
        release: 'release · Em breve',
        lts: 'lts · Em breve',
      },
      copyright: 'Open source sob licença MIT.',
      legalNavLabel: 'Documentos legais',
      privacyLink: 'Política de Privacidade (LGPD)',
      termsLink: 'Termos de Uso',
      authorPrefix: 'Desenvolvido por',
    },
    legal: {
      backToHome: 'Voltar à página inicial',
      lastUpdatedLabel: 'Última atualização:',
      lastUpdatedDate: 'Novembro de 2026',
      privacy: {
        badge: 'LGPD · Privacidade',
        title: 'Política de Privacidade e LGPD',
        lead: 'Esta política descreve como este site estático trata informações e esclarece as responsabilidades sobre dados pessoais em instâncias self-hosted do ecossistema DiscoveryRMM conforme a Lei Geral de Proteção de Dados (Lei nº 13.709/2018 — LGPD).',
        sections: [
          {
            heading: '1. Escopo desta página institucional',
            paragraphs: [
              'Este endereço (pedrostefanogv.github.io/DiscoveryRMM/) é uma landing page estática e informativa de código aberto. Ela não opera servidores de aplicação, não cria contas de usuário, não possui formulários e não coleta dados de instâncias self-hosted. As únicas ferramentas de medição deste site são o Google Tag Manager e a ferramenta de análise descritos na seção 2.',
            ],
          },
          {
            heading: '2. Dados tratados durante a navegação neste site',
            paragraphs: [
              'Este site utiliza o Google Tag Manager (googletagmanager.com), serviço do Google que carrega e gerencia as tags de medição do site a partir do container GTM-T8PF2DQF. O Tag Manager em si não cria perfis de navegação: ele apenas entrega ao navegador as tags configuradas no painel do Google. Ao carregar o container, o navegador busca o script nos servidores do Google, o que expõe dados técnicos padrão da requisição (como endereço IP e User-Agent) e permite que as tags publicadas no container enviem dados de navegação ao Google, conforme a Política de Privacidade da empresa (policies.google.com/privacy).',
              'Este site utiliza o Microsoft Clarity (clarity.ms), ferramenta de análise de uso da Microsoft, para entender como os visitantes percorrem a página por meio de mapas de calor e gravações de sessão. O Clarity registra interações (cliques, rolagem e movimento do mouse) e dados técnicos do navegador e do dispositivo, como endereço IP, tipo de navegador, sistema operacional e resolução de tela. Como esta página não tem formulários nem login, não há dados digitados pelo visitante a capturar.',
              'O Clarity grava cookies próprios do domínio do site (_clck, com validade de cerca de um ano, e _clsk, de cerca de um dia) para identificar a sessão e agregar cliques, e pode ler cookies do Microsoft Advertising (_uetvid e _uetmsclkid) quando já existirem no navegador. Não vendemos dados nem veiculamos anúncios neste site.',
              'A base legal desse tratamento é o legítimo interesse (LGPD, Art. 7º, IX) na melhoria do conteúdo e da experiência de navegação do projeto, de forma agregada e sem finalidade publicitária. Os dados são processados pela Microsoft conforme a Declaração de Privacidade da empresa (privacy.microsoft.com/privacystatement) e os prazos de retenção por ela definidos.',
              'Para se opor a essa medição, você pode bloquear os domínios clarity.ms e googletagmanager.com com extensões de bloqueio de conteúdo, filtros de rede/DNS ou bloqueio de cookies de terceiros no navegador — a página continua funcionando normalmente sem os scripts.',
              'Armazenamos também, apenas no seu navegador, a preferência de idioma da interface (chave "discoveryrmm-language") e a preferência de tema (chave "discoveryrmm-color-scheme"), para preservar suas escolhas entre visitas.',
              'A hospedagem estática no GitHub Pages e o carregamento de fontes via Google Fonts podem gerar logs técnicos padrão de acesso (como endereço IP e User-Agent) diretamente junto aos respectivos provedores de infraestrutura.',
            ],
          },
          {
            heading: '3. Instâncias Self-Hosted e Controlador de Dados (LGPD Art. 5º, VI)',
            paragraphs: [
              'Quando uma organização implanta o servidor DiscoveryRMM_API, o Console Web e o Discovery Agent em sua própria infraestrutura, essa organização atua como Controladora dos dados pessoais e operacionais tratados.',
              'Os mantenedores do projeto DiscoveryRMM não recebem telemetria, inventário, credenciais ou gravações de sessões remotas de instâncias de terceiros. Em ambientes self-hosted, o sistema pode tratar dados de endpoints (hostname, endereço IP, inventário de hardware e software, logs, sessões de usuário, suporte remoto e prompts opcionais enviados a provedores de IA configurados como OpenRouter, OpenAI ou Ollama).',
            ],
          },
          {
            heading: '4. Direitos dos Titulares e Contato (LGPD Art. 18)',
            paragraphs: [
              'Solicitações de acesso, correção, anonimização ou eliminação de dados tratados em uma instância self-hosted — incluindo registros de auditoria e gravações de suporte remoto — devem ser direcionadas diretamente ao administrador/Controlador da respectiva organização.',
              'Dúvidas sobre este site institucional ou sobre o código-fonte do projeto podem ser encaminhadas pelos repositórios oficiais no GitHub (@pedrostefanogv).',
            ],
          },
        ],
      },
      terms: {
        badge: 'Licença & Uso',
        title: 'Termos de Uso',
        lead: 'Ao acessar este site ou utilizar os componentes open source do ecossistema DiscoveryRMM, você concorda com as condições de licenciamento, uso autorizado e limitações descritas abaixo.',
        sections: [
          {
            heading: '1. Licença Open Source (MIT)',
            paragraphs: [
              'O DiscoveryRMM e esta landing page são distribuídos sob a licença MIT. O software é fornecido "NO ESTADO EM QUE SE ENCONTRA" ("AS IS"), sem garantias expressas ou implícitas de comercialização, adequação a um propósito específico ou não violação.',
            ],
          },
          {
            heading: '2. Uso Autorizado e Responsabilidade Operacional',
            paragraphs: [
              'Recursos de gerenciamento remoto — incluindo execução de scripts PowerShell/CMD, acesso remoto de tela, RDP/WebRDP, transferência de arquivos e proxy LAN (HTTP/TCP) — só devem ser utilizados em dispositivos, redes e ambientes para os quais você possua autorização expressa.',
              'O operador da instância é integralmente responsável pela segurança de credenciais, chaves NATS, certificados TLS, políticas de consentimento remoto e conformidade legal aplicável.',
            ],
          },
          {
            heading: '3. Estado Pré-Estável e Recursos com IA',
            paragraphs: [
              'O ecossistema encontra-se em desenvolvimento ativo. Valide atualizações em ambiente de homologação (branch dev/beta) antes de implantar em produção.',
              'Ao habilitar provedores externos de IA (como OpenRouter ou APIs compatíveis com OpenAI), revise os termos, políticas de retenção e custos do provedor escolhido antes de enviar dados operacionais.',
            ],
          },
          {
            heading: '4. Links e Serviços de Terceiros',
            paragraphs: [
              'Este site contém links para repositórios no GitHub, documentação técnica e catálogos externos (como Chocolatey e Winget). Não nos responsabilizamos pelo conteúdo ou disponibilidade de serviços mantidos por terceiros.',
            ],
          },
        ],
      },
    },
  },
  'en-US': {
    meta: {
      title: 'DiscoveryRMM — Open source RMM for IT operations',
      privacyTitle: 'Privacy Policy (LGPD) — DiscoveryRMM',
      termsTitle: 'Terms of Use — DiscoveryRMM',
      docsTitle: 'Complete Documentation — DiscoveryRMM',
      description:
        'DiscoveryRMM is an open source RMM platform for IT operations: endpoint inventory, monitoring, remote access, LAN proxy, RDP/WebRDP, automation, and SLA-driven ticketing with AI-assisted support.',
    },
    common: {
      skipToContent: 'Skip to main content',
      backToTop: 'Back to top',
      loadingDocs: 'Loading documentation…',
    },
    navbar: {
      navAriaLabel: 'Primary',
      links: [
        { label: 'Showcase', href: '#showcase' },
        { label: 'Agent', href: '#agent-experience' },
        { label: 'Support & AI', href: '#support-ai' },
        { label: 'Features', href: '#features' },
        { label: 'Install', href: '#quickstart' },
        { label: 'GitHub', href: 'https://github.com/pedrostefanogv/DiscoveryRMM_API', external: true },
      ],
      docsLink: 'Docs',
      cta: 'Get Started',
      openMenuLabel: 'Open navigation menu',
      closeMenuLabel: 'Close navigation menu',
      languageSwitcherLabel: 'Select language',
      languageOptionLabel: 'Switch language to',
      switchToLightLabel: 'Switch to light theme',
      switchToDarkLabel: 'Switch to dark theme',
    },
    hero: {
      rotatingItems: ['Windows 10/11', 'Windows Server', 'workstations', 'servers'],
      badge: 'Open Source RMM + AI Service Desk',
      titlePrefix: 'Smart IT operations and',
      titleAccentPrimary: 'AI support',
      titleMiddle: 'for your',
      titleAccentSecondary: 'endpoints',
      subtitlePrefix: 'From daily employee assistance to full NOC visibility: DiscoveryRMM unifies monitoring for',
      subtitleSuffix:
        ', AI-triaged ticketing, native remote access, a self-service app store, and transparent Windows notifications.',
      noticeAriaLabel: 'Project status notice',
      noticeBadge: 'Pre-release · dev branch',
      noticeText:
        'Right now, only the dev branch build is usable for testing before the official launch. The release, beta, and lts channels will open after stabilization — use dev for staging and evaluation only.',
      primaryCta: 'See Product in Action',
      agentCta: 'Explore the Agent',
      installCta: 'Install Now',
      docsCta: 'Read Documentation',
      previewTabsAriaLabel: 'Interactive product preview',
      themeLightBadge: 'Light Theme · Synced',
      themeDarkBadge: 'Dark Theme · Synced',
      previewTabs: [
        {
          id: 'console-dashboard',
          label: 'Web Console · Dashboard',
          file: 'console-dashboard.png',
          alt: 'DiscoveryRMM Web Console operational dashboard showing online agents, tickets, SLA, and patch compliance.',
          highlight: '142/148 online agents · Real-time SLA & patches',
        },
        {
          id: 'console-tickets-ai',
          label: 'Tickets & AI',
          file: 'console-tickets-ai.png',
          alt: 'DiscoveryRMM Web Console Tickets view with support queue, priorities, and SLA metrics.',
          highlight: 'AI-assisted triage, replies & SLA tracking',
        },
        {
          id: 'agent-chat',
          label: 'Discovery Agent · AI Chat',
          file: 'agent-chat.png',
          alt: 'Discovery Windows Agent running automated MCP diagnostics in AI Chat.',
          highlight: 'AI resolved tier-1 endpoint issue in 1.8s',
        },
      ],
    },
    features: {
      label: 'Features',
      titlePrefix: 'A',
      titleAccent: 'complete',
      titleSuffix: 'platform for modern IT operations',
      statusBadge: '🧪 Pre-stable',
      description:
        'From inventory to AI-assisted support, DiscoveryRMM bundles 12+ integrated modules: RMM, ITSM, automation, software distribution, and observability on a single server.',
      filterLabel: 'Filter modules by area',
      filters: [
        { id: 'all', label: 'All (12)' },
        { id: 'security', label: 'Security & IAM' },
        { id: 'remote', label: 'Operations & Remote' },
        { id: 'itsm', label: 'AI & ITSM' },
        { id: 'automation', label: 'Automation & Deploy' },
      ],
      docsCta: 'See module configuration & integration guide',
      items: [
        {
          title: 'Robust Authentication',
          description: 'JWT, API keys, and MFA with TOTP, FIDO2, and WebAuthn protect privileged access. Argon2 hashing and rate limits harden sensitive endpoints.',
        },
        {
          title: 'Full Inventory',
          description: 'Continuously collect hardware, software, and network data from every endpoint (native collectors + osquery/PowerShell) and turn raw telemetry into auditable asset visibility.',
        },
        {
          title: 'AI-Powered Support',
          description: 'AI as your first support line through OpenRouter (or a local Ollama): triage, reply suggestions backed by semantic search, and tool-using chat over MCP, with guardrails and per-model cost control.',
        },
        {
          title: 'Tickets & SLA',
          description: 'Queues, templates, and custom fields for tickets, SLA calendars, automatic escalation, macros, CSAT surveys, and notifications over email, webhooks, and browser push.',
        },
        {
          title: 'Auto Tickets',
          description: 'Generate tickets automatically from events and thresholds. Trigger scripts and notifications before issues become outages.',
        },
        {
          title: 'Remote Access',
          description: 'Native remote support carried over NATS: real-time screen (WebP/JPEG), RDP/WebRDP, interactive terminal (ConPTY), binary file transfer, processes, LAN proxy (HTTP/TCP), remote debugging, and session recording.',
        },
        {
          title: 'Script & App Automation',
          description: 'Run PowerShell/CMD scripts, custom packages, and silent app deployments on demand or on schedule, with a versioned library, triggers, and audit trail.',
        },
        {
          title: 'P2P Distribution',
          description: 'Agents relay packages and artifacts across the fleet (libp2p) to speed up installs, reduce server bottlenecks, and save bandwidth during updates.',
        },
        {
          title: 'App Store, Zero-Touch & Updates',
          description: 'Curated Winget, Chocolatey, and custom package catalog with Zero-Touch rollout (Unattend/GPO), post-format recovery via TPM 2.0/SMBIOS, and agent self-update.',
        },
        {
          title: 'Reports & Audit',
          description: 'Reports in XLSX, CSV, and Markdown with scheduling, execution history, filter presets, and configuration audit trails.',
        },
        {
          title: 'Knowledge Base & MCP',
          description: 'Versioned articles with semantic search over embeddings (pgvector, opt-in) and MCP tool execution guarded by AI permission policies.',
        },
        {
          title: 'Multi-tenant & IAM',
          description: 'Client → Site → Agent hierarchy, departments, groups, roles, granular permissions, custom fields, and scoped deployment tokens.',
        },
      ],
      highlightsTitle: 'Provisioning, Continuity & Software Delivery',
      highlights: [
        {
          badge: 'Zero-Touch',
          title: 'Zero-Touch Deployment (Unattend / GPO / Intune)',
          description: 'Provision Windows endpoints with zero manual steps using Client/Site Deploy Tokens, automatic SYSTEM service setup, and instant console enrollment.',
        },
        {
          badge: 'Recovery',
          title: 'Automatic Post-Format Agent Recovery',
          description: 'After reinstalling Windows, hardware identity (TPM 2.0 EK + SMBIOS UUID) rebinds the endpoint to its original record, keeping history, policies, and reapplying apps.',
        },
        {
          badge: 'App Automation',
          title: 'App Automation & Self-Service',
          description: 'Orchestrate silent installs and batch upgrades (Winget, Chocolatey, and custom packages), and expose IT-approved apps in the Agent Store without admin passwords.',
        },
      ],
    },
    showcase: {
      label: 'Real Interface',
      titlePrefix: 'See the',
      titleAccent: 'platform in action',
      description:
        'Authentic screenshots captured directly from the Web Console (React 19) and Windows Discovery Agent (Wails v3), automatically synced with the site light/dark theme.',
      filterAriaLabel: 'Filter screenshots by component',
      filters: [
        { id: 'all', label: 'All (11)' },
        { id: 'console', label: 'Web Console (5)' },
        { id: 'agent', label: 'Discovery Agent (6)' },
      ],
      themeLightLabel: 'Light Theme Shots (switch)',
      themeDarkLabel: 'Dark Theme Shots (switch)',
      tablistLabel: 'DiscoveryRMM product screenshots',
      expandLabel: 'Expand image',
      closeLightboxLabel: 'Close enlarged view',
      lightboxLabel: 'Enlarged screenshot preview',
      sourceBadges: {
        console: 'Web Console · React 19',
        agent: 'Windows Agent · Wails v3',
      },
      items: [
        {
          id: 'console-dashboard',
          tabLabel: 'Dashboard',
          title: 'Web Console — Operational Dashboard',
          caption: 'Real-time Windows fleet overview: online agents, open tickets, patch compliance, and updates.',
          alt: 'DiscoveryRMM Web Console operational dashboard showing agent, ticket, and patch compliance metrics.',
          file: 'console-dashboard.png',
          sourceType: 'console',
        },
        {
          id: 'console-tickets-ai',
          tabLabel: 'Tickets & SLA',
          title: 'Web Console — Ticket Queue & SLA',
          caption: 'Full ticket workspace with FRT metrics, SLA alerts, saved views, team filters, and AI assistance.',
          alt: 'DiscoveryRMM Web Console Tickets page showing SLA metrics, saved filters, and ticket list.',
          file: 'console-tickets-ai.png',
          sourceType: 'console',
        },
        {
          id: 'console-agents',
          tabLabel: 'Agent Fleet',
          title: 'Web Console — Endpoint Management',
          caption: 'Monitored Windows endpoints with live online status, client, site, logged-in user, and quick actions.',
          alt: 'DiscoveryRMM Web Console Agents page displaying online Windows endpoint cards.',
          file: 'console-agents.png',
          sourceType: 'console',
        },
        {
          id: 'console-modules',
          tabLabel: 'Automation',
          title: 'Web Console — Navigation & Automation',
          caption: 'Full modular workspace covering reusable Scripts, scheduled Tasks, batch Operations, Audit, and Automatic Labels.',
          alt: 'DiscoveryRMM Web Console Automation page showing the sidebar navigation modules and cards for Scripts, Tasks, Operations, and Audit.',
          file: 'console-modules.png',
          sourceType: 'console',
        },
        {
          id: 'console-login',
          tabLabel: 'Login & MFA',
          title: 'Web Console — Secure Authentication',
          caption: 'Sign-in flow supporting MFA (TOTP, FIDO2, and WebAuthn), guided first-access setup, and light/dark theme toggle.',
          alt: 'DiscoveryRMM Web Console login screen showing username/email, password fields, and two-step verification guidance.',
          file: 'console-login.png',
          sourceType: 'console',
        },
        {
          id: 'agent-chat',
          tabLabel: 'Agent AI Chat',
          title: 'Discovery Agent — Normal-Mode AI Chat',
          caption: 'Tier-1 endpoint support in normal mode: the user describes an issue and AI runs authorized MCP tools (metrics, printers, spooler) with a clear summary.',
          alt: 'Discovery Windows Agent UI in normal mode showing a simulated AI Chat conversation with completed MCP diagnostics.',
          file: 'agent-chat.png',
          sourceType: 'agent',
        },
        {
          id: 'agent-store',
          tabLabel: 'App Store',
          title: 'Discovery Agent — Self-Service App Store',
          caption: 'IT-approved software catalog (Winget, Chocolatey, and custom packages) for one-click installs and updates without local admin credentials.',
          alt: 'Discovery Windows Agent UI showing the App Store view with six simulated corporate applications.',
          file: 'agent-store.png',
          sourceType: 'agent',
        },
        {
          id: 'agent-tickets',
          tabLabel: 'Agent Tickets',
          title: 'Discovery Agent — Endpoint Support Tickets',
          caption: 'Machine-linked ticket list with search, filters, priority, SLA tracking, star ratings, and Zero-Touch post-format recovery history.',
          alt: 'Discovery Windows Agent UI in normal mode showing the Support view with simulated tickets.',
          file: 'agent-tickets.png',
          sourceType: 'agent',
        },
        {
          id: 'agent-support-chat',
          tabLabel: 'Live Support Chat',
          title: 'Discovery Agent — Live Technician Chat',
          caption: 'Real-time conversation between the employee and NOC technician linked to the active ticket, with file attachments and screen capture.',
          alt: 'Discovery Windows Agent UI showing the Live Support Chat view with a simulated technician conversation.',
          file: 'agent-support-chat.png',
          sourceType: 'agent',
        },
        {
          id: 'agent-consent-prompts',
          tabLabel: 'Consent Prompts',
          title: 'Discovery Agent — Updates, Chat & Remote Prompts',
          caption: 'Interactive on-screen prompts before updating/reinstalling apps, starting a live chat, or opening a remote session.',
          alt: 'Simulated Windows screen showing Discovery Agent app update, live support chat request, and remote connection consent prompts.',
          file: 'agent-consent-prompts.png',
          sourceType: 'agent',
        },
        {
          id: 'agent-remote-banner',
          tabLabel: 'Active Remote Banner',
          title: 'Discovery Agent — Active Remote Session Banner',
          caption: 'Informational, click-through floating top banner visible throughout an active remote session (excluded from technician capture), showing the operator and elapsed time without blocking clicks; the user can end the session from the system tray icon.',
          alt: 'Windows 11 desktop showing the informational Discovery Agent Active Remote Session floating banner at the top.',
          file: 'agent-remote-banner.png',
          sourceType: 'agent',
        },
      ],
    },
    agentExperience: {
      label: 'Discovery Agent in Daily Work',
      titlePrefix: 'An agent that empowers',
      titleAccent: 'employees and IT',
      description:
        'More than a silent background service, Discovery Agent gives Windows users a corporate app store, AI chat, ticket tracking, and transparent notifications.',
      simulatorBadge: 'Interactive Simulator',
      simulatorTitle: 'See how the Agent notifies users on Windows',
      simulatorTabsLabel: 'Discovery Agent notification scenarios',
      pauseLabel: 'Pause auto-cycle',
      resumeLabel: 'Resume auto-cycle',
      nextLabel: 'Next notification',
      countdownPrefix: 'Automatic run in',
      capabilities: [
        {
          title: 'Self-Service Corporate Store',
          description: 'Employees install and update IT-approved apps (Winget, Chocolatey, or custom packages) in one click without needing local admin credentials.',
        },
        {
          title: 'AI Chat with MCP Diagnostics',
          description: 'Before opening a ticket, users chat with AI inside the Agent, which checks CPU, printers, and services and applies safe fixes.',
        },
        {
          title: 'App Update & Reinstall Notices',
          description: 'Before closing or reinstalling an app in the background, the Agent displays a clear card allowing users to defer or update right away.',
        },
        {
          title: 'Consent & Remote Session Banner',
          description: 'Chat invites and remote access requests ask for explicit consent (when configured) and show a transparent top banner throughout the session.',
        },
      ],
      scenarios: [
        {
          id: 'app-update',
          chipLabel: 'App Update',
          tone: 'update' as const,
          sourceTag: 'Discovery Agent · Scheduled Update',
          title: 'Google Chrome Enterprise will be updated (v132 → v133)',
          message: 'An IT-approved security update is ready. The browser will close and reinstall automatically when the countdown finishes.',
          details: [
            { label: 'Application', value: 'Google Chrome Enterprise' },
            { label: 'Action', value: 'Update & Reinstall' },
            { label: 'Policy', value: 'Defer 15 min allowed' },
          ],
          hasCountdown: true,
          initialCountdown: 45,
          primaryAction: 'Update Now',
          primaryFeedback: '✓ Update started in the background — the user will be notified on completion.',
          secondaryAction: 'Defer 15 min',
          secondaryFeedback: '✓ Update deferred for 15 minutes — the Agent automatically rescheduled it.',
          previewFile: 'agent-consent-prompts.png',
          previewAlt: 'Interactive Discovery Agent Windows prompts for app updates, chat, and remote access.',
        },
        {
          id: 'app-reinstall',
          chipLabel: 'App Reinstall',
          tone: 'update' as const,
          sourceTag: 'Discovery Agent · Repair & Reinstall',
          title: 'FortiClient VPN will be reinstalled by IT policy',
          message: 'Integrity check detected a broken VPN profile. The Agent will reinstall corporate package v7.4.1 while preserving connection profiles.',
          details: [
            { label: 'Package', value: 'FortiClient VPN v7.4.1' },
            { label: 'Source', value: 'P2P Mesh + Store' },
            { label: 'Impact', value: 'Reconnects in ~20s' },
          ],
          hasCountdown: true,
          initialCountdown: 30,
          primaryAction: 'Reinstall Now',
          primaryFeedback: '✓ Reinstall started — corporate profiles preserved and log attached to #TK-2048.',
          secondaryAction: 'Defer 15 min',
          secondaryFeedback: '✓ Reinstall deferred — scheduled for the next idle window.',
          previewFile: 'agent-store.png',
          previewAlt: 'Discovery Agent Corporate Store showing managed apps and updates.',
        },
        {
          id: 'chat-invite',
          chipLabel: 'Chat Request',
          tone: 'chat' as const,
          sourceTag: 'Discovery Agent · Live Support',
          title: 'IT Support wants to start a live chat',
          message: 'Analyst Lucas Mendes (NOC) requested a live conversation linked to ticket #TK-2048 regarding corporate VPN.',
          details: [
            { label: 'Analyst', value: 'Lucas Mendes (NOC)' },
            { label: 'Ticket', value: '#TK-2048' },
            { label: 'Transcript', value: 'Saved to ticket' },
          ],
          hasCountdown: true,
          initialCountdown: 35,
          primaryAction: 'Accept Chat',
          primaryFeedback: '✓ Live support chat opened inside the Agent with full ticket history sync.',
          secondaryAction: 'Not now',
          secondaryFeedback: '✓ Request declined — the technician was notified to try later.',
          previewFile: 'agent-support-chat.png',
          previewAlt: 'Live Support Chat inside Discovery Agent.',
        },
        {
          id: 'remote-consent',
          chipLabel: 'Remote Access',
          tone: 'remote' as const,
          sourceTag: 'Discovery Agent · Remote Consent',
          title: 'Remote Access Request for this computer',
          message: 'Lucas Mendes (NOC) requests remote control (Screen + Keyboard & Mouse). No video or input is shared without your approval.',
          details: [
            { label: 'Scope', value: 'Screen + Input' },
            { label: 'Reason', value: 'VPN fix (#TK-2048)' },
            { label: 'Visibility', value: 'Top session banner' },
          ],
          hasCountdown: true,
          initialCountdown: 29,
          primaryAction: 'Allow Access',
          primaryFeedback: '✓ Remote session authorized — floating banner stays visible at the top of the screen.',
          secondaryAction: 'Decline',
          secondaryFeedback: '✓ Access denied — no screen capture was started.',
          previewFile: 'agent-remote-banner.png',
          previewAlt: 'Windows desktop showing the Discovery Agent active remote session banner.',
        },
        {
          id: 'store-done',
          chipLabel: 'App Installed',
          tone: 'update' as const,
          sourceTag: 'Discovery Agent · Corporate Store',
          title: 'Power BI Desktop installed successfully!',
          message: 'The app requested from the Corporate Store was silently installed via Winget and is ready in the Start Menu.',
          details: [
            { label: 'Application', value: 'Power BI Desktop' },
            { label: 'Source', value: 'Approved Winget' },
            { label: 'Privileges', value: 'No admin prompt' },
          ],
          hasCountdown: false,
          initialCountdown: 0,
          primaryAction: 'Open Agent Store',
          primaryFeedback: '✓ Catalog refreshed — 6 IT-approved corporate applications ready to use.',
          secondaryAction: '',
          secondaryFeedback: '',
          previewFile: 'agent-store.png',
          previewAlt: 'Discovery Agent Self-Service Corporate Store.',
        },
      ],
    },
    supportAi: {
      label: 'Tickets & AI Support',
      titlePrefix: 'Fewer repetitive tickets,',
      titleAccent: 'much faster resolutions',
      description:
        'AI works on both ends: it resolves everyday issues directly on the employee workstation and gives technicians full context inside the Web Console.',
      perspectiveLabel: 'Switch support perspective',
      stages: [
        {
          step: '01',
          badge: 'On Endpoint (Agent)',
          title: 'AI & MCP Self-Service',
          description: 'Employees describe issues in the Agent AI Chat. Authorized MCP tools inspect CPU, network, printers, and spooler before a ticket is even needed.',
        },
        {
          step: '02',
          badge: 'Triage & SLA',
          title: 'Web Console Copilot',
          description: 'When human help is needed, the ticket arrives categorized with machine telemetry, semantic Knowledge Base search (pgvector), and a drafted reply.',
        },
        {
          step: '03',
          badge: 'Resolution & CSAT',
          title: 'Live Chat, Remote & Automation',
          description: 'Technicians launch live chat or remote access in one click, run remediation scripts or app updates, and close with a CSAT survey.',
        },
      ],
      perspectives: {
        employee: {
          tabLabel: 'Employee View (Agent)',
          badge: 'Discovery Agent · Tier 1',
          title: 'Instant diagnostics without waiting in queue',
          description: 'Instead of waiting on a ticket for common issues, employees resolve them in seconds via AI Chat or track their endpoint tickets right inside the Agent.',
          highlights: [
            'Runs safe MCP tools (metrics, printers, print spooler restart)',
            'Surfaces Knowledge Base articles in plain language',
            'Opens tickets with attachments, annotated screenshots, and device context',
          ],
          file: 'agent-chat.png',
          alt: 'Discovery Agent showing Tier-1 AI Chat support with MCP tools.',
        },
        technician: {
          tabLabel: 'Technician View (Web Console)',
          badge: 'Web Console · Service Desk',
          title: 'Organized queue, visible SLA, one-click actions',
          description: 'In the Web Console, IT teams monitor SLA in real time, apply macros and templates, use AI suggestions, and act directly on the linked endpoint.',
          highlights: [
            'Open counts, SLA warning badges, FRT metrics, and team saved views',
            'Auto-Tickets created automatically from sensors and thresholds',
            'Direct launch for Live Chat, Remote Access, or app deployment',
          ],
          file: 'console-tickets-ai.png',
          alt: 'DiscoveryRMM Web Console showing the Tickets queue, SLA metrics, and saved filters.',
        },
      },
    },
    agentToast: {
      regionLabel: 'Discovery Agent notification simulation',
      closeLabel: 'Dismiss simulated notification',
      countdownLabel: 'Time remaining:',
      hintLabel: 'Simulation · Esc closes',
      actionLabel: 'Full simulator',
      pauseLabel: 'Pause notices',
      items: [
        {
          tone: 'chat' as const,
          subtitle: 'Discovery Agent · Live Support',
          title: 'IT Support wants to start a chat',
          body: 'Lucas Mendes (NOC) requested a live support conversation linked to ticket #TK-2048.',
          processLine: '',
          countdownSeconds: 35,
          primaryAction: 'Accept Chat',
          primaryFeedback: '✓ Live chat opened with Lucas Mendes (NOC) — Ticket #TK-2048.',
          secondaryAction: 'Not now',
          secondaryFeedback: 'Request declined — the technician was notified.',
        },
        {
          tone: 'remote' as const,
          subtitle: 'Discovery Agent · Remote Consent',
          title: 'Remote Access Request',
          body: 'Lucas Mendes (NOC) requests access (Screen + Keyboard & Mouse). If unanswered, access will be denied automatically.',
          processLine: '',
          countdownSeconds: 29,
          primaryAction: 'Allow Access',
          primaryFeedback: '✓ Remote access authorized — floating banner visible at the top.',
          secondaryAction: 'Decline',
          secondaryFeedback: 'Remote access denied — no screen capture started.',
        },
        {
          tone: 'update' as const,
          subtitle: 'Discovery Agent · Scheduled Update',
          title: 'Google Chrome will be updated',
          body: 'Approved version (v133.0) is ready. The running browser will close and reinstall automatically.',
          processLine: 'chrome.exe — Google Chrome Enterprise',
          countdownSeconds: 45,
          primaryAction: 'Update Now',
          primaryFeedback: '✓ Background update started.',
          secondaryAction: 'Defer 15 min',
          secondaryFeedback: '✓ Update deferred for 15 minutes.',
        },
        {
          tone: 'update' as const,
          subtitle: 'Discovery Agent · Automated Repair',
          title: 'FortiClient VPN will be reinstalled',
          body: 'IT policy scheduled package v7.4.1 reinstall while preserving your corporate profiles.',
          processLine: 'FortiClient.exe — FortiClient VPN',
          countdownSeconds: 30,
          primaryAction: 'Reinstall Now',
          primaryFeedback: '✓ Reinstall started with profiles preserved.',
          secondaryAction: 'Defer 15 min',
          secondaryFeedback: '✓ Reinstall deferred to the next idle window.',
        },
      ],
    },
    architecture: {
      label: 'Architecture',
      titlePrefix: 'Four layers,',
      titleAccent: 'total ownership',
      description:
        'DiscoveryRMM keeps the agent, server, web console, and infrastructure responsibilities clearly separated for safer scaling and simpler operations.',
      components: [
        {
          name: 'Discovery Agent',
          description: 'A lightweight agent for Windows endpoints. It collects hardware and software inventory (native collectors + osquery/PowerShell), runs remote scripts, joins the P2P mesh, and keeps a heartbeat with the server over NATS with HTTPS REST/SSE fallback. Auto-update is included.',
          tech: ['Go 1.26', 'Wails v3', 'NATS', 'libp2p'],
        },
        {
          name: 'DiscoveryRMM Server',
          description: 'A .NET 10 / ASP.NET Core backend that exposes a versioned REST API documented with Scalar, SSE streaming for real-time HTTP updates, NATS/JetStream messaging, Quartz.NET scheduled jobs, AI chat (OpenAI/Ollama + pgvector), and an automated ticket engine.',
          tech: ['.NET 10', 'ASP.NET Core', 'NATS/JetStream', 'REST + SSE'],
        },
        {
          name: 'Web Console',
          description: 'A React 19 SPA for dashboards, inventory, ticketing, automation, reports, and remote sessions (screen, ConPTY, files, LAN proxy, and RDP/WebRDP). It consumes the REST API plus realtime over NATS WebSocket and SSE, with offline read caching.',
          tech: ['React 19', 'TypeScript 7', 'Vite 8', 'Tailwind 4'],
        },
        {
          name: 'Infrastructure',
          description: 'PostgreSQL 15+ with pgvector powers AI embeddings, while NATS 2.x with JetStream handles asynchronous messaging. Redis accelerates cache access, and local, MinIO, or S3-compatible storage covers assets. OpenTelemetry observability is optional.',
          tech: ['PostgreSQL', 'Redis', 'NATS', 'MinIO/S3'],
        },
      ],
      stackTitle: 'Technology Stack',
      stackGroups: [
        {
          title: 'Windows Agent',
          items: [
            { label: 'Go 1.26', layer: 'Runtime' },
            { label: 'Wails v3', layer: 'Desktop UI' },
            { label: 'Win32 / osquery', layer: 'Inventory' },
            { label: 'libp2p', layer: 'P2P mesh' },
            { label: 'modernc SQLite', layer: 'Local cache' },
          ],
        },
        {
          title: 'Server',
          items: [
            { label: '.NET 10', layer: 'Runtime' },
            { label: 'ASP.NET Core', layer: 'REST API v1' },
            { label: 'MediatR', layer: 'CQRS' },
            { label: 'FluentValidation', layer: 'Validation' },
            { label: 'SSE + REST', layer: 'HTTP Streaming' },
            { label: 'NATS.NET + JetStream', layer: 'Messaging' },
            { label: 'Quartz.NET', layer: 'Scheduled jobs' },
            { label: 'Scalar', layer: 'API docs' },
            { label: 'Argon2 + FIDO2', layer: 'Authentication' },
          ],
        },
        {
          title: 'Web Console',
          items: [
            { label: 'React 19', layer: 'Interface' },
            { label: 'TypeScript 7', layer: 'Types' },
            { label: 'Vite 8', layer: 'Build' },
            { label: 'Tailwind 4', layer: 'Styling' },
            { label: 'TanStack Query', layer: 'Data' },
            { label: 'xterm.js', layer: 'Terminal' },
            { label: 'PWA + Web Push', layer: 'Installable app' },
          ],
        },
        {
          title: 'Data, AI & Infrastructure',
          items: [
            { label: 'PostgreSQL 15+', layer: 'Database' },
            { label: 'pgvector', layer: 'Embeddings' },
            { label: 'Redis', layer: 'Cache' },
            { label: 'FluentMigrator', layer: 'Migrations' },
            { label: 'EF Core 10', layer: 'ORM' },
            { label: 'OpenRouter / OpenAI-compat.', layer: 'AI' },
            { label: 'MinIO / S3', layer: 'Storage' },
            { label: 'OpenTelemetry', layer: 'Observability (optional)' },
          ],
        },
      ],
      channelsTitle: 'Release Channels',
      channels: [
        { name: 'Dev', branch: 'dev', description: 'Available for testing' },
        { name: 'Beta', branch: 'beta', description: 'Coming soon' },
        { name: 'Stable', branch: 'release', description: 'Coming soon' },
        { name: 'LTS', branch: 'lts', description: 'Coming soon' },
      ],
    },
    quickstart: {
      label: 'Installation',
      titlePrefix: 'From clone to first',
      titleAccent: 'deploy',
      titleSuffix: 'in minutes',
      description:
        'Right now, only the dev branch is usable for pre-release testing. The bootstrap below downloads the dev branch installer for Ubuntu/Debian evaluation; server updates are always manual.',
      bootstrapTitle: 'Linux One-Liner (dev branch)',
      bootstrapDescription:
        'Test and evaluation installation with a single command on Ubuntu/Debian using the dev branch. The script clones the repository, installs dependencies, and provisions the services for you.',
      terminalLabel: 'Linux · Bash',
      command: LINUX_BOOTSTRAP_COMMAND,
      copyLabel: 'Copy command',
      copiedLabel: 'Copied',
      copyErrorLabel: 'Copy failed',
      copyAriaLabel: 'Copy the full Linux bootstrap command',
      channelsLabel: 'Channels and updates:',
      channelSelectedHint: 'Click a channel to update the command above:',
      channels: [
        'DISCOVERY_RELEASE_CHANNEL=dev',
        '--branch dev',
        'DISCOVERY_RELEASE_CHANNEL=beta',
        'DISCOVERY_RELEASE_CHANNEL=lts',
        'install_discovery_server.sh --mode update',
      ],
      docsInstallLink: 'Full server installation guide',
      docsRequirementsLink: 'Requirements & port matrix',
      prerequisitesTitle: 'Prerequisites',
      prerequisites: [
        { name: 'Ubuntu / Debian', icon: '🐧', extra: 'x64 or arm64' },
        { name: 'root or sudo access', icon: '🔐', extra: 'installs services' },
        { name: '.NET 10 SDK', icon: '⚡', extra: 'installed by the bootstrap' },
        { name: 'PostgreSQL 15+', icon: '🐘', extra: 'with pgvector' },
        { name: 'NATS Server 2.x', icon: '📡', extra: 'with JetStream' },
        { name: 'Redis', icon: '⚙️', extra: 'cache, optional' },
      ],
    },
    howItWorks: {
      label: 'Workflow',
      titlePrefix: 'Simple, fast, and',
      titleAccent: 'powerful',
      description: 'Four steps take you from deployment to observability, remote action, and automated support workflows.',
      steps: [
        {
          step: '01',
          title: 'Agent Deployment',
          description: 'Install the .exe agent on Windows endpoints in seconds. It supports Windows 10, Windows 11, and Windows Server, with mutual authentication through JWT and API keys.',
        },
        {
          step: '02',
          title: 'Secure NATS Connection',
          description: 'The agent connects through NATS 2.x with JetStream and automatically falls back via HTTPS REST/SSE when needed. Auth callout and dedicated credentials keep transport access controlled.',
        },
        {
          step: '03',
          title: 'Collection & Monitoring',
          description: 'Hardware inventory, installed software, and live system metrics are collected continuously to feed the web console dashboards and operational visibility.',
        },
        {
          step: '04',
          title: 'Action & Automation',
          description: 'Run remote PowerShell/CMD scripts and packages, open remote sessions (screen, terminal, LAN proxy, or RDP/WebRDP), and let auto-ticket rules and AI handle the first triage pass.',
        },
      ],
    },
    stats: {
      items: [
        { value: '12+', label: 'Integrated Modules', icon: '📦' },
        { value: '4', label: 'Release Channels', icon: '🔄' },
        { value: '100%', label: 'Open Source (MIT)', icon: '🔓' },
        { value: '.NET 10', label: 'Server Runtime', icon: '⚡' },
      ],
    },
    cta: {
      title: 'Ready to test DiscoveryRMM?',
      description:
        'DiscoveryRMM is open source, and right now the dev branch build is available for anyone who wants to test before the official launch. Explore the repository, contribute, or spin up your evaluation environment.',
      primaryButton: 'View on GitHub',
      secondaryButton: 'Installation Guide',
      docsButton: 'Full Documentation',
      links: ['Server (API)', 'Discovery Agent', 'Documentation'],
    },
    footer: {
      tagline:
        'Open source Remote Monitoring & Management platform. .NET 10 · PostgreSQL · NATS · Redis · built-in AI.',
      projectTitle: 'Project',
      projectLinks: ['Server (API)', 'Windows Agent', 'Configuration'],
      docsLink: 'Documentation Portal',
      resourcesTitle: 'Resources',
      resourcesLinks: ['Features', 'Showcase', 'Architecture', 'Installation', 'Workflow'],
      channelsTitle: 'Channels',
      channels: {
        dev: 'dev · Available for testing',
        beta: 'beta · Coming soon',
        release: 'release · Coming soon',
        lts: 'lts · Coming soon',
      },
      copyright: 'Open source under the MIT license.',
      legalNavLabel: 'Legal documents',
      privacyLink: 'Privacy Policy (LGPD)',
      termsLink: 'Terms of Use',
      authorPrefix: 'Built by',
    },
    legal: {
      backToHome: 'Back to home',
      lastUpdatedLabel: 'Last updated:',
      lastUpdatedDate: 'November 2026',
      privacy: {
        badge: 'LGPD · Privacy',
        title: 'Privacy Policy & LGPD Notice',
        lead: 'This policy explains how this static website handles information and clarifies personal-data controller responsibilities for self-hosted DiscoveryRMM deployments, aligned with Brazil’s General Data Protection Law (LGPD — Law No. 13.709/2018).',
        sections: [
          {
            heading: '1. Scope of this institutional website',
            paragraphs: [
              'This site (pedrostefanogv.github.io/DiscoveryRMM/) is a static, open-source informational landing page. It does not run application servers, create user accounts, host forms, or collect data from self-hosted deployments. The only measurement tools on this site are Google Tag Manager and the analytics tool described in section 2.',
            ],
          },
          {
            heading: '2. Data processed while browsing this website',
            paragraphs: [
              'This site uses Google Tag Manager (googletagmanager.com), a Google service that loads and manages the site’s measurement tags from the GTM-T8PF2DQF container. The Tag Manager itself does not build browsing profiles: it only delivers the tags configured in the Google panel to the browser. When the container loads, the browser fetches the script from Google’s servers, which exposes standard request data (such as IP address and User-Agent) and allows the tags published in the container to send browsing data to Google, under the company’s Privacy Policy (policies.google.com/privacy).',
              'This site uses Microsoft Clarity (clarity.ms), Microsoft’s usage-analytics tool, to understand how visitors move through the page through heatmaps and session recordings. Clarity records interactions (clicks, scrolling, and mouse movement) and technical browser/device data such as IP address, browser type, operating system, and screen resolution. Because this page has no forms and no login, there is no visitor-entered data to capture.',
              'Clarity sets first-party cookies on this site’s domain (_clck, valid for about one year, and _clsk, about one day) to identify the session and aggregate clicks, and may read Microsoft Advertising cookies (_uetvid and _uetmsclkid) when they already exist in your browser. We do not sell data or serve advertisements on this site.',
              'The legal basis for this processing is legitimate interest (LGPD, Art. 7, IX) in improving the project’s content and browsing experience, in aggregate form and without any advertising purpose. Data is processed by Microsoft under its Privacy Statement (privacy.microsoft.com/privacystatement) and the retention periods it defines.',
              'To object to this measurement, you can block the clarity.ms and googletagmanager.com domains with content blockers, network/DNS filters, or third-party cookie blocking in your browser — the page works normally without the scripts.',
              'We also store, only in your browser, your UI language preference ("discoveryrmm-language") and your theme preference ("discoveryrmm-color-scheme") to remember your choices across visits.',
              'Static hosting on GitHub Pages and font delivery via Google Fonts may generate standard infrastructure access logs (such as IP address and User-Agent) governed by those providers.',
            ],
          },
          {
            heading: '3. Self-Hosted Deployments & Data Controller (LGPD Art. 5, VI)',
            paragraphs: [
              'Organizations deploying DiscoveryRMM_API, the Web Console, and the Discovery Agent on their own infrastructure act as the sole Data Controller for all operational and personal data processed.',
              'DiscoveryRMM maintainers receive zero telemetry, inventory, credentials, or remote session recordings from third-party deployments. Self-hosted deployments may process endpoint data (hostname, IP address, hardware/software inventory, logs, user sessions, remote support recordings, and optional AI prompts sent to configured providers such as OpenRouter, OpenAI, or Ollama).',
            ],
          },
          {
            heading: '4. Data Subject Rights & Contact (LGPD Art. 18)',
            paragraphs: [
              'Requests to access, correct, anonymize, or delete data processed inside a self-hosted deployment — including audit logs and remote session recordings — must be directed to that deployment’s administrator/Data Controller.',
              'Questions regarding this project website or source code may be submitted through the official GitHub repositories (@pedrostefanogv).',
            ],
          },
        ],
      },
      terms: {
        badge: 'License & Terms',
        title: 'Terms of Use',
        lead: 'By accessing this website or using the open-source components of the DiscoveryRMM ecosystem, you agree to the licensing, authorized use, and liability terms below.',
        sections: [
          {
            heading: '1. Open Source License (MIT)',
            paragraphs: [
              'DiscoveryRMM and this landing page are distributed under the MIT License. The software is provided "AS IS", without warranty of any kind, express or implied, including merchantability, fitness for a particular purpose, or non-infringement.',
            ],
          },
          {
            heading: '2. Authorized Use & Operational Responsibility',
            paragraphs: [
              'Remote management capabilities — including PowerShell/CMD script execution, remote screen control, RDP/WebRDP, file transfer, and LAN proxy (HTTP/TCP) — must only be used on endpoints, networks, and environments where you hold explicit authorization.',
              'Deployment operators are solely responsible for securing credentials, NATS keys, TLS certificates, remote consent policies, and compliance with applicable laws.',
            ],
          },
          {
            heading: '3. Pre-Stable Status & AI Features',
            paragraphs: [
              'The ecosystem is under active development. Validate updates in a staging environment (dev/beta branches) before rolling out to production.',
              'When enabling external AI providers (such as OpenRouter or OpenAI-compatible APIs), review the provider’s terms, data-retention rules, and billing limits before sending operational data.',
            ],
          },
          {
            heading: '4. Third-Party Links & Services',
            paragraphs: [
              'This website links to GitHub repositories, technical documentation, and external package catalogs (such as Chocolatey and Winget). We are not responsible for the availability or content of third-party services.',
            ],
          },
        ],
      },
    },
  },
} as const;

type Translation = (typeof translations)[Language];

type I18nContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
  text: Translation;
  languageOptions: LanguageOption[];
  route: ActiveRoute;
  docSection: DocSectionId;
};

const I18nContext = createContext<I18nContextValue | null>(null);

function isSupportedLanguage(value: string | null): value is Language {
  return value === 'pt-BR' || value === 'en-US';
}

function detectBrowserLanguage(): Language {
  if (typeof navigator === 'undefined') {
    return DEFAULT_LANGUAGE;
  }

  const requestedLanguages = navigator.languages?.length ? navigator.languages : [navigator.language];

  for (const requestedLanguage of requestedLanguages) {
    const normalizedLanguage = requestedLanguage.toLowerCase();

    if (normalizedLanguage.startsWith('pt')) {
      return 'pt-BR';
    }

    if (normalizedLanguage.startsWith('en')) {
      return 'en-US';
    }
  }

  return DEFAULT_LANGUAGE;
}

function getStoredLanguage(): Language | null {
  try {
    const savedLanguage = window.localStorage.getItem(STORAGE_KEY);
    return isSupportedLanguage(savedLanguage) ? savedLanguage : null;
  } catch {
    return null;
  }
}

function getInitialLanguage(): Language {
  if (typeof window === 'undefined') {
    return DEFAULT_LANGUAGE;
  }

  return getStoredLanguage() ?? detectBrowserLanguage();
}

function syncDocumentMetadata(language: Language, route: ActiveRoute) {
  const meta = translations[language].meta;
  document.documentElement.lang = language;
  document.title =
    route === 'privacy'
      ? meta.privacyTitle
      : route === 'terms'
        ? meta.termsTitle
        : route === 'docs'
          ? meta.docsTitle
          : meta.title;

  const descriptionTag = document.querySelector('meta[name="description"]');
  if (descriptionTag) {
    descriptionTag.setAttribute('content', meta.description);
  }
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(getInitialLanguage);
  const { route, docSection } = useHashLocation();

  useEffect(() => {
    syncDocumentMetadata(language, route);

    try {
      window.localStorage.setItem(STORAGE_KEY, language);
    } catch {
      // Ignore persistence failures and keep the in-memory language.
    }
  }, [language, route]);

  return (
    <I18nContext.Provider
      value={{
        language,
        setLanguage,
        text: translations[language],
        languageOptions: LANGUAGE_OPTIONS,
        route,
        docSection,
      }}
    >
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const context = useContext(I18nContext);

  if (!context) {
    throw new Error('useI18n must be used within an I18nProvider');
  }

  return context;
}
