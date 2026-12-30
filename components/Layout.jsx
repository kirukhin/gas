
import Head from 'next/head'
import Header from './Header'
import Footer from './Footer'
import Analytics from './Analytics'
import AnalyticsRouter from './AnalyticsRouter'

export default function Layout({ children }) {
  return (
    <>
      <Head>
        <meta name="format-detection" content="telephone=no" />
      </Head>

      {/* Собственная аналитика и баннер cookies */}
      <Analytics />
      <AnalyticsRouter />

      <Header />
      <main>{children}</main>
      <Footer />
    </>
  )
}
