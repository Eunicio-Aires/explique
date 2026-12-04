
"use client";

import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  GraduationCap,
  UserRound,
  MapPin,
  Phone,
  Mail,
  Loader2,
  BookOpen,
  CheckCircle,
} from "lucide-react";

import type {
  Inscricao,
  InscricaoResponse,
  PreferenciaContacto,
} from "@/types/inscricao";

const disciplinasDisponiveis = [
  "Matemática",
  "Física",
  "Química",
  "Biologia",
  "Português",
  "Inglês",
  "Geografia",
  "História",
  "Desenho",
];

const classes = [
  "7ª Classe",
  "8ª Classe",
  "9ª Classe",
  "10ª Classe",
  "11ª Classe",
  "12ª Classe",
  "Ensino Técnico",
  "Universidade",
  "Outra",
];

const provincias = [
  "Maputo Cidade",
  "Maputo Província",
  "Gaza",
  "Inhambane",
  "Sofala",
  "Manica",
  "Tete",
  "Zambézia",
  "Nampula",
  "Niassa",
  "Cabo Delgado",
];

const initialData: Inscricao = {
  academico: {
    estudante: true,
    escola: "",
    classe: "",
    disciplinas: [],
  },
  pessoal: {
    nomeCompleto: "",
    telefone: "",
    email: "",
    dataNascimento: "",
    genero: "",
    provincia: "Maputo Cidade",
    cidade: "",
    bairro: "",
    contactoPreferido: "WhatsApp",
  },
  consentimento: false,
};

