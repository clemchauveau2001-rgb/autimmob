export function WarrantyBadge() {
  return (
    <span className="mt-3 inline-flex items-center gap-2 bg-[#14532d] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-white">
      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
        <path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      Garantie 12 mois offerte
    </span>
  )
}

const offres = [
  { nom: 'Intermédiaire', detail: '4, 6 ou 8 points de couverture', texte: 'Au-delà de moteur, boîte et ponts, couvre davantage d’organes mécaniques et électriques.' },
  { nom: 'Solution', detail: '13 points de couverture', texte: 'La couverture la plus complète, avec un plafond de prise en charge jusqu’à 6 000 € TTC par intervention.' },
]

export function WarrantyOffers() {
  return (
    <div className="mt-10">
      <h2 className="font-serif text-2xl font-semibold text-[#111] mb-2">Garantie incluse</h2>
      <p className="text-sm text-[#555] leading-relaxed">
        12 mois offerts sur tous nos véhicules : moteur, boîte de vitesses et ponts, sans franchise ni vétusté, plafond de 1&nbsp;000 € TTC par intervention.
      </p>
      <h3 className="mt-8 font-serif text-xl font-semibold text-[#111] mb-3">Offres supplémentaires</h3>
      <p className="text-sm text-[#555] mb-4">Pour aller plus loin, étendez votre garantie. Tarifs sur demande, selon le véhicule.</p>
      <div className="grid gap-px bg-[#E8E8E8] sm:grid-cols-2">
        {offres.map((o) => (
          <div key={o.nom} className="bg-white p-5">
            <p className="text-[10px] font-medium uppercase tracking-widest text-[#C0392B]">{o.detail}</p>
            <p className="mt-1 font-serif text-lg font-semibold text-[#111]">{o.nom}</p>
            <p className="mt-2 text-sm text-[#555] leading-relaxed">{o.texte}</p>
          </div>
        ))}
      </div>
      <p className="mt-3 text-xs text-[#888]">Garanties souscrites auprès d’Eurola. Sont exclus : usure normale, ingrédients, petites fournitures, durites et flexibles, courroies, câbles, joints.</p>
    </div>
  )
}
