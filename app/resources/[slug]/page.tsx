import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import WhatsAppButton from "@/components/WhatsAppButton";
import { articleBySlug, articles, readMinutes } from "@/lib/articles";

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://tandemlearner.com").replace(
  /\/$/,
  "",
);

export const dynamicParams = false;

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const a = articleBySlug[slug];
  if (!a) return {};
  const url = `${siteUrl}/resources/${slug}`;
  return {
    title: `${a.title} | Tandem Learner`,
    description: a.description,
    alternates: { canonical: url },
    openGraph: {
      title: a.title,
      description: a.description,
      url,
      type: "article",
      publishedTime: a.published,
      siteName: "Tandem Learner",
      locale: "en",
      images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
    },
    twitter: { card: "summary_large_image", title: a.title, description: a.description, images: ["/twitter-image"] },
  };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = articleBySlug[slug];
  if (!a) notFound();

  const url = `${siteUrl}/resources/${slug}`;
  const more = articles.filter((x) => x.slug !== a.slug).slice(0, 3);

  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.title,
    description: a.description,
    datePublished: a.published,
    dateModified: a.published,
    mainEntityOfPage: url,
    author: { "@type": "Person", name: "Ms. Fathima" },
    publisher: { "@type": "Organization", name: "Tandem Learner", url: siteUrl },
  };

  const crumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Tandem Learner", item: siteUrl },
      { "@type": "ListItem", position: 2, name: "Study guides", item: `${siteUrl}/resources` },
      { "@type": "ListItem", position: 3, name: a.title, item: url },
    ],
  };

  return (
    <main className="bg-[#FFFFFF]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([articleLd, crumbLd]) }}
      />

      <article className="mx-auto max-w-3xl px-5 pb-12 pt-28 md:pt-36">
        <Link href="/resources" className="text-sm font-semibold text-[#0B1E3C]">
          Study guides
        </Link>
        <p className="mt-4 text-sm font-semibold text-[#0B7A75]">{a.category}</p>
        <h1 className="mt-2 text-3xl font-semibold leading-tight text-[#0B1E3C] md:text-4xl">
          {a.title}
        </h1>
        <p className="mt-4 text-sm text-[#5B6472]">
          Written by Ms. Fathima, Tandem Learner &middot; {readMinutes(a)} min read
        </p>

        <p className="mt-8 text-lg leading-relaxed text-[#14181F]">{a.intro}</p>

        {a.sections.map((s) => (
          <section key={s.h} className="mt-10">
            <h2 className="text-2xl font-semibold leading-snug text-[#0B1E3C]">{s.h}</h2>
            {s.p?.map((para) => (
              <p key={para.slice(0, 30)} className="mt-4 text-lg leading-relaxed text-[#14181F]">
                {para}
              </p>
            ))}
            {s.ul ? (
              <ul className="mt-4 space-y-2.5">
                {s.ul.map((li) => (
                  <li
                    key={li.slice(0, 30)}
                    className="relative pl-6 text-lg leading-relaxed text-[#14181F]"
                  >
                    <span className="absolute left-0 top-[13px] h-2 w-2 rounded-full bg-[#0B7A75]" />
                    {li}
                  </li>
                ))}
              </ul>
            ) : null}
          </section>
        ))}

        {a.cta ? (
          <div className="mt-12 rounded-2xl bg-[#0B1E3C] p-8">
            <h2 className="text-xl font-semibold text-white">
              Want a plan built around your child?
            </h2>
            <p className="mt-2 text-base text-[#B7C4DE]">
              Live one-to-one online classes. Your first class is free.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <WhatsAppButton pageCode="RESOURCES" label="WhatsApp us" />
              <Link
                href={a.cta.href}
                className="rounded-xl border border-white/30 px-6 py-3 text-base font-semibold text-white"
              >
                {a.cta.label}
              </Link>
            </div>
          </div>
        ) : null}

        <div className="mt-14">
          <h2 className="text-lg font-semibold text-[#0B1E3C]">More guides</h2>
          <ul className="mt-4 space-y-3">
            {more.map((m) => (
              <li key={m.slug}>
                <Link
                  href={`/resources/${m.slug}`}
                  className="text-base font-medium text-[#0B1E3C] underline-offset-4 hover:underline"
                >
                  {m.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </article>
    </main>
  );
}
