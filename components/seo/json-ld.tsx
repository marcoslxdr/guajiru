export function SportsOrganizationJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "SportsOrganization",
    name: "Clube Desportivo Guajiru",
    foundingDate: "2024-03-01",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Extremoz",
      addressRegion: "RN",
      addressCountry: "BR",
    },
    url: "https://clubeguajiru.com.br",
    telephone: "+55 84 99850-0926",
    sport: ["Rowing", "Basketball", "Athletics", "Brazilian jiu-jitsu"],
    description:
      "Clube poliesportivo de Extremoz, RN, com remo, basquete, atletismo e lutas, formação de atletas e preservação ambiental.",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
