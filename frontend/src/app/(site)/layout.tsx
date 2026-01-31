import Header from '@/app/components/Layout/Header'
import Footer from '@/app/components/Layout/Footer'
import "./site.css";

export default function SiteLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <Header />
      <main>{children}</main>
      <Footer />
    </>
  )
}
