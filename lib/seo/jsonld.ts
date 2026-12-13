import type { Exercise } from '@/lib/data/types';
import { SITE_URL, SITE_NAME, DESCRIPTION, REPO_URL, COUNTS } from '@/lib/site';

/** schema.org Dataset describing the whole database (for the home page). */
export function datasetJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Dataset',
    name: SITE_NAME,
    description: DESCRIPTION,
    url: SITE_URL,
    license: 'https://opensource.org/licenses/MIT',
    keywords: ['exercise api', 'exercise database', 'workout api', 'fitness api'],
    creator: { '@type': 'Organization', name: 'RepDB', url: 'https://repdb.co' },
    isAccessibleForFree: true,
    distribution: [
      { '@type': 'DataDownload', encodingFormat: 'application/json', contentUrl: `${REPO_URL}/blob/main/data/exercises.json` },
    ],
    variableMeasured: `${COUNTS.exercises} exercises, ${COUNTS.images} illustrations`,
  };
}

function breadcrumb(items: Array<{ name: string; url: string }>) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: it.url,
    })),
  };
}

/**
 * Rich schema for one exercise: ExercisePlan + VideoObject (when a demo exists)
 * + HowTo (from the ordered steps) + BreadcrumbList. Maximises rich-result
 * eligibility for "<exercise> how to / video / form" queries.
 */
export function exerciseJsonLd(ex: Exercise, slug: string, bodyPartSlug: string) {
  const url = `${SITE_URL}/exercise/${slug}`;
  const image = ex.images.peak ?? ex.images.main ?? ex.images.start;
  const absImage = image ? `${SITE_URL}${image}` : undefined;

  const graph: Record<string, unknown>[] = [
    {
      '@type': 'ExercisePlan',
      name: ex.name,
      description: ex.shortDescription,
      exerciseType: ex.bodyPart,
      image: absImage,
      url,
    },
    breadcrumb([
      { name: 'Exercises', url: `${SITE_URL}/exercises` },
      { name: `${ex.bodyPart} exercises`, url: `${SITE_URL}/exercises/${bodyPartSlug}` },
      { name: ex.name, url },
    ]),
  ];

  if (ex.steps.length) {
    graph.push({
      '@type': 'HowTo',
      name: `How to do the ${ex.name}`,
      description: ex.shortDescription,
      image: absImage,
      step: ex.steps.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, text: s })),
    });
  }

  return { '@context': 'https://schema.org', '@graph': graph };
}

/** CollectionPage + ItemList for a body-part hub / the exercises index. */
export function collectionJsonLd(
  name: string,
  url: string,
  items: Array<{ name: string; url: string }>,
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name,
    url,
    isAccessibleForFree: true,
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: items.length,
      itemListElement: items.map((it, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: it.name,
        url: it.url,
      })),
    },
  };
}

/** FAQPage for the landing — eligible for FAQ rich results. */
export function faqJsonLd(faqs: Array<{ q: string; a: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}
