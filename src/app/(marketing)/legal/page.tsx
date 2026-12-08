export const metadata = { title: "Legal" };

const sections = [
  {
    id: "privacy",
    title: "Privacy policy",
    body: [
      "LOOP Technologies GmbH processes personal data only to provide the LOOP platform. Business customers act as controllers for their members’ data; LOOP acts as processor under a data processing agreement (Art. 28 GDPR).",
      "All data is stored in the European Union (Frankfurt, Germany). We never sell personal data and only use sub-processors listed in our trust centre.",
      "Members can export or delete their data at any time from their profile. Requests can also be sent to privacy@loop.eu.",
    ],
  },
  {
    id: "terms",
    title: "Terms of service",
    body: [
      "Subscriptions renew automatically at the end of each billing period and can be cancelled at any time with effect from the next renewal.",
      "Points and rewards are issued by the participating business, which is responsible for honouring them. LOOP provides the technical platform.",
    ],
  },
  {
    id: "imprint",
    title: "Imprint",
    body: [
      "LOOP Technologies GmbH · Mariahilfer Straße 47 · 1060 Vienna, Austria",
      "Commercial register: FN 584213 x, Commercial Court Vienna · VAT ID: ATU77834512",
      "Managing director: Marek Šimko · hello@loop.eu",
    ],
  },
];

export default function LegalPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-16 sm:px-8 sm:py-24">
      <p className="text-[13px] font-medium text-brand-strong">Legal</p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight">Privacy, terms & imprint</h1>
      <p className="mt-3 text-sm text-muted-foreground">Summary for the demo environment · last updated 1 December 2026</p>
      <div className="mt-12 space-y-12">
        {sections.map((section) => (
          <section key={section.id} id={section.id} className="scroll-mt-24">
            <h2 className="text-lg font-semibold tracking-tight">{section.title}</h2>
            <div className="mt-3 space-y-3 text-[15px] leading-relaxed text-muted-foreground">
              {section.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
