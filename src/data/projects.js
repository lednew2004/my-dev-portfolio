export const projects = [
  {
    title: "Gym Check-in API",
    description: "API para gerenciamento de check-ins em academias",
    tech: ["Node.js", "TypeScript", "PostgreSQL", "Docker"],
    link: "https://github.com/lednew2004/gym-checkin-api",
    images: [
      {
        src: "/projects/gym-checkin-api/calculo-haversine.png",
        caption:
          "Funcionalidade de proximidade: exibe academias a até 100m do usuário utilizando um cálculo baseado em latitude e longitude (Haversine), garantindo precisão geográfica.",
      },
      {
        src: "/projects/gym-checkin-api/jwt-token-autenticacao.png",
        caption:
          "Controller de autenticação que gera JWT e Refresh Token para usuários, garantindo segurança e controle de sessão de forma escalável.",
      },
      {
        src: "/projects/gym-checkin-api/readme.png",
        caption:
          "Documentação completa do projeto com requisitos funcionais, não funcionais e regras de negócio, facilitando entendimento e manutenção.",
      },
      {
        src: "/projects/gym-checkin-api/tabelas-banco.png",
        caption:
          "Modelo do banco de dados PostgreSQL com todas as tabelas, colunas e relacionamentos, garantindo integridade e organização das informações.",
      },
      {
        src: "/projects/gym-checkin-api/repositorios-casos-de-uso.png",
        caption:
          "Estrutura de repositórios em memória e Prisma, conectando casos de uso com persistência de dados de forma modular e testável.",
      },
    ],
  },
  {
    title: "Urban Score",
    description:
      "Sistema de votação para estabelecimentos, permitindo que usuários avaliem e consultem resultados de forma prática e segura.",
    tech: ["Node.js", "TypeScript", "PostgreSQL"],
    link: "https://github.com/lednew2004/urban-score-solid",
    images: [
      {
        src: "/projects/urban-score-solid/env.png",
        caption:
          "Arquivo de configuração de variáveis de ambiente, incluindo PORT, NODE_ENV e JWT_SECRET, garantindo flexibilidade e segurança na aplicação.",
      },
      {
        src: "/projects/urban-score-solid/readme.png",
        caption:
          "Readme completo do projeto com informações de requisitos funcionais, não funcionais e regras de negócio",
      },
      {
        src: "/projects/urban-score-solid/schemas.png",
        caption:
          "Modelos do Prisma mostrando os relacionamentos entre entidades: usuários, estabelecimentos e reviews, garantindo integridade do banco de dados.",
      },
      {
        src: "/projects/urban-score-solid/test.png",
        caption:
          "Conjunto de testes unitários e de integração para os casos de uso, incluindo pesquisa de estabelecimentos por título, assegurando qualidade do código.",
      },
    ],
  },
];
