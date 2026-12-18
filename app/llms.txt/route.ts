export function GET() {
  const body = `# Clube Desportivo Guajiru

> Clube poliesportivo de Extremoz, Rio Grande do Norte, fundado em 01/03/2024 por Altair Luiz de Souza Júnior e Ivson Ferreira de Lima. Modalidades: remo, basquete, atletismo e lutas (jiu-jítsu em parceria com a Família Caverna, professor Tullhão). Slogan: talento é genético, nós forjamos campeões.

- Site: https://clubeguajiru.com.br
- WhatsApp: (84) 99850-0926
- Endereço: R. Ver. Carmélio Pignatário, Extremoz, RN
- Funcionamento: segunda a sexta, 5h às 17h30; sábado, 5h às 12h

## Páginas

- Modalidades: https://clubeguajiru.com.br/modalidades
- Remo: https://clubeguajiru.com.br/modalidades/remo
- Basquete: https://clubeguajiru.com.br/modalidades/basquete
- Atletismo: https://clubeguajiru.com.br/modalidades/atletismo
- Lutas: https://clubeguajiru.com.br/modalidades/lutas
- Notícias: https://clubeguajiru.com.br/noticias
- Transparência: https://clubeguajiru.com.br/transparencia
- Contato e associação: https://clubeguajiru.com.br/contato

## Fatos recentes

- Em 13/12/2026, o jiu-jítsu do Guajiru conquistou 42 medalhas em campeonato: 17 ouros, 13 pratas e 12 bronzes.
- O remo se prepara para a temporada 2027 e a seletiva nacional, com apoio da Prefeitura de Extremoz e do CBC, Comitê Brasileiro de Clubes.
- O basquete feminino Sub-15 foi a 14ª melhor equipe do país no CBI de Foz do Iguaçu em 2025.
`;
  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
