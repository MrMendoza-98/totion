import Image from "next/image";
import { ThemeToggle } from "@/components/theme-toggle";

export default function Home() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-between overflow-hidden px-6 py-6">
      {/* Toggle de tema día/noche */}
      <header className="absolute top-6 right-6 z-10">
        <ThemeToggle />
      </header>

      <div className="flex w-full max-2-2xl flex-col items-center gap-8 text-center">
        { /* Logo de Totion */}
        <div className="flex items-center gap-3">
          <div className="relative size-50">
            <Image
              src="/icon-light-32x32.png"
              alt="Totion logo"
              fill
              className="object-contain dark:hidden"
              sizes="100px"
            />
            <Image
              src="/icon-dark-32x32.png"
              alt="Totion logo"
              fill
              className="object-contain hidden dark:block"
              sizes="100px"
            />
          </div>
        </div>
         {/* Imagen ilustrativa */}
        <div className="relative aspect-square w-full max-w-md">
          <Image
            src="/construccion.png"
            alt="Ilustración de un sitio web en construcción"
            fill
            priority
            sizes="(max-width: 640px) 80vw, 60%"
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
