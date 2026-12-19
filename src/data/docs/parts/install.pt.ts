import type { DocSection } from '../types';

/**
 * Parte 1 — Instalação e Implantação (pt-BR).
 * Capítulos 1.1 a 1.12: arquitetura, requisitos, servidor, console, cadastro de
 * clientes/sites, campos personalizados, deploy, agent, zero-touch e instalador mínimo.
 */
export const installPtSections: DocSection[] = [
  {
    id: 'overview',
    part: 'install',
    navLabel: '1.1. Visão geral & arquitetura',
    badge: 'Parte 1 · Capítulo 1 · Arquitetura',
    title: 'Como o DiscoveryRMM funciona de ponta a ponta',
    lead: 'Os quatro componentes do ecossistema, o transporte em tempo real e a organização desta documentação por papel.',
    blocks: [
      {
        type: 'paragraphs',
        items: [
          'O DiscoveryRMM é composto por quatro camadas desacopladas: o Servidor Central (.NET 10 / ASP.NET Core), o Console Web (React 19 + TypeScript + Vite PWA), o Discovery Agent para Windows (Go + Wails v3) e a Infraestrutura de dados e mensageria (PostgreSQL 15+ com pgvector, NATS 2.x com JetStream, Redis e object storage local/MinIO/S3).',
          'A documentação está organizada em três partes: Instalação (implantação do servidor e cadastro da estrutura), Operação (operação do parque) e Suporte & Usuário Final (atendimento e uso do Agent na estação de trabalho).',
        ],
      },
      {
        type: 'cards',
        title: 'Ponto de partida por perfil',
        items: [
          {
            title: 'Parte 1 — Instalação & Implantação',
            badge: 'Infraestrutura',
            description: 'Requisitos, servidor Linux, Console Web, cadastro de Clientes e Sites, campos personalizados, deploy, instalador mínimo e zero-touch.',
            meta: 'Começar pela Parte 1 →',
            href: '#/docs/requirements',
          },
          {
            title: 'Parte 2 — Operação do Parque',
            badge: 'NOC / TI',
            description: 'Frota de agentes, labels automáticas, acesso remoto, scripts, automações, software, patches, sensores, relatórios, chamados e IA.',
            meta: 'Ir para a Parte 2 →',
            href: '#/docs/interface',
          },
          {
            title: 'Parte 3 — Suporte & Usuário Final',
            badge: 'Service Desk',
            description: 'Chat de suporte, guia do colaborador, configuração por módulo com herança, diagnóstico de problemas e guias ponta a ponta.',
            meta: 'Ir para a Parte 3 →',
            href: '#/docs/support-chat',
          },
        ],
      },
      {
        type: 'code',
        title: 'Topologia de comunicação e subjects canônicos',
        language: 'text',
        snippet: `Discovery Agent (Windows) ──► POST /api/v1/agent-register (Deploy Token)
                           ◄── { agentId, token: "mdz_...", clientId, siteId }
                           ──► GET  /api/v1/agent-auth/me/configuration
                           ◄── { natsServerHost, natsUseWssExternal, policies }
                           ──► NATS Auth Callout ($SYS.REQ.USER.AUTH · Ed25519)
                           ◄── JWT dinâmico com ACL isolada por tenant

Console Web (React PWA)  ──► HTTPS REST + SSE  ──► API
                         ──► wss://host/nats   ──► NATS (tempo real)

Subjects canônicos:
  tenant.{clientId}.site.{siteId}.agent.{agentId}.{command|heartbeat|result|...}
  tenant.{clientId}.site.{siteId}.agent.{agentId}.remote.session.{sessionId}.{frame|event|control}

Streams JetStream por tenant:
  DISCOVERY_FANOUT_COMMANDS_{clientId}   ·   DISCOVERY_SUPPORT_CHAT_{clientId}`,
      },
      {
        type: 'table',
        caption: 'Canais de release e política de ambientes',
        headers: ['Canal / Branch', 'Público-alvo', 'Comportamento', 'Recomendação'],
        rows: [
          ['dev', 'Testes pré-lançamento', 'Desenvolvimento ativo (único canal utilizável no momento)', 'Use esta branch para testar antes do lançamento oficial'],
          ['beta', 'Pré-produção', 'Novas funcionalidades em validação final (em breve)', 'Será liberado após a estabilização da dev'],
          ['release (Estável)', 'Produção', 'Somente código validado e testado (em breve)', 'Será o padrão para produção após o lançamento'],
          ['lts', 'Long-Term Support', 'Foco em estabilidade e correções críticas (em breve)', 'Será liberado após a estabilização da release'],
        ],
      },
      {
        type: 'callout',
        tone: 'info',
        title: 'Herança de escopo',
        text: 'Quase toda configuração herda de Global → Cliente → Site → Agente: permissões, políticas de patch, sensores, automações, catálogo da App Store, janelas de manutenção e regras de SLA. Uma estrutura de Clientes e Sites bem definida na Parte 1 simplifica a operação descrita na Parte 2.',
      },
      {
        type: 'table',
        caption: 'Cobertura funcional: onde cada recurso é explicado',
        headers: ['Área da landing', 'Capítulos', 'Exemplo de uso e limite'],
        rows: [
          ['Autenticação e IAM', '2.19 Identidade, autenticação e permissões (IAM) · 1.5 Console Web, HTTPS e primeiro acesso', 'Senha com Argon2id, JWT de sessão e MFA TOTP/FIDO2; o papel de sistema Admin exige FIDO2. A concessão de papel é sempre por grupo, nos escopos Global, Cliente ou Site — não há escopo Agente no RBAC.'],
          ['Inventário', '2.2 Operação da frota · 1.12 Como o Agent funciona', 'Coleta de hardware, software, rede e recursos de Windows Server; a recoleta sob demanda usa "Recoletar inventário". Limites: 200 portas em escuta e 5.000 conexões por agente.'],
          ['Suporte com IA', '2.13 Conhecimento, IA e MCP · 3.1 Chat de suporte e atendimento · 2.12 Chamados e Service Board', 'Chat IA no endpoint e no contexto do chamado, com base de conhecimento e ferramentas MCP autorizadas. Limite: orçamento de tokens por requisição e cota diária por cliente.'],
          ['Chamados e SLA', '2.12 Chamados e Service Board · 2.17 Permissão de chamados por departamento', 'SLA em horas úteis com calendário, prioridade padrão e aviso percentual; CSAT de 1 a 5 após o encerramento. Limite: Tickets.View não basta para tratar chamado fora do time do departamento.'],
          ['Abertura automática de chamados', '2.12 Chamados e Service Board · 2.9 Sensores e limiares · 2.10 Sensores por script', 'Um sensor em Failing abre chamado após o número configurado de coletas e fecha quando normaliza. Limite: exige um Workflow State com IsFinal = true e respeita deduplicação e cooldown das regras.'],
          ['Acesso remoto', '2.4 Acesso remoto · 1.12 Como o Agent funciona', 'Tela (DXGI com fallback GDI), terminal (ConPTY), arquivos, registro e WebRDP. Limite: 5 sessões simultâneas por tipo por padrão; NoProxy=64 e NoRdp=128 restringem a sessão.'],
          ['Automação de scripts e apps', '2.5 Biblioteca de scripts · 2.6 Tarefas de automação · 2.7 Software e App Store · 2.8 Patches e Windows Update', 'Scripts versionados, tarefas por escopo e tag e Windows Update via WUA. Limite: a tarefa coletora só grava o campo com exit 0; a saída registrada é limitada a 4.000 caracteres.'],
          ['P2P', '2.18 Confiabilidade e internos · 2.6 Tarefas de automação · 2.2 Operação da frota', 'libp2p na LAN com mDNS/UDP 5353, TCP 41080–41120 e TCP/UDP 41121; pré-carga pelo comando p2ppreload. Sem peer, o agent usa a API central e depois o winget.'],
          ['Loja, Zero-Touch e atualizações', '2.7 Software e App Store · 1.11 Zero-Touch e pós-formatação · 1.12 Como o Agent funciona', 'App Store self-service com instalação pelo serviço SYSTEM; zero-touch por unattend/GPO/Intune; auto-update pela política AgentUpdatePolicyJson. Limite: rollout por percentual calculado sobre o agentId.'],
          ['Relatórios e auditoria', '2.11 Alertas, notificações e relatórios · 2.16 Governança e administração', 'Relatórios por dataset (agentHardware, softwareInventory, agentSensors) e trilha de auditoria com hash encadeado. Limite: retenção de amostras de 7 dias, eventos de 90 dias e rollups de 400 dias.'],
          ['Base de conhecimento e MCP', '2.13 Conhecimento, IA e MCP · 3.2 Guia do usuário final (Agent)', 'Artigos públicos e internos, busca semântica com pgvector e ferramentas MCP de sensores e conhecimento. Limite: a IA só acessa as ferramentas habilitadas em /settings/mcp-tools.'],
          ['Multi-cliente e IAM', '1.6 Cadastro de clientes · 1.7 Sites, departamentos e hierarquia · 2.19 IAM · 2.17 Permissão de chamados por departamento', 'Isolamento por Cliente/Site em todo o recurso e RBAC com escopo; a visibilidade de chamados cruza a ACL de Cliente/Site e o time do departamento. Limite: o escopo de papel não desce ao nível Agente.'],
        ],
      },
    ],
  },
  {
    id: 'requirements',
    part: 'install',
    navLabel: '1.2. Requisitos e dependências',
    badge: 'Parte 1 · Capítulo 2 · Pré-requisitos',
    title: 'Requisitos de sistema, bibliotecas e dependências',
    lead: 'Confirme o hardware do servidor Linux, as bibliotecas e serviços de infraestrutura e os requisitos dos endpoints Windows antes de iniciar a implantação.',
    blocks: [
      {
        type: 'table',
        caption: 'Hardware do Servidor Central (Linux x64)',
        headers: ['Perfil', 'vCPU', 'Memória', 'Disco', 'Uso típico'],
        rows: [
          ['Mínimo (avaliação / PoC)', '2 vCPU', '4 GB RAM', '50 GB SSD', 'Ambiente de teste, laboratório ou até ~50 agentes simultâneos'],
          ['Recomendado (produção)', '4 vCPU', '8-16 GB RAM', '100+ GB SSD (NVMe)', 'Produção real: centenas de agentes, sessões remotas concorrentes e relatórios'],
          ['Alta escala', '8+ vCPU', '16-32 GB RAM', '200+ GB NVMe', 'Milhares de agentes; separe banco, mensageria e object storage em hosts dedicados'],
        ],
      },
      {
        type: 'paragraphs',
        items: [
          'O DiscoveryRMM roda em servidor Linux x64 — preferencialmente Ubuntu 22.04/24.04 LTS (Debian 12+ também é suportado). O script de bootstrap Linux cuida da instalação dos pacotes e dos serviços systemd e exige acesso root ou sudo.',
          'O perfil mínimo (2 vCPU / 4 GB RAM / 50 GB SSD) serve para avaliação e provas de conceito. A partir daí o consumo cresce com o número de agentes, sessões remotas simultâneas, retenção de telemetria e volume de anexos — dimensione o disco conforme a sua política de retenção.',
        ],
      },
      {
        type: 'table',
        caption: 'Bibliotecas, runtimes e serviços instalados/provisionados',
        headers: ['Componente', 'Versão / Requisito', 'Papel no sistema'],
        rows: [
          ['.NET 10 + ASP.NET Core', 'Runtime / SDK .NET 10', 'API REST v1 do servidor e serviços hospedados'],
          ['PostgreSQL', '15+ com a extensão pgvector', 'Banco relacional único obrigatório em produção; pgvector habilita busca semântica'],
          ['pgvector', 'Extensão do PostgreSQL (CREATE EXTENSION vector)', 'Embeddings e busca vetorial para IA e correlação'],
          ['NATS Server', '2.x com JetStream habilitado', 'Mensageria em tempo real, subjects por tenant e streams de comandos/chat'],
          ['Redis', '7+ (recomendado em produção)', 'Cache de RBAC, presença de agentes e estado FIDO2/WebAuthn'],
          ['FluentMigrator / EF Core', 'EF Core 10 + FluentMigrator', 'Migrações versionadas do schema e acesso a dados'],
          ['Quartz.NET', 'Jobs agendados do servidor', 'Coleta, patch, sensores, relatórios e rotinas de manutenção'],
          ['Reverse proxy com TLS', 'nginx ou equivalente + certificado TLS válido', 'Termina HTTPS do Console/API e WebSocket seguro para o NATS'],
          ['Object Storage', 'Disco local, MinIO ou compatível com S3', 'Anexos, pacotes customizados, gravações de sessão e relatórios exportados'],
          ['OpenTelemetry', 'Opcional', 'Observabilidade e exportação de métricas/traces do servidor'],
        ],
      },
      {
        type: 'table',
        caption: 'Requisitos do Endpoint Windows (Discovery Agent)',
        headers: ['Item', 'Especificação', 'Detalhes'],
        rows: [
          ['Sistema Operacional', 'Windows 10 ou Windows 11, 64 bits (x64); Windows Server 2016 ou superior', 'Instalação via NSIS (.exe) ou Zero-Touch (unattend/GPO/Intune); Windows 7, 8 e 8.1 não são suportados'],
          ['Runtime UI', 'Microsoft Edge WebView2 Runtime', 'Incluído no fluxo do instalador; usado apenas por discovery-agent.exe'],
          ['Identidade de Hardware', 'TPM 2.0 + SMBIOS UUID (recomendado)', 'Impressão digital do endpoint e recuperação pós-formatação'],
          ['Privilégios', 'Instalador exige Administrador; serviço roda como SYSTEM', 'A UI Companion roda na sessão interativa do usuário'],
          ['Firewall Windows', 'Regras automáticas para perfis domain/private', 'Necessário apenas se o compartilhamento P2P (mDNS/UDP) estiver ativo na LAN'],
          ['Compilação do Agent (somente build)', 'Go 1.27.0 (go.mod) + Wails CLI v3 (wails3) + NSIS no PATH', 'Requisito apenas para compilar o Agent a partir do código-fonte; a instalação usa o binário pronto'],
        ],
      },
      {
        type: 'paragraphs',
        items: [
          'O Agent suporta Windows 10 e Windows 11 x64 e Windows Server 2016 ou superior. Windows 7, 8 e 8.1 não são suportados: o instalador aborta a instalação de propósito (código de saída 64), porque o toolchain Go e o WebView2 exigem Windows 10/Server 2016+. No Windows 10, os pisos internos são WebView2 1803+, curl.exe 1803+, SetProcessDpiAwarenessContext 1703+ e CreatePseudoConsole 1809+ (com fallback/checagem).',
          'Em servidores Windows, o Agent coleta ainda o inventário específico de Windows Server (roles e features, Hyper-V, RAID/BMC, Storage Spaces, sessões RDS e cluster de failover) quando o recurso está instalado no host. O capítulo 2.2 detalha a coleta e os limites.',
        ],
      },
      {
        type: 'callout',
        tone: 'info',
        title: 'Habilite IPv6 nos endpoints e no servidor',
        text: 'Recomendamos manter IPv6 habilitado (dual-stack) nas estações e no servidor: o WebRTC do controle remoto negocia candidatos diretos via STUN e, com conectividade IPv6, é muito mais provável estabelecer um caminho ponto a ponto sem relay — o que reduz latência e melhora o desempenho das sessões remotas.',
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Não use SQLite no servidor',
        text: 'O DiscoveryRMM recusa SQLite em runtime: PostgreSQL 15+ com a extensão pgvector é obrigatório. Instale o pacote pgvector no host do banco e habilite com CREATE EXTENSION IF NOT EXISTS vector; no database configurado.',
      },
    ],
  },
  {
    id: 'server-install',
    part: 'install',
    navLabel: '1.3. Instalação do servidor',
    badge: 'Parte 1 · Capítulo 3 · Setup do servidor',
    title: 'Instalação do servidor (bootstrap Linux)',
    lead: 'Passo a passo para instalar o DiscoveryRMM em um host Linux com o script de bootstrap e o wizard interativo (branch dev para testes pré-lançamento).',
    blocks: [
      {
        type: 'callout',
        tone: 'warning',
        title: 'Disponível no momento apenas na branch dev (pré-lançamento)',
        text: 'Para quem deseja testar o DiscoveryRMM antes do lançamento oficial, somente a versão da branch dev está utilizável neste momento. Os canais release, beta e lts serão liberados após a estabilização.',
      },
      {
        type: 'steps',
        title: 'Instalação via Bootstrap Wizard (Linux · branch dev)',
        items: [
          {
            title: '1. Prepare o host Ubuntu/Debian',
            description: 'Acesse como root ou usuário com sudo e garanta conectividade HTTPS de saída para GitHub e repositórios do sistema.',
          },
          {
            title: '2. Execute o Bootstrap Wizard (branch dev)',
            description: 'O script da branch dev clona o repositório, instala .NET 10, PostgreSQL + pgvector, NATS 2.x, Redis e configura os serviços systemd.',
            code: 'bash -c "$(curl -fsSL https://raw.githubusercontent.com/pedrostefanogv/DiscoveryRMM_API/dev/scripts/linux/bootstrap_install_discovery.sh)"',
          },
          {
            title: '3. Selecione o canal dev',
            description: 'No assistente, selecione a opção 4 (dev — único canal utilizável no momento para testes). Para automação não-interativa, use a variável DISCOVERY_RELEASE_CHANNEL=dev.',
            code: 'DISCOVERY_RELEASE_CHANNEL=dev bash -c "$(curl -fsSL https://raw.githubusercontent.com/pedrostefanogv/DiscoveryRMM_API/dev/scripts/linux/bootstrap_install_discovery.sh)"',
          },
          {
            title: '4. Valide o health check',
            description: 'Confirme que GET /health responde 200 OK e abra /scalar/v1 para inspecionar os endpoints REST.',
          },
        ],
      },
      {
        type: 'callout',
        tone: 'info',
        title: 'Primeiro login obrigatório',
        text: 'Após a conclusão do wizard, acesse o Console com login "admin" e senha padrão "Mudar@123". No primeiro acesso o sistema exige troca de senha (12+ caracteres, maiúscula, número e símbolo), atualização de perfil e cadastro de MFA no método exigido pelo papel (o papel Admin exige FIDO2/WebAuthn; o Operator exige TOTP).',
      },
      {
        type: 'accordion',
        title: 'Solução de problemas comuns na instalação',
        items: [
          {
            summary: 'Erro ao iniciar a API: extensão vector / pgvector não encontrada',
            paragraphs: [
              'O servidor exige PostgreSQL 15+ com pgvector instalado no database alvo.',
              'Instale o pacote postgresql-<versao>-pgvector no host do banco e rode CREATE EXTENSION IF NOT EXISTS vector;',
            ],
          },
          {
            summary: 'Console Web ou Agent externo não conecta ao NATS via WSS',
            paragraphs: [
              'Garanta que o proxy reverso encaminha Upgrade e Connection: upgrade para /nats, com timeout longo de WebSocket.',
              'Verifique Nats:ServerPublicKey (trust list Ed25519) no appsettings.json para o Auth Callout validar as requisições.',
            ],
          },
          {
            summary: 'Migrations aplicadas no banco errado',
            paragraphs: [
              'Confirme a connection string antes de rodar --migrate: o provider é único e não há fallback silencioso.',
              'Em produção, sempre rode as migrations em homologação primeiro e tenha o pg_dump do dia.',
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'server-maintenance',
    part: 'install',
    navLabel: '1.4. Atualização, backup e recuperação',
    badge: 'Parte 1 · Capítulo 4 · Manutenção',
    title: 'Atualizar, fazer backup e recuperar o servidor',
    lead: 'O servidor central não se atualiza sozinho: a atualização é executada manualmente pelo mesmo script da instalação. Este capítulo cobre a atualização da aplicação inteira ou de partes dela, o backup manual, a recuperação de acesso administrativo e a rotina periódica de manutenção.',
    blocks: [
      {
        type: 'callout',
        tone: 'warning',
        title: 'Atualização de servidor é sempre manual',
        text: 'Diferente do Agent Windows (que tem auto-update), o servidor central não se atualiza sozinho. Valide a versão em homologação e só então execute o instalador com --mode update em produção.',
      },
      {
        type: 'paragraphs',
        items: [
          'A atualização do servidor é feita pelo mesmo script usado na instalação, o bootstrap. Reexecute o script com --mode update: ele atualiza o código, republica os artefatos, reaplica as escolhas de TLS, regenera o nginx e aplica as migrations.',
          'Por padrão, o update atualiza a aplicação inteira de uma vez: a API (.NET), o portal web (Console) e o lado dos agentes Windows, mantendo as três partes na mesma versão.',
          'O wizard pergunta o escopo no início do modo update e permite atualizar em partes separadas: somente a API, somente o portal web ou somente os agentes. O script executa apenas o trecho escolhido.',
          'O caminho recomendado é o próprio script de update na opção padrão (tudo). O uso de partes separadas é indicado quando apenas uma delas mudou; elas voltam a se alinhar no próximo update completo.',
        ],
      },
      {
        type: 'code',
        title: 'Atualizar pelo mesmo script da instalação (--mode update)',
        language: 'bash',
        snippet: `# 1) Backup antes de qualquer mudança (veja o callout de backup abaixo):
#    o backup é manual: o instalador não faz backup do banco nem do bucket
sudo grep -m1 'ConnectionStrings__DefaultConnection' /etc/discovery-api/discovery.env
#   confirme o database/usuário (padrão do instalador: discovery / discovery_app)
sudo -u postgres pg_dump -Fc discovery > /backup/discovery-$(date +%F-%H%M).dump
#   copie o dump E o bucket (RustFS local ou storage externo) para fora do host

# 2) Atualizar: reaplica as escolhas de TLS, regenera o nginx e aplica as migrations
./scripts/linux/install_discovery_server.sh --mode update
#   atalho equivalente: ./scripts/linux/install_discovery_server.sh --update-stack

# Alternativa: rodar o bootstrap baixando o script mais recente (wizard completo)
bash -c "$(curl -fsSL https://raw.githubusercontent.com/pedrostefanogv/DiscoveryRMM_API/dev/scripts/linux/bootstrap_install_discovery.sh)"

# 3) Validar
curl -fsS https://seu-dominio/health
systemctl status discovery-api nginx --no-pager
systemctl list-timers 'discovery-*' --no-pager`,
      },
      {
        type: 'table',
        caption: 'Escopo do update: atualizar tudo ou só uma parte',
        headers: ['Opção no wizard', 'O que atualiza', 'Quando faz sentido'],
        rows: [
          ['1) Tudo (API + portal web + agent)', 'Aplicação inteira: backend .NET, build do Console Web e o repositório/rebuild dos agentes Windows', 'Padrão (basta pressionar Enter). Use para manter as três partes na mesma versão'],
          ['2) Somente API (backend .NET)', 'Só o servidor: publica o backend, atualiza as variáveis de storage e de acesso remoto e reinicia o serviço com health-check e rollback', 'Correção que vive só no backend, sem mexer no Console publicado nem na interface'],
          ['3) Somente portal web (frontend)', 'Só a interface: clona/atualiza o DiscoveryRMM_Site, roda o build e publica o dist no vhost do portal', 'Mudança de tela, texto ou layout no Console — sem tocar na API e sem derrubar o backend'],
          ['4) Somente agent (repositório + rebuild via API)', 'Só os agentes: atualiza o repositório do instalador Windows e dispara o rebuild via API, sem downtime do servidor', 'Quando o que mudou é o lado do endpoint e você quer publicar um novo instalador sem mexer na API nem no Console'],
        ],
      },
      {
        type: 'callout',
        tone: 'info',
        title: 'Escopo do update e comportamento em automação',
        text: 'No modo update interativo o wizard pergunta "Escolha quais componentes atualizar" já na abertura, com a opção 1 (Tudo) como padrão — pressionar Enter atualiza a aplicação inteira. Em execução não-interativa (--non-interactive) não há pergunta e o escopo assumido é "tudo". Se a atualização do sistema operacional foi habilitada no wizard, o apt-get update/upgrade roda antes de qualquer build.',
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Backup automatizado não disponível nesta versão',
        text: 'O backup automático do banco e do object storage ainda não está implementado: o instalador e o modo update não fazem cópia de segurança antes de aplicar mudanças. Até a liberação do recurso, execute o procedimento manual abaixo antes de qualquer update.',
      },
      {
        type: 'code',
        title: 'Backup manual antes de atualizar (não há automação)',
        language: 'bash',
        snippet: `# Não existe backup automático: este procedimento é manual e é sua responsabilidade.
# Rode-o antes de um update e sempre que precisar de um ponto de restauração.

# 1) Banco PostgreSQL — dump no formato custom (comprimido, restaurável por pg_restore)
sudo grep -m1 'ConnectionStrings__DefaultConnection' /etc/discovery-api/discovery.env
#   confirme o database/usuário (padrão do instalador: discovery / discovery_app)
sudo install -d -m 700 /backup
sudo -u postgres pg_dump -Fc discovery > /backup/discovery-$(date +%F-%H%M).dump

# 2) Object storage — copie o bucket inteiro (anexos, pacotes próprios, gravações, relatórios)
#    RustFS local na porta 9000 ou storage externo/S3: use a ferramenta do seu provedor
#    (rclone, aws s3 sync ou cópia do diretório de dados) para um destino fora do host

# 3) Tire as duas cópias DO HOST (disco externo, NAS ou storage com versionamento):
#    um dump no mesmo disco não protege contra falha de disco nem contra ransomware
ls -lh /backup/

# 4) Teste a restauração em um host de homologação — backup que nunca foi restaurado não é backup
#    pg_restore -d discovery /backup/discovery-AAAAMMDD-HHMM.dump`,
      },
      {
        type: 'code',
        title: 'Recuperação de administrador (acesso perdido)',
        language: 'bash',
        snippet: `# Reseta a senha do admin, força troca no próximo login,
# revoga todas as sessões e limpa os fatores MFA registrados:
dotnet run --project src/Discovery.Api -- --recover-admin

# Modo seguro, sem gravar a senha no histórico do shell:
echo "NovaSenhaForte@2026" | dotnet run --project src/Discovery.Api -- --recover-admin --password-stdin`,
      },
      {
        type: 'table',
        caption: 'Rotina mínima de manutenção recomendada',
        headers: ['Item', 'Periodicidade', 'Como fazer'],
        rows: [
          ['Backup do PostgreSQL (manual)', 'Sob demanda e sempre antes de atualizar', 'pg_dump -Fc do banco (padrão discovery / discovery_app) para um destino fora do host — não há backup automático, nem pelo instalador nem pela aplicação'],
          ['Backup do object storage (manual)', 'Sob demanda e sempre antes de atualizar', 'Copiar o bucket discovery-files (RustFS local na porta 9000 ou storage externo/S3): anexos, pacotes próprios, gravações e relatórios — também manual'],
          ['Saúde e guardas do servidor', 'Semanal', 'Conferir /health e os timers discovery-health-check.timer e discovery-api-runtime-guard.timer'],
          ['Certificado TLS', 'Mensal (conferência)', 'Validar a validade do certificado e o timer de renovação: discovery-letsencrypt-renew.timer ou discovery-zerossl-renew.timer'],
          ['Espaço em disco e retenção', 'Mensal', 'Banco, bucket e gravações: ajuste a retenção para caber no disco em vez de excluir dados manualmente'],
          ['Checagens de sanitização', 'Mensal ou após incidente', 'Rodar as checagens de banco e de object storage em /settings/database-maintenance e aplicar só depois de ler o relatório'],
          ['Teste de restauração', 'Trimestral', 'Restaurar o dump manual em um host de homologação, subir a API e validar /health e login'],
          ['Identidade do NATS (trust anchor)', 'Só sob evento — não é rotação periódica', 'Ao reconstruir o servidor NATS ou reemitir a NKey, atualize Nats:ServerPublicKey e reinicie a API; não há ganho em rotacionar por calendário'],
        ],
      },
      {
        type: 'callout',
        tone: 'info',
        title: 'O que o instalador já automatiza',
        text: 'Renovação de certificado (timer discovery-letsencrypt-renew ou discovery-zerossl-renew), guarda de runtime do serviço, health-check periódico, reinício dos serviços .NET quando o apt atualiza o runtime e regeneração do nginx a cada update. Na sua rotina, verifique — não refaça.',
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'O que o instalador não faz',
        text: 'Backup: nem a instalação nem o modo update copiam o banco ou o bucket antes de aplicar mudanças — isso é manual e é sua responsabilidade (veja o callout de backup acima). Firewall e DNS também ficam fora do script, e o disco precisa de acompanhamento para não encher com gravações e retenção.',
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Retenção padrão de dados',
        text: 'As amostras brutas de sensores ficam 7 dias, os eventos 90 dias e os rollups horários/diários 400 dias. O estado corrente de cada sensor nunca é apagado. Ajuste em /settings/database-maintenance conforme sua política de auditoria.',
      },
    ],
  },

  {
    id: 'console-access',
    part: 'install',
    navLabel: '1.5. Console Web, HTTPS e primeiro acesso',
    badge: 'Parte 1 · Capítulo 5 · Acesso ao Console',
    title: 'O que o instalador já entrega de HTTPS/Console e o que resta fazer',
    lead: 'O instalador publica o Console Web, renderiza o nginx, emite o certificado e expõe o NATS por WSS automaticamente. Este capítulo separa o que ele resolve do que continua sendo decisão sua: DNS, provedor de certificado, firewall, primeiro acesso e validação.',
    blocks: [
      {
        type: 'table',
        caption: 'O que o instalador já faz automaticamente',
        headers: ['Item', 'O que ele entrega', 'Observação'],
        rows: [
          ['nginx renderizado e ativado', 'Gera /etc/nginx/sites-available/discovery-rmm a partir do template, ativa em sites-enabled, remove o site default e guarda backup do anterior', 'Não edite esse arquivo manualmente: o update regenera por padrão'],
          ['Redirecionamento e TLS', 'Porta 80 redireciona para HTTPS (301); 443 com TLS 1.2/1.3, HTTP/2 e um default_server que rejeita host desconhecido', 'Sem ajuste manual no proxy'],
          ['Certificado e renovação', 'Escolha no wizard: self-signed (padrão), ZeroSSL ou Let\'s Encrypt via ACME, com timer de renovação automática', 'ACME por validação DNS: crie o registro TXT (há hook pronto para Cloudflare)'],
          ['Portal web publicado', 'Clona o DiscoveryRMM_Site, roda o build e publica o dist no vhost do portal', 'O Console já sobe em https://seu-dominio/'],
          ['NATS por WSS', 'Configura wss://<host>/nats/ com o encaminhamento de Upgrade do WebSocket', 'Sem isso o tempo real cai para SSE'],
          ['Object storage e serviços', 'Publica o bucket pelo nginx e instala as units systemd, incluindo os guardas de runtime', 'Ajustes finos ficam no appsettings/env'],
        ],
      },
      {
        type: 'steps',
        title: 'O que continua sendo seu',
        items: [
          {
            title: '1. Aponte o DNS do domínio',
            description: 'Antes de emitir certificado, o nome precisa resolver para o servidor: crie os registros A/AAAA (ou CNAME) apontando para o IP da máquina.',
          },
          {
            title: '2. Escolha o provedor de certificado',
            description: 'No wizard: self-signed para laboratório, ZeroSSL ou Let\'s Encrypt para produção. Na validação por DNS (ACME), crie o registro TXT solicitado — ou use o hook do Cloudflare — e aguarde a emissão.',
          },
          {
            title: '3. Libere as portas no firewall',
            description: 'O instalador não altera firewall. Libere 80 e 443 no host e no security group da nuvem; 4222 só se o NATS for exposto diretamente (agentes e Console usam 443).',
          },
          {
            title: '4. Conclua o primeiro acesso',
            description: 'Entre com os dados de login informados ou recebidos durante o processo de instalação (as credenciais do wizard do bootstrap; sem outra senha definida, o padrão admin / Mudar@123). O primeiro acesso é obrigatório: atualização dos dados — troca de senha (12+ caracteres, maiúscula, número e símbolo) e atualização do perfil/dados cadastrais — e cadastro da chave de MFA do administrador no método exigido pelo papel (FIDO2/WebAuthn para o papel Admin).',
            route: 'https://seu-dominio/auth/login',
          },
        ],
      },
      {
        type: 'code',
        title: 'Diagnóstico do que foi gerado (e como trocar o certificado depois)',
        language: 'bash',
        snippet: `# A configuração vive fora do seu editor: inspecione antes de mexer
sudo nginx -t                                  # valida a configuração sem aplicar
sudo ls -l /etc/nginx/sites-enabled/           # discovery-rmm -> sites-available/discovery-rmm
sudo systemctl status nginx discovery-api      # serviços do proxy e da API

# Validação ponta a ponta
curl -fsS https://seu-dominio/health           # API respondendo
# No navegador: https://seu-dominio/            (portal)
#               https://seu-dominio/scalar/v1   (documentação da API)

# Trocar o provedor de certificado depois (self-signed <-> ZeroSSL <-> Let's Encrypt)
# O modo update reaplica as escolhas de TLS e regenera o nginx por padrão:
./scripts/linux/install_discovery_server.sh --mode update`,
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Primeiro acesso: use as credenciais do processo de instalação',
        text: 'O primeiro login é feito com os dados de login informados ou recebidos durante o processo de instalação — as credenciais que você definiu no wizard do bootstrap. Se o instalador não solicitou outra senha, use o padrão admin / Mudar@123. Nesse primeiro acesso são obrigatórios: (1) a atualização dos dados, com a troca de senha e a atualização do perfil/dados cadastrais; e (2) o cadastro da chave de MFA no método exigido pelo papel do administrador (FIDO2/WebAuthn para o papel Admin). Sem essas duas etapas o Console não libera os módulos.',
      },
      {
        type: 'table',
        caption: 'O que o primeiro acesso exige',
        headers: ['Etapa', 'Regra', 'Onde'],
        rows: [
          ['Troca de senha', 'Obrigatória no primeiro acesso: 12+ caracteres, maiúscula, número e símbolo', '/auth/first-access'],
          ['Perfil', 'Atualização obrigatória dos dados cadastrais: nome, e-mail e dados de contato do técnico', '/identity/authentication'],
          ['MFA', 'Cadastro da chave de MFA no método exigido pelo papel: o papel Admin exige FIDO2/WebAuthn; o Operator exige OTP/TOTP', '/auth/mfa/register'],
          ['Papéis e escopo', 'RBAC por ResourceType/ActionType e escopo Global/Cliente/Site', '/identity/roles'],
        ],
      },
      {
        type: 'image',
        file: 'console-login.png',
        alt: 'Tela de login do Console Web do DiscoveryRMM',
        caption: 'Primeiro acesso com as credenciais do processo de instalação: o Console exige a atualização dos dados (troca de senha e perfil) e o cadastro da chave de MFA do administrador antes de liberar os módulos.',
      },
      {
        type: 'callout',
        tone: 'info',
        title: 'Branding',
        text: 'Logo, cores e nome exibido no Console e no Agent são configurados em Configurações → Branding (/settings/branding). O branding do Cliente pode sobrepor o global na herança de configuração.',
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Não edite o nginx manualmente',
        text: 'O instalador regenera /etc/nginx/sites-available/discovery-rmm a cada atualização (mantendo backup .bak). Personalizações manuais se perdem: prefira as variáveis do instalador/env ou um arquivo de include separado.',
      },
    ],
  },

  {
    id: 'client-setup',
    part: 'install',
    navLabel: '1.6. Cadastro de clientes',
    badge: 'Parte 1 · Capítulo 6 · Operação de parque',
    title: 'Como cadastrar um Cliente (tenant) no DiscoveryRMM',
    lead: 'O Cliente é o limite de isolamento do tenant: tudo que você cria depois (sites, agentes, sensores, automações, chamados) vive dentro de um Cliente.',
    blocks: [
      {
        type: 'steps',
        title: 'Passo a passo do cadastro de Cliente',
        items: [
          {
            title: '1. Abra Clientes e clique em Novo Cliente',
            description: 'Informe nome fantasia, razão social e um identificador interno (código/slug) usado em relatórios e integrações.',
            route: 'Console Web → Clientes (/clients)',
          },
          {
            title: '2. Preencha contatos e dados fiscais',
            description: 'Cadastre contato principal, telefone, e-mail e dados de contrato. Esses dados aparecem em relatórios e no cabeçalho de relatórios exportados.',
          },
          {
            title: '3. Defina as políticas padrão do Cliente',
            description: 'SLA padrão, janela de manutenção, limiares de sensores, política de patches e política de consentimento de acesso remoto. Campos em branco herdam do escopo Global.',
            route: 'Configurações → Cliente (/settings/client)',
          },
          {
            title: '4. Configure branding e acesso dos técnicos',
            description: 'Personalize logo/cores do tenant e vincule os técnicos que podem atuar neste Cliente com o escopo correto.',
            route: 'Configurações → Branding (/settings/branding) · Identidade (/identity/access)',
          },
          {
            title: '5. Confirme a configuração efetiva',
            description: 'Use a visão efetiva para ver de onde cada parâmetro veio (Global, Cliente, Site ou Locked) antes de implantar agentes.',
            route: 'Configurações → Efetiva (/settings/effective)',
          },
        ],
      },
      {
        type: 'table',
        caption: 'Campos e decisões do cadastro de Cliente',
        headers: ['Item', 'Para que serve', 'Dica prática'],
        rows: [
          ['Nome / Razão social', 'Identificação do tenant em todo o Console', 'Use exatamente o nome do contrato'],
          ['Identificador interno', 'Chave estável para integrações e relatórios', 'Alfanumérico, sem espaços (ex.: acme-sp)'],
          ['Contatos', 'Comunicação em incidentes e relatórios', 'Cadastre ao menos um contato técnico e um gestor'],
          ['SLA padrão', 'Metas de primeira resposta e resolução', 'Aplicado a todos os sites do cliente; pode ser sobrescrito'],
          ['Workflow de chamados', 'Estados e transições usados nos tickets', 'Garanta ao menos um estado final (IsFinal = true)'],
          ['Branding', 'Identidade visual nas telas do Cliente', 'Opcional; herda o global quando vazio'],
        ],
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Pré-requisito do Auto-Ticket',
        text: 'Cada Cliente (ou o escopo Global) precisa ter ao menos um Workflow State com IsFinal = true. Sem isso, o motor de Auto-Ticket consegue abrir chamados mas não consegue fechá-los quando o sensor normaliza.',
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Herdança em cascata',
        text: 'Global → Cliente → Site → Agente. Você configura o que é comum no Global, o que é específico do contrato no Cliente e o que é local no Site. A tela Efetiva mostra o valor final aplicado e a origem.',
      },
    ],
  },
  {
    id: 'site-setup',
    part: 'install',
    navLabel: '1.7. Sites, departamentos e hierarquia',
    badge: 'Parte 1 · Capítulo 7 · Estrutura',
    title: 'Cadastrar Sites, Departamentos e organizar a hierarquia',
    lead: 'Sites representam unidades físicas ou lógicas e definem cache P2P na LAN, janela de manutenção e escopo de políticas. Departamentos roteiam chamados e o Chat IA.',
    blocks: [
      {
        type: 'steps',
        title: 'Passo a passo do cadastro de Site',
        items: [
          {
            title: '1. Crie o Site dentro do Cliente',
            description: 'Em Sites → Novo Site (ou pelo detalhe do Cliente), informe nome da unidade, código interno e o Cliente proprietário.',
            route: 'Console Web → Sites (/sites) · Cliente → Sites (/clients/:id)',
          },
          {
            title: '2. Configure fuso horário e janela de manutenção',
            description: 'O fuso IANA do Site é usado por janelas de manutenção, SLA e agendamentos de relatórios. A janela evita reinícios e instalações em horário de expediente.',
          },
          {
            title: '3. Informe as sub-redes locais',
            description: 'As sub-redes permitem que os agents do mesmo Site se descubram via mDNS/UDP e compartilhem pacotes pela LAN (P2P), economizando banda WAN.',
          },
          {
            title: '4. Ajuste as políticas locais',
            description: 'Sobrescreva no Site apenas o que for diferente do Cliente: janela, sensores, patch policy, consentimento remoto e catálogo da loja.',
            route: 'Configurações → Site (/settings/site)',
          },
          {
            title: '5. Repita para cada unidade',
            description: 'Padronize o código interno (ex.: acme-sp-matriz, acme-rj-filial) para facilitar filtros, relatórios e regras de automação por escopo.',
          },
        ],
      },
      {
        type: 'table',
        caption: 'Quando criar um Site novo (e quando não criar)',
        headers: ['Cenário', 'Recomendação', 'Motivo'],
        rows: [
          ['Filial com link próprio e sub-rede própria', 'Criar Site', 'Habilita cache P2P local e janela de manutenção específica'],
          ['Home office / usuário remoto', 'Criar um Site "Home Office" único', 'Evita poluir a árvore e mantém políticas previsíveis'],
          ['Servidores em datacenter', 'Criar Site "Datacenter"', 'Permite janelas fora do horário comercial e patch policy agressiva'],
          ['Departamentos da mesma sede', 'Não criar Site; usar Departamentos', 'Departamento é roteamento de atendimento, não localidade física'],
        ],
      },
      {
        type: 'accordion',
        title: 'Departamentos: para que servem e como configurar',
        items: [
          {
            summary: 'Roteamento de chamados e visibilidade',
            paragraphs: [
              'Departamentos (ex.: Financeiro, TI, RH) roteiam chamados, definem filas padrão e restringem quem vê o quê.',
              'Um técnico com acesso a um departamento enxerga os chamados dele; o departamento também participa das regras de Auto-Ticket e do contexto do Chat IA.',
            ],
            route: '/tickets/departments',
          },
          {
            summary: 'Atribuição automática e campos personalizados por departamento',
            paragraphs: [
              'Você pode definir responsável padrão e usar campos personalizados de escopo específico para enriquecer o chamado (centro de custo, patrimônio, sistema afetado).',
              'Campos personalizados de Cliente/Site/Agente também podem ser usados como condição em Labels Automáticas (veja o capítulo 2.3).',
            ],
            route: '/tickets/departments/:departmentId',
          },
          {
            summary: 'Herança de escopo',
            paragraphs: [
              'A cadeia é Global → Cliente → Site. Departamentos não participam da herança de configuração de servidor: eles atuam no domínio de atendimento.',
            ],
            route: '/settings/effective',
          },
        ],
      },
      {
        type: 'code',
        title: 'Exemplo de códigos internos para padronizar a árvore',
        language: 'text',
        snippet: `acme            (Cliente)
├── acme-sp-matriz     (Site · America/Sao_Paulo · 10.10.0.0/16)
├── acme-sp-cd         (Site · America/Sao_Paulo · 10.20.0.0/16)
├── acme-rj-filial     (Site · America/Sao_Paulo · 10.30.0.0/16)
├── acme-home-office   (Site · America/Sao_Paulo · sem P2P)
└── acme-datacenter    (Site · America/Sao_Paulo · janela 01:00-05:00)`,
      },
    ],
  },
  {
    id: 'custom-fields',
    part: 'install',
    navLabel: '1.8. Campos personalizados',
    badge: 'Parte 1 · Capítulo 8 · Metadados',
    title: 'Campos personalizados: guardar e coletar dados do endpoint',
    lead: 'Campos personalizados são a forma padronizada de guardar metadados por Cliente, Site ou Agente, inclusive valores coletados automaticamente por scripts, como o ID do AnyDesk ou do TeamViewer.',
    blocks: [
      {
        type: 'paragraphs',
        items: [
          'Cada definição de campo tem um escopo (Agente, Cliente ou Site), um tipo de dado (Texto, Número inteiro, Decimal, Data, Data/hora, Booleano, Lista suspensa ou Lista) e um conjunto de capacidades que diz quem pode ler e escrever.',
          'As capacidades definem o controle de acesso do campo: agentRead permite que o script leia o valor na variável MDZ_CUSTOM_FIELDS; agentWrite permite que o script grave; webRead exibe o valor no Console; webEdit libera edição pelo suporte; runtimeAccessMode controla se o campo entra no runtime de qualquer script ou apenas em scripts vinculados.',
        ],
      },
      {
        type: 'table',
        caption: 'Capacidades de um campo personalizado',
        headers: ['Capacidade', 'Efeito', 'Quando usar'],
        rows: [
          ['agentRead', 'Script recebe o valor em MDZ_CUSTOM_FIELDS (JSON)', 'Scripts que precisam de contexto (ex.: usar o ID do AnyDesk)'],
          ['agentWrite', 'Script pode gravar via MDZ_COLLECT (só escopo Agente)', 'Coleta automática de inventário e identificadores'],
          ['webRead', 'Valor aparece nos cards de detalhe (Agente/Cliente/Site)', 'Visibilidade para o time de TI'],
          ['webEdit', 'Suporte edita o valor pelo Console', 'Dados operacionais: patrimônio, centro de custo'],
          ['runtimeAccessMode', 'Disabled · Public · RestrictedTaskScript', 'Restringe campos sensíveis a scripts vinculados'],
          ['isPinned', 'Destaca o campo no card "Informações" do agente', 'Valores consultados todos os dias'],
          ['defaultValueJson', 'Valor padrão quando a entidade não tem valor', 'Evita campo vazio em novos agentes'],
        ],
      },
      {
        type: 'steps',
        title: 'Como criar uma definição de campo',
        items: [
          {
            title: '1. Abra Campos personalizados',
            description: 'Clique em Novo campo, escolha o escopo (Agente, Cliente ou Site) e informe chave, rótulo e descrição. A chave é o identificador usado em scripts e tarefas.',
            route: 'Configurações → Campos personalizados (/settings/custom-fields)',
          },
          {
            title: '2. Escolha tipo, opções e valor padrão',
            description: 'Para listas, informe as opções. Defina também o valor padrão quando quiser que novos agentes já nasçam preenchidos.',
          },
          {
            title: '3. Aplique um preset de capacidades',
            description: 'Presets prontos: Só script, Coletor puro, Bidirecional do agente, Manual do suporte e Completo. Ajuste fino depois, se precisar.',
          },
          {
            title: '4. Marque como secreto (se aplicável)',
            description: 'Campos secretos nunca aparecem em claro no Console, nunca são copiados e são omitidos do JSON de MDZ_CUSTOM_FIELDS.',
          },
          {
            title: '5. Use em scripts, tarefas e labels',
            description: 'Depois de criado, o campo está disponível para interpolação [[campo:chave]], para tarefas coletoras, para relatórios e como condição em Labels Automáticas.',
            route: 'Automação → Scripts (/automation/scripts) · Labels (/automation/agent-labels)',
          },
        ],
      },
      {
        type: 'code',
        title: 'Contrato de leitura e escrita usado pelos scripts',
        language: 'powershell',
        snippet: `# LEITURA: o agente injeta o JSON dos campos liberados para runtime
$campos = $env:MDZ_CUSTOM_FIELDS | ConvertFrom-Json
if ($campos.patrimonio) {
  Write-Output "Patrimonio configurado: $($campos.patrimonio)"
}

# ESCRITA (agentWrite, somente escopo Agente): uma linha por valor coletado
# MDZ_COLLECT: {"name":"chave_do_campo","value":"valor"}

# INTERPOLAÇÃO no comando, nos argumentos e no conteúdo do script
# [[campo:anydesk_id]]  -> substituído pelo valor atual do campo`,
      },
      {
        type: 'code',
        title: 'Exemplo real: coletar AnyDesk ID e TeamViewer ID para campos personalizados',
        language: 'powershell',
        snippet: `# Tarefa de Automação -> Ação "Executar script" -> marcar "Tarefa coletora"
# Campos de destino: anydesk_id e teamviewer_id (escopo Agente, agentWrite ligado)
$ErrorActionPreference = 'SilentlyContinue'

# ---- AnyDesk: primeiro o executável, depois o arquivo system.conf ----
$anydeskId = $null
$candidatos = @(
  "$env:ProgramFiles\\AnyDesk\\AnyDesk.exe",
  "$env:ProgramW6432\\AnyDesk\\AnyDesk.exe",
  "C:\\Program Files (x86)\\AnyDesk\\AnyDesk.exe"
)
$exe = $candidatos | Where-Object { Test-Path $_ } | Select-Object -First 1
if ($exe) { $anydeskId = ((& $exe --get-id) -join '') }

if (-not $anydeskId) {
  $conf = Join-Path $env:ProgramData 'AnyDesk\\system.conf'
  if (Test-Path $conf) {
    $match = Select-String -Path $conf -Pattern '^ad\\.anynet\\.id=(.+)$' | Select-Object -First 1
    if ($match) { $anydeskId = $match.Matches.Groups[1].Value }
  }
}
$anydeskId = ($anydeskId -replace '\\s', '').Trim()

# ---- TeamViewer: ClientID no registro (32 e 64 bits) ----
$tv = (Get-ItemProperty 'HKLM:\\SOFTWARE\\WOW6432Node\\TeamViewer' -Name ClientID -ErrorAction SilentlyContinue).ClientID
if (-not $tv) {
  $tv = (Get-ItemProperty 'HKLM:\\SOFTWARE\\TeamViewer' -Name ClientID -ErrorAction SilentlyContinue).ClientID
}
$tv = ($tv -replace '\\s', '').Trim()

# ---- Saída estruturada para o operador ver no resultado da execução ----
[pscustomobject]@{
  anydesk_id    = if ($anydeskId) { $anydeskId } else { 'nao instalado' }
  teamviewer_id = if ($tv)        { $tv }        else { 'nao instalado' }
} | ConvertTo-Json -Compress

# ---- Coleta: grava nos campos personalizados do agente ----
if ($anydeskId) {
  Write-Output ('MDZ_COLLECT: {"name":"anydesk_id","value":"' + $anydeskId + '"}')
}
if ($tv) {
  Write-Output ('MDZ_COLLECT: {"name":"teamviewer_id","value":"' + $tv + '"}')
}
exit 0`,
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'A tarefa coletora só grava quando a execução termina com sucesso',
        text: 'Se o script falhar, o campo não é sobrescrito — isso evita apagar um valor válido por causa de uma execução com erro. Para gravar sempre, trate os erros dentro do script e finalize com exit 0.',
      },
      {
        type: 'accordion',
        title: 'Onde os campos aparecem no Console',
        items: [
          {
            summary: 'Card "Informações" do agente — seção Extras',
            paragraphs: [
              'Mostra somente os campos destacados (isPinned), no formato "Rótulo: valor", com botão de copiar para valores textuais.',
              'Campos secretos aparecem mascarados e nunca são copiados.',
            ],
            route: '/agents/:id',
          },
          {
            summary: 'Aba "Extras" do agente',
            paragraphs: [
              'Visão completa de todos os campos visíveis no portal, com tipo, capacidades, auditoria da última alteração e edição conforme webEdit.',
            ],
            route: '/agents/:id?tab=campos-customizados',
          },
          {
            summary: 'Filtro e coluna na lista de agentes',
            paragraphs: [
              'A lista de agentes filtra por campo/valor e a busca textual também casa com o valor do campo — útil para achar rapidamente "qual máquina tem este AnyDesk ID".',
            ],
            route: '/agents',
          },
        ],
      },
    ],
  },
  {
    id: 'deploy-tokens',
    part: 'install',
    navLabel: '1.9. Deploy Tokens',
    badge: 'Parte 1 · Capítulo 9 · Implantação',
    title: 'Deploy Tokens: a chave que vincula o endpoint ao Cliente e ao Site',
    lead: 'O Deploy Token garante o multi-tenancy desde o registro: ele define em qual Cliente/Site o agente é criado e por quanto tempo a chave é válida.',
    blocks: [
      {
        type: 'steps',
        title: 'Criando e usando um Deploy Token',
        items: [
          {
            title: '1. Gere o token',
            description: 'Em Deploy → Novo Token, escolha o Cliente e o Site de destino (e o departamento, se aplicável), a validade e o limite de usos.',
            route: 'Console Web → Deploy (/deploy)',
          },
          {
            title: '2. Copie o comando silencioso',
            description: 'A tela gera o comando pronto do instalador com o token embutido. Use-o no GPO, no Intune, no script de bootstrap ou no pendrive.',
          },
          {
            title: '3. Instale nos endpoints',
            description: 'Execute o instalador em modo silencioso. O agente se registra em POST /api/v1/agent-register e recebe o token definitivo mdz_...',
          },
          {
            title: '4. Acompanhe a entrada dos agentes',
            description: 'Os endpoints aparecem em Agentes conforme o primeiro heartbeat. Use labels e filtros por Site para confirmar que cada máquina caiu no lugar certo.',
            route: 'Console Web → Agentes (/agents)',
          },
          {
            title: '5. Revogue ou limite quando terminar',
            description: 'Tokens de rollout em massa podem ser desativados ao fim da campanha; para zero-touch contínuo, use um token de longa duração com usos ilimitados.',
          },
        ],
      },
      {
        type: 'table',
        caption: 'Parâmetros do Deploy Token',
        headers: ['Parâmetro', 'Obrigatório', 'Recomendação'],
        rows: [
          ['Cliente', 'Sim', 'Nunca compartilhe token entre clientes'],
          ['Site', 'Sim', 'Token por Site é a prática mais segura e organizada'],
          ['Departamento', 'Não', 'Use quando o parque for segmentado por área'],
          ['Validade', 'Sim', 'Curta para campanhas; longa para GPO/Intune'],
          ['Limite de usos', 'Não', 'Ilimitado em provisionamento contínuo (imagens, GPO)'],
        ],
      },
      {
        type: 'code',
        title: 'Comandos de implantação silenciosa',
        language: 'powershell',
        snippet: `# 1) Instalação silenciosa com URL e chave (o token é a KEY)
.\\discovery-amd64-installer.exe /S /URL="https://rmm.empresa.com" /KEY="tok_exemplo_123"

# 2) Forma curta, com diretório alternativo
.\\discovery-amd64-installer.exe /S /U="https://rmm.empresa.com" /K="tok_exemplo_123" /D="C:\\Discovery"

# 3) Modo genérico (provisionamento P2P, sem wizard)
.\\discovery-amd64-installer.exe /G /AP=1

# 4) Atualização preservando a configuração local
.\\discovery-amd64-installer.exe /U`,
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Token não é senha de usuário',
        text: 'O Deploy Token só serve para registrar o endpoint e vinculá-lo ao tenant correto. A identidade de runtime do agente é o token mdz_..., cifrado localmente com DPAPI e com ACL restrita a SYSTEM e Administrators.',
      },
    ],
  },
  {
    id: 'agent-install',
    part: 'install',
    navLabel: '1.10. Instalador mínimo e instalação do Agent',
    badge: 'Parte 1 · Capítulo 10 · Instalador',
    title: 'Instalador mínimo: instalar o Agent sem wizard e sem interação',
    lead: 'O instalador NSIS aceita parâmetros de linha de comando que reduzem a instalação ao mínimo: sem interface, sem wizard e com o servidor já pré-configurado.',
    blocks: [
      {
        type: 'paragraphs',
        items: [
          'O modo mínimo (/MINIMAL ou /M) pula o wizard quando a URL do servidor e a chave já foram informadas. Combinado com /S (silencioso), a instalação vira uma única linha de comando — ideal para scripts, GPO, Intune ou imagens de referência.',
          'Além da linha de comando, o instalador pode ser compilado com valores padrão embutidos, gerando um "instalador mínimo" já apontado para o seu servidor: nenhum parâmetro é necessário na ponta.',
        ],
      },
      {
        type: 'table',
        caption: 'Parâmetros do instalador NSIS',
        headers: ['Parâmetro', 'Forma curta', 'Efeito'],
        rows: [
          ['/S', '—', 'Instalação silenciosa, sem interface gráfica'],
          ['/UPDATE', '/U', 'Modo atualização: silencioso e preserva a configuração local'],
          ['/URL=<endereço>', '/U=<endereço>', 'URL do servidor API'],
          ['/KEY=<chave>', '/K=<chave>', 'Deploy Token que vincula o endpoint ao Cliente/Site'],
          ['/AUTO_PROVISIONING=<0|1>', '/AP=<0|1>', 'Habilita o zero-touch provisioning'],
          ['/MINIMAL', '/M', 'Modo mínimo: pula o wizard quando URL e KEY já foram informados'],
          ['/GENERIC', '/G', 'Modo genérico: provisioning P2P sem wizard'],
          ['/ALLOW_INSECURE_TLS=<1|true>', '/TLS=<valor>', 'Permite TLS inseguro (apenas em laboratório)'],
          ['/D=<diretório>', '—', 'Diretório de instalação (padrão C:\\Program Files\\Discovery)'],
          ['/?', '/H, /HELP', 'Exibe a ajuda com todos os parâmetros'],
        ],
      },
      {
        type: 'code',
        title: 'Instalador mínimo: linha de comando única',
        language: 'powershell',
        snippet: `# Instalação mínima: sem UI, sem wizard, apontando para o servidor
$installer = "$PSScriptRoot\\discovery-amd64-installer.exe"
Start-Process -FilePath $installer -Wait -ArgumentList @(
  '/S',                                  # silencioso
  '/MINIMAL',                            # pula o wizard
  '/URL=https://rmm.empresa.com',        # servidor
  '/KEY=tok_exemplo_123',                # Deploy Token
  '/AP=1'                                # zero-touch provisioning
)

# Conferência pós-instalação
Get-Service discovery-service | Select-Object Name, Status, StartType
Get-Content "$env:ProgramData\\Discovery\\install.log" -Tail 40`,
      },
      {
        type: 'code',
        title: 'Build de um instalador mínimo com servidor pré-configurado',
        language: 'powershell',
        snippet: `# Na compilação do instalador (repositório Discovery), embuta URL/KEY padrão
# e ligue o modo mínimo: o executável gerado instala sem nenhum parâmetro.
makensis ^
  -DARG_DEFAULT_URL=rmm.empresa.com ^
  -DARG_DEFAULT_KEY=tok_exemplo_123 ^
  -DARG_DEFAULT_DISCOVERY=1 ^
  -DARG_DEFAULT_MINIMAL=1 ^
  src\\build\\windows\\installer\\project.nsi`,
      },
      {
        type: 'steps',
        title: 'O que o instalador faz e como validar',
        items: [
          {
            title: '1. Instala os dois binários',
            description: 'discovery-service.exe (serviço SYSTEM, sem UI) e discovery-agent.exe (UI Companion na sessão do usuário).',
          },
          {
            title: '2. Garante o WebView2',
            description: 'O runtime Microsoft Edge WebView2 é instalado silenciosamente — necessário apenas para a interface Wails.',
          },
          {
            title: '3. Registra e inicia o serviço',
            description: 'O serviço é criado via sc create e iniciado. Ele faz o registro, conecta no NATS e começa o inventário.',
          },
          {
            title: '4. Valide em até 15 segundos',
            description: 'A inicialização passa por 4 fases (inventário, bootstrap DPAPI + NATS, automação, P2P/sync/self-update). Em até ~15s o endpoint deve aparecer online no Console.',
            route: 'Console Web → Agentes (/agents)',
          },
        ],
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Atenção ao parâmetro de payload',
        text: 'O parâmetro /PAYLOAD_URL= (ou /PU=) aceita apenas endereços https:// e aborta a instalação em qualquer outro esquema. Para laboratório com HTTP simples, use /URL= conforme os exemplos.',
      },
    ],
  },
  {
    id: 'zero-touch',
    part: 'install',
    navLabel: '1.11. Zero-Touch e pós-formatação',
    badge: 'Parte 1 · Capítulo 11 · Provisionamento',
    title: 'Zero-Touch: provisionamento do Agent sem interação humana',
    lead: 'Provisione endpoints no fim da instalação do Windows (unattend), por GPO ou Intune — e recupere o vínculo automaticamente depois de uma formatação.',
    blocks: [
      {
        type: 'callout',
        tone: 'info',
        title: 'Conceito',
        text: 'Zero-Touch significa que o endpoint já é provisionado e monitorado ao fim do setup do Windows: o instalador roda como SYSTEM, sem logon e sem operador, e o agente se registra automaticamente no Cliente/Site definido pelo Deploy Token.',
      },
      {
        type: 'callout',
        tone: 'info',
        title: 'Sem token de registro: o agent tenta recuperar a identidade pela TPM',
        text: 'Se o provisionamento não receber os dados de token para registro no servidor — sem /KEY= (/K=), ou seja, sem Deploy Token, e/ou sem URL — o agent tenta recuperar as informações da TPM do computador para restabelecer a conexão com o servidor. Em máquinas com TPM 2.0 ele lê a identidade de hardware (TPM 2.0 Endorsement Key (EK) + SMBIOS UUID) e, se ela corresponder a um endpoint já registrado, reassocia a máquina a esse registro em vez de criar um duplicado. O que o operador deve esperar: a máquina volta a aparecer no Cliente/Site originais, com políticas, campos personalizados, labels e pacotes já aplicados, e sem nova aprovação de zero-touch. Se a TPM não tiver essa identidade ou o endpoint nunca foi registrado, não há o que recuperar: o agent fica sem credencial e depende do modo genérico (/G) pela malha P2P ou de um novo Deploy Token.',
      },
      {
        type: 'table',
        caption: 'Blocos de script do gerador de unattend: qual usar',
        headers: ['Bloco', 'Contexto', 'Quando roda', 'Serve para o Agent?'],
        rows: [
          ['System scripts', 'NT AUTHORITY\\SYSTEM', 'Antes de qualquer conta existir (vira SetupComplete.cmd)', 'Sim — recomendado'],
          ['DefaultUser scripts', 'Usuário final', 'Somente se houver logon interativo', 'Não — a máquina pode ficar parada na tela de logon'],
          ['First logon commands', 'Usuário final', 'Depois do primeiro logon (exige AutoLogon)', 'Somente como alternativa'],
        ],
      },
      {
        type: 'steps',
        title: 'Zero-Touch via autounattend.xml',
        items: [
          {
            title: '1. Gere o autounattend.xml',
            description: 'Preencha idioma, particionamento e conta de administrador no gerador de unattend.',
          },
          {
            title: '2. Cole o script em System scripts',
            description: 'Use o campo "1. Run" da seção System scripts e escolha o tipo .ps1. O gerador grava em %WINDIR%\\Setup\\Scripts e chama via powershell -ExecutionPolicy Bypass, bloqueando o fim do setup até terminar.',
            code: 'powershell.exe -NoProfile -ExecutionPolicy Bypass -File "%~dp0zerotouch-install.ps1"',
          },
          {
            title: '3. Coloque o XML na raiz da mídia',
            description: 'O autounattend.xml precisa estar na raiz do pendrive/ISO para ser lido automaticamente pelo setup do Windows.',
          },
          {
            title: '4. Valide no primeiro boot',
            description: 'Confira o log em %ProgramData%\\Discovery\\zerotouch-install.log e o serviço discovery-service em execução — antes mesmo de qualquer login.',
            code: 'Get-Content "$env:ProgramData\\Discovery\\zerotouch-install.log" -Tail 30\nGet-Service | Where-Object Name -like "*iscovery*"',
          },
        ],
      },
      {
        type: 'code',
        title: 'zerotouch-install.ps1 — versão curta para colar no campo System scripts',
        language: 'powershell',
        snippet: `# Baixa e instala o Discovery Agent em modo zero-touch (SYSTEM, sem logon)
$ErrorActionPreference = 'Stop'
$url = 'https://rmm.empresa.com/files/discovery-agent-zerotouch.exe'
$tmp = Join-Path $env:TEMP 'discovery-agent-zerotouch.exe'
$log = Join-Path $env:ProgramData 'Discovery\\zerotouch-install.log'
New-Item -ItemType Directory -Force -Path (Split-Path $log) | Out-Null
function Log($m) { Add-Content $log "$(Get-Date -f 's') $m" }

[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12

Log "Baixando $url"
$ok = $false
for ($i = 1; $i -le 3 -and -not $ok; $i++) {
  try {
    (New-Object Net.WebClient).DownloadFile($url, $tmp)
    if ((Get-Item $tmp).Length -gt 0) { $ok = $true }
  } catch { Log "Tentativa $i falhou: $($_.Exception.Message)"; Start-Sleep 10 }
}
if (-not $ok) { Log 'Download falhou'; exit 1001 }

# /S silencioso | /AP=1 auto-provisionamento | /URL servidor da API | /M minimal
$args = '/S /AP=1 /M /URL="https://rmm.empresa.com" /KEY="tok_exemplo_123"'
Log "Instalando com: $args"
$p = Start-Process -FilePath $tmp -ArgumentList $args -Wait -PassThru -NoNewWindow
Log "Exit code: $($p.ExitCode)"

Get-Service | Where-Object Name -like '*iscovery*' |
  ForEach-Object { Log "Servico $($_.Name) = $($_.Status)" }

Remove-Item $tmp -Force -ErrorAction SilentlyContinue
exit 0`,
      },
      {
        type: 'code',
        title: 'Alternativas: SetupComplete.cmd manual, GPO e Intune',
        language: 'powershell',
        snippet: `# A) SetupComplete.cmd manual dentro da mídia
# \\sources\\$OEM$\\$$\\Setup\\Scripts\\SetupComplete.cmd
#   @echo off
#   powershell.exe -NoProfile -ExecutionPolicy Bypass -File "%~dp0zerotouch-install.ps1"

# B) GPO — Script de inicialização de computador (Computer Configuration > Windows Settings > Scripts > Startup)
#    copie o instalador para \\\\dominio\\netlogon\\discovery\\ e aponte o script para ele
$installer = Join-Path $env:LOGONSERVER 'netlogon\\discovery\\discovery-amd64-installer.exe'
Start-Process -FilePath $installer -Wait -ArgumentList @(
  '/S','/M','/URL=https://rmm.empresa.com','/KEY=tok_exemplo_123','/AP=1'
)

# C) Intune — app Win32
#    Install command:    discovery-amd64-installer.exe /S /M /URL=https://rmm.empresa.com /KEY=tok_exemplo_123 /AP=1
#    Uninstall command:  "C:\\Program Files\\Discovery\\uninstall.exe" /S
#    Detection rule:     chave HKLM\\SOFTWARE\\Discovery\\AgentVersion (existência da chave)`,
      },
      {
        type: 'table',
        caption: 'Flags do instalador usadas no zero-touch',
        headers: ['Flag', 'Forma longa', 'Efeito'],
        rows: [
          ['/S', '—', 'Silencioso (sem janela)'],
          ['/AP=1', '/AUTO_PROVISIONING=1', 'Habilita o auto-provisionamento (zero-touch)'],
          ['/URL=', '—', 'Endpoint da API — aceita http:// e https://'],
          ['/KEY=', '/K=', 'Deploy Token que define Cliente/Site'],
          ['/M', '/MINIMAL', 'Instalação mínima, sem wizard'],
          ['/G', '/GENERIC', 'Sem URL/KEY: provisiona pela malha P2P'],
        ],
      },
      {
        type: 'table',
        caption: 'Cenários de provisionamento e o que cada um exige',
        headers: ['Cenário', 'O que o agent faz', 'O que você precisa fazer'],
        rows: [
          ['Com Deploy Token (/S /URL= /KEY=)', 'Registra direto no servidor e vincula ao Cliente/Site do token', 'Gerar o token e garantir a rota até o servidor'],
          ['Modo genérico (/G), sem URL e sem chave', 'Não recebeu token de registro — nem /KEY= (Deploy Token), nem URL: antes de entrar pela malha P2P ele tenta recuperar as informações da TPM do computador (TPM 2.0 EK + SMBIOS UUID) para restabelecer a conexão com o servidor; se a identidade de hardware não estiver registrada, cai então na malha P2P, que precisa de OUTROS agents na mesma rede para se descobrirem e obter as credenciais', 'Ter ao menos um agent já provisionado na LAN, ou ligar o CloudBootstrapEnabled para puxar a lista de peers pela nuvem'],
          ['Endpoint novo auto-provisionado', 'Registra, mas fica aguardando liberação do servidor (zeroTouchPending) e não conclui a comunicação', 'Aprovar no Console: Agentes → Aprovar zero-touch (publica o evento AgentApproved)'],
          ['Máquina que já tinha agent (inclusive após formatação)', 'Reassocia pelo hardware (TPM 2.0 EK + SMBIOS UUID) ao registro existente — inclusive quando a instalação não recebeu /KEY= (Deploy Token) e/ou URL, usando a TPM para restabelecer a conexão com o servidor e recuperar o Cliente/Site de origem', 'Nada: o endpoint volta a operar com políticas, campos personalizados e labels já aplicados'],
        ],
      },
      {
        type: 'callout',
        tone: 'info',
        title: 'Por que o modo genérico depende da rede',
        text: 'Sem URL e sem chave o agent não tem como aprender o servidor sozinho: ele procura pares na LAN (mDNS/UDP), repete o onboarding a cada 60 s com backoff entre 30 s e 2 min e espera até 120 s a descoberta inicial do P2P antes do primeiro policy-sync. A chave de implantação do onboarding expira em 30 minutos e as tentativas seguem enquanto não houver credencial. Se a rede não tem nenhum agent provisionado, use o Deploy Token (/KEY) ou ligue o CloudBootstrapEnabled.',
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Endpoint novo precisa de aprovação para comunicar',
        text: 'Registrar não é o mesmo que liberar: enquanto o servidor devolve zeroTouchPending, o endpoint aparece aguardando aprovação e serviços como a App Store ficam bloqueados até você aprovar. Máquinas que já tinham o agent (mesmo depois de formatar o Windows) são reassociadas ao registro existente e não pedem nova aprovação.',
      },
      {
        type: 'accordion',
        title: 'Checklist, http:// e recuperação pós-formatação',
        items: [
          {
            summary: 'Checklist de validação do zero-touch',
            paragraphs: [
              'autounattend.xml na raiz da mídia; script em System scripts marcado como .ps1; a máquina alcança o servidor durante o setup; a URL do instalador responde sem autenticação (o script roda como SYSTEM, sem credenciais de usuário); você usou /URL= e não /PU=.',
              'Se /files/ exigir login, libere esse caminho ou use um token na URL.',
            ],
          },
          {
            summary: 'Por que /PU= (PAYLOAD_URL) não funciona em HTTP',
            paragraphs: [
              'O instalador foi endurecido para recusar http:// em /PAYLOAD_URL= e aborta com aviso, porque baixar e executar código como admin por texto claro é vetor de ataque.',
              'Use /URL= (aceita http e https). Em rede local, prefira VLAN de gerência e migre para HTTPS; então valide o SHA-256 do payload com Get-FileHash antes de executar.',
            ],
          },
          {
            summary: 'Post-Format Recovery: a máquina volta a ser reconhecida sozinha',
            paragraphs: [
              'Em máquinas com TPM 2.0, o agente guarda a identidade de hardware (Endorsement Key + SMBIOS UUID). Depois de formatar o Windows, o novo agent se reassocia ao mesmo registro em vez de criar um endpoint duplicado.',
              'O resultado é que políticas, campos personalizados, labels e pacotes do endpoint voltam a valer automaticamente após o zero-touch — e, como o registro já existia, não há nova aprovação de zero-touch a fazer.',
              'O mesmo caminho cobre o caso em que a instalação não recebeu os dados de token para registro: sem /KEY= (Deploy Token) e/ou sem URL, o agent busca na TPM as informações necessárias para restabelecer a conexão com o servidor em vez de ficar preso sem credencial.',
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'agent',
    part: 'install',
    navLabel: '1.12. Como o Agent funciona',
    badge: 'Parte 1 · Capítulo 12 · Discovery Agent',
    title: 'Arquitetura dual-binary, ciclo de vida e recursos do Agent',
    lead: 'Dois binários com papéis distintos: um serviço SYSTEM responsável por coleta, automação e transporte, e uma UI leve na sessão do usuário que conversa com o colaborador.',
    blocks: [
      {
        type: 'cards',
        title: 'Separação dual-binary e IPC',
        items: [
          {
            title: 'discovery-service.exe (Sessão 0 · SYSTEM)',
            badge: 'Core headless',
            description: 'Serviço Windows sem Wails e sem WebView2. Gerencia NATS/JetStream, inventário, automação, sensores, P2P, self-update e o servidor de named pipes.',
          },
          {
            title: 'discovery-agent.exe (sessão do usuário · Wails v3)',
            badge: 'UI Companion',
            description: 'Aplicação de bandeja com Chat IA, suporte, loja self-service e diagnóstico. Conversa com o serviço por named pipes autenticados (leitura + admin) e entra em modo econômico quando minimizada.',
          },
        ],
      },
      {
        type: 'steps',
        title: 'Inicialização em 4 fases',
        items: [
          {
            title: 'Registro com Deploy Token e DPAPI',
            description: 'Na primeira execução o agent envia hostname, SO e MAC/TPM para POST /api/v1/agent-register. O token mdz_... recebido é cifrado com Windows DPAPI (dpapi:v1:) em arquivo com ACL restrita a SYSTEM e Administrators.',
          },
          {
            title: 'Fase 1 (~2s) — Inventário inicial e SQLite WAL',
            description: 'Abre o banco local SQLite em modo WAL e roda a coleta inicial de hardware/software para resposta imediata no Console.',
          },
          {
            title: 'Fase 2 (~1s) — Bootstrap DPAPI e conexão NATS/WSS',
            description: 'Busca GET /api/v1/agent-auth/me/configuration e conecta ao NATS via Auth Callout Ed25519, assinando os subjects do seu Cliente/Site/Agent.',
          },
          {
            title: 'Fases 3 e 4 (10s–12s) — Automação, P2P, sync e self-update',
            description: 'Inicia o cron de automação e o loop de sensores, a malha P2P (go-libp2p + mDNS/UDP), as verificações de saúde da API, a limpeza do outbox e o auto-update validado por SHA-256 e assinatura Authenticode.',
          },
        ],
      },
      {
        type: 'table',
        caption: 'Funcionalidades nativas do Discovery Agent',
        headers: ['Capacidade', 'Implementação técnica', 'Controles de segurança'],
        rows: [
          ['Inventário', 'WMI/CIM nativos + osquery Thrift + fallback PowerShell + WUA (COM)', 'Coleta incremental com hash/sync manifest'],
          ['Tela remota', 'DXGI Desktop Duplication (HDR e dirty rects) com fallback GDI', 'Banner fora da captura, consentimento configurável e gravação opcional'],
          ['Terminal remoto', 'ConPTY com dispatcher isolado', 'runAs=user é fail-closed: nunca degrada para SYSTEM'],
          ['Arquivos remotos', 'Protocolo binário DF com handle cache e chunks de 256 KB', 'Sem token na URL; acesso por sessão NATS'],
          ['Processos e registro', 'sysctrl e winregistry com guard fail-closed', 'SAM/SECURITY/LSA bloqueados; Run/RunOnce bloqueados para escrita'],
          ['Proxy LAN HTTP/WS', 'core/netproxy sobre NATS', 'Allowlist fail-closed, bloqueio SSRF e DNS único anti-TOCTOU'],
          ['Túnel RDP / WebRDP', 'session_tunnel multiplexado (64 streams) + preflight TermService', 'Porta efêmera travada em 127.0.0.1; respeita NoRdp=128'],
          ['Sensores', 'Coletores nativos + script (com extratores e exit map)', 'Roda como serviço; saída limitada e sem contexto de usuário'],
          ['Automação', 'PowerShell, CMD e pacotes customizados com janelas IANA', 'Campos via env MDZ_CUSTOM_FIELDS, sem interpolação na linha de comando'],
          ['Zero-Touch e recovery', 'Unattend/GPO/Intune + reassociação por TPM 2.0 EK e SMBIOS UUID', 'Após formatar, recupera vínculo, políticas e apps'],
          ['Transparência', 'Avisos interativos de chat/acesso remoto + banner flutuante', 'Consentimento com contagem regressiva; banner excluído da captura'],
          ['Rede P2P', 'go-libp2p + descoberta local mDNS/UDP por Site', 'Compartilha apenas artefatos verificados por SHA-256'],
          ['Energia e firmware', 'Comando genérico de energia (restart, shutdown, cancelar, lock) incluindo reinício em BIOS/UEFI, além de Wake-on-LAN', 'Verbos imediatos e agendados; o reinício em firmware exige boot UEFI'],
          ['Coleta sob demanda', 'Atualização imediata de portas em escuta, conexões, software, impressoras e hardware', 'Disparada pelo Console quando o ciclo de inventário não basta'],
          ['Descomissionamento', 'Comando que localiza o desinstalador NSIS e o executa elevado, com marcador persistente por 30 dias', 'Um pedido por processo; reentrega não duplica a ação'],
        ],
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Como abrir o Modo Debug local no Agent',
        text: 'Feche o agent pelo ícone da bandeja (botão direito → Sair) e abra-o novamente segurando Shift. O Modo Debug libera logs locais, identidade TPM 2.0 EK / SMBIOS UUID e todas as abas de diagnóstico, mesmo que ocultas por política do servidor.',
      },
      {
        type: 'paragraphs',
        items: [
          'A atualização automática do Agent (self-update) tem duas camadas independentes: o repositório de releases, administrado em /settings/agent-updates, e a política efetiva de atualização, lida do campo AgentUpdatePolicyJson da configuração do escopo. Alterar uma camada não substitui a outra: a tela publica e promove versões; a política decide se o agente pode atualizar, para qual versão, em qual canal e para qual percentual da frota.',
          'Em /settings/agent-updates, "Sincronizar" atualiza o repositório de releases e "Sync + Build" gera o build do Agent. A lista de Releases permite "Promover" uma versão, e o Dashboard de Rollout mostra total, atualizados, pendentes e com falha. Nenhum desses controles altera AgentUpdatePolicyJson.',
          'A política AgentUpdatePolicyJson fica na configuração de Servidor, Cliente ou Site (herdada na ordem Servidor → Cliente → Site, com o nível mais específico prevalecendo) e é definida pela API de configurações: PATCH /api/v1/configurations/server, /clients/{clientId} ou /sites/{siteId}, com o JSON como string no campo AgentUpdatePolicyJson. O Console não oferece um editor dedicado para esse JSON; use a configuração de escopo. O simulador de configuração efetiva (/settings/effective) mostra "Atualização do Agente" como objeto JSON e indica a origem (Servidor, Cliente ou Site).',
        ],
      },
      {
        type: 'table',
        caption: 'Campos de AgentUpdatePolicyJson usados no self-update do Agent',
        headers: ['Campo', 'Efeito', 'Valores e padrão'],
        rows: [
          ['enabled', 'Liga ou desliga o self-update para o escopo.', 'Padrão: false'],
          ['channel', 'Canal de releases considerado na escolha da versão.', 'Padrão: stable; deve corresponder ao canal de uma release publicada'],
          ['checkOnStartup / checkPeriodically / checkOnSyncManifest', 'Definem quando o Agent verifica se há atualização: ao iniciar, periodicamente e ao sincronizar o manifesto.', 'Booleanos; padrão: true'],
          ['checkEveryHours', 'Intervalo da verificação periódica, em horas.', '1 a 168; padrão: 6'],
          ['targetVersion', 'Versão alvo preferencial. Se não existir no canal, vale a release mais recente.', 'Versão semântica; padrão: vazio (mais recente do canal)'],
          ['minimumRequiredVersion', 'Piso de versão: agentes abaixo dele recebem a atualização como obrigatória (Mandatory).', 'Versão semântica; padrão: vazio'],
          ['allowDeferral / maxDeferralHours', 'Permitem ao usuário adiar a instalação e limitam o prazo do adiamento.', 'Padrão: true / 24; máximo de 720 horas'],
          ['preferredArtifactType', 'Tipo de artefato preferido para o download.', '0 = Installer, 1 = Portable; padrão: 1 (Portable)'],
          ['rolloutPercentage', 'Percentual da frota elegível ao rollout.', '0 a 100; padrão: 100'],
          ['requireSignatureValidation', 'Exige assinatura Authenticode válida no instalador baixado de URL externa.', 'Booleano; padrão: false. O endpoint oficial continua validado por SHA-256'],
        ],
      },
      {
        type: 'code',
        title: 'AgentUpdatePolicyJson — exemplo para um piloto de 10% da frota',
        language: 'json',
        snippet: `{
  "enabled": true,
  "channel": "stable",
  "checkOnStartup": true,
  "checkPeriodically": true,
  "checkOnSyncManifest": true,
  "checkEveryHours": 6,
  "targetVersion": "1.8.4",
  "minimumRequiredVersion": "1.8.0",
  "allowDeferral": true,
  "maxDeferralHours": 24,
  "preferredArtifactType": 1,
  "rolloutPercentage": 10,
  "requireSignatureValidation": true
}`,
      },
      {
        type: 'steps',
        title: 'Rollout gradual do Agent (piloto → percentual maior)',
        items: [
          {
            title: '1. Publique e promova a release',
            description: 'Em /settings/agent-updates, execute "Sincronizar" e depois "Sync + Build". Confira a versão na lista de Releases e use "Promover" para distribuí-la. O Dashboard de Rollout passa a acompanhar os agentes.',
            route: '/settings/agent-updates',
          },
          {
            title: '2. Configure a política no escopo piloto',
            description: 'Grave AgentUpdatePolicyJson na configuração de um Site ou Cliente piloto pela API (PATCH /api/v1/configurations/sites/{siteId} ou /clients/{clientId}). Use enabled=true, channel igual ao da release promovida, targetVersion igual à versão promovida e rolloutPercentage=10. Confirme a origem e o objeto em /settings/effective.',
            route: 'API: PATCH /api/v1/configurations/sites/{siteId} · /settings/effective',
          },
          {
            title: '3. Valide a elegibilidade e o desfecho',
            description: 'O rollout é determinístico: o servidor calcula SHA-256(agentId) e usa o resto módulo 100; o agente é elegível quando o valor é menor que rolloutPercentage. Agentes em manutenção ficam fora. Acompanhe no Dashboard de Rollout e, no detalhe do agente, use "Atualizar agente" quando precisar disparar a atualização manualmente.',
            route: '/settings/agent-updates · /agents/:id',
          },
          {
            title: '4. Amplie o percentual depois do piloto',
            description: 'Sem falhas no piloto, eleve rolloutPercentage para 50 e depois para 100, mantendo a mesma targetVersion. Para uma atualização obrigatória, eleve minimumRequiredVersion; para pausar, use enabled=false (ou reduza o percentual para 0).',
            route: 'API: PATCH /api/v1/configurations/sites/{siteId}',
          },
        ],
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Limites e padrões da política',
        text: 'Padrões de AgentUpdatePolicy: enabled=false, channel="stable", checkEveryHours=6 (aceito 1–168), rolloutPercentage=100 (0–100), allowDeferral=true, maxDeferralHours=24 (0–720), preferredArtifactType="Portable" e requireSignatureValidation=false; targetVersion e minimumRequiredVersion são versões semânticas opcionais. O validador normaliza o canal para minúsculas e remove o "v" inicial dos campos de versão. O servidor aplica enabled, channel, targetVersion, minimumRequiredVersion, rolloutPercentage e preferredArtifactType ao montar o manifesto; o Agent lê as flags de verificação, checkEveryHours, preferredArtifactType e requireSignatureValidation. No código revisado, allowDeferral e maxDeferralHours são validados, mas não há branch de enforcement que os referencie — não trate esses campos como limite rígido sem testar o seu build.',
      },
    ],
  },
];