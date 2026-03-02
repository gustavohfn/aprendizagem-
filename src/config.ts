// Site configuration
// Portfolio de Gustavo Henrique - Desenvolvedor Front-End

export interface SiteConfig {
  language: string;
  title: string;
  description: string;
}

export const siteConfig: SiteConfig = {
  language: "pt-BR",
  title: "Gustavo Henrique | Desenvolvedor Front-End",
  description: "Desenvolvedor Front-End com visão de automação e IA. Crio interfaces responsivas, organizadas e preparadas para escalar.",
};

// Navigation configuration
export interface NavLink {
  label: string;
  href: string;
}

export interface NavigationConfig {
  logo: string;
  links: NavLink[];
  contactLabel: string;
  contactHref: string;
}

export const navigationConfig: NavigationConfig = {
  logo: "Gustavo Henrique",
  links: [
    { label: "Sobre Mim", href: "#about" },
    { label: "Tecnologias", href: "#services" },
    { label: "Projetos", href: "#portfolio" },
    { label: "Contato", href: "#cta" },
  ],
  contactLabel: "Fale Comigo",
  contactHref: "mailto:gustavohfn2000@gmail.com",
};

// Hero section configuration
export interface HeroConfig {
  name: string;
  roles: string[];
  backgroundImage: string;
}

export const heroConfig: HeroConfig = {
  name: "Gustavo Henrique",
  roles: [
    "Desenvolvedor Front-End",
    "Automação com IA",
    "UI/UX Design",
    "Integração de APIs",
  ],
  backgroundImage: "/images/gustavobackground.png",
};

// About section configuration
export interface AboutStat {
  value: string;
  label: string;
}

export interface AboutImage {
  src: string;
  alt: string;
}

export interface AboutConfig {
  label: string;
  description: string;
  experienceValue: string;
  experienceLabel: string;
  stats: AboutStat[];
  images: AboutImage[];
}

export const aboutConfig: AboutConfig = {
  label: "Sobre Mim",
  description: "Sou Desenvolvedor Front-End em constante evolução, focado na criação de interfaces responsivas e experiências intuitivas. Utilizo JavaScript e ferramentas de IA para desenvolver soluções que unem tecnologia, eficiência e impacto real. Atualmente desenvolvendo projetos autorais e aprimorando minhas habilidades em integração de APIs e automação de processos.",
  experienceValue: "2",
  experienceLabel: "sem experiência no mercado, mas com muita vontade de aprender e crescer",
  stats: [
    { value: "3", label: "Projetos\nEntregues" },
    { value: "8", label: "Tecnologias\nDominadas" },
    { value: "100%", label: "Foco em\nResultados" },
  ],
  images: [
    { src: "/images/about-1.jpg", alt: "Desenvolvimento de código" },
    { src: "/images/about-2.jpg", alt: "Ambiente de trabalho" },
    { src: "/images/about-3.jpg", alt: "Colaboração em equipe" },
    { src: "/images/about-4.jpg", alt: "Design de interface" },
  ],
};

// Services section configuration
export interface ServiceItem {
  iconName: string;
  title: string;
  description: string;
  image: string;
}

export interface ServicesConfig {
  label: string;
  heading: string;
  services: ServiceItem[];
}

export const servicesConfig: ServicesConfig = {
  label: "Tecnologias & Serviços",
  heading: "O que eu faço",
  services: [
    {
      iconName: "Code",
      title: "Desenvolvimento Front-End",
      description: "Criação de interfaces modernas e responsivas utilizando HTML, CSS e JavaScript. Código limpo e semântico.",
      image: "/images/service-1.jpg",
    },
    {
      iconName: "Layout",
      title: "Design Responsivo",
      description: "Sites que se adaptam perfeitamente a qualquer dispositivo, desde smartphones até desktops.",
      image: "/images/service-2.jpg",
    },
    {
      iconName: "Zap",
      title: "Automação com N8N",
      description: "Automação de processos e integração de APIs usando N8N para aumentar a produtividade.",
      image: "/images/service-3.jpg",
    },
    {
      iconName: "Palette",
      title: "UI/UX Design",
      description: "Design de interfaces intuitivas e experiências de usuário focadas em conversão e usabilidade.",
      image: "/images/service-4.jpg",
    },
  ],
};

// Portfolio section configuration
export interface ProjectItem {
  title: string;
  category: string;
  year: string;
  image: string;
  featured?: boolean;
}

export interface PortfolioCTA {
  label: string;
  heading: string;
  linkText: string;
  linkHref: string;
}

export interface PortfolioConfig {
  label: string;
  heading: string;
  description: string;
  projects: ProjectItem[];
  cta: PortfolioCTA;
  viewAllLabel: string;
}

export const portfolioConfig: PortfolioConfig = {
  label: "Projetos",
  heading: "Meus Trabalhos",
  description: "Projetos desenvolvidos com foco em qualidade, performance e experiência do usuário. Cada projeto é uma oportunidade de aprender e entregar valor.",
  projects: [
    {
      title: "Site Restaurante - Eataly",
      category: "Desenvolvimento Web",
      year: "2025",
      image: "/images/portfolio-1.jpg",
      featured: true,
    },
    {
      title: "Dashboard Analytics",
      category: "Web Application",
      year: "2024",
      image: "/images/portfolio-2.jpg",
    },
    {
      title: "E-commerce Platform",
      category: "E-commerce",
      year: "2024",
      image: "/images/portfolio-3.jpg",
    },
    {
      title: "Landing Page Startup",
      category: "Landing Page",
      year: "2024",
      image: "/images/portfolio-4.jpg",
    },
    {
      title: "Portfolio Criativo",
      category: "Portfolio",
      year: "2023",
      image: "/images/portfolio-5.jpg",
    },
  ],
  cta: {
    label: "Vamos trabalhar juntos?",
    heading: "Tem um projeto em mente?",
    linkText: "Entre em contato",
    linkHref: "mailto:gustavohfn2000@gmail.com",
  },
  viewAllLabel: "Ver Todos os Projetos",
};

