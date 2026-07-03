import { Logo } from "@/components/Logo";
import { WaitlistForm } from "@/components/WaitlistForm";

const steps = [
  {
    title: "Catálogo completo",
    description:
      "Todos os doramas em um lugar só — sinopse, elenco, episódios e onde cada um está disponível.",
  },
  {
    title: "Onde assistir",
    description:
      "Mostramos exatamente em qual plataforma oficial cada título está — Viki, Netflix, iQIYI e outras.",
  },
  {
    title: "Sua lista, seu ritmo",
    description:
      "Favoritos, aviso de lançamento e recomendação sob medida pro seu gosto, sem perder nada.",
  },
];

export default function Home() {
  return (
    <div className="flex min-h-full flex-col">
      <header className="mx-auto flex w-full max-w-5xl items-center justify-between px-6 py-8">
        <Logo />
      </header>

      <main className="flex-1">
        <section className="mx-auto flex w-full max-w-5xl flex-col items-start gap-6 px-6 pb-20 pt-8">
          <span className="rounded-full border border-border bg-surface px-4 py-1.5 text-xs font-medium tracking-wide text-muted uppercase">
            Em breve
          </span>
          <h1 className="max-w-2xl text-4xl font-semibold leading-[1.05] tracking-tight text-foreground sm:text-6xl">
            Todo dorama que importa,{" "}
            <span className="bg-gradient-to-r from-accent-start to-accent-end bg-clip-text text-transparent">
              organizado pra você
            </span>
          </h1>
          <p className="max-w-xl text-lg leading-relaxed text-muted">
            A Doravii é o catálogo e a curadoria dos seus doramas — o que
            assistir, onde assistir, e uma lista que lembra por você. Sem
            pirataria, sem enrolação: cada título aponta pra plataforma
            oficial certa.
          </p>
          <div className="pt-2">
            <WaitlistForm />
          </div>
          <p className="text-sm text-muted">
            Lançamento com acesso antecipado por R$ 19,99 (primeiros 30
            dias), depois R$ 7/mês. Cancele quando quiser.
          </p>
        </section>

        <section className="border-t border-border bg-surface/40">
          <div className="mx-auto grid w-full max-w-5xl gap-8 px-6 py-16 sm:grid-cols-3">
            {steps.map((step) => (
              <div key={step.title} className="flex flex-col gap-3">
                <h2 className="text-lg font-semibold text-foreground">
                  {step.title}
                </h2>
                <p className="text-sm leading-relaxed text-muted">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-border px-6 py-10">
        <div className="mx-auto flex w-full max-w-5xl flex-col gap-3 text-xs leading-relaxed text-muted">
          <p>
            A Doravii não hospeda nem distribui vídeos protegidos por
            direitos autorais — organizamos informação pública sobre onde
            assistir cada título nas plataformas oficiais.
          </p>
          <p>© {new Date().getFullYear()} Doravii. Todos os direitos reservados.</p>
        </div>
      </footer>
    </div>
  );
}
