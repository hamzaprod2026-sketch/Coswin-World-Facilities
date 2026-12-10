import { useState } from "react";
import { MessageCircle, X } from "lucide-react";

type Msg = { from: "bot" | "user"; text: string };

const ANSWERS: Record<string, string> = {
  "Vos expertises":
    "Coswin intervient en installations électriques, climatisation & CVC, froid, plomberie, ventilation et maintenance. Consultez la section « Nos expertises » pour le détail.",
  "La maintenance":
    "Nos prestations de maintenance couvrent l'électricité, la climatisation, les équipements frigorifiques et les installations thermiques.",
  "Où êtes-vous basés ?": "Coswin World Facilities est basée à Tanger, au Maroc, depuis 2017.",
  "Demander un devis":
    "Parfait. Remplissez le formulaire de demande de devis : décrivez votre besoin et notre équipe reviendra vers vous.",
};

export function Chatbot() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([
    { from: "bot", text: "Bonjour 👋 Je peux vous orienter vers nos expertises ou une demande de devis. Que souhaitez-vous ?" },
  ]);

  const ask = (q: string) => {
    setMsgs((m) => [...m, { from: "user", text: q }, { from: "bot", text: ANSWERS[q] ?? "" }]);
    if (q === "Demander un devis") document.getElementById("devis")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="fixed bottom-4 right-4 z-50 sm:bottom-6 sm:right-6">
      {open && (
        <div className="mb-3 flex max-h-[70vh] w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-md border bg-card shadow-card sm:w-80">
          <div className="flex items-center justify-between bg-ink px-4 py-3 text-ink-foreground">
            <div>
              <p className="text-sm font-semibold">Assistant Coswin</p>
              <p className="text-xs opacity-70">Orientation rapide</p>
            </div>
            <button aria-label="Fermer" onClick={() => setOpen(false)}><X className="h-4 w-4" /></button>
          </div>
          <div className="flex-1 space-y-2 overflow-y-auto p-4">
            {msgs.map((m, i) => (
              <div key={i} className={`max-w-[85%] rounded-md px-3 py-2 text-sm ${m.from === "bot" ? "bg-muted text-foreground" : "ml-auto bg-primary text-primary-foreground"}`}>
                {m.text}
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-2 border-t p-3">
            {Object.keys(ANSWERS).map((q) => (
              <button key={q} onClick={() => ask(q)} className="rounded-full border px-3 py-1 text-xs transition-colors hover:border-accent hover:text-accent">
                {q}
              </button>
            ))}
          </div>
        </div>
      )}
      <button
        aria-label="Ouvrir l'assistant"
        onClick={() => setOpen((o) => !o)}
        className="ml-auto flex h-14 w-14 items-center justify-center rounded-full bg-accent text-accent-foreground shadow-card transition-transform hover:scale-105"
      >
        {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
      </button>
    </div>
  );
}
