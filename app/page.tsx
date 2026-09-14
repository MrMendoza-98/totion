"use client";

import Image from "next/image";
import { FormEvent, useState } from "react";

const benefits = [
  { number: "01", title: "Más visibilidad", text: "Haz que tu negocio destaque y llega a las personas que están buscando lo que ofreces." },
  { number: "02", title: "Más oportunidades", text: "Conecta con nuevos clientes y convierte cada visita en una conversación." },
  { number: "03", title: "Más crecimiento", text: "Construye una presencia digital que trabaje por ti todos los días." },
];

const steps = [
  ["01", "Cuéntanos sobre ti", "Déjanos tus datos y conoce cómo podemos ayudarte."],
  ["02", "Construye tu presencia", "Creamos un espacio que representa lo mejor de tu negocio."],
  ["03", "Empieza a crecer", "Llega a más personas y haz que te encuentren."],
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <main className="overflow-hidden bg-[#f5f3ed] text-[#202d29]">
      <header className="absolute inset-x-0 top-0 z-20">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-10">
          <a href="#inicio" className="flex items-center gap-2" aria-label="Totion, inicio">
            <Image src="/icon.png" alt="" width={38} height={38} className="rounded-xl" />
            <span className="text-xl font-black tracking-[-0.06em]">totion</span>
          </a>
          <button type="button" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-label="Abrir menú" className="flex items-center gap-2 rounded-full border border-[#202d29]/20 px-4 py-2 text-sm font-semibold lg:hidden">
            Menú <span aria-hidden="true">{menuOpen ? "×" : "☰"}</span>
          </button>
          <nav className={`${menuOpen ? "flex" : "hidden"} absolute left-6 right-6 top-20 flex-col gap-4 rounded-2xl bg-[#202d29] p-5 text-[#f5f3ed] lg:static lg:flex lg:flex-row lg:items-center lg:gap-8 lg:bg-transparent lg:p-0 lg:text-[#202d29]`}>
            <a href="#por-que" onClick={() => setMenuOpen(false)} className="text-sm font-semibold hover:text-[#e2b24c]">Por qué Totion</a>
            <a href="#como-funciona" onClick={() => setMenuOpen(false)} className="text-sm font-semibold hover:text-[#e2b24c]">Cómo funciona</a>
            <a href="#participa" onClick={() => setMenuOpen(false)} className="rounded-full bg-[#e2b24c] px-5 py-3 text-center text-sm font-bold text-[#202d29] transition hover:bg-[#f0c96b]">Quiero participar</a>
          </nav>
        </div>
      </header>

      <section id="inicio" className="relative mx-auto flex min-h-[760px] max-w-7xl items-center px-6 pb-20 pt-36 lg:px-10 lg:pt-32">
        <div className="relative z-10 max-w-2xl">
          <p className="mb-6 text-xs font-bold uppercase tracking-[0.28em] text-[#738579]">Tu negocio merece ser encontrado</p>
          <h1 className="max-w-xl text-balance text-6xl font-black leading-[.92] tracking-[-0.075em] sm:text-8xl">Haz que tu negocio <span className="text-[#e2b24c]">cuente.</span></h1>
          <p className="mt-8 max-w-lg text-lg leading-relaxed text-[#586860]">Totion ayuda a negocios como el tuyo a construir una presencia digital clara, cercana y lista para crecer.</p>
          <a href="#participa" className="mt-9 inline-flex rounded-full bg-[#202d29] px-7 py-4 text-sm font-bold text-[#f5f3ed] transition hover:bg-[#344640]">Descubre Totion <span className="ml-4" aria-hidden="true">↗</span></a>
        </div>
        <div className="pointer-events-none absolute -right-20 bottom-0 w-[680px] max-w-[68vw] lg:right-0 lg:w-[720px]">
          <Image src="/construccion.png" alt="Ilustración de un sitio web en construcción" width={1862} height={1047} priority className="h-auto w-full object-contain" />
        </div>
        <div className="absolute bottom-8 left-6 hidden text-xs font-bold uppercase tracking-[0.25em] text-[#738579] lg:block">Scroll para descubrir <span className="ml-3 text-lg">↓</span></div>
      </section>

      <section id="por-que" className="bg-[#202d29] px-6 py-24 text-[#f5f3ed] lg:px-10 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 flex flex-col justify-between gap-8 lg:flex-row lg:items-end"><div><p className="mb-4 text-xs font-bold uppercase tracking-[0.28em] text-[#e2b24c]">Todo empieza aquí</p><h2 className="max-w-xl text-5xl font-black leading-none tracking-[-0.06em] sm:text-7xl">Tu presencia.<br /><span className="text-[#e2b24c]">Tu momento.</span></h2></div><p className="max-w-sm text-base leading-relaxed text-[#b5c1b9]">No necesitas ser una gran empresa para tener una gran presencia. Solo necesitas empezar.</p></div>
          <div className="grid gap-px overflow-hidden rounded-3xl border border-[#506057] bg-[#506057] md:grid-cols-3">{benefits.map((benefit) => <article key={benefit.number} className="bg-[#202d29] p-8 lg:p-10"><span className="text-sm font-bold text-[#e2b24c]">{benefit.number}</span><h3 className="mt-20 text-2xl font-bold">{benefit.title}</h3><p className="mt-4 leading-relaxed text-[#b5c1b9]">{benefit.text}</p></article>)}</div>
        </div>
      </section>

      <section id="como-funciona" className="bg-[#e2b24c] px-6 py-24 lg:px-10 lg:py-32"><div className="mx-auto max-w-7xl"><p className="mb-4 text-xs font-bold uppercase tracking-[0.28em] text-[#566b5e]">Simple, como debe ser</p><h2 className="max-w-2xl text-5xl font-black leading-none tracking-[-0.06em] sm:text-7xl">Crecer no tiene<br />por qué ser complicado.</h2><div className="mt-16 grid gap-10 border-t border-[#202d29]/25 pt-8 md:grid-cols-3">{steps.map(([number, title, text]) => <article key={number}><span className="text-5xl font-black tracking-[-0.08em]">{number}</span><h3 className="mt-8 text-2xl font-bold">{title}</h3><p className="mt-3 max-w-xs leading-relaxed text-[#566b5e]">{text}</p></article>)}</div></div></section>

      <section id="participa" className="bg-[#f5f3ed] px-6 py-24 lg:px-10 lg:py-32"><div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[1fr_0.85fr] lg:items-center"><div><p className="mb-4 text-xs font-bold uppercase tracking-[0.28em] text-[#738579]">Sé de los primeros</p><h2 className="max-w-xl text-5xl font-black leading-none tracking-[-0.06em] sm:text-7xl">Tu próximo cliente<br /><span className="text-[#e2b24c]">ya te está buscando.</span></h2><p className="mt-8 max-w-md text-lg leading-relaxed text-[#586860]">Déjanos tus datos y recibe un cupón especial para empezar con Totion.</p></div><div className="rounded-3xl bg-white p-7 shadow-[0_18px_60px_rgba(32,45,41,0.08)] sm:p-10">{submitted ? <div className="py-10"><div className="mb-6 flex size-14 items-center justify-center rounded-full bg-[#e2b24c] text-2xl">✓</div><h3 className="text-3xl font-black tracking-tight">¡Gracias por participar!</h3><p className="mt-3 text-[#586860]">Pronto recibirás noticias de Totion.</p></div> : <form onSubmit={handleSubmit} className="flex flex-col gap-5"><div><label htmlFor="name" className="mb-2 block text-sm font-bold">Tu nombre</label><input required id="name" name="name" type="text" placeholder="¿Cómo te llamas?" className="w-full rounded-xl border border-[#dce2dd] bg-[#f5f3ed] px-4 py-3 outline-none transition focus:border-[#202d29] focus:ring-2 focus:ring-[#e2b24c]" /></div><div><label htmlFor="email" className="mb-2 block text-sm font-bold">Tu correo</label><input required id="email" name="email" type="email" placeholder="tu@negocio.com" className="w-full rounded-xl border border-[#dce2dd] bg-[#f5f3ed] px-4 py-3 outline-none transition focus:border-[#202d29] focus:ring-2 focus:ring-[#e2b24c]" /></div><div><label htmlFor="business" className="mb-2 block text-sm font-bold">¿Qué haces?</label><input required id="business" name="business" type="text" placeholder="Cuéntanos sobre tu negocio" className="w-full rounded-xl border border-[#dce2dd] bg-[#f5f3ed] px-4 py-3 outline-none transition focus:border-[#202d29] focus:ring-2 focus:ring-[#e2b24c]" /></div><button type="submit" className="mt-2 rounded-xl bg-[#202d29] px-5 py-4 text-sm font-bold text-white transition hover:bg-[#344640]">Quiero mi cupón <span className="ml-2" aria-hidden="true">↗</span></button></form>}</div></div></section>

      <footer className="bg-[#202d29] px-6 py-14 text-[#f5f3ed] lg:px-10"><div className="mx-auto flex max-w-7xl flex-col gap-10 md:flex-row md:items-end md:justify-between"><div><div className="flex items-center gap-2"><Image src="/icon.png" alt="" width={34} height={34} className="rounded-lg" /><span className="text-xl font-black tracking-[-0.06em]">totion</span></div><p className="mt-5 max-w-xs text-sm leading-relaxed text-[#b5c1b9]">Una mejor forma de hacer visible lo que haces.</p></div><div className="flex gap-8 text-sm font-semibold"><a href="#por-que" className="hover:text-[#e2b24c]">Por qué Totion</a><a href="#participa" className="hover:text-[#e2b24c]">Participa</a></div><p className="text-xs text-[#738579]">© {new Date().getFullYear()} Totion</p></div></footer>
    </main>
  );
}
