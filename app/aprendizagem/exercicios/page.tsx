
"use client";

import { useMemo, useState } from "react";
import {
  ArrowLeft,
  Atom,
  BookOpen,
  Calculator,
  CheckCircle2,
  ChevronRight,
  FlaskConical,
  Search,
  Sparkles,
  SlidersHorizontal,
  X,
} from "lucide-react";

import TutorIA, {
  MathText,
} from "@/components/aprendizagem/TutorIA";

import {
  exercicios,
  classes,
  disciplinas,
  nomesDisciplinas,
  type Exercicio,
  type Classe,
  type Disciplina,
  type Dificuldade,
} from "@/data/exercicios";

const icones: Record<Disciplina, typeof Calculator> = {
  Matematica: Calculator,
  Fisica: Atom,
  Quimica: FlaskConical,
};

const cores: Record<Disciplina, string> = {
  Matematica: "text-blue-600 bg-blue-50 border-blue-100",
  Fisica: "text-emerald-600 bg-emerald-50 border-emerald-100",
  Quimica: "text-orange-600 bg-orange-50 border-orange-100",
};

const coresDificuldade: Record<Dificuldade, string> = {
  Basico: "bg-green-50 text-green-700",
  Intermedio: "bg-amber-50 text-amber-700",
  Avancado: "bg-rose-50 text-rose-700",
};

