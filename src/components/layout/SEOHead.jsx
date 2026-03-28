import { Helmet } from 'react-helmet-async'

export default function SEOHead({
  title = 'NovaSites — Modern Websites for Growing Businesses',
  description = 'NovaSites builds high-converting websites for small businesses. Starter from ₹5,999.',
  image = '/og-image.png',
  url = '',
}) {
  const fullTitle = title.includes('NovaSites') ? title : `${title} | NovaSites`

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />

      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      {url && <meta property="og:url" content={`https://novasites.in${url}`} />}

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
    </Helmet>
  )
}