export default function InscricaoPage() {
  const [etapa, setEtapa] = useState<1 | 2>(1);
  const [dados, setDados] = useState<Inscricao>(initialData);
  const [outraDisciplina, setOutraDisciplina] = useState("");
  const [erro, setErro] = useState("");
  const [loading, setLoading] = useState(false);
  const [sucesso, setSucesso] = useState(false);

  function atualizarAcademico(
    campo: keyof Inscricao["academico"],
    valor: string | boolean | string[]
  ) {
    setDados((prev) => ({
      ...prev,
      academico: {
        ...prev.academico,
        [campo]: valor,
      },
    }));
  }

  function atualizarPessoal(
    campo: keyof Inscricao["pessoal"],
    valor: string
  ) {
    setDados((prev) => ({
      ...prev,
      pessoal: {
        ...prev.pessoal,
        [campo]: valor,
      },
    }));
  }

  function selecionarDisciplina(disciplina: string) {
    const selecionadas = dados.academico.disciplinas;

    atualizarAcademico(
      "disciplinas",
      selecionadas.includes(disciplina)
        ? selecionadas.filter((item) => item !== disciplina)
        : [...selecionadas, disciplina]
    );
  }

  function adicionarOutraDisciplina() {
    const disciplina = outraDisciplina.trim();

    if (
      !disciplina ||
      dados.academico.disciplinas.some(
        (item) => item.toLowerCase() === disciplina.toLowerCase()
      )
    ) {
      return;
    }

    atualizarAcademico("disciplinas", [
      ...dados.academico.disciplinas,
      disciplina,
    ]);

    setOutraDisciplina("");
  }

  function validarPrimeiraEtapa(): boolean {
    if (
      dados.academico.estudante &&
      (!(dados.academico.escola ?? "").trim() ||
        !dados.academico.classe)
    ) {
      setErro("Informe a escola e a classe que frequenta.");
      return false;
    }

    if (dados.academico.disciplinas.length === 0) {
      setErro("Selecione pelo menos uma disciplina.");
      return false;
    }

    setErro("");
    return true;
  }

  function validarSegundaEtapa(): boolean {
    const { pessoal } = dados;

    if (
      !pessoal.nomeCompleto.trim() ||
      !pessoal.telefone.trim() ||
      !pessoal.email.trim() ||
      !pessoal.cidade.trim()
    ) {
      setErro("Preencha todos os campos obrigatórios.");
      return false;
    }

    const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
      pessoal.email
    );

    if (!emailValido) {
      setErro("Introduza um endereço de email válido.");
      return false;
    }

    if (pessoal.telefone.trim().length < 9) {
      setErro("Introduza um número de telefone válido.");
      return false;
    }

    if (!dados.consentimento) {
      setErro("É necessário aceitar o tratamento dos dados.");
      return false;
    }

    setErro("");
    return true;
  }

  async function submeterInscricao() {
    if (!validarSegundaEtapa()) return;

    setLoading(true);
    setErro("");

    try {
      const response = await fetch("/api/inscricoes", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(dados),
      });

      const resultado: InscricaoResponse = await response.json();

      if (!response.ok || !resultado.success) {
        throw new Error(
          resultado.message || "Erro ao realizar inscrição."
        );
      }

      setSucesso(true);
    } catch (error) {
      setErro(
        error instanceof Error
          ? error.message
          : "Ocorreu um erro inesperado."
      );
    } finally {
      setLoading(false);
    }
  }

  if (sucesso) {
    return (
      <main className="min-h-screen bg-slate-50 flex items-center justify-center p-5">
        <div className="w-full max-w-lg rounded-3xl bg-white p-8 text-center shadow-xl">
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-green-100 text-green-600">
            <CheckCircle size={42} />
          </div>

          <h1 className="text-2xl font-bold text-slate-900">
            Inscrição realizada!
          </h1>

          <p className="mt-3 text-sm leading-6 text-slate-500">
            Os seus dados foram submetidos com sucesso.
            Entraremos em contacto consigo através do
            contacto indicado.
          </p>

          <button
            onClick={() => window.location.reload()}
            className="mt-8 w-full rounded-xl bg-blue-700 px-6 py-3 font-semibold text-white transition hover:bg-blue-800"
          >
            Voltar ao início
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-2xl">

        {/* Cabeçalho */}

        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-700 text-white shadow-lg shadow-blue-200">
            <GraduationCap size={30} />
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            Ficha de inscrição
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Preencha os seus dados para continuar.
          </p>
        </div>

        {/* Progresso */}

        <div className="mb-8">
          <div className="mb-3 flex items-center justify-between text-sm">
            <span className="font-semibold text-blue-700">
              Etapa {etapa} de 2
            </span>

            <span className="text-slate-500">
              {etapa === 1 ? "Perfil académico" : "Dados pessoais"}
            </span>
          </div>

          <div className="h-2 overflow-hidden rounded-full bg-slate-200">
            <div
              className={`h-full rounded-full bg-blue-700 transition-all duration-500 ${
                etapa === 1 ? "w-1/2" : "w-full"
              }`}
            />
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3">
            <div className={`flex items-center gap-2 text-sm ${
              etapa === 1 ? "font-semibold text-blue-700" : "text-green-600"
            }`}>
              <CheckCircle2 size={18} />
              Perfil académico
            </div>

            <div className={`flex items-center gap-2 text-sm ${
              etapa === 2 ? "font-semibold text-blue-700" : "text-slate-400"
            }`}>
              <UserRound size={18} />
              Dados pessoais
            </div>
          </div>
        </div>

        {/* Formulário */}

        <div className="rounded-3xl border border-slate-100 bg-white p-5 shadow-sm sm:p-8">

          {etapa === 1 && (
            <div className="space-y-7">

              <div>
                <div className="mb-5 flex items-center gap-3">
                  <div className="rounded-xl bg-blue-50 p-3 text-blue-700">
                    <GraduationCap size={22} />
                  </div>

                  <div>
                    <h2 className="text-xl font-bold text-slate-900">
                      Perfil académico
                    </h2>
                    <p className="text-sm text-slate-500">
                      Queremos conhecer o seu percurso académico.
                    </p>
                  </div>
                </div>

                <label className="mb-3 block text-sm font-semibold text-slate-700">
                  É estudante atualmente?
                </label>

                <div className="grid grid-cols-2 gap-3">
                  {[
                    { label: "Sim, sou estudante", value: true },
                    { label: "Não", value: false },
                  ].map((option) => (
                    <button
                      key={option.label}
                      type="button"
                      onClick={() =>
                        setDados((prev) => ({
                          ...prev,
                          academico: {
                            ...prev.academico,
                            estudante: option.value,
                            escola: option.value
                              ? prev.academico.escola
                              : "",
                            classe: option.value
                              ? prev.academico.classe
                              : "",
                          },
                        }))
                      }
                      className={`rounded-xl border p-4 text-sm font-medium transition ${
                        dados.academico.estudante === option.value
                          ? "border-blue-600 bg-blue-50 text-blue-700"
                          : "border-slate-200 text-slate-600 hover:border-blue-300"
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>

              {dados.academico.estudante && (
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                      Nome da escola *
                    </label>

                    <input
                      value={dados.academico.escola}
                      onChange={(e) =>
                        atualizarAcademico("escola", e.target.value)
                      }
                      placeholder="Ex.: Escola Secundária..."
                      className="form-input"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                      Classe / nível académico *
                    </label>

                    <select
                      value={dados.academico.classe}
                      onChange={(e) =>
                        atualizarAcademico("classe", e.target.value)
                      }
                      className="form-input"
                    >
                      <option value="">Selecione a sua classe</option>

                      {classes.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              )}

              <div>
                <div className="mb-4">
                  <h3 className="font-bold text-slate-900">
                    Disciplinas de interesse
                  </h3>
                  <p className="mt-1 text-sm text-slate-500">
                    Pode selecionar mais de uma disciplina.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {disciplinasDisponiveis.map((disciplina) => {
                    const selecionada =
                      dados.academico.disciplinas.includes(disciplina);

                    return (
                      <button
                        key={disciplina}
                        type="button"
                        onClick={() =>
                          selecionarDisciplina(disciplina)
                        }
                        className={`flex items-center justify-between gap-2 rounded-xl border p-3 text-left text-sm transition ${
                          selecionada
                            ? "border-blue-600 bg-blue-50 font-semibold text-blue-700"
                            : "border-slate-200 text-slate-600 hover:border-blue-300"
                        }`}
                      >
                        {disciplina}

                        {selecionada && (
                          <Check size={16} className="shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>

                <div className="mt-4 flex gap-2">
                  <input
                    value={outraDisciplina}
                    onChange={(e) => setOutraDisciplina(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        adicionarOutraDisciplina();
                      }
                    }}
                    placeholder="Adicionar outra disciplina"
                    className="form-input"
                  />

                  <button
                    type="button"
                    onClick={adicionarOutraDisciplina}
                    className="shrink-0 rounded-xl bg-slate-900 px-4 text-sm font-semibold text-white hover:bg-slate-700"
                  >
                    Adicionar
                  </button>
                </div>

                {dados.academico.disciplinas.length > 0 && (
                  <p className="mt-3 text-sm text-blue-700">
                    {dados.academico.disciplinas.length} disciplina(s)
                    selecionada(s).
                  </p>
                )}
              </div>
            </div>
          )}

          {etapa === 2 && (
            <div className="space-y-7">

              <div>
                <div className="mb-5 flex items-center gap-3">
                  <div className="rounded-xl bg-blue-50 p-3 text-blue-700">
                    <UserRound size={22} />
                  </div>

                  <div>
                    <h2 className="text-xl font-bold text-slate-900">
                      Dados pessoais
                    </h2>
                    <p className="text-sm text-slate-500">
                      Informe os seus dados de identificação.
                    </p>
                  </div>
                </div>

                <div className="space-y-5">
                  <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                      Nome completo *
                    </label>

                    <input
                      value={dados.pessoal.nomeCompleto}
                      onChange={(e) =>
                        atualizarPessoal("nomeCompleto", e.target.value)
                      }
                      placeholder="Digite o seu nome completo"
                      className="form-input"
                    />
                  </div>

                  <div>
                    <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700">
                      <Phone size={16} />
                      Telefone / WhatsApp *
                    </label>

                    <input
                      type="tel"
                      value={dados.pessoal.telefone}
                      onChange={(e) =>
                        atualizarPessoal("telefone", e.target.value)
                      }
                      placeholder="+258 84 000 0000"
                      className="form-input"
                    />
                  </div>

                  <div>
                    <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700">
                      <Mail size={16} />
                      Email *
                    </label>

                    <input
                      type="email"
                      value={dados.pessoal.email}
                      onChange={(e) =>
                        atualizarPessoal("email", e.target.value)
                      }
                      placeholder="exemplo@email.com"
                      className="form-input"
                    />
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label className="mb-2 block text-sm font-semibold text-slate-700">
                        Data de nascimento
                      </label>

                      <input
                        type="date"
                        value={dados.pessoal.dataNascimento}
                        onChange={(e) =>
                          atualizarPessoal("dataNascimento", e.target.value)
                        }
                        className="form-input"
                      />
                    </div>

                    <div>
                      <label className="mb-2 block text-sm font-semibold text-slate-700">
                        Género
                      </label>

                      <select
                        value={dados.pessoal.genero}
                        onChange={(e) =>
                          atualizarPessoal("genero", e.target.value)
                        }
                        className="form-input"
                      >
                        <option value="">Prefiro não indicar</option>
                        <option value="Masculino">Masculino</option>
                        <option value="Feminino">Feminino</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>

              <div className="border-t border-slate-100 pt-7">
                <div className="mb-5 flex items-center gap-3">
                  <div className="rounded-xl bg-blue-50 p-3 text-blue-700">
                    <MapPin size={22} />
                  </div>

                  <div>
                    <h3 className="font-bold text-slate-900">
                      Localização
                    </h3>
                    <p className="text-sm text-slate-500">
                      Onde reside atualmente?
                    </p>
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                      Província *
                    </label>

                    <select
                      value={dados.pessoal.provincia}
                      onChange={(e) =>
                        atualizarPessoal("provincia", e.target.value)
                      }
                      className="form-input"
                    >
                      {provincias.map((provincia) => (
                        <option key={provincia} value={provincia}>
                          {provincia}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                      Cidade / Distrito *
                    </label>

                    <input
                      value={dados.pessoal.cidade}
                      onChange={(e) =>
                        atualizarPessoal("cidade", e.target.value)
                      }
                      placeholder="Ex.: Matola"
                      className="form-input"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                      Bairro
                    </label>

                    <input
                      value={dados.pessoal.bairro}
                      onChange={(e) =>
                        atualizarPessoal("bairro", e.target.value)
                      }
                      placeholder="O seu bairro"
                      className="form-input"
                    />
                  </div>
                </div>
              </div>

              <div className="border-t border-slate-100 pt-7">
                <h3 className="mb-3 font-bold text-slate-900">
                  Preferência de contacto
                </h3>

                <div className="grid gap-3 sm:grid-cols-3">
                  {(
                    [
                      "WhatsApp",
                      "Chamada telefónica",
                      "Email",
                    ] as PreferenciaContacto[]
                  ).map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() =>
                        atualizarPessoal("contactoPreferido", item)
                      }
                      className={`rounded-xl border p-3 text-sm transition ${
                        dados.pessoal.contactoPreferido === item
                          ? "border-blue-600 bg-blue-50 font-semibold text-blue-700"
                          : "border-slate-200 text-slate-600"
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              {/* Resumo */}

              <div className="rounded-2xl bg-slate-50 p-5">
                <h3 className="mb-4 flex items-center gap-2 font-bold text-slate-900">
                  <BookOpen size={18} />
                  Resumo da inscrição
                </h3>

                <div className="space-y-3 text-sm">
                  <div className="flex justify-between gap-3">
                    <span className="text-slate-500">Estudante</span>
                    <strong>
                      {dados.academico.estudante ? "Sim" : "Não"}
                    </strong>
                  </div>

                  {dados.academico.estudante && (
                    <>
                      <div className="flex justify-between gap-3">
                        <span className="text-slate-500">Escola</span>
                        <strong className="text-right">
                          {dados.academico.escola}
                        </strong>
                      </div>

                      <div className="flex justify-between gap-3">
                        <span className="text-slate-500">Classe</span>
                        <strong>{dados.academico.classe}</strong>
                      </div>
                    </>
                  )}

                  <div className="border-t border-slate-200 pt-3">
                    <p className="mb-2 text-slate-500">
                      Disciplinas selecionadas
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {dados.academico.disciplinas.map((item) => (
                        <span
                          key={item}
                          className="rounded-lg bg-blue-100 px-2.5 py-1 text-xs font-medium text-blue-700"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Consentimento */}

              <label className="flex cursor-pointer items-start gap-3 text-sm leading-6 text-slate-600">
                <input
                  type="checkbox"
                  checked={dados.consentimento}
                  onChange={(e) =>
                    setDados((prev) => ({
                      ...prev,
                      consentimento: e.target.checked,
                    }))
                  }
                  className="mt-1 h-4 w-4 accent-blue-700"
                />

                <span>
                  Autorizo o tratamento dos meus dados pessoais
                  para efeitos de inscrição e contacto.
                </span>
              </label>
            </div>
          )}

          {/* Erros */}

          {erro && (
            <div className="mt-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
              {erro}
            </div>
          )}

          {/* Botões */}

          <div className="mt-8 flex flex-col-reverse gap-3 border-t border-slate-100 pt-6 sm:flex-row sm:justify-between">

            {etapa === 2 ? (
              <button
                type="button"
                onClick={() => {
                  setErro("");
                  setEtapa(1);
                }}
                disabled={loading}
                className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-6 py-3 font-semibold text-slate-700 hover:bg-slate-50"
              >
                <ArrowLeft size={18} />
                Voltar
              </button>
            ) : (
              <div />
            )}

            {etapa === 1 ? (
              <button
                type="button"
                onClick={() => {
                  if (validarPrimeiraEtapa()) {
                    setEtapa(2);
                  }
                }}
                className="flex items-center justify-center gap-2 rounded-xl bg-blue-700 px-7 py-3 font-semibold text-white shadow-lg shadow-blue-100 transition hover:bg-blue-800"
              >
                Continuar
                <ArrowRight size={18} />
              </button>
            ) : (
              <button
                type="button"
                onClick={submeterInscricao}
                disabled={loading}
                className="flex items-center justify-center gap-2 rounded-xl bg-blue-700 px-7 py-3 font-semibold text-white shadow-lg shadow-blue-100 transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <Loader2 className="animate-spin" size={18} />
                    A submeter...
                  </>
                ) : (
                  <>
                    Concluir inscrição
                    <CheckCircle2 size={18} />
                  </>
                )}
              </button>
            )}
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-slate-400">
          Os seus dados são tratados para efeitos de inscrição.
        </p>
      </div>
    </main>
  );
}