export default function BibliotecaExerciciosPage() {
  const [disciplina, setDisciplina] = useState<Disciplina | "Todas">("Todas");
  const [classe, setClasse] = useState<Classe | "Todas">("Todas");
  const [dificuldade, setDificuldade] = useState<Dificuldade | "Todas">("Todas");
  const [pesquisa, setPesquisa] = useState("");
  const [exercicioSelecionado, setExercicioSelecionado] =
    useState<Exercicio | null>(null);

  const listaFiltrada = useMemo(() => {
    const termo = pesquisa.trim().toLowerCase();

    return exercicios.filter((exercicio) => {
      const correspondeDisciplina =
        disciplina === "Todas" || exercicio.disciplina === disciplina;

      const correspondeClasse =
        classe === "Todas" || exercicio.classe === classe;

      const correspondeDificuldade =
        dificuldade === "Todas" ||
        exercicio.dificuldade === dificuldade;

      const correspondePesquisa =
        !termo ||
        exercicio.tema.toLowerCase().includes(termo) ||
        exercicio.enunciado.toLowerCase().includes(termo) ||
        nomesDisciplinas[exercicio.disciplina]
          .toLowerCase()
          .includes(termo);

      return (
        correspondeDisciplina &&
        correspondeClasse &&
        correspondeDificuldade &&
        correspondePesquisa
      );
    });
  }, [disciplina, classe, dificuldade, pesquisa]);

  const totalExercicios = exercicios.length;

  function limparFiltros() {
    setDisciplina("Todas");
    setClasse("Todas");
    setDificuldade("Todas");
    setPesquisa("");
  }

  function voltarBiblioteca() {
    setExercicioSelecionado(null);
  }

  if (exercicioSelecionado) {
    return (
      <main className="min-h-screen bg-slate-50 px-3 py-5 sm:px-6 sm:py-8">
        <div className="mx-auto max-w-5xl">
          <button
            type="button"
            onClick={voltarBiblioteca}
            className="mb-5 inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:border-blue-300 hover:text-blue-700"
          >
            <ArrowLeft size={17} />
            Voltar aos exercícios
          </button>

          <div className="mb-5 rounded-2xl border border-blue-100 bg-white p-4 sm:p-5">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <span
                className={`rounded-lg border px-2.5 py-1 text-xs font-semibold ${cores[exercicioSelecionado.disciplina]}`}
              >
                {nomesDisciplinas[exercicioSelecionado.disciplina]}
              </span>

              <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
                {exercicioSelecionado.classe}
              </span>

              <span
                className={`rounded-lg px-2.5 py-1 text-xs font-medium ${coresDificuldade[exercicioSelecionado.dificuldade]}`}
              >
                {exercicioSelecionado.dificuldade}
              </span>
            </div>

            <h1 className="mb-2 text-lg font-bold text-slate-900 sm:text-xl">
              {exercicioSelecionado.tema}
            </h1>

            <div className="text-sm leading-7 text-slate-700">
              <MathText content={exercicioSelecionado.enunciado} />
            </div>
          </div>

          <TutorIA
            key={exercicioSelecionado.id}
            disciplina={nomesDisciplinas[exercicioSelecionado.disciplina]}
            classe={exercicioSelecionado.classe}
            tema={exercicioSelecionado.tema}
            exercicio={exercicioSelecionado.enunciado}
          />
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 px-3 py-6 sm:px-6 sm:py-10">
      <div className="mx-auto max-w-7xl">
        {/* Cabeçalho */}
        <section className="mb-8 overflow-hidden rounded-3xl bg-gradient-to-br from-blue-700 via-blue-800 to-indigo-900 p-6 text-white shadow-lg sm:p-9">
          <div className="max-w-2xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-medium text-blue-50">
              <Sparkles size={14} />
              Aprende ao teu próprio ritmo
            </div>

            <h1 className="mb-3 text-2xl font-bold tracking-tight sm:text-4xl">
              Biblioteca de Exercícios
            </h1>

            <p className="max-w-xl text-sm leading-6 text-blue-100 sm:text-base">
              Pratica os conteúdos escolares e aprende a resolver cada
              exercício passo a passo com a ajuda do Tutor IA.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <div className="rounded-xl border border-white/15 bg-white/10 px-4 py-3">
                <p className="text-2xl font-bold">{totalExercicios}</p>
                <p className="text-xs text-blue-100">Exercícios</p>
              </div>

              <div className="rounded-xl border border-white/15 bg-white/10 px-4 py-3">
                <p className="text-2xl font-bold">3</p>
                <p className="text-xs text-blue-100">Disciplinas</p>
              </div>

              <div className="rounded-xl border border-white/15 bg-white/10 px-4 py-3">
                <p className="text-2xl font-bold">3</p>
                <p className="text-xs text-blue-100">Classes</p>
              </div>
            </div>
          </div>
        </section>

        {/* Disciplinas */}
        <section className="mb-7">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-900">
              Escolhe uma disciplina
            </h2>

            {disciplina !== "Todas" && (
              <button
                onClick={() => setDisciplina("Todas")}
                className="text-xs font-medium text-blue-700 hover:underline"
              >
                Ver todas
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {disciplinas.map((item) => {
              const Icon = icones[item];
              const activo = disciplina === item;
              const quantidade = exercicios.filter(
                (exercicio) => exercicio.disciplina === item
              ).length;

              return (
                <button
                  key={item}
                  type="button"
                  onClick={() =>
                    setDisciplina(activo ? "Todas" : item)
                  }
                  className={`flex items-center gap-3 rounded-2xl border bg-white p-4 text-left transition ${
                    activo
                      ? "border-blue-500 ring-2 ring-blue-100"
                      : "border-slate-200 hover:border-blue-300"
                  }`}
                >
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${cores[item]}`}
                  >
                    <Icon size={23} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="font-semibold text-slate-900">
                      {nomesDisciplinas[item]}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      {quantidade} exercícios
                    </p>
                  </div>

                  {activo && (
                    <CheckCircle2
                      size={19}
                      className="text-blue-600"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </section>

        {/* Filtros */}
        <section className="mb-6 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
          <div className="mb-4 flex items-center gap-2">
            <SlidersHorizontal size={18} className="text-slate-500" />
            <h2 className="font-semibold text-slate-900">
              Encontrar exercícios
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-600">
                Classe
              </label>
              <select
                value={classe}
                onChange={(event) =>
                  setClasse(event.target.value as Classe | "Todas")
                }
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              >
                <option value="Todas">Todas as classes</option>
                {classes.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-600">
                Dificuldade
              </label>
              <select
                value={dificuldade}
                onChange={(event) =>
                  setDificuldade(
                    event.target.value as Dificuldade | "Todas"
                  )
                }
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              >
                <option value="Todas">Todas as dificuldades</option>
                <option value="Basico">Básico</option>
                <option value="Intermedio">Intermédio</option>
                <option value="Avancado">Avançado</option>
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-600">
                Pesquisar
              </label>
              <div className="relative">
                <Search
                  size={17}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  type="search"
                  value={pesquisa}
                  onChange={(event) => setPesquisa(event.target.value)}
                  placeholder="Ex.: equações, forças..."
                  className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>
            </div>
          </div>

          {(disciplina !== "Todas" ||
            classe !== "Todas" ||
            dificuldade !== "Todas" ||
            pesquisa) && (
            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={limparFiltros}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 transition hover:text-blue-700"
              >
                <X size={14} />
                Limpar filtros
              </button>
            </div>
          )}
        </section>

        {/* Lista */}
        <section>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-bold text-slate-900">
                Exercícios disponíveis
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                {listaFiltrada.length} resultado(s) encontrado(s)
              </p>
            </div>
          </div>

          {listaFiltrada.length > 0 ? (
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
              {listaFiltrada.map((exercicio) => {
                const Icon = icones[exercicio.disciplina];

                return (
                  <article
                    key={exercicio.id}
                    className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-4 transition hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md sm:p-5"
                  >
                    <div className="mb-3 flex flex-wrap items-center gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-semibold ${cores[exercicio.disciplina]}`}
                      >
                        <Icon size={13} />
                        {nomesDisciplinas[exercicio.disciplina]}
                      </span>

                      <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
                        {exercicio.classe}
                      </span>

                      <span
                        className={`rounded-lg px-2.5 py-1 text-xs font-medium ${coresDificuldade[exercicio.dificuldade]}`}
                      >
                        {exercicio.dificuldade}
                      </span>
                    </div>

                    <h3 className="mb-3 font-semibold text-slate-900">
                      {exercicio.tema}
                    </h3>

                    <div className="mb-5 flex-1 text-sm leading-7 text-slate-600">
                      <MathText content={exercicio.enunciado} />
                    </div>

                    <button
                      type="button"
                      onClick={() => setExercicioSelecionado(exercicio)}
                      className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-700 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-800"
                    >
                      <Sparkles size={16} />
                      Resolver com Tutor IA
                      <ChevronRight size={16} />
                    </button>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-5 py-12 text-center">
              <BookOpen
                size={34}
                className="mx-auto mb-3 text-slate-300"
              />
              <h3 className="font-semibold text-slate-800">
                Nenhum exercício encontrado
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                Experimenta alterar os filtros ou a pesquisa.
              </p>
              <button
                type="button"
                onClick={limparFiltros}
                className="mt-4 rounded-lg bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700 hover:bg-blue-100"
              >
                Limpar filtros
              </button>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
