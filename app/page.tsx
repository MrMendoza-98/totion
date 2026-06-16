import Image from "next/image";
import { Hammer } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";

export default function Home() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-between overflow-hidden px-6 py-12">
      {/* Toggle de tema día/noche */}
      <header className="absolute top-6 right-6 z-10">
        <ThemeToggle />
      </header>

      <div className="flex w-full max-2-2xl flex-col items-center gap-8 text-center">
        { /* Logo de Totion */}
        <div className="flex items-center gap-3">
          <span className="flex size-11 items-center justify-center rouded-xl bg-brand text-brand-background">
            <Hammer className="size-6" aria-hidden="true" />
          </span>
          <span className="text-xl font-semibold tracking-tight">Totion</span>
        </div>
        { /* Imagen ilustrativa */}
        <div className="relative aspect-square max-w-sm">
          <Image
            src="/construccion.png"
            alt="Ilustración de un sitio web en construcción"
            fill
            priority
            sizes="(max-width: 640px) 80vw, 384px"
            className="object-contain"
          />
        </div>
       {/* Mensaje */}
        <div className="flex flex-col items-center gap-4">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-sm font-medium text-muted-foreground">
            <span className="size-2 animate-pulse rounded-full bg-brand" />
            En construcción
          </span>
          <h1 className="text-balance text-3xl font-bold tracking-tight sm:text-5xl">
            Estamos construyendo algo increíble
          </h1>
          <p className="max-w-md text-pretty leading-relaxed text-muted-foreground">
            Nuestro sitio web está en desarrollo. Estamos trabajando para
            ofrecerte la mejor experiencia. Vuelve pronto.
          </p>
        </div>
      </div>

      <footer className="absolute bottom-6 text-sm text-muted-foreground">
        © {new Date().getFullYear()} Totion. Todos los derechos reservados.
      </footer>
    </main>
  );
}
