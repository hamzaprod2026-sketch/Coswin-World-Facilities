import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Zap, Wind, Snowflake, Droplets, Fan, Wrench, Menu, X, ArrowRight, MapPin, CalendarDays, Layers, Check } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Chatbot } from "@/components/Chatbot";
import hero from "@/assets/hero.jpg";
import electric from "@/assets/electric.jpg";
import froid from "@/assets/froid.jpg";
import maintenance from "@/assets/maintenance.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Coswin World Facilities — Installations & maintenance techniques à Tanger" },
      { name: "description", content: "Un seul partenaire pour vos installations techniques : électricité, CVC, froid, plomberie, ventilation et maintenance. Basé à Tanger depuis 2017." },
      { property: "og:title", content: "Coswin World Facilities — Partenaire technique multi-métiers" },
      { property: "og:description", content: "Électricité, climatisation, froid, plomberie, ventilation et maintenance pour les professionnels. Tanger, Maroc." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const NAV: [string, string][] = [
  ["Expertises", "#expertises"],
  ["Maintenance", "#maintenance"],
  ["Méthode", "#methode"],
  ["Pourquoi Coswin", "#pourquoi"],
  ["FAQ", "#faq"],
];

const EXPERTISES = [
  { icon: Zap, title: "Installations électriques", text: "Installations électriques pour bâtiments et sites professionnels." },
  { icon: Wind, title: "Climatisation & CVC", text: "Systèmes de climatisation, chauffage et traitement d'air." },
  { icon: Snowflake, title: "Froid industriel / commercial", text: "Équipements frigorifiques pour usages professionnels." },
  { icon: Droplets, title: "Plomberie", text: "Réseaux de plomberie et installations sanitaires techniques." },
  { icon: Fan, title: "Ventilation", text: "Réseaux de ventilation et renouvellement d'air." },
  { icon: Wrench, title: "Maintenance", text: "Maintenance de vos installations techniques dans la durée." },
];

const STEPS: [string, string][] = [
  ["Analyse du besoin", "Compréhension de votre site, de vos installations et de vos attentes."],
  ["Étude / diagnostic", "Évaluation technique pour définir la solution adaptée."],
  ["Installation / intervention", "Réalisation des travaux par les métiers concernés."],
  ["Maintenance & suivi", "Accompagnement dans la durée de vos installations."],
];

const FAQ: [string, string][] = [
  ["Quels types d'installations prenez-vous en charge ?", "Coswin intervient sur les installations électriques, la climatisation/CVC, le froid, la plomberie, la ventilation ainsi que leur maintenance."],
  ["Puis-je confier plusieurs besoins à un même interlocuteur ?", "Oui, c'est le principe de Coswin : centraliser plusieurs familles d'installations techniques auprès d'un seul partenaire."],
  ["Où est basée l'entreprise ?", "Coswin World Facilities est basée à Tanger, au Maroc."],
  ["Comment obtenir un devis ?", "Remplissez le formulaire de demande de devis en décrivant votre besoin. Notre équipe reviendra vers vous pour l'étudier."],
];

function CTA({ children = "Demander un devis", variant = "accent" }: { children?: string; variant?: "accent" | "ghost" }) {
  const base = "inline-flex items-center justify-center gap-2 rounded-sm px-6 py-3 text-sm font-semibold transition-all";
  const v = variant === "accent"
    ? "bg-accent text-accent-foreground hover:brightness-110"
    : "border border-ink-foreground/30 text-ink-foreground hover:bg-ink-foreground/10";
  return (
    <a href={variant === "accent" ? "#devis" : "#contact"} className={`${base} ${v}`}>
      {children} <ArrowRight className="h-4 w-4" />
    </a>
  );
}

function Eyebrow({ children }: { children: string }) {
  return <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-accent">{children}</p>;
}

function Index() {
  const [menu, setMenu] = useState(false);
  const [sent, setSent] = useState(false);

  return (
    <div className="font-sans">
      {/* Header */}
      <header className="fixed inset-x-0 top-0 z-40 border-b border-ink-foreground/10 bg-ink/90 text-ink-foreground backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5">
          <a href="#" className="flex items-center gap-2 font-display text-lg font-bold">
            <span className="flex h-8 w-8 items-center justify-center rounded-sm bg-accent text-accent-foreground">C</span>
            COSWIN <span className="hidden font-medium opacity-60 sm:inline">World Facilities</span>
          </a>
          <nav className="hidden items-center gap-7 text-sm lg:flex">
            {NAV.map(([l, h]) => <a key={h} href={h} className="opacity-80 hover:opacity-100">{l}</a>)}
          </nav>
          <div className="hidden lg:block"><CTA /></div>
          <button className="lg:hidden" aria-label="Menu" onClick={() => setMenu(!menu)}>{menu ? <X /> : <Menu />}</button>
        </div>
        {menu && (
          <div className="border-t border-ink-foreground/10 px-5 pb-6 lg:hidden">
            {NAV.map(([l, h]) => <a key={h} href={h} onClick={() => setMenu(false)} className="block py-3 text-base">{l}</a>)}
            <div className="mt-3" onClick={() => setMenu(false)}><CTA /></div>
          </div>
        )}
      </header>

      {/* Hero */}
      <section className="relative flex min-h-[92vh] items-center overflow-hidden bg-ink text-ink-foreground">
        <img src={hero} alt="Installations techniques CVC, froid et électricité sur site professionnel" width={1920} height={1088} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-hero-overlay" />
        <div className="relative mx-auto w-full max-w-7xl px-5 pt-24 pb-16">
          <Eyebrow>Installations & maintenance techniques · Tanger</Eyebrow>
          <h1 className="max-w-3xl text-4xl font-bold leading-[1.05] sm:text-6xl lg:text-7xl">
            Un seul partenaire pour toutes vos installations techniques.
          </h1>
          <p className="mt-6 max-w-xl text-base opacity-80 sm:text-lg">
            Électricité, climatisation & CVC, froid, plomberie, ventilation et maintenance : Coswin accompagne les professionnels sur l'ensemble de leurs besoins techniques.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <CTA />
            <CTA variant="ghost">Nous contacter</CTA>
          </div>
        </div>
      </section>

      {/* Reassurance */}
      <section className="border-b bg-card">
        <div className="mx-auto grid max-w-7xl divide-y px-5 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {[
            [MapPin, "Basée à Tanger", "Maroc"],
            [CalendarDays, "Créée en 2017", "Entreprise établie"],
            [Layers, "6 familles de métiers", "Sous un même interlocuteur"],
          ].map(([I, t, s]: any) => (
            <div key={t} className="flex items-center gap-4 py-6 sm:px-8">
              <I className="h-6 w-6 text-accent" />
              <div><p className="font-display font-semibold">{t}</p><p className="text-sm text-muted-foreground">{s}</p></div>
            </div>
          ))}
        </div>
      </section>

      {/* Expertises */}
      <section id="expertises" className="mx-auto max-w-7xl px-5 py-24">
        <Eyebrow>Nos expertises</Eyebrow>
        <div className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <h2 className="max-w-2xl text-3xl font-bold sm:text-5xl">Six métiers techniques, une seule exigence.</h2>
          <p className="max-w-md text-muted-foreground">Des compétences complémentaires pour répondre aux besoins des entreprises, sites industriels, bâtiments tertiaires, commerces et hôtels.</p>
        </div>
        <div className="grid gap-px overflow-hidden rounded-md border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {EXPERTISES.map(({ icon: I, title, text }, i) => (
            <div key={title} className="group bg-card p-8 transition-colors hover:bg-ink hover:text-ink-foreground">
              <div className="mb-10 flex items-center justify-between">
                <I className="h-8 w-8 text-accent" />
                <span className="font-display text-sm opacity-40">0{i + 1}</span>
              </div>
              <h3 className="text-xl font-semibold">{title}</h3>
              <p className="mt-2 text-sm text-muted-foreground group-hover:text-ink-foreground/70">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* One partner */}
      <section className="relative overflow-hidden bg-ink py-24 text-ink-foreground">
        <div className="absolute inset-0 grid-lines" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-2">
          <div>
            <Eyebrow>Notre différence</Eyebrow>
            <h2 className="text-3xl font-bold sm:text-5xl">Un seul partenaire pour vos installations techniques.</h2>
            <p className="mt-6 max-w-lg opacity-75">Vos installations électriques, thermiques, frigorifiques et hydrauliques fonctionnent ensemble. Les confier à un interlocuteur unique simplifie la coordination et le suivi.</p>
            <ul className="mt-8 space-y-3">
              {["Un interlocuteur unique pour plusieurs métiers", "Une vision globale de vos installations", "Une coordination simplifiée des interventions"].map((t) => (
                <li key={t} className="flex gap-3"><Check className="mt-0.5 h-5 w-5 shrink-0 text-accent" />{t}</li>
              ))}
            </ul>
            <div className="mt-10"><CTA /></div>
          </div>
          <div className="relative mx-auto aspect-square w-full max-w-md">
            <div className="absolute inset-[30%] flex items-center justify-center rounded-full bg-accent text-center font-display text-lg font-bold text-accent-foreground">COSWIN</div>
            {EXPERTISES.map(({ icon: I, title }, i) => {
              const a = (i / 6) * Math.PI * 2 - Math.PI / 2;
              return (
                <div key={title} className="absolute flex w-24 -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-2 text-center" style={{ left: `${50 + 42 * Math.cos(a)}%`, top: `${50 + 42 * Math.sin(a)}%` }}>
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-ink-foreground/20 bg-ink"><I className="h-5 w-5 text-accent" /></div>
                  <span className="text-xs leading-tight opacity-80">{title.split(" ")[0]}</span>
                </div>
              );
            })}
            <div className="absolute inset-[8%] rounded-full border border-dashed border-ink-foreground/20" />
          </div>
        </div>
      </section>

      {/* Maintenance */}
      <section id="maintenance" className="mx-auto grid max-w-7xl gap-12 px-5 py-24 lg:grid-cols-2 lg:items-center">
        <div className="grid grid-cols-2 gap-4">
          <img src={maintenance} alt="Maintenance d'une centrale de traitement d'air" loading="lazy" width={1024} height={1024} className="col-span-2 aspect-[16/10] w-full rounded-md object-cover" />
          <img src={electric} alt="Tableau électrique professionnel" loading="lazy" width={1024} height={1024} className="aspect-square w-full rounded-md object-cover" />
          <img src={froid} alt="Équipements frigorifiques" loading="lazy" width={1024} height={1024} className="aspect-square w-full rounded-md object-cover" />
        </div>
        <div>
          <Eyebrow>Maintenance</Eyebrow>
          <h2 className="text-3xl font-bold sm:text-5xl">Maintenir vos installations en bon état de fonctionnement.</h2>
          <p className="mt-6 text-muted-foreground">Coswin assure la maintenance de vos équipements techniques sur plusieurs domaines :</p>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {["Maintenance électrique", "Maintenance climatisation", "Équipements frigorifiques", "Installations thermiques"].map((t) => (
              <div key={t} className="flex items-center gap-3 rounded-md border bg-card p-4 font-medium"><Wrench className="h-4 w-4 text-accent" />{t}</div>
            ))}
          </div>
          <div className="mt-10"><CTA>Demander un devis maintenance</CTA></div>
        </div>
      </section>

      {/* Method */}
      <section id="methode" className="border-y bg-secondary py-24">
        <div className="mx-auto max-w-7xl px-5">
          <Eyebrow>Notre intervention</Eyebrow>
          <h2 className="max-w-2xl text-3xl font-bold sm:text-5xl">Une méthode de travail claire.</h2>
          <div className="mt-14 grid gap-8 md:grid-cols-4">
            {STEPS.map(([t, d], i) => (
              <div key={t} className="relative border-t-2 border-accent pt-6">
                <span className="font-display text-5xl font-bold text-foreground/10">0{i + 1}</span>
                <h3 className="mt-2 text-lg font-semibold">{t}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why */}
      <section id="pourquoi" className="mx-auto max-w-7xl px-5 py-24">
        <div className="grid gap-12 lg:grid-cols-3">
          <div>
            <Eyebrow>Pourquoi Coswin ?</Eyebrow>
            <h2 className="text-3xl font-bold sm:text-4xl">La polyvalence technique au service de votre site.</h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:col-span-2">
            {[
              ["Polyvalence technique", "Plusieurs familles d'installations maîtrisées : électricité, CVC, froid, plomberie, ventilation."],
              ["Interlocuteur unique", "Centralisez vos besoins techniques auprès d'une seule entreprise."],
              ["De l'installation à la maintenance", "Un accompagnement qui couvre la mise en place comme le suivi de vos équipements."],
              ["Ancrage local", "Une entreprise basée à Tanger, créée en 2017."],
            ].map(([t = "", d]) => (
              <div key={t} className="rounded-md border bg-card p-7 shadow-card">
                <h3 className="text-lg font-semibold">{t}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="border-t bg-card py-24">
        <div className="mx-auto max-w-3xl px-5">
          <Eyebrow>FAQ</Eyebrow>
          <h2 className="mb-10 text-3xl font-bold sm:text-4xl">Questions fréquentes</h2>
          <Accordion type="single" collapsible>
            {FAQ.map(([q, a]) => (
              <AccordionItem key={q} value={q}>
                <AccordionTrigger className="text-left text-base">{q}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">{a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Final CTA + form */}
      <section id="devis" className="relative overflow-hidden bg-ink py-24 text-ink-foreground">
        <div className="absolute inset-0 grid-lines" />
        <div className="relative mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-2">
          <div>
            <Eyebrow>Demande de devis</Eyebrow>
            <h2 className="text-3xl font-bold sm:text-5xl">Un besoin en installation ou maintenance technique ?</h2>
            <p className="mt-6 max-w-md opacity-75">Décrivez-nous votre projet ou votre besoin de maintenance. Notre équipe l'étudie et revient vers vous.</p>
          </div>
          <div className="rounded-md bg-card p-6 text-card-foreground shadow-card sm:p-8">
            {sent ? (
              <div className="py-10 text-center">
                <Check className="mx-auto h-10 w-10 text-accent" />
                <p className="mt-4 font-display text-xl font-semibold">Merci, votre demande a bien été prise en compte.</p>
              </div>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="grid gap-4 sm:grid-cols-2">
                {([["Nom", "text"], ["Entreprise", "text"], ["Email", "email"], ["Téléphone", "tel"]] as const).map(([l, t]) => (
                  <label key={l} className="text-sm font-medium">{l}
                    <input required={l !== "Entreprise"} type={t} className="mt-1 w-full rounded-sm border bg-background px-3 py-2.5 outline-none focus:border-ring" />
                  </label>
                ))}
                <label className="text-sm font-medium sm:col-span-2">Domaine
                  <select className="mt-1 w-full rounded-sm border bg-background px-3 py-2.5">
                    {EXPERTISES.map((e) => <option key={e.title}>{e.title}</option>)}
                    <option>Plusieurs domaines</option>
                  </select>
                </label>
                <label className="text-sm font-medium sm:col-span-2">Votre besoin
                  <textarea required rows={4} className="mt-1 w-full rounded-sm border bg-background px-3 py-2.5 outline-none focus:border-ring" />
                </label>
                <button className="rounded-sm bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground hover:brightness-110 sm:col-span-2">Envoyer ma demande de devis</button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-ink text-ink-foreground">
        <div className="mx-auto grid max-w-7xl gap-10 border-t border-ink-foreground/10 px-5 py-14 md:grid-cols-3">
          <div>
            <p className="font-display text-lg font-bold">COSWIN WORLD FACILITIES</p>
            <p className="mt-3 text-sm opacity-70">Installations et maintenance techniques depuis 2017.</p>
          </div>
          <div className="text-sm">
            <p className="mb-3 font-semibold">Coordonnées</p>
            <p className="opacity-70">Tanger, Maroc</p>
            <p className="mt-2 opacity-50">Téléphone et email à compléter</p>
          </div>
          <div className="text-sm">
            <p className="mb-3 font-semibold">Expertises</p>
            {EXPERTISES.map((e) => <p key={e.title} className="opacity-70">{e.title}</p>)}
          </div>
        </div>
        <p className="border-t border-ink-foreground/10 py-5 text-center text-xs opacity-50">© {new Date().getFullYear()} Coswin World Facilities</p>
      </footer>

      <Chatbot />
    </div>
  );
}
