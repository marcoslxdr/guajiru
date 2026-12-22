import Image from "next/image";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
};

export function PageHero({ eyebrow, title, description, imageSrc, imageAlt }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden rounded-[2rem] bg-[#12290c] shadow-[0_36px_80px_-44px_rgba(18,41,12,0.7)]">
      <div className="grid items-center lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-5 p-8 sm:p-12">
          <span className="inline-flex rounded-full bg-accent px-4 py-2 text-base font-bold text-foreground">
            {eyebrow}
          </span>
          <h1 className="font-display text-[clamp(3.2rem,6vw,5.8rem)] leading-[0.92] text-primary-foreground">
            {title}
          </h1>
          <p className="max-w-2xl text-xl leading-relaxed text-primary-foreground/90">
            {description}
          </p>
        </div>
        <div className="relative min-h-72 lg:min-h-[26rem]">
          <Image
            src={imageSrc}
            alt={imageAlt}
            fill
            priority
            sizes="(max-width:1024px) 100vw, 760px"
            className="object-cover object-center"
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-[linear-gradient(to_right,rgba(18,41,12,0.55),transparent_45%)]"
          />
        </div>
      </div>
    </section>
  );
}