// Testimonials section configuration
export interface TestimonialItem {
  quote: string;
  author: string;
  role: string;
  company: string;
  image: string;
  rating: number;
}

export interface TestimonialsConfig {
  label: string;
  heading: string;
  testimonials: TestimonialItem[];
}

export const testimonialsConfig: TestimonialsConfig = {
  label: "Depoimentos",
  heading: "O que dizem sobre mim",
  testimonials: [
    {
      quote: "Gustavo entregou um trabalho excepcional. Sua atenção aos detalhes e comprometimento com prazos foram fundamentais para o sucesso do nosso projeto.",
      author: "Ana Carolina",
      role: "Product Manager",
      company: "Tech Solutions",
      image: "/images/testimonial-1.jpg",
      rating: 5,
    },
    {
      quote: "Excelente profissional! Conseguiu transformar nossas ideias em uma interface moderna e funcional. Superou todas as expectativas.",
      author: "Pedro Henrique",
      role: "CEO",
      company: "Startup Brasil",
      image: "/images/testimonial-2.jpg",
      rating: 5,
    },
    {
      quote: "Trabalho impecável! O site ficou exatamente como imaginamos, com ótima performance e design responsivo. Recomendo fortemente.",
      author: "Marcos Silva",
      role: "Diretor de Marketing",
      company: "Agência Digital",
      image: "/images/testimonial-3.jpg",
      rating: 5,
    },
  ],
};

// CTA section configuration
export interface CTAConfig {
  tags: string[];
  heading: string;
  description: string;
  buttonText: string;
  buttonHref: string;
  email: string;
  backgroundImage: string;
}

export const ctaConfig: CTAConfig = {
  tags: ["Front-End Developer", "UI/UX Designer", "Automação com IA"],
  heading: "Vamos criar algo incrível juntos?",
  description: "Estou sempre aberto a novos desafios e oportunidades de colaboração. Se você tem um projeto em mente ou quer trocar ideias sobre tecnologia, entre em contato!",
  buttonText: "Enviar Email",
  buttonHref: "mailto:gustavohfn2000@gmail.com",
  email: "gustavohfn2000@gmail.com",
  backgroundImage: "/images/cta-bg.jpg",
};

// Footer section configuration
export interface FooterLinkColumn {
  title: string;
  links: { label: string; href: string }[];
}

export interface SocialLink {
  iconName: string;
  href: string;
  label: string;
}

export interface FooterConfig {
  logo: string;
  description: string;
  columns: FooterLinkColumn[];
  socialLinks: SocialLink[];
  newsletterHeading: string;
  newsletterDescription: string;
  newsletterButtonText: string;
  newsletterPlaceholder: string;
  copyright: string;
  credit: string;
}

export const footerConfig: FooterConfig = {
  logo: "Gustavo Henrique",
  description: "Desenvolvedor Front-End com visão de automação e IA. Crio interfaces responsivas, organizadas e preparadas para escalar.",
  columns: [
    {
      title: "Navegação",
      links: [
        { label: "Sobre Mim", href: "#about" },
        { label: "Tecnologias", href: "#services" },
        { label: "Projetos", href: "#portfolio" },
        { label: "Contato", href: "#cta" },
      ],
    },
    {
      title: "Tecnologias",
      links: [
        { label: "HTML & CSS", href: "#" },
        { label: "JavaScript", href: "#" },
        { label: "React", href: "#" },
        { label: "N8N", href: "#" },
      ],
    },
    {
      title: "Links Úteis",
      links: [
        {
          label: "https://www.linkedin.com/in/gustavo-henrique-fernandes-nogueira-049010247",
          href: ""
        },
        { label: "GitHub", href: "https://github.com/gustavohfn" },
        { label: "Currículo", href: "https://docs.google.com/document/d/1jbWASgWM_fmfM0MrXsqWoPa7uPxPcy9tNCuyqeoPWwM/edit?usp=sharing" },
      ],
    },
  ],
  socialLinks: [
    {
      iconName: "https://www.linkedin.com/in/gustavo-henrique-fernandes-nogueira-049010247", label: "LinkedIn",
      href: ""
    },
    { iconName: "Github", href: "https://github.com/gustavohfn", label: "GitHub" },
    { iconName: "Mail", href: "mailto:gustavohfn2000@gmail.com", label: "Email" },
  ],
  newsletterHeading: "Newsletter",
  newsletterDescription: "Receba atualizações sobre novos projetos e tecnologias.",
  newsletterButtonText: "Inscrever",
  newsletterPlaceholder: "seu@email.com",
  copyright: "© 2025 Gustavo Henrique. Todos os direitos reservados.",
  credit: "Desenvolvido com muito ☕ (é um cafezinho)",
};
