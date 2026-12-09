// Conteúdo da página, fonte única. Textos de docs/copy.md (Maya), a partir de _briefing/CONTEUDO.md.
// Regra do projeto: nada de depoimentos, números, preços, títulos ou promessas fora do briefing.
import type { Founder, NavLink, Photo, Program, SectionIntro, WhatsAppCta } from './types'

const SCHEDULE_MESSAGE = 'Olá! Vi o site e quero agendar minha Sessão de Prosa de Sucesso gratuita.'
const SCHEDULE_LABEL = 'Agende sua Sessão de Prosa de Sucesso!'
const FIRST_STEP_NOTE = 'Dê o primeiro passo para a transformação que você merece.'

export const business = {
  name: 'Espaço Infinity + Vida e Saúde',
  tagline: 'Transformando Pessoas, Cuidando da Alma.',
  whatsappNumber: '5562981209231',
  whatsappDisplay: '(62) 98120-9231',
  address: {
    street: 'Avenida Madri, 1494',
    district: 'Faiçalville',
    city: 'Goiânia - GO',
  },
  instagram: {
    handle: '@espacoinfinitymais',
    url: 'https://www.instagram.com/espacoinfinitymais/',
  },
  serviceMode: 'Atendemos Online e Presencialmente (consulte-nos).',
} as const

export const ui = {
  skipLink: 'Pular para o conteúdo',
  logoAlt: 'Espaço Infinity + Vida e Saúde',
  homeLabel: 'Espaço Infinity + Vida e Saúde, início da página',
  newTabSuffix: '(abre em nova aba)',
  mainNavLabel: 'Seções da página',
  openMenuLabel: 'Abrir menu',
  closeMenuLabel: 'Fechar menu',
  menuTitle: 'Menu',
  menuDescription: 'Navegue pelas seções da página.',
} as const

export const nav: { links: readonly NavLink[]; cta: WhatsAppCta } = {
  links: [
    { label: 'Quem somos', href: '#quem-somos' },
    { label: 'Momentos', href: '#momentos' },
    { label: 'Programas', href: '#programas' },
    { label: 'Contato', href: '#contato' },
  ],
  cta: { label: 'Agendar sessão gratuita', message: SCHEDULE_MESSAGE },
}

export const hero = {
  eyebrow: 'O Primeiro Passo para a Transformação',
  title: 'Transforme Sua Vida, Cuidando da Sua Alma!',
  /** Trecho do título destacado em amarelo. */
  titleHighlight: 'Cuidando da Sua Alma!',
  lead: 'Alcance uma vida plena e equilibrada, superando desafios emocionais, profissionais, financeiros e de relacionamentos.',
  cta: { label: SCHEDULE_LABEL, message: SCHEDULE_MESSAGE } satisfies WhatsAppCta,
  note: FIRST_STEP_NOTE,
  photo: {
    name: 'tiago-e-aline-felipe-espaco-infinity-mais',
    widths: [360, 540, 720, 881],
    width: 881,
    height: 1013,
    alt: 'Tiago e Aline Felipe, fundadores do Espaço Infinity + Vida e Saúde, sorrindo em retrato de estúdio.',
  } satisfies Photo,
}

