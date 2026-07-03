import Image from "next/image";
import { Logo } from "@/components/Logo";
import { WaitlistForm } from "@/components/WaitlistForm";

export default function Home() {
  return (
    <div className="flex min-h-full flex-col">
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-8">
        <Logo />
      </header>

      <main className="flex-1">
        <section className="mx-auto grid w-full max-w-6xl items-center gap-12 px-6 pb-20 pt-8 lg:grid-cols-2">
          <div className="flex flex-col items-start gap-6">
            <span className="rounded-full border border-border bg-surface px-4 py-1.5 text-xs font-medium tracking-wide text-muted uppercase">
              Em breve
            </span>
            <h1 className="max-w-xl text-4xl font-semibold leading-[1.05] tracking-tight text-foreground sm:text-6xl">
              Todo dorama que importa,{" "}
              <span className="bg-gradient-to-r from-accent-start to-accent-end bg-clip-text text-transparent">
                organizado pra você
              </span>
            </h1>
            <p className="max-w-md text-lg leading-relaxed text-muted">
              O catálogo e a curadoria dos seus doramas: o que assistir, onde
              assistir e uma lista que lembra por você.
            </p>
            <div className="pt-2">
              <WaitlistForm />
            </div>
          </div>

          <div className="relative flex items-center justify-center py-8 lg:py-0">
            <div
              aria-hidden
              className="absolute h-72 w-72 rounded-full bg-gradient-to-br from-accent-start to-accent-end opacity-25 blur-[90px]"
            />
            <Image
              src="/logo-mark.png"
              alt="Doravii"
              width={280}
              height={280}
              priority
              className="relative"
            />
          </div>
        </section>

        <section className="border-t border-border bg-surface/40">
          <div className="mx-auto grid w-full max-w-6xl gap-4 px-6 py-16 md:grid-cols-2">
            <div className="flex flex-col justify-between gap-6 rounded-2xl border border-border bg-gradient-to-br from-accent-start/20 to-accent-end/10 p-8 md:row-span-2">
              <h2 className="text-2xl font-semibold text-foreground">
                Catálogo completo
              </h2>
              <p className="text-sm leading-relaxed text-muted">
                Todos os doramas em um lugar só: sinopse, elenco, episódios e
                onde cada um está disponível. Sem pirataria, sem enrolação.
              </p>
            </div>
            <div className="flex flex-col gap-3 rounded-2xl border border-border bg-surface p-8">
              <h2 className="text-lg font-semibold text-foreground">
                Onde assistir
              </h2>
              <p className="text-sm leading-relaxed text-muted">
                Mostramos exatamente em qual plataforma oficial cada título
                está: Viki, Netflix, iQIYI e outras.
              </p>
            </div>
            <div className="flex flex-col gap-3 rounded-2xl border border-border bg-surface p-8">
              <h2 className="text-lg font-semibold text-foreground">
                Sua lista, seu ritmo
              </h2>
              <p className="text-sm leading-relaxed text-muted">
                Favoritos, aviso de lançamento e recomendação sob medida pro
                seu gosto, sem perder nada.
              </p>
            </div>
          </div>
        </section>

        <section className="border-t border-border">
          <div className="mx-auto flex w-full max-w-6xl flex-col items-start gap-3 px-6 py-16">
            <h2 className="text-2xl font-semibold text-foreground">
              Preço simples, sem pegadinha
            </h2>
            <p className="max-w-md text-sm leading-relaxed text-muted">
              R$ 19,99 nos primeiros 30 dias, depois R$ 7 por mês. Cancele
              quando quiser, direto na sua conta.
            </p>
          </div>
        </section>
      </main>

      <footer className="border-t border-border px-6 py-10">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 text-xs leading-relaxed text-muted">
          <p>
            A Doravii não hospeda nem distribui vídeos protegidos por
            direitos autorais. Organizamos informação pública sobre onde
            assistir cada título nas plataformas oficiais.
          </p>
          <p>
            © {new Date().getFullYear()} Doravii. Todos os direitos
            reservados.
          </p>
        </div>
      </footer>
    </div>
  );
}
