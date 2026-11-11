import type { Curso } from "@/content/cursos";
import type { FaqItem } from "@/content/faq";
import { site } from "@/content/site";

export function organizationJsonLd() {
  const sameAs = Object.values(site.social).filter((url) =>
    url.startsWith("http"),
  );

  return {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: site.name,
    legalName: site.legalName,
    url: site.url,
    description: site.description,
    email: site.email,
    telephone: `+${site.whatsapp.number}`,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: site.address.city,
      addressRegion: site.address.state,
      postalCode: site.address.zip,
      addressCountry: site.address.country,
    },
    sameAs,
  };
}

export function courseJsonLd(curso: Curso) {
  const workloadHours = Number.parseInt(curso.cargaHoraria, 10);

  return {
    "@context": "https://schema.org",
    "@type": "Course",
    name: curso.titulo,
    description: curso.resumo,
    url: `${site.url}/cursos/${curso.slug}/`,
    provider: {
      "@type": "EducationalOrganization",
      name: site.name,
      sameAs: site.url,
    },
    educationalCredentialAwarded: curso.certificacao,
    hasCourseInstance: [
      {
        "@type": "CourseInstance",
        courseMode: "online",
        courseWorkload: Number.isNaN(workloadHours)
          ? undefined
          : `PT${workloadHours}H`,
        startDate: curso.dataInicioISO,
      },
    ],
  };
}

export function faqJsonLd(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.pergunta,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.resposta,
      },
    })),
  };
}
