const landingConfig = {
  metadata: {
    candidateName: 'Ana Pereira',
    campaignNumber: '45',
    city: 'Belo Horizonte',
    state: 'MG',
    slogan: 'Cuidar das pessoas. Modernizar a cidade.',
  },

  assets: {
    favicon: '/favicon.svg',
    logo: '/images/footer-logo.webp',
    backgroundImage: '/images/background.webp',
    heroImage: '/images/hero-desktop.webp',
    heroImageMobile: '/images/hero-mobile.webp',
    contentImage: '/images/content.webp',
    socialPhotos: [
      '/images/content.webp',
      '/images/hero-desktop.webp',
      '/images/hero-mobile.webp',
    ],
  },

  theme: {
    primary: '#0c4f4a',
    primaryStrong: '#083b37',
    accent: '#f4b63f',
    success: '#25d366',
    ink: '#18202a',
    surface: '#f5f2ec',
    textOnDark: '#f8f7f3',
    textOnLight: '#2b2a2a',
  },

  navigation: [
    { label: 'Inicio', path: '/' },
    { label: 'Quem sou', path: '/quem-sou' },
    { label: 'Causas', path: '/causas' },
    { label: 'Eventos', path: '/eventos' },
    { label: 'Campanhas', path: '/temas/abaixo-assinado-saude' },
  ],

  tracking: {
    googleAnalytics: {
      enabled: true,
      measurementId: 'G-XXXXXXXXXX',
    },
    metaPixel: {
      enabled: true,
      pixelId: '000000000000000',
    },
  },

  share: {
    whatsappText:
      'Oi! Quero apoiar a pre-campanha da Ana Pereira 45 e receber novidades.',
  },

  socialProof: {
    liveCounter: {
      initialValue: 900,
      sourceUrl:
        'https://script.google.com/macros/s/AKfycbz-bf8QgHbKJwUa9nYXvcWDjvuuVfGNvy_1AvZRnpvmneSfj9RT5XvS-C4T0wh4-xbc/exec',
    },
    indicators: [
      { label: 'Apoiadores cadastrados', value: '12.540+' },
      { label: 'Bairros com liderancas ativas', value: '185' },
      { label: 'Voluntarios mobilizados', value: '1.270' },
    ],
    testimonials: [
      {
        name: 'Marina Gomes',
        role: 'Professora da rede publica',
        text: 'A Ana escuta, organiza e entrega. E uma lideranca que inspira confianca.',
      },
      {
        name: 'Rafael Costa',
        role: 'Empreendedor local',
        text: 'A proposta para microempreendedores e objetiva e com impacto real no bairro.',
      },
      {
        name: 'Joana Ribeiro',
        role: 'Lider comunitaria',
        text: 'Finalmente uma pre-campanha que conversa com a comunidade e age com transparencia.',
      },
    ],
  },

  home: {
    hero: {
      title: 'Ana Pereira 45',
      headline: 'Uma cidade segura, justa e com oportunidade para todos.',
      subheadline:
        'Participe da pre-campanha, entre para a rede de apoiadores e ajude a construir um novo ciclo para Belo Horizonte.',
      primaryCta: 'Quero participar',
    },
    contentSection: {
      title: 'Plano de acao com foco em pessoas',
      text: 'Nosso compromisso e ampliar o acesso a saude, gerar oportunidades para juventude e apoiar quem empreende nos bairros. Esta plataforma organiza apoiadores, voluntarios e liderancas locais para transformar propostas em mobilizacao.',
    },
  },

  aboutPage: {
    title: 'Quem sou',
    biography:
      'Ana Pereira nasceu em Belo Horizonte, filha de professora e motorista de onibus. Formada em administracao publica, atuou em projetos sociais e na gestao de programas comunitarios por mais de 12 anos.',
    personalStory:
      'A historia de Ana comeca nos bairros da periferia, ouvindo familias e construindo solucoes junto com quem vive os desafios da cidade. Sua pre-campanha nasce da escuta ativa e do compromisso com resultados.',
    causes: [
      'Saude basica acessivel e sem filas',
      'Educacao com tecnologia e acolhimento',
      'Emprego local e incentivo ao pequeno negocio',
      'Seguranca com inteligencia e presenca comunitaria',
    ],
  },

  proposalsPage: {
    title: 'Causas e propostas',
    intro:
      'Propostas diretas para desafios reais, organizadas por tema para facilitar entendimento e mobilizacao.',
    themes: [
      {
        title: 'Saude de proximidade',
        description:
          'Mutiroes de especialidades, reforco de equipes e prontuario digital integrado entre unidades.',
      },
      {
        title: 'Educacao para o futuro',
        description:
          'Jornada ampliada com esportes e cultura, internet de qualidade nas escolas e formacao docente continua.',
      },
      {
        title: 'Cidade empreendedora',
        description:
          'Desburocratizacao para quem empreende, microcredito local e capacitacao para pequenos negocios.',
      },
      {
        title: 'Mobilidade inteligente',
        description:
          'Corredores de onibus mais eficientes, seguranca viaria e conexao entre bairros e centros de servico.',
      },
    ],
  },

  eventsPage: {
    title: 'Agenda de eventos',
    intro: 'Participe dos encontros presenciais e online da pre-campanha.',
    events: [
      {
        id: 'ev-01',
        title: 'Roda de conversa na regiao Norte',
        date: '2026-04-10',
        location: 'Centro Cultural Vila Nova',
        description: 'Dialogo aberto sobre seguranca e emprego para juventude.',
        ctaLabel: 'Quero me inscrever',
      },
      {
        id: 'ev-02',
        title: 'Mutirao de escuta com comerciantes',
        date: '2026-04-15',
        location: 'Mercado Popular Central',
        description: 'Encontro para mapear demandas e propostas do comercio local.',
        ctaLabel: 'Garantir vaga',
      },
      {
        id: 'ev-03',
        title: 'Live: propostas para mobilidade',
        date: '2026-04-22',
        location: 'Evento online',
        description: 'Debate ao vivo com participacao de especialistas e apoiadores.',
        ctaLabel: 'Receber link',
      },
    ],
  },

  thematicLandings: [
    {
      slug: 'abaixo-assinado-saude',
      type: 'abaixo-assinado',
      title: 'Abaixo-assinado por mais medicos na atencao basica',
      description:
        'Mobilize seu bairro para ampliar atendimento, reduzir espera e fortalecer as unidades de saude locais.',
      ctaLabel: 'Assinar agora',
    },
    {
      slug: 'campanha-juventude-emprego',
      type: 'campanha-especifica',
      title: 'Campanha Juventude com Emprego',
      description:
        'Conecte jovens a oportunidades reais com formacao, estagio e vagas locais.',
      ctaLabel: 'Quero apoiar',
    },
    {
      slug: 'evento-plenaria-popular',
      type: 'evento',
      title: 'Plenaria popular de propostas',
      description:
        'Inscreva-se para contribuir com ideias e prioridades para o plano de governo participativo.',
      ctaLabel: 'Inscrever-se',
    },
  ],

  forms: {
    checkboxText: 'Eu concordo com o uso dos meus dados conforme a',
    confirmationMessage:
      'Cadastro confirmado! Obrigado por fortalecer esta rede de mobilizacao.',
    interests: ['Voluntariado', 'Comunicacao digital', 'Mobilizacao de rua', 'Doacoes'],
    api: {
      provider: 'json-api',
      endpoint: 'https://api.exemplo-campanha.com/v1/leads',
      googleForms: {
        fieldIds: {
          nome: 'entry.841108454',
          nascimento: {
            year: 'entry.2078748064_year',
            month: 'entry.2078748064_month',
            day: 'entry.2078748064_day',
          },
          whatsapp: 'entry.1963593262',
          email: 'entry.1835698599',
          uf: 'entry.1397297655',
          cidade: 'entry.1434357970',
          bairro: 'entry.0000000001',
          interesses: 'entry.0000000002',
          temasPrioritarios: 'entry.0000000003',
          lgpd: 'entry.1477377412',
        },
        lgpdAcceptedValue: 'Aceito politica de privacidade',
      },
      jsonApi: {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        fieldMap: {
          nome: 'name',
          nascimento: 'birthDate',
          whatsapp: 'phone',
          email: 'email',
          uf: 'state',
          cidade: 'city',
          bairro: 'district',
          interesses: 'interests',
          temasPrioritarios: 'priorityThemes',
          origem: 'source',
          pagina: 'page',
          lgpd: 'consent',
        },
      },
    },
  },

  privacyPolicy:
    'Ao enviar seus dados, voce autoriza o contato da equipe da pre-campanha para comunicacoes eleitorais e convites de mobilizacao, conforme a LGPD. Seus dados nao sao comercializados e podem ser removidos mediante solicitacao no canal oficial da campanha.',

  footer: {
    text: 'Pre-campanha oficial. Este site e um template reutilizavel para captacao, engajamento e mobilizacao de apoiadores.',
    instagram: 'https://www.instagram.com/anapereira45',
    instagramLabel: '@anapereira45',
  },
}

export default landingConfig