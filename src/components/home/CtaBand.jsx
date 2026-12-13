import ChannelButtons from '@/components/contact/ChannelButtons'
import Container from '@/components/layout/Container'

/** Finalul fiecărei pagini: un titlu scurt și cele patru feluri de a ne scrie. */
export default function CtaBand({ t }) {
  return (
    <section aria-labelledby="cta-band-title" className="border-t border-line bg-paper">
      <Container className="flex flex-col items-center gap-8 py-14 text-center md:py-16">
        <h2 id="cta-band-title">{t.home.contactTitle}</h2>
        <ChannelButtons source="pagina" className="w-full max-w-2xl sm:grid-cols-2" />
      </Container>
    </section>
  )
}
