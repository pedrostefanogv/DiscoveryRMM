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
      title: 'DiscoveryRMM — RMM open source para endpoints Windows',
      privacyTitle: 'Política de Privacidade (LGPD) — DiscoveryRMM',
      termsTitle: 'Termos de Uso — DiscoveryRMM',
      docsTitle: 'Documentação — DiscoveryRMM',
      description:
        'Inventário, monitoramento, acesso remoto, automação e chamados com SLA para endpoints Windows, com suporte assistido por IA. Open source sob licença MIT.',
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
        { label: 'Suporte e IA', href: '#support-ai' },
        { label: 'Funcionalidades', href: '#features' },
        { label: 'Instalação', href: '#quickstart' },
        { label: 'GitHub', href: 'https://github.com/pedrostefanogv/DiscoveryRMM_API', external: true },
      ],
      docsLink: 'Documentação',
      cta: 'Instalar a versão dev',
      openMenuLabel: 'Abrir menu de navegação',
      closeMenuLabel: 'Fechar menu de navegação',
      languageSwitcherLabel: 'Selecionar idioma',
      languageOptionLabel: 'Mudar idioma para',
      switchToLightLabel: 'Alternar para tema claro',
      switchToDarkLabel: 'Alternar para tema escuro',
    },
    hero: {
      rotatingItems: ['Windows 10/11', 'Windows Server', 'estações', 'servidores'],
      badge: 'Open source sob licença MIT',
      titlePrefix: 'RMM open source para',
      titleAccentPrimary: 'endpoints Windows',
      titleMiddle: '',
      titleAccentSecondary: '',
      subtitlePrefix: 'Inventário, monitoramento, gestão de aplicativos e atendimento em uma única plataforma para',
      subtitleSuffix:
        '. A IA e as ferramentas MCP são opcionais e seguem as políticas definidas pela sua equipe.',
      noticeAriaLabel: 'Aviso sobre o estado do projeto',
      noticeBadge: 'Pré-lançamento · Branch dev',
      noticeText:
        'A branch dev está disponível para avaliação e homologação. Os canais beta, release e LTS serão publicados após a estabilização. Não recomendamos o uso da branch dev em produção.',
      primaryCta: 'Ver a interface',
      agentCta: 'Conhecer o Discovery Agent',
      installCta: 'Instalar a versão dev',
      docsCta: 'Abrir documentação',
      previewTabsAriaLabel: 'Alternar entre prévias da interface',
      previewTabs: [
        {
          id: 'console-dashboard',
          label: 'Console Web · Dashboard',
          file: 'console-dashboard.png',
          alt: 'Dashboard operacional do Console Web DiscoveryRMM exibindo agentes online, chamados, SLA e conformidade de patches.',
          highlight: 'Agentes online, chamados e conformidade de patches',
        },
        {
          id: 'console-tickets-ai',
          label: 'Console Web · Chamados e SLA',
          file: 'console-tickets-ai.png',
          alt: 'Tela de Chamados do Console Web DiscoveryRMM com fila, prioridades e indicadores de SLA.',
          highlight: 'Fila de chamados, prioridades e indicadores de SLA',
        },
        {
          id: 'agent-chat',
          label: 'Discovery Agent · Chat IA',
          file: 'agent-chat.png',
          alt: 'Discovery Agent exibindo um diagnóstico no endpoint com ferramentas MCP.',
          highlight: 'Diagnóstico no endpoint com ferramentas MCP autorizadas',
        },
      ],
    },
    features: {
      label: 'Funcionalidades',
      titlePrefix: 'Recursos para operar',
      titleAccent: 'endpoints Windows',
      titleSuffix: '',
      statusBadge: 'Pré-lançamento',
      description:
        'Inventário, monitoramento, acesso remoto, automação, gestão de aplicativos e service desk em um único ambiente, com suporte assistido por IA.',
      filterLabel: 'Filtrar recursos por área',
      filters: [
        { id: 'all', label: 'Todos (12)' },
        { id: 'security', label: 'Segurança e IAM' },
        { id: 'remote', label: 'Operação e acesso remoto' },
        { id: 'itsm', label: 'IA e service desk' },
        { id: 'automation', label: 'Automação e implantação' },
      ],
      docsCta: 'Consultar configuração e integração dos módulos',
      items: [
        {
          title: 'Autenticação e controle de acesso',
          description: 'Autenticação JWT, chaves de API e MFA com TOTP, FIDO2 e WebAuthn. Senhas protegidas com Argon2 e limitação de requisições nos endpoints críticos.',
        },
        {
          title: 'Inventário de endpoints',
          description: 'Coleta de hardware, software e rede com coletores nativos e consultas PowerShell ou osquery. Inventário pesquisável, histórico e dados por cliente e site.',
        },
        {
          title: 'Suporte assistido por IA',
          description: 'Integração com OpenRouter, provedores compatíveis com OpenAI ou Ollama local. Inclui triagem, sugestões de resposta com busca semântica e chat com ferramentas MCP sujeitas a políticas, além de limites de custo.',
        },
        {
          title: 'Chamados e SLA',
          description: 'Filas, templates, campos personalizados, calendários de SLA, escalonamento, macros, pesquisa de satisfação e notificações por e-mail, webhook e push no navegador.',
        },
        {
          title: 'Abertura automática de chamados',
          description: 'Regras baseadas em sensores, limiares e eventos abrem chamados com deduplicação. Também podem acionar scripts e notificações.',
        },
        {
          title: 'Acesso remoto',
          description: 'Sessões sobre NATS para tela remota (WebP/JPEG), RDP/WebRDP, terminal interativo via ConPTY, arquivos, processos, proxy LAN HTTP/TCP, depuração remota e gravação. O consentimento segue a política configurada.',
        },
        {
          title: 'Automação de scripts e aplicativos',
          description: 'Execução de scripts PowerShell ou CMD, pacotes personalizados e instalações silenciosas, sob demanda ou agendadas. Biblioteca versionada, gatilhos e trilha de auditoria.',
        },
        {
          title: 'Distribuição P2P',
          description: 'Agentes compartilham arquivos e artefatos entre si via libp2p, reduzindo a dependência do servidor central e o consumo de WAN. A integridade é validada por SHA-256.',
        },
        {
          title: 'Aplicativos e provisionamento',
          description: 'Catálogo com Winget, Chocolatey e pacotes próprios, provisionamento Zero-Touch (Unattend, GPO e Intune) e recuperação de identidade do endpoint via TPM 2.0 e SMBIOS. Inclui atualização automática do Agent.',
        },
        {
          title: 'Relatórios e auditoria',
          description: 'Relatórios em XLSX, CSV e Markdown (PDF pela impressão do navegador), com agendamento, histórico de execuções, presets de filtro e auditoria de configuração.',
        },
        {
          title: 'Base de conhecimento e MCP',
          description: 'Artigos versionados com busca semântica por embeddings (pgvector, opcional) e execução de ferramentas MCP conforme as permissões definidas para a IA.',
        },
        {
          title: 'Multi-cliente e IAM',
          description: 'Hierarquia Cliente → Site → Agent, departamentos, grupos, papéis e permissões granulares, campos personalizados e tokens de implantação com escopo.',
        },
      ],
      highlightsTitle: 'Provisionamento, recuperação e entrega de aplicativos',
      highlights: [
        {
          badge: 'Zero-Touch',
          title: 'Provisionamento Zero-Touch (Unattend, GPO e Intune)',
          description: 'Implantação de endpoints Windows sem intervenção manual com Deploy Tokens por cliente e site, registro do serviço como SYSTEM e entrada imediata no console.',
        },
        {
          badge: 'Recuperação',
          title: 'Recuperação de identidade após reinstalação do Windows',
          description: 'A combinação de TPM 2.0 EK e SMBIOS UUID permite reassociar o endpoint ao cadastro original, preservando histórico e políticas e reaplicando aplicativos.',
        },
        {
          badge: 'Aplicativos',
          title: 'Automação de aplicativos e autoatendimento',
          description: 'Instalações silenciosas e atualizações em lote com Winget, Chocolatey e pacotes próprios. Aplicativos aprovados pela TI ficam disponíveis na Loja do Agent sem exigir privilégios administrativos do usuário.',
        },
      ],
    },

    showcase: {
      label: 'Interface do produto',
      titlePrefix: 'Conheça a',
      titleAccent: 'interface do produto',
      description:
        'Imagens demonstrativas do Console Web e do Discovery Agent, com dados fictícios. As imagens do Console Web acompanham o tema claro ou escuro selecionado no site.',
      filterAriaLabel: 'Filtrar imagens por componente',
      filters: [
        { id: 'all', label: 'Todas (11)' },
        { id: 'console', label: 'Console Web (5)' },
        { id: 'agent', label: 'Discovery Agent (6)' },
      ],
      tablistLabel: 'Imagens da interface do DiscoveryRMM',
      expandLabel: 'Ampliar imagem',
      closeLightboxLabel: 'Fechar visualização ampliada',
      lightboxLabel: 'Visualização ampliada da imagem',
      sourceBadges: {
        console: 'Console Web · React 19',
        agent: 'Agent Windows · Wails v3',
      },
      items: [
        {
          id: 'console-dashboard',
          tabLabel: 'Dashboard',
          title: 'Console Web — Painel operacional',
          caption: 'Visão consolidada da frota Windows: agentes online, chamados abertos, conformidade de patches e atualizações. Dados de demonstração.',
          alt: 'Painel operacional do Console Web DiscoveryRMM com indicadores de agentes, chamados e conformidade de patches.',
          file: 'console-dashboard.png',
          sourceType: 'console',
        },
        {
          id: 'console-tickets-ai',
          tabLabel: 'Chamados e SLA',
          title: 'Console Web — Fila de chamados e SLA',
          caption: 'Fila de chamados com indicadores de SLA, filtros salvos, prioridades e visões por equipe. Dados de demonstração.',
          alt: 'Tela de Chamados do Console Web DiscoveryRMM exibindo indicadores de SLA, filtros de fila e tabela de chamados.',
          file: 'console-tickets-ai.png',
          sourceType: 'console',
        },
        {
          id: 'console-agents',
          tabLabel: 'Frota de agentes',
          title: 'Console Web — Frota de agentes',
          caption: 'Lista de endpoints monitorados com status de conexão, cliente, site e usuário conectado. Dados de demonstração.',
          alt: 'Tela de Agentes do Console Web DiscoveryRMM exibindo cartões de endpoints Windows.',
          file: 'console-agents.png',
          sourceType: 'console',
        },
        {
          id: 'console-modules',
          tabLabel: 'Automação',
          title: 'Console Web — Automação',
          caption: 'Visão geral de automação com scripts, tarefas, operações, auditoria e labels automáticas. Dados de demonstração.',
          alt: 'Visão geral de Automação do Console Web DiscoveryRMM com scripts, tarefas, operações e auditoria.',
          file: 'console-modules.png',
          sourceType: 'console',
        },
        {
          id: 'console-login',
          tabLabel: 'Login e MFA',
          title: 'Console Web — Autenticação',
          caption: 'Tela de login do Console Web, com suporte a MFA (TOTP, FIDO2 e WebAuthn), primeiro acesso guiado e tema claro/escuro.',
          alt: 'Tela de login do Console Web DiscoveryRMM com campos de usuário, senha e orientações sobre autenticação em duas etapas.',
          file: 'console-login.png',
          sourceType: 'console',
        },
        {
          id: 'agent-chat',
          tabLabel: 'Chat com IA',
          title: 'Discovery Agent — Chat com IA',
          caption: 'Chat no endpoint com diagnóstico assistido por ferramentas MCP e confirmação de ações. Dados de demonstração.',
          alt: 'Interface do Discovery Agent no Chat com IA exibindo um diagnóstico com ferramentas MCP.',
          file: 'agent-chat.png',
          sourceType: 'agent',
        },
        {
          id: 'agent-store',
          tabLabel: 'Loja de aplicativos',
          title: 'Discovery Agent — Loja de aplicativos',
          caption: 'Catálogo corporativo com aplicativos aprovados por origem (Winget, Chocolatey ou pacote próprio) e status de instalação. Dados de demonstração.',
          alt: 'Loja do Discovery Agent com seis aplicativos corporativos e status de instalação.',
          file: 'agent-store.png',
          sourceType: 'agent',
        },
        {
          id: 'agent-tickets',
          tabLabel: 'Chamados',
          title: 'Discovery Agent — Chamados do endpoint',
          caption: 'Chamados vinculados ao endpoint com situação, prioridade, responsável e informações de SLA. Dados de demonstração.',
          alt: 'Aba Suporte do Discovery Agent com chamados vinculados ao endpoint.',
          file: 'agent-tickets.png',
          sourceType: 'agent',
        },
        {
          id: 'agent-support-chat',
          tabLabel: 'Atendimento ao vivo',
          title: 'Discovery Agent — Atendimento ao vivo',
          caption: 'Conversa ao vivo entre o colaborador e o técnico, vinculada ao chamado e com histórico de mensagens. Dados de demonstração.',
          alt: 'Aba Atendimento ao vivo do Discovery Agent com conversa entre colaborador e técnico.',
          file: 'agent-support-chat.png',
          sourceType: 'agent',
        },
        {
          id: 'agent-consent-prompts',
          tabLabel: 'Avisos e consentimento',
          title: 'Discovery Agent — Avisos de atualização e consentimento',
          caption: 'Ilustração de avisos de atualização, convite para chat e solicitação de acesso remoto exibidos no endpoint. Dados de demonstração.',
          alt: 'Ilustração de três avisos do Discovery Agent: atualização de aplicativo, convite para chat e consentimento de acesso remoto.',
          file: 'agent-consent-prompts.png',
          sourceType: 'agent',
        },
        {
          id: 'agent-remote-banner',
          tabLabel: 'Sessão remota ativa',
          title: 'Discovery Agent — Banner de sessão remota',
          caption: 'Ilustração do banner de sessão remota exibido sobre a área de trabalho durante o atendimento, com técnico responsável e tempo de sessão. Dados de demonstração.',
          alt: 'Ilustração da área de trabalho Windows com o banner de sessão remota em andamento do Discovery Agent.',
          file: 'agent-remote-banner.png',
          sourceType: 'agent',
        },
      ],
    },

    agentExperience: {
      label: 'Discovery Agent no endpoint',
      titlePrefix: 'O Discovery Agent no',
      titleAccent: 'fluxo de trabalho do colaborador',
      description:
        'O Discovery Agent oferece loja corporativa, chat com IA, acompanhamento de chamados e avisos de atualização, com controles de consentimento no Windows.',
      simulatorBadge: 'Simulação interativa',
      simulatorTitle: 'Avisos do Agent no Windows — cenários de exemplo',
      simulatorTabsLabel: 'Cenários de aviso do Discovery Agent',
      pauseLabel: 'Pausar troca automática',
      resumeLabel: 'Retomar troca automática',
      nextLabel: 'Próximo cenário',
      countdownPrefix: 'Troca automática em',
      capabilities: [
        {
          title: 'Loja de aplicativos corporativa',
          description: 'O colaborador instala e atualiza aplicativos aprovados pela TI (Winget, Chocolatey ou pacotes internos) pelo Agent, sem precisar de senha de administrador.',
        },
        {
          title: 'Chat com IA e ferramentas MCP',
          description: 'Antes de abrir um chamado, o colaborador pode descrever o problema ao chat. A IA consulta CPU, impressoras e serviços e executa apenas as ferramentas MCP autorizadas pela política.',
        },
        {
          title: 'Avisos de atualização e reinstalação',
          description: 'Antes de fechar ou reinstalar um aplicativo, o Agent exibe um aviso com contexto e permite adiar ou iniciar a atualização, conforme a política configurada.',
        },
        {
          title: 'Consentimento e banner de sessão',
          description: 'Solicitações de chat e acesso remoto podem exigir aprovação, conforme a política. Durante a sessão, um banner permanece visível e é excluído da captura.',
        },
      ],
      scenarios: [
        {
          id: 'app-update',
          chipLabel: 'Atualização de aplicativo',
          tone: 'update' as const,
          sourceTag: 'Discovery Agent · Atualização programada',
          title: 'Google Chrome Enterprise será atualizado (v132 → v133)',
          message: 'Uma atualização de segurança homologada pela TI está disponível. O navegador será fechado e reinstalado ao final da contagem.',
          details: [
            { label: 'Aplicativo', value: 'Google Chrome Enterprise' },
            { label: 'Ação', value: 'Atualizar e reinstalar' },
            { label: 'Política', value: 'Permite adiar 15 min' },
          ],
          hasCountdown: true,
          initialCountdown: 45,
          primaryAction: 'Atualizar agora',
          primaryFeedback: 'Atualização iniciada em segundo plano. O usuário será avisado quando concluir.',
          secondaryAction: 'Adiar 15 min',
          secondaryFeedback: 'Atualização adiada por 15 minutos. O Agent reagendou a execução.',
          previewFile: 'agent-consent-prompts.png',
          previewAlt: 'Ilustração de avisos do Discovery Agent para atualização de aplicativos, chat e acesso remoto.',
        },
        {
          id: 'app-reinstall',
          chipLabel: 'Reinstalação de aplicativo',
          tone: 'update' as const,
          sourceTag: 'Discovery Agent · Reparo e reinstalação',
          title: 'FortiClient VPN será reinstalado pela política de TI',
          message: 'Falha de integridade detectada no cliente VPN. O Agent reinstalará o pacote corporativo v7.4.1 preservando os perfis de conexão.',
          details: [
            { label: 'Pacote', value: 'FortiClient VPN v7.4.1' },
            { label: 'Origem', value: 'Distribuição P2P e Loja' },
            { label: 'Impacto', value: 'Reconecta em ~20 s' },
          ],
          hasCountdown: true,
          initialCountdown: 30,
          primaryAction: 'Reinstalar agora',
          primaryFeedback: 'Reinstalação iniciada. Perfis corporativos preservados e log anexado ao chamado #TK-2048.',
          secondaryAction: 'Adiar 15 min',
          secondaryFeedback: 'Reinstalação adiada. Será executada na próxima janela livre.',
          previewFile: 'agent-store.png',
          previewAlt: 'Loja do Discovery Agent exibindo pacotes gerenciados e atualizações.',
        },
        {
          id: 'chat-invite',
          chipLabel: 'Convite para chat',
          tone: 'chat' as const,
          sourceTag: 'Discovery Agent · Atendimento ao vivo',
          title: 'O suporte técnico deseja iniciar um chat',
          message: 'O analista Lucas Mendes (NOC) solicitou uma conversa ao vivo vinculada ao chamado #TK-2048, sobre a VPN corporativa.',
          details: [
            { label: 'Analista', value: 'Lucas Mendes (NOC)' },
            { label: 'Chamado', value: '#TK-2048' },
            { label: 'Registro', value: 'Salvo no histórico' },
          ],
          hasCountdown: true,
          initialCountdown: 35,
          primaryAction: 'Aceitar chat',
          primaryFeedback: 'Janela de atendimento ao vivo aberta no Agent com o histórico sincronizado ao chamado.',
          secondaryAction: 'Agora não',
          secondaryFeedback: 'Convite recusado. O técnico foi notificado.',
          previewFile: 'agent-support-chat.png',
          previewAlt: 'Janela de atendimento ao vivo do Discovery Agent.',
        },
        {
          id: 'remote-consent',
          chipLabel: 'Acesso remoto',
          tone: 'remote' as const,
          sourceTag: 'Discovery Agent · Consentimento remoto',
          title: 'Solicitação de acesso remoto ao computador',
          message: 'Lucas Mendes (NOC) solicita acesso remoto (tela, teclado e mouse). O acesso só é liberado após aprovação, quando a política exige consentimento.',
          details: [
            { label: 'Permissão', value: 'Tela, teclado e mouse' },
            { label: 'Motivo', value: 'Ajuste de VPN (#TK-2048)' },
            { label: 'Transparência', value: 'Banner visível no topo' },
          ],
          hasCountdown: true,
          initialCountdown: 29,
          primaryAction: 'Permitir acesso',
          primaryFeedback: 'Sessão remota autorizada. O banner permanece visível no topo da tela durante o atendimento.',
          secondaryAction: 'Recusar',
          secondaryFeedback: 'Acesso negado. Nenhuma captura de tela foi iniciada.',
          previewFile: 'agent-remote-banner.png',
          previewAlt: 'Ilustração da área de trabalho Windows com o banner de sessão remota ativa do Discovery Agent.',
        },
        {
          id: 'store-done',
          chipLabel: 'Aplicativo instalado',
          tone: 'update' as const,
          sourceTag: 'Discovery Agent · Loja corporativa',
          title: 'Power BI Desktop instalado',
          message: 'O aplicativo solicitado na loja corporativa foi instalado silenciosamente via Winget e está disponível no Menu Iniciar.',
          details: [
            { label: 'Aplicativo', value: 'Power BI Desktop' },
            { label: 'Fonte', value: 'Winget homologado' },
            { label: 'Privilégios', value: 'Sem senha de administrador' },
          ],
          hasCountdown: false,
          initialCountdown: 0,
          primaryAction: 'Abrir Loja do Agent',
          primaryFeedback: 'Catálogo atualizado. Seis aplicativos corporativos estão disponíveis.',
          secondaryAction: '',
          secondaryFeedback: '',
          previewFile: 'agent-store.png',
          previewAlt: 'Loja corporativa do Discovery Agent.',
        },
      ],
    },

    supportAi: {
      label: 'Service desk e suporte assistido por IA',
      titlePrefix: 'Do autoatendimento ao',
      titleAccent: 'service desk assistido por IA',
      description:
        'A IA pode apoiar o colaborador no endpoint e fornecer contexto ao técnico no Console Web. O uso é opcional e depende do provedor, das ferramentas e das permissões configuradas por cada organização.',
      perspectiveLabel: 'Alternar entre visão do colaborador e do técnico',
      stages: [
        {
          step: '01',
          badge: 'No endpoint (Agent)',
          title: 'Autoatendimento com IA e MCP',
          description: 'O colaborador descreve o problema no chat do Agent. A IA pode consultar CPU, rede, impressoras e o spooler usando apenas as ferramentas MCP autorizadas, antes de abrir um chamado.',
        },
        {
          step: '02',
          badge: 'Triagem e SLA',
          title: 'Contexto e sugestões no Console Web',
          description: 'Quando o atendimento precisa de uma pessoa, o chamado pode reunir dados do dispositivo, artigos sugeridos da base de conhecimento e rascunhos de resposta, conforme a configuração de IA.',
        },
        {
          step: '03',
          badge: 'Resolução e CSAT',
          title: 'Chat, acesso remoto e automação',
          description: 'O técnico pode abrir chat ao vivo ou sessão remota, executar scripts e atualizações e encerrar o chamado com pesquisa de satisfação.',
        },
      ],
      perspectives: {
        employee: {
          tabLabel: 'Visão do colaborador (Agent)',
          badge: 'Discovery Agent · Autoatendimento',
          title: 'Autoatendimento no endpoint',
          description: 'Para problemas comuns, o colaborador pode usar o chat do Agent e acompanhar os chamados relacionados à sua estação, quando esses recursos estiverem habilitados.',
          highlights: [
            'Ferramentas MCP autorizadas para consultar métricas, impressoras e reiniciar o spooler',
            'Artigos da base de conhecimento apresentados em linguagem simples',
            'Abertura de chamados com anexos, captura anotada e dados do equipamento',
          ],
          file: 'agent-chat.png',
          alt: 'Chat do Discovery Agent com atendimento assistido por ferramentas MCP.',
        },
        technician: {
          tabLabel: 'Visão do técnico (Console Web)',
          badge: 'Console Web · Service desk',
          title: 'Atendimento com contexto do endpoint',
          description: 'No Console Web, a equipe acompanha SLA, aplica macros e templates, consulta sugestões de IA e atua no endpoint vinculado ao chamado.',
          highlights: [
            'Indicadores de fila, alertas de SLA, FRT e visões salvas por equipe',
            'Chamados abertos automaticamente por sensores e limiares',
            'Acesso direto a chat ao vivo, sessão remota e atualização de aplicativos',
          ],
          file: 'console-tickets-ai.png',
          alt: 'Console Web DiscoveryRMM exibindo a fila de chamados e indicadores de SLA.',
        },
      },
    },

    architecture: {
      label: 'Arquitetura',
      titlePrefix: 'Quatro camadas com',
      titleAccent: 'responsabilidades definidas',
      description:
        'O DiscoveryRMM separa agent, servidor, console web e infraestrutura em quatro camadas com responsabilidades distintas. Cada componente pode ser operado e escalado de forma independente.',
      components: [
        {
          name: 'Discovery Agent',
          description: 'Serviço instalado em endpoints Windows. Coleta inventário de hardware e software com coletores nativos, PowerShell e osquery, executa scripts, participa da distribuição P2P e mantém comunicação com o servidor via NATS, com fallback HTTPS REST/SSE. Inclui atualização automática.',
          tech: ['Go 1.27', 'Wails v3', 'NATS', 'libp2p'],
        },
        {
          name: 'DiscoveryRMM Server',
          description: 'API REST versionada em .NET 10 / ASP.NET Core, documentada com Scalar. Usa SSE para streams HTTP, NATS/JetStream para mensageria, Quartz.NET para tarefas agendadas, integração de IA com provedores compatíveis com OpenAI e Ollama e motor de abertura automática de chamados.',
          tech: ['.NET 10', 'ASP.NET Core', 'NATS/JetStream', 'REST + SSE'],
        },
        {
          name: 'Console Web',
          description: 'SPA em React 19 para dashboards, inventário, chamados, automação, relatórios e sessões remotas (tela, ConPTY, arquivos, proxy LAN e RDP/WebRDP). Consome a API REST, NATS sobre WebSocket e SSE.',
          tech: ['React 19', 'TypeScript 7', 'Vite 8', 'Tailwind 4'],
        },
        {
          name: 'Infraestrutura',
          description: 'PostgreSQL 15+ com pgvector para embeddings de IA e NATS 2.x com JetStream para mensageria assíncrona. Redis para cache, armazenamento local ou S3 compatível e OpenTelemetry opcional para observabilidade.',
          tech: ['PostgreSQL', 'Redis', 'NATS', 'S3 compatível'],
        },
      ],
      stackTitle: 'Stack Tecnológica',
      stackGroups: [
        {
          title: 'Agente Windows',
          items: [
            { label: 'Go 1.27', layer: 'Runtime' },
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
            { label: 'S3 compatível', layer: 'Storage' },
            { label: 'OpenTelemetry', layer: 'Observabilidade (opcional)' },
          ],
        },
      ],
      channelsTitle: 'Canais de release',
      channels: [
        { name: 'Dev', branch: 'dev', description: 'Disponível para avaliação' },
        { name: 'Beta', branch: 'beta', description: 'Planejado' },
        { name: 'Estável', branch: 'release', description: 'Planejado' },
        { name: 'LTS', branch: 'lts', description: 'Planejado' },
      ],
    },
    quickstart: {
      label: 'Instalação',
      titlePrefix: 'Instale o servidor Linux',
      titleAccent: 'em um comando',
      titleSuffix: '',
      description:
        'A branch dev é a única disponível para avaliação no momento. O comando abaixo baixa o instalador dessa branch para Ubuntu ou Debian. Atualizações do servidor são aplicadas manualmente.',
      bootstrapTitle: 'Bootstrap Linux (branch dev)',
      bootstrapDescription:
        'Instalação para avaliação em Ubuntu ou Debian. O script baixa o repositório, instala as dependências e provisiona os serviços do servidor.',
      terminalLabel: 'Linux · Bash',
      command: LINUX_BOOTSTRAP_COMMAND,
      copyLabel: 'Copiar comando',
      copiedLabel: 'Copiado',
      copyErrorLabel: 'Falha ao copiar',
      copyAriaLabel: 'Copiar comando de bootstrap Linux',
      channelsLabel: 'Variações do comando:',
      channelSelectedHint: 'Selecione uma opção para atualizar o comando.',
      channels: [
        'DISCOVERY_RELEASE_CHANNEL=dev',
        '--branch dev',
        'install_discovery_server.sh --mode update',
      ],
      docsInstallLink: 'Guia de instalação do servidor',
      docsRequirementsLink: 'Requisitos e dependências',
      systemRequirements: {
        title: 'Requisitos de sistema',
        server: {
          title: 'Servidor central (Linux x64)',
          badge: 'Linux x64 · Ubuntu ou Debian',
          minimumLabel: 'Mínimo',
          minimumSpec: '2 cores (vCPU) · 4 GB RAM · 50 GB SSD',
          recommendedLabel: 'Recomendado',
          recommendedSpec: '4 cores (vCPU) · 8-16 GB RAM · 100+ GB SSD',
          details: 'Inclui a API .NET 10, PostgreSQL 15+ (pgvector), NATS JetStream, Redis e armazenamento compatível com S3. IPv6 é recomendado para WebRTC e para o controle remoto.',
        },
        agent: {
          title: 'Endpoint Windows (Discovery Agent)',
          badge: '64 bits · Windows 10/11 ou Server 2016+',
          minimumLabel: 'Sistemas suportados',
          minimumSpec: 'Windows 10, Windows 11 ou Windows Server 2016+ (64 bits)',
          recommendedLabel: 'Componentes',
          recommendedSpec: 'Serviço em Go e WebView2',
          details: 'TPM 2.0 e SMBIOS UUID são recomendados para a recuperação de identidade após a reinstalação do Windows.',
        },
        scaleNoteBadge: 'Dimensionamento',
        scaleNote:
          'O consumo do servidor cresce com o número de agentes conectados, sessões remotas simultâneas, retenção de inventário e logs e uso de recursos de IA (pgvector). Habilite IPv6 quando possível para favorecer a negociação de NAT traversal no WebRTC.',
      },
      prerequisitesTitle: 'Pré-requisitos',
      prerequisites: [
        { name: 'Ubuntu ou Debian', extra: 'Linux x64 (preferencial)' },
        { name: 'Acesso root ou sudo', extra: 'necessário para instalar serviços' },
        { name: '.NET 10 SDK', extra: 'instalado pelo bootstrap' },
        { name: 'PostgreSQL 15+', extra: 'com pgvector' },
        { name: 'NATS Server 2.x', extra: 'com JetStream' },
        { name: 'Redis', extra: 'cache; instalado pelo bootstrap' },
        { name: 'Armazenamento S3 compatível', extra: 'local ou externo' },
        { name: 'IPv6', extra: 'recomendado para WebRTC' },
        { name: 'Proxy reverso e TLS', extra: 'HTTPS no servidor' },
      ],
    },

    howItWorks: {
      label: 'Fluxo de Trabalho',
      titlePrefix: 'Da instalação ao',
      titleAccent: 'monitoramento contínuo',
      description: 'Quatro etapas resumem o caminho: instalar o Agent, estabelecer a comunicação, coletar dados e executar ações.',
      steps: [
        {
          step: '01',
          title: 'Instalação do Agent',
          description: 'O Agent é instalado em endpoints Windows 10/11 ou Windows Server 2016+ e registrado no servidor com um Deploy Token. As credenciais emitidas no registro autenticam as conexões seguintes.',
        },
        {
          step: '02',
          title: 'Conexão com o servidor',
          description: 'A comunicação usa NATS 2.x com JetStream e autenticação via auth callout. Quando necessário, o Agent utiliza o fallback HTTPS REST/SSE.',
        },
        {
          step: '03',
          title: 'Coleta e monitoramento',
          description: 'O Agent coleta inventário de hardware e software, métricas de sistema e dados de sensores. O Console Web consolida essas informações e o servidor avalia limites e alertas.',
        },
        {
          step: '04',
          title: 'Ação e automação',
          description: 'A equipe executa scripts e pacotes, abre sessões remotas e utiliza regras de abertura automática de chamados e recursos de IA, conforme as permissões configuradas.',
        },
      ],
    },
    stats: {
      items: [
        { value: '12', label: 'Áreas funcionais' },
        { value: '4', label: 'Canais de release planejados' },
        { value: 'MIT', label: 'Licença open source' },
        { value: '.NET 10', label: 'Runtime do servidor' },
      ],
    },
    cta: {
      title: 'Avalie o DiscoveryRMM',
      description:
        'O projeto é open source sob licença MIT. A branch dev está disponível para avaliação; consulte o repositório, as orientações de instalação ou contribua com o projeto.',
      primaryButton: 'Ver no GitHub',
      secondaryButton: 'Guia de instalação',
      docsButton: 'Documentação',
      links: ['Servidor (API)', 'Discovery Agent', 'Documentação'],
    },
    footer: {
      tagline:
        'RMM e service desk open source para endpoints Windows. .NET 10 · PostgreSQL · NATS · Redis.',
      projectTitle: 'Projeto',
      projectLinks: ['Servidor (API)', 'Agent Windows', 'Documentação da API'],
      docsLink: 'Documentação',
      resourcesTitle: 'Recursos',
      resourcesLinks: ['Funcionalidades', 'Interface', 'Arquitetura', 'Instalação', 'Fluxo de implantação'],
      channelsTitle: 'Canais',
      channels: {
        dev: 'dev · Disponível para avaliação',
        beta: 'beta · Planejado',
        release: 'release · Planejado',
        lts: 'lts · Planejado',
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
      lastUpdatedDate: 'Dezembro de 2026',
      privacy: {
        badge: 'LGPD · Privacidade',
        title: 'Política de Privacidade e LGPD',
        lead: 'Esta política descreve como este site estático trata informações e esclarece as responsabilidades sobre dados pessoais em instâncias self-hosted do ecossistema DiscoveryRMM conforme a Lei Geral de Proteção de Dados (Lei nº 13.709/2018 — LGPD).',
        sections: [
          {
            heading: '1. Escopo desta página institucional',
            paragraphs: [
              'Este endereço (pedrostefanogv.github.io/DiscoveryRMM/) é uma página informativa estática e de código aberto. Ela não opera servidores de aplicação, não cria contas de usuário, não possui formulários de cadastro ou login e não coleta dados de instâncias self-hosted. As únicas ferramentas de medição deste site são o Google Tag Manager e a ferramenta de análise descritos na seção 2.',
            ],
          },
          {
            heading: '2. Dados tratados durante a navegação neste site',
            paragraphs: [
              'Este site utiliza o Google Tag Manager (googletagmanager.com), serviço do Google que carrega e gerencia as tags de medição do site a partir do container GTM-T8PF2DQF. O Tag Manager em si não cria perfis de navegação: ele apenas entrega ao navegador as tags configuradas no painel do Google. Ao carregar o container, o navegador busca o script nos servidores do Google, o que expõe dados técnicos padrão da requisição (como endereço IP e User-Agent) e permite que as tags publicadas no container enviem dados de navegação ao Google, conforme a Política de Privacidade da empresa (policies.google.com/privacy).',
              'Este site utiliza o Microsoft Clarity (clarity.ms), ferramenta de análise de uso da Microsoft, para entender como os visitantes percorrem a página por meio de mapas de calor e gravações de sessão. O Clarity registra interações (cliques, rolagem e movimento do mouse) e dados técnicos do navegador e do dispositivo, como endereço IP, tipo de navegador, sistema operacional e resolução de tela. A página não possui formulários de cadastro ou login. O campo de busca da documentação é processado localmente no navegador e não envia o texto a um servidor; ainda assim, não recomendamos digitar dados pessoais ou credenciais nesse campo.',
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
            heading: '3. Estado de pré-lançamento e recursos com IA',
            paragraphs: [
              'O ecossistema encontra-se em desenvolvimento ativo. Valide atualizações em um ambiente de homologação antes de implantar em produção.',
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
      cta: 'Install the dev build',
      openMenuLabel: 'Open navigation menu',
      closeMenuLabel: 'Close navigation menu',
      languageSwitcherLabel: 'Select language',
      languageOptionLabel: 'Switch language to',
      switchToLightLabel: 'Switch to light theme',
      switchToDarkLabel: 'Switch to dark theme',
    },
    hero: {
      rotatingItems: ['Windows 10/11', 'Windows Server', 'workstations', 'servers'],
      badge: 'Open source under the MIT license',
      titlePrefix: 'Open-source RMM for',
      titleAccentPrimary: 'Windows endpoints',
      titleMiddle: '',
      titleAccentSecondary: '',
      subtitlePrefix: 'Inventory, monitoring, application management, and support in one platform for',
      subtitleSuffix:
        '. AI and MCP tools are optional and follow the policies defined by your team.',
      noticeAriaLabel: 'Project status notice',
      noticeBadge: 'Pre-release · dev branch',
      noticeText:
        'The dev branch is available for evaluation and staging. Beta, release, and LTS channels will be published after stabilization. We do not recommend using the dev branch in production.',
      primaryCta: 'View the interface',
      agentCta: 'Explore Discovery Agent',
      installCta: 'Install the dev build',
      docsCta: 'Open documentation',
      previewTabsAriaLabel: 'Switch between interface previews',
      previewTabs: [
        {
          id: 'console-dashboard',
          label: 'Web Console · Dashboard',
          file: 'console-dashboard.png',
          alt: 'DiscoveryRMM Web Console operational dashboard showing online agents, tickets, SLA, and patch compliance.',
          highlight: 'Online agents, tickets, and patch compliance',
        },
        {
          id: 'console-tickets-ai',
          label: 'Web Console · Tickets & SLA',
          file: 'console-tickets-ai.png',
          alt: 'DiscoveryRMM Web Console Tickets view with the queue, priorities, and SLA indicators.',
          highlight: 'Ticket queue, priorities, and SLA indicators',
        },
        {
          id: 'agent-chat',
          label: 'Discovery Agent · AI Chat',
          file: 'agent-chat.png',
          alt: 'Discovery Agent showing an endpoint diagnostic performed with MCP tools.',
          highlight: 'Endpoint diagnostics with authorised MCP tools',
        },
      ],
    },
    features: {
      label: 'Capabilities',
      titlePrefix: 'Features for operating',
      titleAccent: 'Windows endpoints',
      titleSuffix: '',
      statusBadge: 'Pre-release',
      description:
        'Inventory, monitoring, remote access, automation, application management, and service desk in one environment, with AI-assisted support.',
      filterLabel: 'Filter capabilities by area',
      filters: [
        { id: 'all', label: 'All (12)' },
        { id: 'security', label: 'Security and IAM' },
        { id: 'remote', label: 'Operations and remote access' },
        { id: 'itsm', label: 'AI and service desk' },
        { id: 'automation', label: 'Automation and deployment' },
      ],
      docsCta: 'Review module configuration and integrations',
      items: [
        {
          title: 'Authentication and access control',
          description: 'JWT authentication, API keys, and MFA with TOTP, FIDO2, and WebAuthn. Passwords are protected with Argon2, with rate limiting on critical endpoints.',
        },
        {
          title: 'Endpoint inventory',
          description: 'Hardware, software, and network collection using native collectors and PowerShell or osquery queries. Searchable inventory, history, and data by client and site.',
        },
        {
          title: 'AI-assisted support',
          description: 'Integration with OpenRouter, OpenAI-compatible providers, or local Ollama. Includes triage, semantic-search reply suggestions, MCP tool chat governed by policies, and cost controls.',
        },
        {
          title: 'Tickets and SLA',
          description: 'Queues, templates, custom fields, SLA calendars, escalation, macros, satisfaction surveys, and email, webhook, and browser push notifications.',
        },
        {
          title: 'Automatic ticket creation',
          description: 'Rules driven by sensors, thresholds, and events create tickets with deduplication. They can also trigger scripts and notifications.',
        },
        {
          title: 'Remote access',
          description: 'Sessions over NATS for remote screen (WebP/JPEG), RDP/WebRDP, interactive terminal via ConPTY, files, processes, LAN HTTP/TCP proxy, remote debugging, and recording. Consent follows the configured policy.',
        },
        {
          title: 'Script and application automation',
          description: 'PowerShell or CMD scripts, custom packages, and silent installations on demand or on a schedule. Versioned library, triggers, and audit trail.',
        },
        {
          title: 'P2P distribution',
          description: 'Agents share files and artifacts through libp2p, reducing dependence on the central server and WAN consumption. Integrity is validated with SHA-256.',
        },
        {
          title: 'Applications and provisioning',
          description: 'Winget, Chocolatey, and custom package catalog, Zero-Touch provisioning (Unattend, GPO, and Intune), and endpoint identity recovery through TPM 2.0 and SMBIOS. Includes automatic Agent updates.',
        },
        {
          title: 'Reports and audit',
          description: 'XLSX, CSV, and Markdown reports (PDF through browser printing), with scheduling, execution history, filter presets, and configuration audit.',
        },
        {
          title: 'Knowledge base and MCP',
          description: 'Versioned articles with semantic search through embeddings (pgvector, optional) and MCP tools executed according to the permissions defined for AI.',
        },
        {
          title: 'Multi-client and IAM',
          description: 'Client → Site → Agent hierarchy, departments, groups, roles, and granular permissions, custom fields, and scoped deployment tokens.',
        },
      ],
      highlightsTitle: 'Provisioning, recovery, and application delivery',
      highlights: [
        {
          badge: 'Zero-Touch',
          title: 'Zero-Touch provisioning (Unattend, GPO, and Intune)',
          description: 'Windows endpoint deployment without manual intervention using Deploy Tokens per client and site, SYSTEM service registration, and immediate console enrollment.',
        },
        {
          badge: 'Recovery',
          title: 'Identity recovery after Windows reinstallation',
          description: 'TPM 2.0 EK and SMBIOS UUID let the endpoint be associated with its original record again, preserving history and policies and reapplying applications.',
        },
        {
          badge: 'Applications',
          title: 'Application automation and self-service',
          description: 'Silent installations and batch updates with Winget, Chocolatey, and custom packages. IT-approved applications are available in the Agent Store without requiring administrator privileges from the user.',
        },
      ],
    },

    showcase: {
      label: 'Product interface',
      titlePrefix: 'Explore the',
      titleAccent: 'product interface',
      description:
        'Demonstration images of the Web Console and Discovery Agent, using fictional data. Web Console images follow the light or dark theme selected on the site.',
      filterAriaLabel: 'Filter images by component',
      filters: [
        { id: 'all', label: 'All (11)' },
        { id: 'console', label: 'Web Console (5)' },
        { id: 'agent', label: 'Discovery Agent (6)' },
      ],
      tablistLabel: 'DiscoveryRMM interface images',
      expandLabel: 'Expand image',
      closeLightboxLabel: 'Close enlarged view',
      lightboxLabel: 'Enlarged image view',
      sourceBadges: {
        console: 'Web Console · React 19',
        agent: 'Windows Agent · Wails v3',
      },
      items: [
        {
          id: 'console-dashboard',
          tabLabel: 'Dashboard',
          title: 'Web Console — Operational dashboard',
          caption: 'Consolidated view of the Windows fleet: online agents, open tickets, patch compliance, and updates. Demonstration data.',
          alt: 'DiscoveryRMM Web Console operational dashboard showing agent, ticket, and patch compliance indicators.',
          file: 'console-dashboard.png',
          sourceType: 'console',
        },
        {
          id: 'console-tickets-ai',
          tabLabel: 'Tickets and SLA',
          title: 'Web Console — Ticket queue and SLA',
          caption: 'Ticket queue with SLA indicators, saved filters, priorities, and team views. Demonstration data.',
          alt: 'DiscoveryRMM Web Console Tickets screen showing SLA indicators, queue filters, and the ticket table.',
          file: 'console-tickets-ai.png',
          sourceType: 'console',
        },
        {
          id: 'console-agents',
          tabLabel: 'Agent fleet',
          title: 'Web Console — Agent fleet',
          caption: 'List of monitored endpoints with connection status, client, site, and signed-in user. Demonstration data.',
          alt: 'DiscoveryRMM Web Console Agents screen showing Windows endpoint cards.',
          file: 'console-agents.png',
          sourceType: 'console',
        },
        {
          id: 'console-modules',
          tabLabel: 'Automation',
          title: 'Web Console — Automation',
          caption: 'Automation overview with scripts, tasks, operations, audit, and automatic labels. Demonstration data.',
          alt: 'DiscoveryRMM Web Console Automation overview showing scripts, tasks, operations, and audit.',
          file: 'console-modules.png',
          sourceType: 'console',
        },
        {
          id: 'console-login',
          tabLabel: 'Login and MFA',
          title: 'Web Console — Authentication',
          caption: 'Web Console sign-in screen with MFA support (TOTP, FIDO2, and WebAuthn), guided first access, and light/dark theme.',
          alt: 'DiscoveryRMM Web Console sign-in screen with username and password fields and two-step authentication guidance.',
          file: 'console-login.png',
          sourceType: 'console',
        },
        {
          id: 'agent-chat',
          tabLabel: 'AI chat',
          title: 'Discovery Agent — AI chat',
          caption: 'Endpoint chat with diagnostics assisted by MCP tools and action confirmation. Demonstration data.',
          alt: 'Discovery Agent AI chat interface showing a diagnostic performed with MCP tools.',
          file: 'agent-chat.png',
          sourceType: 'agent',
        },
        {
          id: 'agent-store',
          tabLabel: 'Application store',
          title: 'Discovery Agent — Application store',
          caption: 'Corporate catalog with approved applications by source (Winget, Chocolatey, or custom package) and installation status. Demonstration data.',
          alt: 'Discovery Agent Store showing six corporate applications and their installation status.',
          file: 'agent-store.png',
          sourceType: 'agent',
        },
        {
          id: 'agent-tickets',
          tabLabel: 'Tickets',
          title: 'Discovery Agent — Endpoint tickets',
          caption: 'Tickets linked to the endpoint with status, priority, assignee, and SLA information. Demonstration data.',
          alt: 'Discovery Agent Support tab showing tickets linked to the endpoint.',
          file: 'agent-tickets.png',
          sourceType: 'agent',
        },
        {
          id: 'agent-support-chat',
          tabLabel: 'Live support',
          title: 'Discovery Agent — Live support',
          caption: 'Live conversation between the employee and the technician, linked to the ticket and retaining message history. Demonstration data.',
          alt: 'Discovery Agent Live Support tab showing a conversation between employee and technician.',
          file: 'agent-support-chat.png',
          sourceType: 'agent',
        },
        {
          id: 'agent-consent-prompts',
          tabLabel: 'Notices and consent',
          title: 'Discovery Agent — Update and consent notices',
          caption: 'Illustration of update notices, chat invitations, and remote access requests shown on the endpoint. Demonstration data.',
          alt: 'Illustration of three Discovery Agent notices: application update, chat invitation, and remote access consent.',
          file: 'agent-consent-prompts.png',
          sourceType: 'agent',
        },
        {
          id: 'agent-remote-banner',
          tabLabel: 'Active remote session',
          title: 'Discovery Agent — Remote session banner',
          caption: 'Illustration of the remote session banner shown on the desktop during support, with the responsible technician and session time. Demonstration data.',
          alt: 'Illustration of a Windows desktop with the Discovery Agent active remote session banner.',
          file: 'agent-remote-banner.png',
          sourceType: 'agent',
        },
      ],
    },

    agentExperience: {
      label: 'Discovery Agent on the endpoint',
      titlePrefix: 'The Discovery Agent in',
      titleAccent: 'the employee workflow',
      description:
        'Discovery Agent provides a corporate app store, AI chat, ticket tracking, and update notices, with consent controls on Windows.',
      simulatorBadge: 'Interactive demonstration',
      simulatorTitle: 'Agent notices on Windows — example scenarios',
      simulatorTabsLabel: 'Discovery Agent notice scenarios',
      pauseLabel: 'Pause auto-advance',
      resumeLabel: 'Resume auto-advance',
      nextLabel: 'Next scenario',
      countdownPrefix: 'Auto-advance in',
      capabilities: [
        {
          title: 'Corporate application store',
          description: 'Employees install and update IT-approved applications (Winget, Chocolatey, or internal packages) through the Agent without needing an administrator password.',
        },
        {
          title: 'AI chat with MCP tools',
          description: 'Before opening a ticket, employees can describe the issue in chat. AI checks CPU, printers, and services and runs only the MCP tools authorised by policy.',
        },
        {
          title: 'Update and reinstall notices',
          description: 'Before closing or reinstalling an application, the Agent shows a notice with context and lets the user defer or start the update, according to policy.',
        },
        {
          title: 'Consent and session banner',
          description: 'Chat invitations and remote access requests may require approval, according to policy. During the session, a banner remains visible and is excluded from capture.',
        },
      ],
      scenarios: [
        {
          id: 'app-update',
          chipLabel: 'Application update',
          tone: 'update' as const,
          sourceTag: 'Discovery Agent · Scheduled update',
          title: 'Google Chrome Enterprise will be updated (v132 → v133)',
          message: 'An IT-approved security update is available. The browser will close and reinstall when the countdown ends.',
          details: [
            { label: 'Application', value: 'Google Chrome Enterprise' },
            { label: 'Action', value: 'Update and reinstall' },
            { label: 'Policy', value: '15 min deferral allowed' },
          ],
          hasCountdown: true,
          initialCountdown: 45,
          primaryAction: 'Update now',
          primaryFeedback: 'Update started in the background. The user will be notified when it completes.',
          secondaryAction: 'Defer 15 min',
          secondaryFeedback: 'Update deferred for 15 minutes. The Agent rescheduled the run.',
          previewFile: 'agent-consent-prompts.png',
          previewAlt: 'Illustration of Discovery Agent notices for application updates, chat, and remote access.',
        },
        {
          id: 'app-reinstall',
          chipLabel: 'Application reinstall',
          tone: 'update' as const,
          sourceTag: 'Discovery Agent · Repair and reinstall',
          title: 'FortiClient VPN will be reinstalled by IT policy',
          message: 'An integrity failure was detected in the VPN client. The Agent will reinstall corporate package v7.4.1 while preserving connection profiles.',
          details: [
            { label: 'Package', value: 'FortiClient VPN v7.4.1' },
            { label: 'Source', value: 'P2P distribution and Store' },
            { label: 'Impact', value: 'Reconnects in ~20 s' },
          ],
          hasCountdown: true,
          initialCountdown: 30,
          primaryAction: 'Reinstall now',
          primaryFeedback: 'Reinstall started. Corporate profiles preserved and log attached to ticket #TK-2048.',
          secondaryAction: 'Defer 15 min',
          secondaryFeedback: 'Reinstall deferred. It will run in the next available window.',
          previewFile: 'agent-store.png',
          previewAlt: 'Discovery Agent Store showing managed packages and updates.',
        },
        {
          id: 'chat-invite',
          chipLabel: 'Chat invitation',
          tone: 'chat' as const,
          sourceTag: 'Discovery Agent · Live support',
          title: 'IT Support would like to start a chat',
          message: 'Analyst Lucas Mendes (NOC) requested a live conversation linked to ticket #TK-2048 about the corporate VPN.',
          details: [
            { label: 'Analyst', value: 'Lucas Mendes (NOC)' },
            { label: 'Ticket', value: '#TK-2048' },
            { label: 'Record', value: 'Saved to history' },
          ],
          hasCountdown: true,
          initialCountdown: 35,
          primaryAction: 'Accept chat',
          primaryFeedback: 'Live support window opened in the Agent with history synchronised to the ticket.',
          secondaryAction: 'Not now',
          secondaryFeedback: 'Invitation declined. The technician has been notified.',
          previewFile: 'agent-support-chat.png',
          previewAlt: 'Discovery Agent live support window.',
        },
        {
          id: 'remote-consent',
          chipLabel: 'Remote access',
          tone: 'remote' as const,
          sourceTag: 'Discovery Agent · Remote consent',
          title: 'Remote access request for this computer',
          message: 'Lucas Mendes (NOC) requests remote access (screen, keyboard, and mouse). Access is only granted after approval when policy requires consent.',
          details: [
            { label: 'Permission', value: 'Screen, keyboard, and mouse' },
            { label: 'Reason', value: 'VPN adjustment (#TK-2048)' },
            { label: 'Visibility', value: 'Banner at the top of the screen' },
          ],
          hasCountdown: true,
          initialCountdown: 29,
          primaryAction: 'Allow access',
          primaryFeedback: 'Remote session authorised. The banner remains visible at the top of the screen during support.',
          secondaryAction: 'Decline',
          secondaryFeedback: 'Access denied. No screen capture was started.',
          previewFile: 'agent-remote-banner.png',
          previewAlt: 'Illustration of a Windows desktop with the Discovery Agent active remote session banner.',
        },
        {
          id: 'store-done',
          chipLabel: 'Application installed',
          tone: 'update' as const,
          sourceTag: 'Discovery Agent · Corporate Store',
          title: 'Power BI Desktop installed',
          message: 'The application requested from the corporate store was silently installed through Winget and is available in the Start Menu.',
          details: [
            { label: 'Application', value: 'Power BI Desktop' },
            { label: 'Source', value: 'Approved Winget' },
            { label: 'Privileges', value: 'No administrator password required' },
          ],
          hasCountdown: false,
          initialCountdown: 0,
          primaryAction: 'Open Agent Store',
          primaryFeedback: 'Catalog updated. Six corporate applications are available.',
          secondaryAction: '',
          secondaryFeedback: '',
          previewFile: 'agent-store.png',
          previewAlt: 'Discovery Agent corporate store.',
        },
      ],
    },

    supportAi: {
      label: 'Service desk and AI-assisted support',
      titlePrefix: 'From self-service to an',
      titleAccent: 'AI-assisted service desk',
      description:
        'AI can support employees on the endpoint and give technicians context in the Web Console. Its use is optional and depends on the provider, tools, and permissions configured by each organisation.',
      perspectiveLabel: 'Switch between the employee and technician views',
      stages: [
        {
          step: '01',
          badge: 'On the endpoint (Agent)',
          title: 'Self-service with AI and MCP',
          description: 'Employees describe the issue in the Agent chat. AI can inspect CPU, network, printers, and the spooler using only authorised MCP tools before opening a ticket.',
        },
        {
          step: '02',
          badge: 'Triage and SLA',
          title: 'Context and suggestions in the Web Console',
          description: 'When human assistance is needed, the ticket can bring together device data, suggested knowledge base articles, and drafted replies, according to the AI configuration.',
        },
        {
          step: '03',
          badge: 'Resolution and CSAT',
          title: 'Chat, remote access, and automation',
          description: 'Technicians can start a live chat or remote session, run scripts and updates, and close the ticket with a satisfaction survey.',
        },
      ],
      perspectives: {
        employee: {
          tabLabel: 'Employee view (Agent)',
          badge: 'Discovery Agent · Self-service',
          title: 'Self-service on the endpoint',
          description: 'For common issues, employees can use Agent chat and track tickets related to their workstation when these features are enabled.',
          highlights: [
            'Authorised MCP tools to inspect metrics and printers and restart the spooler',
            'Knowledge base articles presented in plain language',
            'Ticket creation with attachments, annotated capture, and device context',
          ],
          file: 'agent-chat.png',
          alt: 'Discovery Agent chat with support assisted by MCP tools.',
        },
        technician: {
          tabLabel: 'Technician view (Web Console)',
          badge: 'Web Console · Service desk',
          title: 'Support with endpoint context',
          description: 'In the Web Console, the team tracks SLA, applies macros and templates, reviews AI suggestions, and acts on the endpoint linked to the ticket.',
          highlights: [
            'Queue indicators, SLA alerts, FRT, and saved team views',
            'Tickets opened automatically by sensors and thresholds',
            'Direct access to live chat, remote sessions, and application updates',
          ],
          file: 'console-tickets-ai.png',
          alt: 'DiscoveryRMM Web Console showing the ticket queue and SLA indicators.',
        },
      },
    },

    architecture: {
      label: 'Architecture',
      titlePrefix: 'Four layers with',
      titleAccent: 'defined responsibilities',
      description:
        'DiscoveryRMM separates the agent, server, web console, and infrastructure into four layers with distinct responsibilities. Each component can be operated and scaled independently.',
      components: [
        {
          name: 'Discovery Agent',
          description: 'Service installed on Windows endpoints. It collects hardware and software inventory with native collectors, PowerShell, and osquery, runs scripts, participates in P2P distribution, and communicates with the server over NATS with HTTPS REST/SSE fallback. Includes automatic updates.',
          tech: ['Go 1.27', 'Wails v3', 'NATS', 'libp2p'],
        },
        {
          name: 'DiscoveryRMM Server',
          description: 'Versioned REST API on .NET 10 / ASP.NET Core, documented with Scalar. It uses SSE for HTTP streams, NATS/JetStream for messaging, Quartz.NET for scheduled jobs, AI integration with OpenAI-compatible providers and Ollama, and an automatic ticket engine.',
          tech: ['.NET 10', 'ASP.NET Core', 'NATS/JetStream', 'REST + SSE'],
        },
        {
          name: 'Web Console',
          description: 'A React 19 SPA for dashboards, inventory, tickets, automation, reports, and remote sessions (screen, ConPTY, files, LAN proxy, and RDP/WebRDP). It consumes the REST API, NATS over WebSocket, and SSE.',
          tech: ['React 19', 'TypeScript 7', 'Vite 8', 'Tailwind 4'],
        },
        {
          name: 'Infrastructure',
          description: 'PostgreSQL 15+ with pgvector for AI embeddings and NATS 2.x with JetStream for asynchronous messaging. Redis for cache, local or S3-compatible storage, and optional OpenTelemetry for observability.',
          tech: ['PostgreSQL', 'Redis', 'NATS', 'S3-compatible'],
        },
      ],
      stackTitle: 'Technology Stack',
      stackGroups: [
        {
          title: 'Windows Agent',
          items: [
            { label: 'Go 1.27', layer: 'Runtime' },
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
            { label: 'S3 compatível', layer: 'Storage' },
            { label: 'OpenTelemetry', layer: 'Observability (optional)' },
          ],
        },
      ],
      channelsTitle: 'Release channels',
      channels: [
        { name: 'Dev', branch: 'dev', description: 'Available for evaluation' },
        { name: 'Beta', branch: 'beta', description: 'Planned' },
        { name: 'Stable', branch: 'release', description: 'Planned' },
        { name: 'LTS', branch: 'lts', description: 'Planned' },
      ],
    },
    quickstart: {
      label: 'Installation',
      titlePrefix: 'Install the Linux server',
      titleAccent: 'with one command',
      titleSuffix: '',
      description:
        'The dev branch is the only channel currently available for evaluation. The command below downloads its installer for Ubuntu or Debian. Server updates are applied manually.',
      bootstrapTitle: 'Linux bootstrap (dev branch)',
      bootstrapDescription:
        'Evaluation installation for Ubuntu or Debian. The script downloads the repository, installs dependencies, and provisions the server services.',
      terminalLabel: 'Linux · Bash',
      command: LINUX_BOOTSTRAP_COMMAND,
      copyLabel: 'Copy command',
      copiedLabel: 'Copied',
      copyErrorLabel: 'Copy failed',
      copyAriaLabel: 'Copy the Linux bootstrap command',
      channelsLabel: 'Command variations:',
      channelSelectedHint: 'Select an option to update the command.',
      channels: [
        'DISCOVERY_RELEASE_CHANNEL=dev',
        '--branch dev',
        'install_discovery_server.sh --mode update',
      ],
      docsInstallLink: 'Server installation guide',
      docsRequirementsLink: 'Requirements and dependencies',
      systemRequirements: {
        title: 'System requirements',
        server: {
          title: 'Central server (Linux x64)',
          badge: 'Linux x64 · Ubuntu or Debian',
          minimumLabel: 'Minimum',
          minimumSpec: '2 cores (vCPU) · 4 GB RAM · 50 GB SSD',
          recommendedLabel: 'Recommended',
          recommendedSpec: '4 cores (vCPU) · 8-16 GB RAM · 100+ GB SSD',
          details: 'Includes the .NET 10 API, PostgreSQL 15+ (pgvector), NATS JetStream, Redis, and S3-compatible storage. IPv6 is recommended for WebRTC and remote control.',
        },
        agent: {
          title: 'Windows endpoint (Discovery Agent)',
          badge: '64-bit · Windows 10/11 or Server 2016+',
          minimumLabel: 'Supported systems',
          minimumSpec: 'Windows 10, Windows 11, or Windows Server 2016+ (64-bit)',
          recommendedLabel: 'Components',
          recommendedSpec: 'Go service and WebView2',
          details: 'TPM 2.0 and SMBIOS UUID are recommended for identity recovery after Windows reinstallation.',
        },
        scaleNoteBadge: 'Sizing',
        scaleNote:
          'Server consumption grows with connected agents, concurrent remote sessions, inventory and log retention, and AI workloads (pgvector). Enable IPv6 where possible to support NAT traversal negotiation in WebRTC.',
      },
      prerequisitesTitle: 'Prerequisites',
      prerequisites: [
        { name: 'Ubuntu or Debian', extra: 'Linux x64 (preferred)' },
        { name: 'root or sudo access', extra: 'required to install services' },
        { name: '.NET 10 SDK', extra: 'installed by the bootstrap' },
        { name: 'PostgreSQL 15+', extra: 'with pgvector' },
        { name: 'NATS Server 2.x', extra: 'with JetStream' },
        { name: 'Redis', extra: 'cache; installed by the bootstrap' },
        { name: 'S3-compatible storage', extra: 'local or external' },
        { name: 'IPv6', extra: 'recommended for WebRTC' },
        { name: 'Reverse proxy and TLS', extra: 'HTTPS on the server' },
      ],
    },

    howItWorks: {
      label: 'Workflow',
      titlePrefix: 'From installation to',
      titleAccent: 'continuous monitoring',
      description: 'Four stages outline the path: install the Agent, establish communication, collect data, and take action.',
      steps: [
        {
          step: '01',
          title: 'Agent installation',
          description: 'The Agent is installed on Windows 10/11 or Windows Server 2016+ endpoints and registered with the server using a Deploy Token. The credentials issued during registration authenticate subsequent connections.',
        },
        {
          step: '02',
          title: 'Server connection',
          description: 'Communication uses NATS 2.x with JetStream and auth callout authentication. When needed, the Agent falls back to HTTPS REST/SSE.',
        },
        {
          step: '03',
          title: 'Collection and monitoring',
          description: 'The Agent collects hardware and software inventory, system metrics, and sensor data. The Web Console consolidates this information and the server evaluates thresholds and alerts.',
        },
        {
          step: '04',
          title: 'Action and automation',
          description: 'The team runs scripts and packages, opens remote sessions, and uses automatic ticket rules and AI features according to the configured permissions.',
        },
      ],
    },
    stats: {
      items: [
        { value: '12', label: 'Functional areas' },
        { value: '4', label: 'Planned release channels' },
        { value: 'MIT', label: 'Open-source license' },
        { value: '.NET 10', label: 'Server runtime' },
      ],
    },
    cta: {
      title: 'Evaluate DiscoveryRMM',
      description:
        'The project is open source under the MIT license. The dev branch is available for evaluation; explore the repository, read the installation guidance, or contribute to the project.',
      primaryButton: 'View on GitHub',
      secondaryButton: 'Installation guide',
      docsButton: 'Documentation',
      links: ['Server (API)', 'Discovery Agent', 'Documentation'],
    },
    footer: {
      tagline:
        'Open-source RMM and service desk for Windows endpoints. .NET 10 · PostgreSQL · NATS · Redis.',
      projectTitle: 'Project',
      projectLinks: ['Server (API)', 'Windows Agent', 'API documentation'],
      docsLink: 'Documentation',
      resourcesTitle: 'Resources',
      resourcesLinks: ['Features', 'Interface', 'Architecture', 'Installation', 'Deployment workflow'],
      channelsTitle: 'Channels',
      channels: {
        dev: 'dev · Available for evaluation',
        beta: 'beta · Planned',
        release: 'release · Planned',
        lts: 'lts · Planned',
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
      lastUpdatedDate: 'December 2026',
      privacy: {
        badge: 'LGPD · Privacy',
        title: 'Privacy Policy & LGPD Notice',
        lead: 'This policy explains how this static website handles information and clarifies personal-data controller responsibilities for self-hosted DiscoveryRMM deployments, aligned with Brazil’s General Data Protection Law (LGPD — Law No. 13.709/2018).',
        sections: [
          {
            heading: '1. Scope of this institutional website',
            paragraphs: [
              'This site (pedrostefanogv.github.io/DiscoveryRMM/) is a static, open-source informational page. It does not run application servers, create user accounts, host registration or login forms, or collect data from self-hosted deployments. The only measurement tools on this site are Google Tag Manager and the analytics tool described in section 2.',
            ],
          },
          {
            heading: '2. Data processed while browsing this website',
            paragraphs: [
              'This site uses Google Tag Manager (googletagmanager.com), a Google service that loads and manages the site’s measurement tags from the GTM-T8PF2DQF container. The Tag Manager itself does not build browsing profiles: it only delivers the tags configured in the Google panel to the browser. When the container loads, the browser fetches the script from Google’s servers, which exposes standard request data (such as IP address and User-Agent) and allows the tags published in the container to send browsing data to Google, under the company’s Privacy Policy (policies.google.com/privacy).',
              'This site uses Microsoft Clarity (clarity.ms), Microsoft’s usage-analytics tool, to understand how visitors navigate the page using heatmaps and session recordings. Clarity records interactions (clicks, scrolling, and mouse movement) and technical browser/device data such as IP address, browser type, operating system, and screen resolution. The page has no registration or login forms. The documentation search field is processed locally in the browser and does not send its text to a server; we still recommend not entering personal data or credentials in that field.',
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
        lead: 'By accessing this website or using the open-source components of the DiscoveryRMM ecosystem, you agree to the licensing, authorised use, and operational responsibility terms below.',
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
            heading: '3. Pre-release status and AI features',
            paragraphs: [
              'The ecosystem is under active development. Validate updates in a staging environment before rolling out to production.',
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

  const setMeta = (selector: string, value: string) => {
    const tag = document.querySelector(selector);
    if (tag) {
      tag.setAttribute('content', value);
    }
  };

  setMeta('meta[name="description"]', meta.description);
  setMeta('meta[property="og:title"]', document.title);
  setMeta('meta[property="og:description"]', meta.description);
  setMeta('meta[name="twitter:title"]', document.title);
  setMeta('meta[name="twitter:description"]', meta.description);
  setMeta('meta[property="og:locale"]', language === 'pt-BR' ? 'pt_BR' : 'en_US');
  setMeta('meta[property="og:locale:alternate"]', language === 'pt-BR' ? 'en_US' : 'pt_BR');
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