export const about = {
  id: 'quem-somos',
  intro: {
    eyebrow: 'Nossa Essência',
    title: 'Tiago e Aline Felipe: Transformando Vidas com Propósito',
  } satisfies SectionIntro,
  paragraphs: [
    'Somos os fundadores do Espaço Infinity + Vida e Saúde, com a missão de transformar pessoas, cuidando da alma delas.',
    'Com uma combinação única de experiência, especializações e paixão, ajudamos nossos clientes a superar desafios e alcançar liberdade emocional, profissional e relacional.',
    'Juntos, unimos nossas habilidades para impactar vidas de maneira única e transformadora.',
  ],
  // Atribuição pelo gênero das frases do briefing; confirmar com o cliente (docs/pending-data.md, item 9).
  founders: [
    {
      name: 'Aline Felipe',
      specialties: 'Psicopedagoga, renascedora, terapeuta de casais e especialista em TDAH.',
    },
    {
      name: 'Tiago Felipe',
      specialties:
        'Empresário, consultor, professor universitário, terapeuta sistêmico, constelador familiar e empresarial.',
    },
  ] satisfies Founder[],
  cta: {
    label: SCHEDULE_LABEL,
    message:
      'Olá! Conheci o trabalho do Tiago e da Aline pelo site e quero agendar minha Sessão de Prosa de Sucesso gratuita.',
  } satisfies WhatsAppCta,
  note: FIRST_STEP_NOTE,
  photo: {
    name: 'tiago-e-aline-felipe-nossa-essencia-espaco-infinity-mais',
    widths: [400, 600, 850],
    width: 850,
    height: 1004,
    alt: 'Tiago e Aline Felipe, fundadores do Espaço Infinity + Vida e Saúde.',
  } satisfies Photo,
}

const momentSize = { widths: [800, 1280, 1800] } as const

export const moments = {
  id: 'momentos',
  intro: {
    eyebrow: 'Momentos que Transformam',
    title: 'Espalhando Inspiração e Crescimento',
    lead: 'Veja imagens que capturam a essência do nosso trabalho, mostrando como nossos projetos e eventos têm impactado vidas positivamente.',
  } satisfies SectionIntro,
  carouselLabel: 'Fotos dos encontros do Espaço Infinity',
  previousLabel: 'Foto anterior',
  nextLabel: 'Próxima foto',
  slideLabel: (index: number, total: number) => `Foto ${index} de ${total}`,
  goToLabel: (index: number) => `Ir para a foto ${index}`,
  photos: [
    {
      name: 'encontro-espaco-infinity-mais-1',
      ...momentSize,
      width: 2570,
      height: 1568,
      alt: 'Grupo de participantes com Tiago e Aline Felipe reunidos no jardim do Espaço Infinity + Vida e Saúde, sorrindo para a foto após um encontro.',
    },
    {
      name: 'encontro-espaco-infinity-mais-2',
      ...momentSize,
      width: 2336,
      height: 1752,
      alt: 'Participantes e fundadores posando sorrindo no pátio do Espaço Infinity + Vida e Saúde à noite, com Aline segurando flores ao centro.',
    },
    {
      name: 'encontro-espaco-infinity-mais-3',
      ...momentSize,
      width: 2193,
      height: 1856,
      alt: 'Turma reunida ao ar livre no jardim do Espaço Infinity + Vida e Saúde, com Tiago ao microfone e Aline à frente sorrindo com os participantes.',
    },
    {
      name: 'encontro-espaco-infinity-mais-4',
      ...momentSize,
      width: 2336,
      height: 1752,
      alt: 'Participantes de um encontro do Espaço Infinity + Vida e Saúde posando juntos em duas fileiras no pátio iluminado à noite.',
    },
    {
      name: 'encontro-espaco-infinity-mais-5',
      ...momentSize,
      width: 2336,
      height: 1752,
      alt: 'Participantes sentados em cadeiras no pátio do Espaço Infinity + Vida e Saúde durante uma vivência em grupo conduzida ao microfone.',
    },
  ] satisfies Photo[],
  closing: 'Cada imagem conta uma história de superação e crescimento.',
  cta: {
    label: SCHEDULE_LABEL,
    message:
      'Olá! Vi as fotos dos encontros no site e quero agendar minha Sessão de Prosa de Sucesso gratuita.',
  } satisfies WhatsAppCta,
}

const programCtaAria = (acronym: string) => `Falar no WhatsApp sobre o programa ${acronym}`

const programPhotoSize = { widths: [640, 1152], width: 1152, height: 864 } as const

