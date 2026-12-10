// Preguntas frecuentes y título de sección compartidos por las páginas de servicios y la guía.
import { ArrowRight, Plus } from "lucide-react"
import { Link } from "react-router-dom"

export type FaqItem = { q: string; a: string; link?: { to: string; label: string } }

export function SectionTitle({ title, lead }: { title: string; lead?: string }) {
  return (
    <div className="text-center max-w-2xl mx-auto space-y-3 mb-12 md:mb-16">
      <h2 className="ff-display font-['Audiowide'] text-2xl md:text-4xl font-bold tracking-tight uppercase text-[#1a1c18]">
        {title}
      </h2>
      <div className="w-16 h-1 bg-[#a5cd38] mx-auto"></div>
      {lead && <p className="text-base text-[#1a1c18]/70">{lead}</p>}
    </div>
  )
}

// Preguntas frecuentes en acordeón; la respuesta puede llevar un enlace interno.
export function FaqList({ faq }: { faq: FaqItem[] }) {
  return (
    <div className="max-w-4xl mx-auto">
      <SectionTitle title="Preguntas frecuentes" />
      <div className="divide-y divide-black/10 border-y border-black/10">
        {faq.map(({ q, a, link }) => (
          <details key={q} className="group py-5">
            <summary className="flex items-center justify-between gap-6 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
              <h3 className="text-base md:text-lg font-bold text-[#1a1c18]">{q}</h3>
              <Plus size={20} className="shrink-0 text-[#a5cd38] transition-transform duration-300 group-open:rotate-45" />
            </summary>
            <p className="pt-3 pr-10 text-base text-[#1a1c18]/75 leading-relaxed">{a}</p>
            {link && (
              <Link
                to={link.to}
                onClick={() => window.scrollTo({ top: 0 })}
                className="group/link mt-4 text-xs font-bold tracking-wider uppercase text-[#5b761a] hover:text-[#1a1c18] inline-flex items-center gap-2 border-b-2 border-[#5b761a] hover:border-[#1a1c18] pb-1 transition-colors cursor-pointer"
              >
                <span>{link.label}</span>
                <ArrowRight size={14} className="group-hover/link:translate-x-1 transition-transform" />
              </Link>
            )}
          </details>
        ))}
      </div>
    </div>
  )
}

export const faqJsonLd = (id: string, faq: FaqItem[]) => ({
  "@type": "FAQPage",
  "@id": id,
  mainEntity: faq.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
})
