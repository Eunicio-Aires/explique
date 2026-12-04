"use client";

import { useState } from "react";
import Link from "next/link";
// import Lottie from "lottie-react";
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import { Button } from "@/components/ui/button"



const virtual = "https://lottie.host/5b17f194-c293-44c5-9fe4-919d94291727/jn5Ek4phji.lottie";
const personalizado = "https://lottie.host/ed923732-46ce-4a26-905a-c7c62686de2f/XHdTXWi4CZ.lottie";
const novidades = "https://lottie.host/574b194d-a1eb-42af-acf7-6d9abe11ea19/n1GXvfakTo.lottie";

const slides = [
  { animation: virtual, texto: "O teu explicador virtual" },
  { animation: personalizado, texto: "Aprende de acordo com as tuas dificuldades" },
  { animation: novidades, texto: "Mantém-te atualizado sobre tudo o que diz respeito à educação" },
];

export default function Intro() {
  const [i, setI] = useState(0);
  const ultimo = i === slides.length - 1;

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col bg-white text-black">
      {/* Topo */}
      <header className="px-4 py-5 text-gray-800  mt-4">
        <h1 className="text-5xl font-extrabold text-brand ml-4">Meu </h1>
        <h1 className="text-5xl font-extrabold text-brand ml-23 mt-[-3]">Explicador</h1>
      </header>

      {/* Centro: carrossel */}
      <section
        className="flex flex-1 items-center overflow-hidden"
        aria-roledescription="carrossel"
        aria-live="polite"
      >
        <div
          className="flex w-full transition-transform duration-500 ease-out motion-reduce:transition-none"
          style={{ transform: `translateX(-${i * 100}%)` }}
        >
          {slides.map((s, idx) => (
            <div
              key={idx}
              className="flex w-full shrink-0 flex-col items-center px-6 text-center"
              aria-hidden={idx !== i}
            >
              {/* <Lottie animationData={s.animation} loop className="h-64 w-64" /> */}
                <DotLottieReact
                    src={s.animation}
                    loop
                    autoplay
                    className="h-94 w-94"
                />
              <p className="mt-6 text-2xl font-semibold">{s.texto}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Baixo: pontos e botão */}
      <footer className="px-6 pb-8">
        <div className="mb-6 flex justify-center gap-2" aria-hidden>
          {slides.map((_, idx) => (
            <span
              key={idx}
              className={`h-2 rounded-full transition-all ${
                idx === i ? "w-6 bg-brand" : "w-2 bg-line"
              }`}
            />
          ))}
        </div>

        {ultimo ? (
          <Link
            href="/inscricao"
            className="block w-full rounded-xl bg-brand py-3 text-center font-semibold text-brand-contrast"
          >
            Começar
          </Link>
        ) : (
          <Button
            onClick={() => setI(i + 1)}
            className="w-full rounded-xl bg-brand py-3 font-semibold text-brand-contrast"
            variant="secondary"
          >
            Seguinte
          </Button>
        )}
      </footer>
    </main>
  );
}