export const programs = {
  id: 'programas',
  intro: {
    eyebrow: 'Caminhos para o Sucesso',
    title: 'Escolha o Projeto Ideal para Sua Transformação',
    lead: 'Cada programa é pensado para atender necessidades específicas e ajudá-lo a superar desafios em diversas áreas da vida.',
  } satisfies SectionIntro,
  items: [
    {
      id: 'decolar',
      name: 'Decolar',
      icon: 'decolar',
      photo: {
        name: 'programa-decolar-espaco-infinity-mais',
        ...programPhotoSize,
        alt: 'Mulher junto à janela ao pôr do sol olhando o horizonte com serenidade e confiança.',
      },
      headline: 'Libere-se para decolar em todas as áreas da sua vida!',
      text: 'Identifique e liberte-se das amarras emocionais que bloqueiam seu crescimento profissional, financeiro, familiar e nos relacionamentos. Descubra o verdadeiro caminho para a leveza e o sucesso.',
      cta: {
        label: 'Saiba Mais',
        message: 'Olá! Vi o site e quero saber mais sobre o programa Decolar.',
        ariaLabel: programCtaAria('Decolar'),
      },
    },
    {
      id: 'ps',
      name: 'PS - Prosa de Sucesso',
      icon: 'ps',
      photo: {
        name: 'programa-ps-prosa-de-sucesso-espaco-infinity-mais',
        ...programPhotoSize,
        alt: 'Duas pessoas conversando em poltronas confortáveis em um ambiente acolhedor de atendimento.',
      },
      headline: 'Resolva suas dificuldades com clareza e direção!',
      text: 'Participe de um atendimento GRATUITO onde identificaremos a causa raiz de seus desafios. Experimente a orientação prática que pode transformar sua vida.',
      badge: 'Gratuito',
      cta: {
        label: 'Agende Sua Sessão',
        message: 'Olá! Vi o site e quero agendar minha Sessão de Prosa de Sucesso gratuita (programa PS).',
        ariaLabel: programCtaAria('PS'),
      },
    },
    {
      id: 'mis',
      name: 'MIS - Mentoria Inteligência Sistêmica',
      icon: 'mis',
      photo: {
        name: 'programa-mis-mentoria-inteligencia-sistemica-espaco-infinity-mais',
        ...programPhotoSize,
        alt: 'Profissional em seu escritório com caderno aberto e notebook em momento de clareza e reflexão.',
      },
      headline: 'Decisões mais inteligentes, onde quer que você esteja!',
      text: 'Compreenda as dinâmicas ocultas que causam insucessos. Alcance clareza para tomar decisões que realmente transformam sua vida.',
      cta: {
        label: 'Descubra Mais',
        message: 'Olá! Vi o site e quero saber mais sobre a MIS - Mentoria Inteligência Sistêmica.',
        ariaLabel: programCtaAria('MIS'),
      },
    },
    {
      id: 'ttis',
      name: 'TTIS - Treinamento Terapêutico com Inteligência Sistêmica',
      icon: 'ttis',
      photo: {
        name: 'programa-ttis-treinamento-terapeutico-espaco-infinity-mais',
        ...programPhotoSize,
        alt: 'Grupo em roda de conversa e escuta atenta durante treinamento terapêutico sistêmico.',
      },
      headline: 'Aprenda a harmonizar relações humanas como um terapeuta!',
      text: 'Domine a metodologia das Constelações Familiares e Empresariais de Bert Hellinger. Com teoria e prática, você estará pronto para transformar vidas, começando pela sua.',
      cta: {
        label: 'Comece Agora',
        message:
          'Olá! Vi o site e quero saber mais sobre o TTIS - Treinamento Terapêutico com Inteligência Sistêmica.',
        ariaLabel: programCtaAria('TTIS'),
      },
    },
    {
      id: 'pfis',
      name: 'PFIS - Para que seu Filho Tenha Sucesso',
      icon: 'pfis',
      photo: {
        name: 'programa-pfis-sucesso-filhos-espaco-infinity-mais',
        ...programPhotoSize,
        alt: 'Pai e mãe sorrindo com carinho enquanto observam o filho caminhar livremente por uma trilha iluminada no parque.',
      },
      headline: 'Ajude seus filhos a seguirem seus próprios destinos!',
      text: 'Descubra o olhar correto que pais e mães precisam ter para permitir que seus filhos conquistem sucesso e liberdade.',
      cta: {
        label: 'Saiba Mais',
        message: 'Olá! Vi o site e quero saber mais sobre o PFIS - Para que seu Filho Tenha Sucesso.',
        ariaLabel: programCtaAria('PFIS'),
      },
    },
    {
      id: 'psr',
      name: 'PSR - Para o Sucesso de Sua Relação',
      icon: 'psr',
      photo: {
        name: 'programa-psr-sucesso-relacao-espaco-infinity-mais',
        ...programPhotoSize,
        alt: 'Casal sorrindo de mãos dadas em uma sala iluminada pelo sol de fim de tarde.',
      },
      headline: 'Transforme sua vida a dois em uma jornada de abundância!',
      text: 'Identifique as dinâmicas emocionais que impactam suas relações e construa um relacionamento leve, feliz e próspero.',
      cta: {
        label: 'Transforme sua Relação',
        message: 'Olá! Vi o site e quero saber mais sobre o PSR - Para o Sucesso de Sua Relação.',
        ariaLabel: programCtaAria('PSR'),
      },
    },
  ] satisfies Program[],
}

