import Head from 'next/head'
import { useRouter } from 'next/router'

const SITE_URL = 'https://quantum-assetai.com'

export default function Seo({ title, description }) {
  const router = useRouter()
  const path = router.asPath ? router.asPath.split('?')[0] : '/'
  const canonical = path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}`

  return (
    <Head>
      <title>{title}</title>
      {description && <meta name="description" content={description} />}
      <link rel="canonical" href={canonical} />
    </Head>
  )
}
