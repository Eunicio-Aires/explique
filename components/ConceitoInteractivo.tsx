
"use client";

import { useState, type ReactNode } from "react";
import { X, BookOpen, Lightbulb } from "lucide-react";
import { MathText } from "@/components/aprendizagem/TutorIA";

export type NivelConceito = "basico" | "intermedio" | "avancado";

export type ConceitoMatematico = {
    termo: string;
    explicacao: string;
    relacaoComExercicio: string;
    exemploContextual: string;
    nivel: NivelConceito;
};

type Props = {
    conceitos: ConceitoMatematico[];
    children: ReactNode;
};

export function ConceitoInteractivo({
    conceitos,
    children,
}: Props) {
    const [selecionado, setSelecionado] =
        useState<ConceitoMatematico | null>(null);

    function destacar(texto: string): ReactNode {
        if (!conceitos.length) return texto;

        const ordenados = [...conceitos].sort(
            (a, b) => b.termo.length - a.termo.length
        );

        const padrao = ordenados
            .map((item) =>
                item.termo.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
            )
            .join("|");

        if (!padrao) return texto;

        return texto.split(new RegExp(`(${padrao})`, "gi")).map(
            (parte, index) => {
                const conceito = ordenados.find(
                    (item) =>
                        item.termo.toLocaleLowerCase() ===
                        parte.toLocaleLowerCase()
                );

                if (!conceito) return parte;

                return (
                    <button
                        key={`${conceito.termo}-${index}`}
                        type="button"
                        onClick={() => setSelecionado(conceito)}
                        className="border-b border-dashed border-blue-500 bg-blue-50 px-0.5 font-medium text-blue-700 hover:bg-blue-100"
                    >
                        {parte}
                    </button>
                );
            }
        );
    }

    function renderizar(elemento: ReactNode): ReactNode {
        if (typeof elemento === "string") {
            return destacar(elemento);
        }

        if (Array.isArray(elemento)) {
            return elemento.map((item, index) => (
                <span key={index}>{renderizar(item)}</span>
            ));
        }

        return elemento;
    }

    return (
        <>
            <div>{renderizar(children)}</div>

            {selecionado && (
                <div
                    className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/50 p-4"
                    onClick={() => setSelecionado(null)}
                >
                    <section
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="conceito-titulo"
                        onClick={(event) => event.stopPropagation()}
                        className="w-full max-w-md rounded-2xl bg-white p-5 shadow-2xl"
                    >
                        <div className="mb-4 flex justify-between">
                            <div>
                                <p className="text-xs font-semibold uppercase text-blue-600">
                                    <BookOpen className="mr-1 inline h-4 w-4" />
                                    Conceito do exercício
                                </p>

                                <h2
                                    id="conceito-titulo"
                                    className="text-xl font-bold text-slate-900"
                                >
                                    {selecionado.termo}
                                </h2>
                            </div>

                            <button
                                type="button"
                                onClick={() => setSelecionado(null)}
                                aria-label="Fechar"
                            >
                                <X />
                            </button>
                        </div>

                        <div className="space-y-4 text-sm leading-6 text-slate-700">
                            <div>
                                <p className="font-semibold">
                                    O que significa?
                                </p>
                                <MathText content={selecionado.explicacao} />
                            </div>

                            <div className="rounded-xl bg-blue-50 p-3">
                                <p className="font-semibold text-blue-700">
                                    Relação com o exercício
                                </p>
                                <MathText content={selecionado.relacaoComExercicio} />
                            </div>

                            <div>
                                <p className="font-semibold">
                                    <Lightbulb className="mr-1 inline h-4 w-4" />
                                    Exemplo simples
                                </p>
                                <MathText content={selecionado.exemploContextual} />
                            </div>
                        </div>

                        <button
                            type="button"
                            onClick={() => setSelecionado(null)}
                            className="mt-5 w-full rounded-xl bg-blue-600 px-4 py-3 font-semibold text-white"
                        >
                            Voltar ao exercício
                        </button>
                    </section>
                </div>
            )}
        </>
    );
}