export const prosaCta = {
  id: 'prosa-de-sucesso',
  intro: {
    eyebrow: 'Não Perca',
    title: 'Agende Sua Sessão de Prosa de Sucesso Gratuitamente',
    lead: 'Um atendimento gratuito para identificar a causa raiz dos seus desafios e começar a transformá-los de forma prática e eficaz.',
  } satisfies SectionIntro,
  cta: { label: 'Agendar Sessão Gratuita', message: SCHEDULE_MESSAGE } satisfies WhatsAppCta,
  quote: '“Uma conversa pode transformar tudo.”',
  /** Para quem não consegue abrir o WhatsApp (docs/copy.md, microcopy). */
  fallback: 'Prefere ligar ou salvar? WhatsApp',
  background: {
    name: 'prosa-fundo',
    widths: [800, 1280],
    width: 1280,
    height: 960,
    alt: '',
  } satisfies Photo,
}

export const contact = {
  id: 'contato',
  intro: {
    eyebrow: 'Conecte-se Conosco',
    title: 'Transformando Pessoas, Cuidando da Alma',
    lead: 'Estamos prontos para ajudá-lo a dar o próximo passo em direção a uma vida leve e próspera.',
  } satisfies SectionIntro,
  labels: {
    service: 'Atendimento',
    whatsapp: 'WhatsApp',
    address: 'Endereço',
    map: 'Ver no mapa',
    instagram: 'Instagram',
  },
  whatsappCta: { label: business.whatsappDisplay, message: SCHEDULE_MESSAGE } satisfies WhatsAppCta,
}

export const footer = {
  // O ano é calculado na hora (src/features/footer).
  copyright: (year: number) => `${business.name} © ${year}. ${business.tagline}`,
}

export const whatsappWidget = {
  openLabel: 'Conversar pelo WhatsApp',
  closeLabel: 'Fechar conversa',
  title: 'Infinity +',
  subtitle: 'Vida e Saúde',
  senderName: 'Infinity+',
  greeting: 'Ei, como posso te ajudar hoje?',
  cta: {
    label: 'Clique para iniciar o bate-papo',
    message: 'Olá! Vi o site e gostaria de conversar com vocês.',
  } satisfies WhatsAppCta,
  avatar: {
    name: 'tiago-e-aline-felipe-fundadores-espaco-infinity-mais',
    widths: [400],
    width: 900,
    height: 1125,
    alt: 'Tiago e Aline Felipe',
  } satisfies Photo,
}
