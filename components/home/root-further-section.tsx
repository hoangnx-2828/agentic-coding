import Image from "next/image";
import type { Dictionary } from "@/lib/i18n/get-dictionary";

interface RootFurtherSectionProps {
  t: Dictionary["home"]["rootFurther"];
}

/** "Root Further" narrative block — Figma section B4. Decorative wordmark + body + proverb. */
export default function RootFurtherSection({ t }: RootFurtherSectionProps) {
  const [p0, p1, p2, ...rest] = t.paragraphs;

  return (
    // Sits over the shared clean key visual (parent wrapper in app/page.tsx);
    // the ROOT FURTHER heading is the real wordmark asset — pure DOM, no baked strip.
    <section
      className="relative px-6 py-16 sm:px-10 lg:px-36 lg:pb-24 lg:pt-[124px]"
      style={{ fontFamily: "var(--font-montserrat)" }}
    >
      <div className="relative mx-auto max-w-[1512px]">
        <div className="relative mx-auto max-w-[900px]">
          <Image
            src="/keyvisual/root-further-wordmark.png"
            alt="ROOT FURTHER"
            width={451}
            height={200}
            className="mx-auto mb-10 h-auto w-[260px] sm:w-[380px] lg:w-[451px]"
          />

          <div className="space-y-5 text-[15px] leading-7 text-white/85 sm:text-base sm:leading-8">
            <p>{p0}</p>
            <p>{p1}</p>
            <p>{p2}</p>

            <blockquote className="py-4 text-center">
              <p className="text-lg font-bold italic text-white sm:text-xl">{t.quote}</p>
              <footer className="mt-2 text-sm text-white/60">{t.quoteAuthor}</footer>
            </blockquote>

            {rest.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
