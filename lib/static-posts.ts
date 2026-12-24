import type { Post } from "./supabase/types";

/**
 * Notícias publicadas direto no código enquanto o conteúdo não entra no
 * Supabase pelo painel /admin. A listagem mescla estas com as do banco,
 * sem duplicar slug: se a mesma notícia for cadastrada no admin, a do
 * banco tem prioridade.
 * Fonte: textos enviados pelo Altair Jr no grupo MÍDIAS - GUAJIRU em 18/12/2026.
 */
export const staticPosts: Post[] = [
  {
    id: "static-natal-2026",
    title: "Feliz Natal: o que nos une vai além do esporte",
    slug: "feliz-natal-2026",
    published_at: "2026-12-24T23:13:28.000Z",
    category: "notícia",
    cover_image_url: "/logo-colorida.png",
    status: "published",
    updated_at: "2026-12-24T23:22:00.000Z",
    body: [
      "O que nos une vai além do esporte.",
      "Neste Natal, celebramos a comunidade, o respeito e a identidade que carregamos no peito desde a nossa fundação, a 1 de março de 2024. Que o espírito desta data traga paz, união e novas conquistas dentro e fora das competições.",
      "Feliz Natal! 🎄✨👼🏻",
      "Clube Desportivo Guajiru",
    ].join("\n\n"),
  },
  {
    id: "static-remo-temporada-2027",
    title: "Remo do Guajiru rumo à temporada 2027",
    slug: "remo-rumo-a-temporada-2027",
    published_at: "2026-12-18T03:53:25.000Z",
    category: "notícia",
    cover_image_url: "/modalidades/remo/01.jpeg",
    status: "published",
    updated_at: "2026-12-18T03:53:25.000Z",
    body: [
      "Nas águas, seguimos fortalecendo as atividades náuticas e o desenvolvimento do remo do Clube Desportivo Guajiru.",
      "A preparação dos nossos atletas já está em andamento, com foco em técnica, disciplina, desempenho e evolução contínua. O objetivo é chegar forte à seletiva nacional e representar Extremoz e o Rio Grande do Norte com orgulho.",
      "Cada remada é um passo na construção de uma nova história para o esporte potiguar.",
      "Agradecemos o apoio da Prefeitura de Extremoz, do CBC, Comitê Brasileiro de Clubes, e de todos os parceiros que acreditam no potencial dos nossos atletas.",
      "Guajiru: formando atletas, construindo futuros.",
    ].join("\n\n"),
  },
  {
    id: "static-lutas-42-medalhas",
    title: "Guajiru conquista 42 medalhas e reforça preparação para a temporada 2027",
    slug: "guajiru-conquista-42-medalhas-jiu-jitsu",
    published_at: "2026-12-18T04:09:48.000Z",
    category: "notícia",
    cover_image_url: "/modalidades/lutas/42-medalhas.svg",
    status: "published",
    updated_at: "2026-12-18T03:09:48.000Z",
    body: [
      "O Clube Desportivo Guajiru alcançou um resultado expressivo no jiu-jítsu ao conquistar 42 medalhas em campeonato realizado no dia 13 de dezembro. A equipe subiu ao pódio 17 vezes para receber o ouro, 13 para a prata e 12 para o bronze, confirmando a força do trabalho desenvolvido pela modalidade.",
      "Foram 17 medalhas de ouro, 13 de prata e 12 de bronze.",
      "O desempenho é fruto da parceria entre o Guajiru e a Família Caverna, liderada pelo professor Tullhão, responsável pela condução técnica da equipe. A união entre o clube e a academia tem fortalecido a formação dos atletas, aliando disciplina, preparação competitiva e compromisso com a evolução esportiva.",
      "Mais do que um resultado isolado, a campanha representa um passo importante na construção de um projeto sólido e ambicioso. O Guajiru já trabalha na preparação para a temporada 2027, com objetivos traçados nos cenários regional, nacional e internacional.",
      "A conquista das 42 medalhas demonstra o potencial da equipe e reforça a vocação poliesportiva do Clube Desportivo Guajiru, que segue investindo na formação de atletas e na consolidação de seu nome no esporte potiguar.",
      "Parabéns aos atletas, ao professor Tullhão, à Família Caverna, às famílias e a todos que fazem parte dessa trajetória. O trabalho continua, e os próximos desafios já estão no horizonte.",
      "Guajiru: formando atletas, construindo campeões.",
    ].join("\n\n"),
  },
];
