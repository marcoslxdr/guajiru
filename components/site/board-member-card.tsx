import Image from "next/image";

type BoardMemberCardProps = {
  role: string;
  name: string;
  photo?: string | null;
};

export function BoardMemberCard({ role, name, photo }: BoardMemberCardProps) {
  return (
    <article className="flex flex-col gap-4 rounded-[2rem] border border-border bg-surface p-5">
      {photo ? (
        <div className="relative aspect-square w-full overflow-hidden rounded-3xl bg-muted">
          <Image
            src={photo}
            alt={name ? `Retrato de ${name}` : role}
            fill
            className="object-cover object-top"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        </div>
      ) : null}
      <div>
        <p className="inline-flex w-fit rounded-full bg-accent px-3 py-1 text-sm font-bold text-foreground">{role}</p>
        <p className="mt-2 text-xl font-bold text-foreground">{name || "A definir"}</p>
      </div>
    </article>
  );
}
