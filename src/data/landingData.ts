export interface Testimonial {
  id: string;
  name: string;
  location: string;
  role: string;
  company: string;
  avatar: string;
  comment: string;
  rating: number;
  timeAgo: string;
}

export interface FaqItem {
  question: string;
  answer: string;
  category?: string;
}

export interface Bonus {
  title: string;
  value: string;
  description: string;
  iconName: string;
}

export const BOOK_DETAILS = {
  title: "O Guia Completo para Criar um Currículo de Alto Impacto e Ser Contratado em Angola",
  subtitle: "Sair de 'currículo ignorado pelos recrutadores' para 'candidato chamado para entrevistas com confiança e contratado com mais rapidez'.",
  author: "Miranda",
  pages: "30+ Páginas de Puro Conteúdo Prático",
  format: "eBook Digital em Alta Definição (PDF)",
  originalPriceKz: 15000,
  promoPriceKz: 5000,
  guaranteeDays: 7,
};

export const PROBLEMS_LIST = [
  {
    icon: "FileX",
    title: "Enviam dezenas de currículos e nunca são chamados",
    description: "Sente que está a disparar e-mails para um 'buraco negro' sem receber nenhuma resposta dos RHs em Angola."
  },
  {
    icon: "LayoutList",
    title: "Não sabem como estruturar um currículo profissional",
    description: "Layouts confusos, informações desorganizadas e cabeçalhos ultrapassados que os recrutadores descartam em 6 segundos."
  },
  {
    icon: "AlertTriangle",
    title: "Erros de português, informações desatualizadas e falhas fatais",
    description: "Pequenos descuidos na gramática, datas erradas ou competências vagas que destroem a credibilidade imediata do candidato."
  },
  {
    icon: "Frown",
    title: "Ficam nervosos e sem preparação nas entrevistas",
    description: "Falta de confiança na hora de responder a perguntas embaraçosas e pânico sobre como se comportar diante do recrutador."
  },
  {
    icon: "Search",
    title: "Não sabem onde e como procurar vagas reais em Angola",
    description: "Ficam dependentes apenas de boatos ou grupos de redes sociais com vagas falsas e esquemas enganosos."
  },
  {
    icon: "MailX",
    title: "Perdem oportunidades por detalhes evitáveis",
    description: "E-mails pouco profissionais (ex: 'gatinho123@gmail.com'), fotografia inadequada estilo 'selfie' de festa ou currículos com 5 páginas."
  }
];

export interface EbookSection {
  num: string;
  category: string;
  title: string;
  bullets: string[];
}

export const EBOOK_LEARNING_SECTIONS: EbookSection[] = [
  {
    num: "01",
    category: "Estrutura & Impacto",
    title: "Currículo Profissional",
    bullets: [
      "O que é um currículo e por que ele é a sua principal ferramenta de marketing pessoal",
      "A estrutura completa: dados pessoais, objetivo profissional, resumo profissional, formação académica, experiência profissional e competências",
      "Diferença entre hard skills e soft skills, e como escolher as certas para a vaga",
      "Como escrever frases que se destacam (com exemplos de 'errado' vs. 'certo')",
      "Verbos de ação que valorizam a experiência profissional",
      "Erros que eliminam candidatos antes mesmo da entrevista"
    ]
  },
  {
    num: "02",
    category: "Criação Visual",
    title: "Ferramentas Práticas",
    bullets: [
      "Passo a passo para criar um currículo bonito e gratuito no Canva"
    ]
  },
  {
    num: "03",
    category: "Estratégia Local",
    title: "Busca de Emprego em Angola",
    bullets: [
      "Onde e como procurar vagas reais (termos de pesquisa no Google, portais, redes sociais, feiras de emprego)",
      "Como enviar o currículo corretamente por e-mail e WhatsApp, com modelos de mensagem prontos",
      "Como escrever uma carta de apresentação eficaz"
    ]
  },
  {
    num: "04",
    category: "Seleção de Candidatos",
    title: "Preparação para Entrevistas",
    bullets: [
      "Como se vestir (para homens e mulheres)",
      "Linguagem corporal, contacto visual e comunicação",
      "Como controlar o nervosismo",
      "As 30 perguntas mais frequentes em entrevistas, com respostas modelo prontas",
      "O que são testes psicotécnicos e como se preparar"
    ]
  },
  {
    num: "05",
    category: "Fase Final & Início",
    title: "Pós-Entrevista e Primeiro Emprego",
    bullets: [
      "O que fazer depois da entrevista (e o que fazer se não for selecionado)",
      "Documentos exigidos para contratação em Angola",
      "Como agir no primeiro dia de trabalho",
      "Como crescer profissionalmente depois de contratado"
    ]
  },
  {
    num: "06",
    category: "Recursos Práticos",
    title: "Bónus Práticos",
    bullets: [
      "Checklist antes de enviar o currículo",
      "Checklist para o dia da entrevista",
      "Um modelo visual real de currículo profissional como referência"
    ]
  }
];

export const DELIVERABLES_LIST = [
  "O que é um currículo e por que ele é a sua principal ferramenta de marketing pessoal",
  "A estrutura completa: dados pessoais, objetivo, resumo, formação, experiência e competências",
  "Diferença entre hard e soft skills, frases que se destacam e verbos de ação valorizadores",
  "Passo a passo para criar um currículo bonito e 100% gratuito no Canva",
  "Onde e como procurar vagas reais em Angola (Google, portais, redes sociais, feiras)",
  "Envio correto por e-mail e WhatsApp com modelos prontos + carta de apresentação eficaz",
  "Preparação completa para entrevistas: vestuário, postura, linguagem corporal e controlo do nervosismo",
  "As 30 perguntas mais frequentes com respostas modelo + como superar testes psicotécnicos",
  "Pós-entrevista, documentos exigidos em Angola, conduta no 1º dia e crescimento profissional",
  "Checklist antes de enviar o currículo + Checklist para o dia da entrevista + Modelo real de referência"
];

