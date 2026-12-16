const SITE_NAME = "Chantal Novara | Psychanalyste";
const SITE_URL = "https://psycool.info";
const DEFAULT_IMAGE = `${SITE_URL}/og-image.jpg`;

type SeoProps = {
  title: string;
  description: string;
  keywords: string[];
  path: string;
  /** Image d'aperçu lors d'un partage (WhatsApp, Facebook, LinkedIn...) */
  image?: string;
  locale?: "fr_FR" | "en_GB";
};

export default function Seo({
  title,
  description,
  keywords,
  path,
  image = DEFAULT_IMAGE,
  locale = "fr_FR",
}: SeoProps) {
  const canonicalUrl = `${SITE_URL}${path}`;

  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords.join(", ")} />
      <link rel="canonical" href={canonicalUrl} />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:type" content="website" />
      <meta property="og:locale" content={locale} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={image} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content="Chantal Novara, psychanalyste à Montpellier" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
    </>
  );
}
