import Link from "next/link";
export function ModalityCta() {
  return (
    <div data-reveal className="relative mt-16 overflow-hidden rounded-[2rem] bg-primary px-6 py-10 text-primary-foreground sm:px-10 sm:py-12">
      <div aria-hidden className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-accent/25 blur-3xl" />
      <div className="relative grid items-center gap-8 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <h2 className="font-display text-4xl leading-tight sm:text-5xl">Quer treinar com a gente?</h2>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-primary-foreground/90">
            Escolha a modalidade, manifeste interesse pelo formulário ou WhatsApp e a diretoria retorna com os próximos passos de associação.
          </p>
          <ol className="mt-6 flex flex-wrap gap-x-8 gap-y-2 text-sm font-semibold">
            <li>1. Escolha a modalidade</li><li>2. Envie seus dados</li><li>3. Receba o retorno do clube</li>
          </ol>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
          <Link href="/contato#associar" className="btn-hero-primary">Quero me associar</Link>
          <a href="https://wa.me/5584998500926?text=Ol%C3%A1!%20Quero%20saber%20como%20treinar%20no%20Clube%20Desportivo%20Guajiru." target="_blank" rel="noreferrer" className="btn-hero-outline">
            Falar no WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