export const DIFFERENTIALS_LIST = [
  {
    title: "100% Adaptado ao Mercado Angolano",
    desc: "Desenvolvido especificamente para a realidade de Luanda e províncias, respeitando as exigências dos recrutadores locais."
  },
  {
    title: "Linguagem Prática e Direta",
    desc: "Sem teorias cansativas ou enrolação. É um e-book guia mão-na-massa focado em resultados imediatos."
  },
  {
    title: "Modelos e Frases Prontas",
    desc: "Basta copiar, adaptar para a sua trajetória e aplicar nas suas candidaturas hoje mesmo."
  },
  {
    title: "Visual Premium de Sucesso",
    desc: "Um padrão estético de alto nível que transmite elegância, autoridade e profissionalismo ao primeiro olhar."
  }
];

export const BONUSES_LIST: Bonus[] = [
  {
    title: "Modelo de Currículo Profissional Editável",
    value: "7.500 Kz",
    description: "Template pronto e testado em formato Canva e Word para preencher com os seus dados em minutos.",
    iconName: "FileText"
  },
  {
    title: "2 Checklists de Verificação Rápida",
    value: "4.000 Kz",
    description: "Guias práticos: Checklist antes de enviar o currículo + Checklist para o dia da entrevista.",
    iconName: "CheckSquare"
  },
  {
    title: "Scripts de Mensagem para E-mail e WhatsApp",
    value: "5.000 Kz",
    description: "Modelos de texto profissional para abordar recrutadores com elegância e sem soar inconveniente.",
    iconName: "MessageSquareCode"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "1",
    name: "Edvaldo Mateus",
    location: "Luanda, Talatona",
    role: "Assistente Administrativo",
    company: "Contratado no Banco BAI",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200",
    comment: "Eu enviava mais de 20 currículos por semana e ninguém me respondia. Após reestruturar com as orientações do ebook do Miranda, fui chamado para 3 entrevistas na mesma semana e passei na seleção!",
    rating: 5,
    timeAgo: "há 3 dias"
  },
  {
    id: "2",
    name: "Ana Karina Domingos",
    location: "Benguela",
    role: "Recém-Formada em Gestão",
    company: "Contratada na Unitel",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200",
    comment: "A preparação para as 30 perguntas da entrevista no ebook salvou-me! O recrutador fez exatamente 4 perguntas que estavam no livro com as respostas que o Miranda sugeriu. Valeu cada Kwanza investido.",
    rating: 5,
    timeAgo: "há 1 semana"
  },
  {
    id: "3",
    name: "António Camuenho",
    location: "Huambo",
    role: "Técnico de Logística",
    company: "Empresa de Distribuição",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200",
    comment: "O capítulo sobre envio por WhatsApp e o tutorial no Canva mudaram tudo. Aprendi os erros que estava a cometer. Recomendo este ebook a todos em Angola!",
    rating: 5,
    timeAgo: "há 2 semanas"
  }
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Em que formato recebo o livro?",
    answer: "Irá receber o Ebook em formato PDF digital de alta qualidade (30+ páginas), pronto para ler no telemóvel, tablet ou computador, ou imprimir."
  },
  {
    question: "Funciona para qualquer área profissional em Angola?",
    answer: "Sim! As regras de estrutura, frases de impacto, etiqueta por e-mail/WhatsApp e preparação para entrevistas aplicam-se a todas as áreas em Angola."
  },
  {
    question: "Preciso de saber utilizar o Canva?",
    answer: "Não precisa de experiência prévia. O ebook traz um passo a passo simples para criar o seu currículo gratuito no Canva em menos de 15 minutos."
  },
  {
    question: "Recebo o ebook imediatamente após o pagamento?",
    answer: "Sim! Assim que confirmar os 5.000 Kz (via Multicaixa Express ou IBAN), enviamos o ficheiro PDF diretamente para o seu WhatsApp e e-mail."
  },
  {
    question: "Quais são os métodos de pagamento aceites em Angola?",
    answer: "Aceitamos Multicaixa Express, Transferência Bancária (IBAN BAI, BFA, BIC, etc.) e confirmação rápida via WhatsApp."
  },
  {
    question: "E se eu sentir que o ebook não serviu para mim?",
    answer: "Oferecemos uma Garantia Incondicional de 7 dias. Se ler o ebook e achar que não valeu os 5.000 Kz, devolvemos 100% do seu dinheiro sem complicação."
  }
];

export const TABLE_OF_CONTENTS = [
  "Capítulo 1: Currículo Profissional (Estrutura, Frases de Impacto, Verbos & Erros a Evitar)",
  "Capítulo 2: Ferramentas Práticas (Passo a Passo Gratuito no Canva)",
  "Capítulo 3: Busca de Emprego em Angola (Google, Portais, Redes Sociais, E-mail & WhatsApp)",
  "Capítulo 4: Preparação Completa para Entrevistas (Vestuário, Linguagem Corporal & 30 Perguntas)",
  "Capítulo 5: Pós-Entrevista e Primeiro Emprego (Documentos em Angola & Crescimento Profissional)",
  "Capítulo 6: Bónus Práticos (Checklists de Verificação & Modelo Real de Referência)"
];
