/** Nagłówek sceny podstrony: letterbox taśmy + wielki tytuł Fraunces. */
export function SceneTitle({
  title,
  accent,
  lead,
}: {
  title: string;
  accent?: string;
  lead?: string;
}) {
  return (
    <div className="relative">
      <div aria-hidden="true" className="film-strip" />
      <div className="mx-auto max-w-6xl px-4 pb-4 pt-14 text-center sm:px-6 lg:px-8">
        <h1 className="font-[family-name:var(--font-fraunces)] text-5xl font-black leading-[0.98] text-[#F3E9D2] text-balance sm:text-7xl">
          {title}
          {accent && (
            <span className="block font-medium italic text-[#DDB84E]">{accent}</span>
          )}
        </h1>
        {lead && (
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#E4D6B8] sm:text-lg">
            {lead}
          </p>
        )}
      </div>
    </div>
  );
}

/** Kadr sceny: zdjęcie klimatyczne w ujednoliconej łukowej ramie. */
export function ScenePhoto({ src, alt }: { src: string; alt: string }) {
  return (
    <figure className="mx-auto max-w-6xl px-4 pt-8 sm:px-6 lg:px-8" data-reveal>
      <div className="frame frame--lg overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element -- zdjęcie osadzone jako data URI */}
        <img
          src={src}
          alt={alt}
          width={1200}
          height={675}
          loading="lazy"
          className="aspect-[16/9] w-full object-cover sm:aspect-[21/9]"
        />
      </div>
    </figure>
  );
}
