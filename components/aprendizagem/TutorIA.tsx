
// "use client";

// import {
//   useEffect,
//   useRef,
//   useState,
//   type FormEvent,
//   type ChangeEvent,
// } from "react";

// import {
//   Bot,
//   Camera,
//   CheckCircle2,
//   ChevronRight,
//   ImagePlus,
//   Loader2,
//   MessageCircle,
//   Send,
//   Sparkles,
//   Trash2,
//   User,
//   X,
// } from "lucide-react";

// type ModoTutor =
//   | "explicacao"
//   | "pergunta"
//   | "pista"
//   | "correcao"
//   | "conclusao";

// type PapelMensagem = "user" | "assistant";

// type HistoricoItem = {
//   role: PapelMensagem;
//   content: string;
// };

// type RespostaTutor = {
//   titulo: string;
//   mensagem: string;
//   modo: ModoTutor;
//   pergunta: string | null;
//   opcoes: string[];
// };

// type Mensagem = {
//   id: string;
//   role: PapelMensagem;
//   content: string;
//   resposta?: RespostaTutor;
// };

// type TutorIAProps = {
//   disciplina: string;
//   classe: string;
//   tema: string;
//   exercicio?: string;
// };

// const MAX_IMAGE_SIZE = 5 * 1024 * 1024;

// const TIPOS_IMAGEM = [
//   "image/jpeg",
//   "image/png",
//   "image/webp",
// ];

// function validarResposta(data: unknown): data is RespostaTutor {
//   if (typeof data !== "object" || data === null) {
//     return false;
//   }

//   const resposta = data as Record<string, unknown>;

//   const modos: ModoTutor[] = [
//     "explicacao",
//     "pergunta",
//     "pista",
//     "correcao",
//     "conclusao",
//   ];

//   return (
//     typeof resposta.titulo === "string" &&
//     typeof resposta.mensagem === "string" &&
//     typeof resposta.modo === "string" &&
//     modos.includes(resposta.modo as ModoTutor) &&
//     (typeof resposta.pergunta === "string" ||
//       resposta.pergunta === null) &&
//     Array.isArray(resposta.opcoes) &&
//     resposta.opcoes.every(
//       (opcao: unknown) => typeof opcao === "string",
//     )
//   );
// }

// function gerarId(): string {
//   return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
// }

// export default function TutorIA({
//   disciplina,
//   classe,
//   tema,
//   exercicio,
// }: TutorIAProps) {
//   const [mensagens, setMensagens] = useState<Mensagem[]>([]);
//   const [historico, setHistorico] = useState<HistoricoItem[]>([]);

//   const [texto, setTexto] = useState("");
//   const [imagem, setImagem] = useState<File | null>(null);
//   const [imagemPreview, setImagemPreview] = useState<string | null>(
//     null,
//   );

//   const [carregando, setCarregando] = useState(false);
//   const [erro, setErro] = useState<string | null>(null);
//   const [iniciado, setIniciado] = useState(false);

//   const inputImagemRef = useRef<HTMLInputElement>(null);
//   const mensagensRef = useRef<HTMLDivElement>(null);

//   // Criar e libertar o URL de pré-visualização da imagem.
//   useEffect(() => {
//     if (!imagem) {
//       setImagemPreview(null);
//       return;
//     }

//     const url = URL.createObjectURL(imagem);
//     setImagemPreview(url);

//     return () => {
//       URL.revokeObjectURL(url);
//     };
//   }, [imagem]);

//   // Manter a conversa posicionada na mensagem mais recente.
//   useEffect(() => {
//     const elemento = mensagensRef.current;

//     if (elemento) {
//       elemento.scrollTo({
//         top: elemento.scrollHeight,
//         behavior: "smooth",
//       });
//     }
//   }, [mensagens, carregando]);

//   function adicionarImagem(event: ChangeEvent<HTMLInputElement>) {
//     const ficheiro = event.target.files?.[0];

//     if (!ficheiro) return;

//     setErro(null);

//     if (!TIPOS_IMAGEM.includes(ficheiro.type)) {
//       setErro("Formato não suportado. Envia JPG, PNG ou WEBP.");
//       event.target.value = "";
//       return;
//     }

//     if (ficheiro.size > MAX_IMAGE_SIZE) {
//       setErro("A imagem não pode ultrapassar 5 MB.");
//       event.target.value = "";
//       return;
//     }

//     setImagem(ficheiro);
//   }

//   function removerImagem() {
//     setImagem(null);

//     if (inputImagemRef.current) {
//       inputImagemRef.current.value = "";
//     }
//   }

//   async function enviarMensagem(
//     event?: FormEvent<HTMLFormElement>,
//     mensagemAlternativa?: string,
//   ) {
//     event?.preventDefault();

//     const mensagemAtual = (
//       mensagemAlternativa ?? texto
//     ).trim();

//     if ((!mensagemAtual && !imagem) || carregando) {
//       return;
//     }

//     setErro(null);

//     const imagemAtual = imagem;

//     const novaMensagem: Mensagem = {
//       id: gerarId(),
//       role: "user",
//       content: mensagemAtual || "Enviei uma fotografia do exercício.",
//     };

//     setMensagens((anteriores) => [
//       ...anteriores,
//       novaMensagem,
//     ]);

//     setTexto("");
//     setImagem(null);

//     if (inputImagemRef.current) {
//       inputImagemRef.current.value = "";
//     }

//     setCarregando(true);
//     setIniciado(true);

//     try {
//       const formData = new FormData();

//       formData.append("disciplina", disciplina);
//       formData.append("classe", classe);
//       formData.append("tema", tema);
//       formData.append("exercicio", exercicio ?? "");
//       formData.append("mensagem", mensagemAtual);

//       formData.append(
//         "historico",
//         JSON.stringify(historico),
//       );

//       if (imagemAtual) {
//         formData.append("imagem", imagemAtual);
//       }

//       const response = await fetch("/api/tutor", {
//         method: "POST",
//         body: formData,
//       });

//       const data: unknown = await response.json();

//       if (!response.ok) {
//         const mensagemErro =
//           typeof data === "object" &&
//           data !== null &&
//           "error" in data &&
//           typeof data.error === "string"
//             ? data.error
//             : "Não foi possível obter uma resposta do tutor.";

//         throw new Error(mensagemErro);
//       }

//       if (!validarResposta(data)) {
//         throw new Error(
//           "O tutor devolveu uma resposta num formato inválido.",
//         );
//       }

//       const resposta = data;

//       const novaResposta: Mensagem = {
//         id: gerarId(),
//         role: "assistant",
//         content: resposta.mensagem,
//         resposta,
//       };

//       setMensagens((anteriores) => [
//         ...anteriores,
//         novaResposta,
//       ]);

//       // Actualizar o histórico apenas depois de receber
//       // uma resposta válida do servidor.
//       setHistorico((anterior) => [
//         ...anterior,
//         {
//           role: "user",
//           content: mensagemAtual ||
//             "O estudante enviou uma fotografia do exercício.",
//         },
//         {
//           role: "assistant",
//           content: resposta.mensagem,
//         },
//       ]);
//     } catch (error: unknown) {
//       const mensagemErro =
//         error instanceof Error
//           ? error.message
//           : "Ocorreu um erro inesperado.";

//       setErro(mensagemErro);
//     } finally {
//       setCarregando(false);
//     }
//   }

//   function iniciarTutor() {
//     setIniciado(true);

//     const mensagemInicial = exercicio
//       ? `Quero aprender a resolver este exercício: ${exercicio}`
//       : `Quero aprender sobre ${tema}. Começa por me explicar os conceitos fundamentais.`;

//     void enviarMensagem(undefined, mensagemInicial);
//   }

//   function selecionarOpcao(opcao: string) {
//     void enviarMensagem(undefined, opcao);
//   }

//   function novaConversa() {
//     setMensagens([]);
//     setHistorico([]);
//     setTexto("");
//     setImagem(null);
//     setErro(null);
//     setIniciado(false);
//   }

//   function obterIconeModo(modo?: ModoTutor) {
//     switch (modo) {
//       case "pergunta":
//         return <MessageCircle size={15} />;

//       case "pista":
//         return <Sparkles size={15} />;

//       case "correcao":
//         return <CheckCircle2 size={15} />;

//       case "conclusao":
//         return <CheckCircle2 size={15} />;

//       default:
//         return <Bot size={15} />;
//     }
//   }

//   return (
//     <section className="w-full overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">

//       {/* Cabeçalho */}
//       <div className="flex items-center justify-between gap-4 border-b border-slate-100 bg-slate-50/80 px-5 py-4 sm:px-6">

//         <div className="flex items-center gap-3">
//           <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-sm">
//             <Bot size={24} />
//           </div>

//           <div>
//             <h2 className="font-semibold text-slate-900">
//               Tutor IA
//             </h2>

//             <p className="text-xs text-slate-500">
//               {disciplina} · {classe} · {tema}
//             </p>
//           </div>
//         </div>

//         <div className="flex items-center gap-2">
//           <span className="hidden items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-medium text-emerald-700 sm:flex">
//             <span className="h-2 w-2 rounded-full bg-emerald-500" />
//             Tutor disponível
//           </span>

//           {iniciado && (
//             <button
//               type="button"
//               onClick={novaConversa}
//               title="Começar nova conversa"
//               className="rounded-xl p-2 text-slate-500 transition hover:bg-slate-200 hover:text-slate-900"
//             >
//               <Trash2 size={17} />
//             </button>
//           )}
//         </div>
//       </div>

//       {/* Área de conversa */}
//       <div
//         ref={mensagensRef}
//         className="h-[480px] space-y-6 overflow-y-auto bg-white p-4 sm:p-6"
//       >

//         {!iniciado && (
//           <div className="flex min-h-full flex-col items-center justify-center py-10 text-center">

//             <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-3xl bg-blue-50 text-blue-600">
//               <Sparkles size={36} />
//             </div>

//             <h3 className="mb-2 text-xl font-semibold text-slate-900">
//               Vamos aprender juntos?
//             </h3>

//             <p className="mb-7 max-w-md text-sm leading-6 text-slate-500">
//               Não estou aqui apenas para te dar respostas.
//               Vou ajudar-te a compreender cada conceito,
//               resolver exercícios e desenvolver o teu raciocínio.
//             </p>

//             {exercicio && (
//               <div className="mb-6 w-full max-w-lg rounded-2xl border border-blue-100 bg-blue-50/60 p-4 text-left">
//                 <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-blue-700">
//                   Exercício proposto
//                 </p>

//                 <p className="text-sm leading-6 text-slate-700">
//                   {exercicio}
//                 </p>
//               </div>
//             )}

//             <button
//               type="button"
//               onClick={iniciarTutor}
//               disabled={carregando}
//               className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:opacity-50"
//             >
//               Começar a aprender
//               <ChevronRight size={18} />
//             </button>

//             <p className="mt-4 text-xs text-slate-400">
//               Podes também enviar uma fotografia do teu exercício.
//             </p>
//           </div>
//         )}

//         {mensagens.map((mensagem) => {
//           const isUser = mensagem.role === "user";

//           return (
//             <div
//               key={mensagem.id}
//               className={`flex gap-3 ${
//                 isUser ? "flex-row-reverse" : "flex-row"
//               }`}
//             >

//               {/* Avatar */}
//               <div
//                 className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
//                   isUser
//                     ? "bg-slate-100 text-slate-600"
//                     : "bg-blue-600 text-white"
//                 }`}
//               >
//                 {isUser ? (
//                   <User size={18} />
//                 ) : (
//                   <Bot size={19} />
//                 )}
//               </div>

//               {/* Mensagem */}
//               <div
//                 className={`max-w-[85%] sm:max-w-[80%] ${
//                   isUser ? "text-right" : "text-left"
//                 }`}
//               >
//                 <div
//                   className={`mb-1 text-xs font-medium ${
//                     isUser ? "text-slate-500" : "text-blue-700"
//                   }`}
//                 >
//                   {isUser ? "Tu" : "Tutor IA"}
//                 </div>

//                 <div
//                   className={`rounded-2xl px-4 py-3 text-sm leading-7 ${
//                     isUser
//                       ? "rounded-tr-sm bg-blue-600 text-white"
//                       : "rounded-tl-sm border border-slate-100 bg-slate-50 text-slate-700"
//                   }`}
//                 >
//                   {mensagem.resposta && (
//                     <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-blue-700">
//                       {obterIconeModo(mensagem.resposta.modo)}
//                       {mensagem.resposta.titulo}
//                     </div>
//                   )}

//                   <p className="whitespace-pre-wrap">
//                     {mensagem.content}
//                   </p>

//                   {mensagem.resposta?.pergunta && (
//                     <p className="mt-3 font-semibold text-slate-800">
//                       {mensagem.resposta.pergunta}
//                     </p>
//                   )}

//                   {mensagem.resposta?.opcoes &&
//                     mensagem.resposta.opcoes.length > 0 && (
//                       <div className="mt-4 space-y-2">
//                         {mensagem.resposta.opcoes.map(
//                           (opcao, index) => (
//                             <button
//                               key={`${mensagem.id}-${index}`}
//                               type="button"
//                               disabled={carregando}
//                               onClick={() => selecionarOpcao(opcao)}
//                               className="flex w-full items-center gap-3 rounded-xl border border-slate-200 bg-white px-3 py-3 text-left text-sm text-slate-700 transition hover:border-blue-400 hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-50"
//                             >
//                               <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-xs font-semibold text-slate-600">
//                                 {String.fromCharCode(65 + index)}
//                               </span>

//                               {opcao}
//                             </button>
//                           ),
//                         )}
//                       </div>
//                     )}
//                 </div>
//               </div>
//             </div>
//           );
//         })}

//         {/* Indicador de resposta */}
//         {carregando && (
//           <div className="flex items-start gap-3">
//             <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-white">
//               <Bot size={19} />
//             </div>

//             <div className="rounded-2xl rounded-tl-sm bg-slate-50 px-4 py-3">
//               <div className="flex items-center gap-2 text-sm text-slate-500">
//                 <Loader2 size={16} className="animate-spin" />
//                 O tutor está a preparar a explicação...
//               </div>
//             </div>
//           </div>
//         )}

//         <div />
//       </div>

//       {/* Erro */}
//       {erro && (
//         <div className="mx-4 mb-3 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700 sm:mx-6">
//           <span className="flex-1">{erro}</span>

//           <button
//             type="button"
//             onClick={() => setErro(null)}
//             aria-label="Fechar erro"
//           >
//             <X size={17} />
//           </button>
//         </div>
//       )}

//       {/* Pré-visualização da imagem */}
//       {imagemPreview && (
//         <div className="mx-4 mb-3 flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3 sm:mx-6">
//           <img
//             src={imagemPreview}
//             alt="Pré-visualização do exercício"
//             className="h-16 w-16 rounded-lg object-cover"
//           />

//           <div className="min-w-0 flex-1">
//             <p className="truncate text-sm font-medium text-slate-700">
//               {imagem?.name}
//             </p>

//             <p className="text-xs text-slate-400">
//               Imagem pronta para enviar
//             </p>
//           </div>

//           <button
//             type="button"
//             onClick={removerImagem}
//             aria-label="Remover imagem"
//             className="rounded-lg p-2 text-slate-500 hover:bg-slate-200"
//           >
//             <X size={18} />
//           </button>
//         </div>
//       )}

//       {/* Formulário */}
//       <form
//         onSubmit={(event) => enviarMensagem(event)}
//         className="border-t border-slate-100 bg-white p-4 sm:p-5"
//       >
//         <div className="flex items-end gap-2 rounded-2xl border border-slate-200 bg-slate-50 p-2 transition focus-within:border-blue-400 focus-within:ring-2 focus-within:ring-blue-100">

//           <input
//             ref={inputImagemRef}
//             type="file"
//             accept="image/jpeg,image/png,image/webp"
//             onChange={adicionarImagem}
//             className="hidden"
//             aria-label="Anexar fotografia"
//           />

//           <button
//             type="button"
//             onClick={() => inputImagemRef.current?.click()}
//             disabled={carregando}
//             title="Enviar fotografia do exercício"
//             className="mb-1 rounded-xl p-2.5 text-slate-500 transition hover:bg-slate-200 hover:text-blue-600 disabled:opacity-50"
//           >
//             <ImagePlus size={21} />
//           </button>

//           <button
//             type="button"
//             onClick={() => inputImagemRef.current?.click()}
//             disabled={carregando}
//             title="Fotografar ou seleccionar imagem"
//             className="mb-1 rounded-xl p-2.5 text-slate-500 transition hover:bg-slate-200 hover:text-blue-600 disabled:opacity-50 sm:hidden"
//           >
//             <Camera size={20} />
//           </button>

//           <textarea
//             value={texto}
//             onChange={(event) => setTexto(event.target.value)}
//             placeholder="Escreve a tua dúvida ou resposta..."
//             rows={1}
//             disabled={carregando}
//             className="max-h-32 min-h-11 flex-1 resize-y bg-transparent px-2 py-3 text-sm text-slate-800 outline-none placeholder:text-slate-400 disabled:opacity-50"
//             onKeyDown={(event) => {
//               if (
//                 event.key === "Enter" &&
//                 !event.shiftKey
//               ) {
//                 event.preventDefault();

//                 if (texto.trim() || imagem) {
//                   void enviarMensagem();
//                 }
//               }
//             }}
//           />

//           <button
//             type="submit"
//             disabled={
//               carregando || (!texto.trim() && !imagem)
//             }
//             aria-label="Enviar mensagem"
//             className="mb-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300"
//           >
//             {carregando ? (
//               <Loader2 size={19} className="animate-spin" />
//             ) : (
//               <Send size={19} />
//             )}
//           </button>
//         </div>

//         <p className="mt-3 text-center text-xs text-slate-400">
//           O Tutor IA ajuda-te a compreender. O objectivo é aprenderes,
//           não apenas copiar respostas.
//         </p>
//       </form>
//     </section>
//   );
// }




"use client";

import {
    useEffect,
    useRef,
    useState,
    type ChangeEvent,
    type FormEvent,
} from "react";

import {
    Bot,
    Camera,
    CheckCircle2,
    ChevronRight,
    ImagePlus,
    Loader2,
    MessageCircle,
    Send,
    Sparkles,
    Trash2,
    User,
    X,
} from "lucide-react";

import ReactMarkdown from "react-markdown";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";

type PapelMensagem = "user" | "assistant";

type EtapaTutor =
    | "identificacao"
    | "dados"
    | "formula"
    | "substituicao"
    | "calculo"
    | "interpretacao"
    | "pratica"
    | "conclusao";

type ModoTutor =
    | "explicacao"
    | "pergunta"
    | "pista"
    | "correcao"
    | "conclusao";

type DadoExercicio = {
    simbolo: string;
    valor: string;
    unidade: string;
};

type VisualTutor = {
    tipo:
    | "velocidade"
    | "forca"
    | "gravidade"
    | "pressao"
    | "energia"
    | "generico";
    descricao: string;
} | null;

type FasePedagogica =
    | "diagnostico"
    | "revisao"
    | "aprendizagem"
    | "resolucao"
    | "verificacao"
    | "consolidacao"
    | "conclusao";

type NivelTutor = "basico" | "intermedio" | "avancado";

type DiagnosticoTutor = {
    nivel: NivelTutor;
    dificuldades: string[];
    conhecimentosDominados: string[];
    necessitaRevisao: boolean;
};

type TipoProximoPasso =
    | "explicar"
    | "perguntar"
    | "dar_pista"
    | "verificar"
    | "avancar";

type ProximoPassoTutor = {
    objetivo: string;
    tipo: TipoProximoPasso;
};

type RespostaTutor = {
    titulo: string;
    mensagem: string;
    modo: ModoTutor;
    etapa: EtapaTutor;

    fasePedagogica: FasePedagogica;
    diagnostico: DiagnosticoTutor;
    proximoPasso: ProximoPassoTutor;

    dados: DadoExercicio[];
    formulaLatex: string | null;
    pergunta: string | null;
    opcoes: string[];
    aguardaResposta: boolean;
    visual: VisualTutor;
};


type Mensagem = {
    id: string;
    role: PapelMensagem;
    content: string;
    resposta?: RespostaTutor;
};

type HistoricoItem = {
    role: PapelMensagem;
    content: string;
};


type EstadoTutor = {
    etapa: EtapaTutor | null;
    dados: DadoExercicio[];
    formulaLatex: string | null;

    fasePedagogica: FasePedagogica | null;
    diagnostico: DiagnosticoTutor;
};


type TutorIAProps = {
    disciplina: string;
    classe: string;
    tema: string;
    exercicio?: string;
};



type MathTextProps = {
    content: string;
    block?: boolean;
};

export function MathText({
    content,
    block = false,
}: MathTextProps) {
    // Normaliza os delimitadores para o remark-math.
    const textoFormatado = content
        .trim()
        .replace(/\\\(/g, "$")
        .replace(/\\\)/g, "$")
        .replace(/\\\[/g, "$$")
        .replace(/\\\]/g, "$$");

    // Verifica se já existem delimitadores matemáticos.
    const jaContemFormula =
        /\$\$[\s\S]*?\$\$|\$[^$\n]+?\$/.test(textoFormatado);

    // Só envolve a expressão se ainda não estiver formatada.
    const conteudo =
        block && !jaContemFormula
            ? `$$\n${textoFormatado}\n$$`
            : textoFormatado;

    return (
        <div className="math-content min-w-0 max-w-full overflow-x-auto">
            <ReactMarkdown
                remarkPlugins={[remarkMath]}
                rehypePlugins={[rehypeKatex]}
                components={{
                    p: ({ children }) => (
                        <p className="mb-2 last:mb-0 leading-7">
                            {children}
                        </p>
                    ),
                }}
            >
                {conteudo}
            </ReactMarkdown>
        </div>
    );
}


// type MathTextProps = {
//     content: string;
//     block?: boolean;
// };

// // function MathText({ content, block = false }: MathTextProps) {
// export function MathText({ content, block = false }: MathTextProps) {
//     // Converte delimitadores LaTeX para os delimitadores
//     // reconhecidos pelo remark-math.
//     const textoFormatado = content
//         .replace(/\\\(/g, "$")
//         .replace(/\\\)/g, "$")
//         .replace(/\\\[/g, "$$")
//         .replace(/\\\]/g, "$$");

//     const conteudo = block
//         ? `$$\n${textoFormatado}\n$$`
//         : textoFormatado;

//     return (
//         <div className="math-content min-w-0 overflow-x-auto">
//             <ReactMarkdown
//                 remarkPlugins={[remarkMath]}
//                 rehypePlugins={[rehypeKatex]}
//                 components={{
//                     p: ({ children }) => (
//                         <p className="mb-2 last:mb-0 leading-7">
//                             {children}
//                         </p>
//                     ),
//                 }}
//             >
//                 {conteudo}
//             </ReactMarkdown>
//         </div>
//     );
// }


const MAX_IMAGE_SIZE = 5 * 1024 * 1024;

const TIPOS_IMAGEM = [
    "image/jpeg",
    "image/png",
    "image/webp",
];

const ETAPAS: { id: EtapaTutor; titulo: string }[] = [
    { id: "identificacao", titulo: "Enunciado" },
    { id: "dados", titulo: "Dados" },
    { id: "formula", titulo: "Fórmula" },
    { id: "substituicao", titulo: "Substituição" },
    { id: "calculo", titulo: "Cálculo" },
    { id: "interpretacao", titulo: "Resultado" },
    { id: "pratica", titulo: "Prática" },
    { id: "conclusao", titulo: "Conclusão" },
];

function validarResposta(data: unknown): data is RespostaTutor {
    if (typeof data !== "object" || data === null) return false;

    const resposta = data as Record<string, unknown>;

    const fases: FasePedagogica[] = [
        "diagnostico",
        "revisao",
        "aprendizagem",
        "resolucao",
        "verificacao",
        "consolidacao",
        "conclusao",
    ];

    const niveis: NivelTutor[] = [
        "basico",
        "intermedio",
        "avancado",
    ];

    const tiposProximoPasso: TipoProximoPasso[] = [
        "explicar",
        "perguntar",
        "dar_pista",
        "verificar",
        "avancar",
    ];

    const diagnostico = resposta.diagnostico as
        | Record<string, unknown>
        | undefined;

    const proximoPasso = resposta.proximoPasso as
        | Record<string, unknown>
        | undefined;

    const diagnosticoValido =
        typeof diagnostico === "object" &&
        diagnostico !== null &&
        typeof diagnostico.nivel === "string" &&
        niveis.includes(diagnostico.nivel as NivelTutor) &&
        Array.isArray(diagnostico.dificuldades) &&
        diagnostico.dificuldades.every(
            (item: unknown) => typeof item === "string",
        ) &&
        Array.isArray(diagnostico.conhecimentosDominados) &&
        diagnostico.conhecimentosDominados.every(
            (item: unknown) => typeof item === "string",
        ) &&
        typeof diagnostico.necessitaRevisao === "boolean";

    const proximoPassoValido =
        typeof proximoPasso === "object" &&
        proximoPasso !== null &&
        typeof proximoPasso.objetivo === "string" &&
        typeof proximoPasso.tipo === "string" &&
        tiposProximoPasso.includes(
            proximoPasso.tipo as TipoProximoPasso,
        );

    const modos: ModoTutor[] = [
        "explicacao",
        "pergunta",
        "pista",
        "correcao",
        "conclusao",
    ];

    const etapas: EtapaTutor[] = ETAPAS.map((item) => item.id);

    const dadosValidos =
        Array.isArray(resposta.dados) &&
        resposta.dados.every((item: unknown) => {
            if (typeof item !== "object" || item === null) return false;

            const dado = item as Record<string, unknown>;

            return (
                typeof dado.simbolo === "string" &&
                typeof dado.valor === "string" &&
                typeof dado.unidade === "string"
            );
        });

    const visualValido =
        resposta.visual === null ||
        (typeof resposta.visual === "object" &&
            resposta.visual !== null &&
            typeof (resposta.visual as Record<string, unknown>).tipo === "string" &&
            typeof (resposta.visual as Record<string, unknown>).descricao === "string");

    return (
        typeof resposta.titulo === "string" &&
        typeof resposta.mensagem === "string" &&
        typeof resposta.modo === "string" &&
        modos.includes(resposta.modo as ModoTutor) &&
        typeof resposta.etapa === "string" &&
        etapas.includes(resposta.etapa as EtapaTutor) &&
        typeof resposta.fasePedagogica === "string" &&
        fases.includes(resposta.fasePedagogica as FasePedagogica) &&
        diagnosticoValido &&
        proximoPassoValido &&
        dadosValidos &&
        (typeof resposta.formulaLatex === "string" ||
            resposta.formulaLatex === null) &&
        (typeof resposta.pergunta === "string" ||
            resposta.pergunta === null) &&
        Array.isArray(resposta.opcoes) &&
        resposta.opcoes.every((item: unknown) => typeof item === "string") &&
        typeof resposta.aguardaResposta === "boolean" &&
        visualValido
    );
}

function gerarId(): string {
    return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

function obterTituloEtapa(etapa: EtapaTutor): string {
    return ETAPAS.find((item) => item.id === etapa)?.titulo ?? "Aprendizagem";
}


function obterTituloFase(fase: FasePedagogica): string {
    const titulos: Record<FasePedagogica, string> = {
        diagnostico: "A avaliar conhecimentos",
        revisao: "A rever conhecimentos",
        aprendizagem: "A aprender um conceito",
        resolucao: "A resolver o exercício",
        verificacao: "A verificar compreensão",
        consolidacao: "A consolidar aprendizagem",
        conclusao: "Aprendizagem concluída",
    };

    return titulos[fase];
}

export default function TutorIA({
    disciplina,
    classe,
    tema,
    exercicio,
}: TutorIAProps) {
    const [mensagens, setMensagens] = useState<Mensagem[]>([]);
    const [historico, setHistorico] = useState<HistoricoItem[]>([]);
    const ultimaRespostaRef = useRef<HTMLDivElement>(null);

    const [texto, setTexto] = useState("");
    const [imagem, setImagem] = useState<File | null>(null);
    const [imagemPreview, setImagemPreview] = useState<string | null>(null);

    const [carregando, setCarregando] = useState(false);
    const [erro, setErro] = useState<string | null>(null);
    const [iniciado, setIniciado] = useState(false);


    const [estadoTutor, setEstadoTutor] = useState<EstadoTutor>({
        etapa: null,
        dados: [],
        formulaLatex: null,
        fasePedagogica: null,
        diagnostico: {
            nivel: "intermedio",
            dificuldades: [],
            conhecimentosDominados: [],
            necessitaRevisao: false,
        },
    });


    const inputImagemRef = useRef<HTMLInputElement>(null);
    const mensagensRef = useRef<HTMLDivElement>(null);

    const ultimaResposta = [...mensagens]
        .reverse()
        .find((mensagem) => mensagem.role === "assistant")
        ?.resposta;

    const etapaActual = estadoTutor.etapa;
    const indiceEtapa = etapaActual
        ? ETAPAS.findIndex((item) => item.id === etapaActual)
        : -1;

    const progresso =
        indiceEtapa >= 0
            ? ((indiceEtapa + 1) / ETAPAS.length) * 100
            : 0;

    useEffect(() => {
        if (!imagem) {
            setImagemPreview(null);
            return;
        }

        const url = URL.createObjectURL(imagem);
        setImagemPreview(url);

        return () => URL.revokeObjectURL(url);
    }, [imagem]);

    useEffect(() => {
        if (!carregando && mensagens.length > 0) {
            const ultimaMensagem = mensagens[mensagens.length - 1];

            if (ultimaMensagem.role === "assistant") {
                requestAnimationFrame(() => {
                    ultimaRespostaRef.current?.scrollIntoView({
                        behavior: "smooth",
                        block: "start",
                    });
                });
            }
        }
    }, [mensagens, carregando]);

    // useEffect(() => {
    //     const elemento = mensagensRef.current;

    //     if (elemento) {
    //         elemento.scrollTo({
    //             top: elemento.scrollHeight,
    //             behavior: "smooth",
    //         });
    //     }
    // }, [mensagens, carregando]);

    function adicionarImagem(event: ChangeEvent<HTMLInputElement>) {
        const ficheiro = event.target.files?.[0];

        if (!ficheiro) return;

        setErro(null);

        if (!TIPOS_IMAGEM.includes(ficheiro.type)) {
            setErro("Formato não suportado. Envia JPG, PNG ou WEBP.");
            event.target.value = "";
            return;
        }

        if (ficheiro.size > MAX_IMAGE_SIZE) {
            setErro("A imagem não pode ultrapassar 5 MB.");
            event.target.value = "";
            return;
        }

        setImagem(ficheiro);
    }

    function removerImagem() {
        setImagem(null);

        if (inputImagemRef.current) {
            inputImagemRef.current.value = "";
        }
    }

    async function enviarMensagem(
        event?: FormEvent<HTMLFormElement>,
        mensagemAlternativa?: string,
    ) {
        event?.preventDefault();

        const mensagemAtual = (mensagemAlternativa ?? texto).trim();

        if ((!mensagemAtual && !imagem) || carregando) return;

        setErro(null);

        const imagemAtual = imagem;

        const textoEnviado =
            mensagemAtual || "Enviei uma fotografia do exercício.";

        const novaMensagem: Mensagem = {
            id: gerarId(),
            role: "user",
            content: textoEnviado,
        };

        setMensagens((anteriores) => [...anteriores, novaMensagem]);
        setTexto("");
        setImagem(null);

        if (inputImagemRef.current) {
            inputImagemRef.current.value = "";
        }

        setCarregando(true);
        setIniciado(true);

        try {
            const formData = new FormData();

            formData.append("disciplina", disciplina);
            formData.append("classe", classe);
            formData.append("tema", tema);
            formData.append("exercicio", exercicio ?? "");
            formData.append("mensagem", mensagemAtual);

            formData.append("historico", JSON.stringify(historico));
            formData.append("estadoTutor", JSON.stringify(estadoTutor));

            if (imagemAtual) {
                formData.append("imagem", imagemAtual);
            }

            const response = await fetch("/api/tutor", {
                method: "POST",
                body: formData,
            });

            const data: unknown = await response.json();

            if (!response.ok) {
                const mensagemErro =
                    typeof data === "object" &&
                        data !== null &&
                        "error" in data &&
                        typeof data.error === "string"
                        ? data.error
                        : "Não foi possível obter uma resposta do tutor.";

                throw new Error(mensagemErro);
            }

            if (!validarResposta(data)) {
                throw new Error(
                    "O tutor devolveu uma resposta num formato inválido.",
                );
            }

            const resposta = data;

            const novaResposta: Mensagem = {
                id: gerarId(),
                role: "assistant",
                content: resposta.mensagem,
                resposta,
            };

            setMensagens((anteriores) => [...anteriores, novaResposta]);


            setEstadoTutor({
                etapa: resposta.etapa,
                dados: resposta.dados,
                formulaLatex: resposta.formulaLatex,
                fasePedagogica: resposta.fasePedagogica,
                diagnostico: resposta.diagnostico,
            });


            setHistorico((anterior) =>
                [
                    ...anterior,
                    {
                        role: "user" as const,
                        content: textoEnviado,
                    },
                    {
                        role: "assistant" as const,
                        content: JSON.stringify(resposta),
                    },
                ].slice(-12),
            );
        } catch (error: unknown) {
            const mensagemErro =
                error instanceof Error
                    ? error.message
                    : "Ocorreu um erro inesperado.";

            setErro(mensagemErro);
        } finally {
            setCarregando(false);
        }
    }

    function iniciarTutor() {
        const mensagemInicial = exercicio
            ? `Quero aprender a resolver este exercício: ${exercicio}`
            : `Quero aprender sobre ${tema}. Começa por me explicar os conceitos fundamentais.`;

        void enviarMensagem(undefined, mensagemInicial);
    }

    function selecionarOpcao(opcao: string) {
        void enviarMensagem(undefined, opcao);
    }

    function pedirPista() {
        void enviarMensagem(undefined, "Preciso de uma pista para continuar.");
    }

    function pedirExplicacao() {
        void enviarMensagem(
            undefined,
            "Não compreendi bem. Podes explicar de outra maneira, com um exemplo simples?",
        );
    }

    function novaConversa() {
        setMensagens([]);
        setHistorico([]);
        setTexto("");
        setImagem(null);
        setErro(null);
        setIniciado(false);

        setEstadoTutor({
            etapa: null,
            dados: [],
            formulaLatex: null,
            fasePedagogica: null,
            diagnostico: {
                nivel: "intermedio",
                dificuldades: [],
                conhecimentosDominados: [],
                necessitaRevisao: false,
            },
        });

        if (inputImagemRef.current) {
            inputImagemRef.current.value = "";
        }
    }

    // function novaConversa() {
    //     setMensagens([]);
    //     setHistorico([]);
    //     setTexto("");
    //     setImagem(null);
    //     setErro(null);
    //     setIniciado(false);

    //     setEstadoTutor({
    //         etapa: null,
    //         dados: [],
    //         formulaLatex: null,
    //     });

    //     if (inputImagemRef.current) {
    //         inputImagemRef.current.value = "";
    //     }
    // }

    function obterIconeModo(modo: ModoTutor) {
        switch (modo) {
            case "pergunta":
                return <MessageCircle size={15} />;

            case "pista":
                return <Sparkles size={15} />;

            case "correcao":
                return <CheckCircle2 size={15} />;

            case "conclusao":
                return <CheckCircle2 size={15} />;

            default:
                return <Bot size={15} />;
        }
    }

    return (
        <section className="w-full overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
            {/* Cabeçalho */}
            <div className="flex items-center justify-between gap-4 border-b border-slate-100 bg-slate-50/80 px-5 py-4 sm:px-6">
                <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-sm">
                        <Bot size={24} />
                    </div>

                    <div>
                        <h2 className="font-semibold text-slate-900">Tutor IA</h2>

                        <p className="text-xs text-slate-500">
                            {disciplina} · {classe} · {tema}
                        </p>
                    </div>
                </div>

                <div className="flex items-center gap-2">
                    <span className="hidden items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-medium text-emerald-700 sm:flex">
                        <span className="h-2 w-2 rounded-full bg-emerald-500" />
                        Tutor disponível
                    </span>

                    {iniciado && (
                        <button
                            type="button"
                            onClick={novaConversa}
                            disabled={carregando}
                            title="Começar nova conversa"
                            className="rounded-xl p-2 text-slate-500 transition hover:bg-slate-200 hover:text-slate-900 disabled:opacity-50"
                        >
                            <Trash2 size={17} />
                        </button>
                    )}
                </div>
            </div>

            {/* Progresso pedagógico */}
            {iniciado && (
                <div className="border-b border-slate-100 px-5 py-4 sm:px-6">
                    <div className="mb-2 flex items-center justify-between gap-3">
                        <span className="text-xs font-semibold text-slate-700">
                            {etapaActual
                                ? `Etapa actual: ${obterTituloEtapa(etapaActual)}`
                                : "A preparar a aprendizagem"}
                        </span>

                        <span className="text-xs text-slate-400">
                            {indiceEtapa >= 0
                                ? `${indiceEtapa + 1} de ${ETAPAS.length}`
                                : "A iniciar"}
                        </span>
                    </div>

                    <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                        <div
                            className="h-full rounded-full bg-blue-600 transition-all duration-500"
                            style={{ width: `${progresso}%` }}
                        />
                    </div>

                    <div className="mt-3 hidden grid-cols-4 gap-2 sm:grid">
                        {ETAPAS.map((etapa, index) => {
                            const concluida = indiceEtapa > index;
                            const actual = indiceEtapa === index;

                            return (
                                <div
                                    key={etapa.id}
                                    className={`flex items-center gap-1.5 text-[10px] ${actual
                                        ? "font-semibold text-blue-700"
                                        : concluida
                                            ? "text-emerald-600"
                                            : "text-slate-400"
                                        }`}
                                >
                                    {concluida ? (
                                        <CheckCircle2 size={13} />
                                    ) : (
                                        <span
                                            className={`flex h-4 w-4 items-center justify-center rounded-full border text-[9px] ${actual
                                                ? "border-blue-600 bg-blue-50"
                                                : "border-slate-300"
                                                }`}
                                        >
                                            {index + 1}
                                        </span>
                                    )}

                                    {etapa.titulo}
                                </div>
                            );
                        })}
                    </div>
                </div>
            )}

            {/* Conversa */}
            <div
                ref={mensagensRef}
                className="h-[480px] space-y-6 overflow-y-auto bg-white p-4 sm:p-6"
            >
                {!iniciado && (
                    <div className="flex min-h-full flex-col items-center justify-center py-10 text-center">
                        <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-3xl bg-blue-50 text-blue-600">
                            <Sparkles size={36} />
                        </div>

                        <h3 className="mb-2 text-xl font-semibold text-slate-900">
                            Vamos aprender juntos?
                        </h3>

                        <p className="mb-7 max-w-md text-sm leading-6 text-slate-500">
                            Não estou aqui apenas para te dar respostas. Vou ajudar-te a
                            compreender cada conceito e resolver exercícios passo a passo.
                        </p>

                        {/* {exercicio && (
                            <div className="mb-6 w-full max-w-lg rounded-2xl border border-blue-100 bg-blue-50/60 p-4 text-left">
                                <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-blue-700">
                                    Exercício proposto
                                </p>

                                <p className="text-sm leading-6 text-slate-700">
                                    {exercicio}
                                </p>
                            </div>
                        )} */}

                        {exercicio && (
                            <div className="mb-6 w-full max-w-lg rounded-2xl border border-blue-100 bg-blue-50/60 p-4 text-left">
                                <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-blue-700">
                                    Exercício proposto
                                </p>

                                <div className="text-sm leading-6 text-slate-700">
                                    <MathText content={exercicio} />
                                </div>
                            </div>
                        )}

                        <button
                            type="button"
                            onClick={iniciarTutor}
                            disabled={carregando}
                            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:opacity-50"
                        >
                            Começar a aprender
                            <ChevronRight size={18} />
                        </button>

                        <p className="mt-4 text-xs text-slate-400">
                            Também podes enviar uma fotografia do teu exercício.
                        </p>
                    </div>
                )}

                {mensagens.map((mensagem) => {
                    const isUser = mensagem.role === "user";
                    const resposta = mensagem.resposta;

                    return (
                        <div
                            // key={mensagem.id}
                            key={mensagem.id}
                            ref={
                                mensagem.role === "assistant" &&
                                    mensagem.id === mensagens[mensagens.length - 1]?.id
                                    ? ultimaRespostaRef
                                    : undefined
                            }
                            className={`flex gap-3 ${isUser ? "flex-row-reverse" : "flex-row"
                                }`}
                        >
                            <div
                                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${isUser
                                    ? "bg-slate-100 text-slate-600"
                                    : "bg-blue-600 text-white"
                                    }`}
                            >
                                {isUser ? <User size={18} /> : <Bot size={19} />}
                            </div>

                            <div
                                className={`max-w-[85%] sm:max-w-[80%] ${isUser ? "text-right" : "text-left"
                                    }`}
                            >
                                <div
                                    className={`mb-1 text-xs font-medium ${isUser ? "text-slate-500" : "text-blue-700"
                                        }`}
                                >
                                    {isUser ? "Tu" : "Tutor IA"}
                                </div>

                                <div
                                    className={`rounded-2xl px-4 py-3 text-sm leading-7 ${isUser
                                        ? "rounded-tr-sm bg-blue-600 text-white"
                                        : "rounded-tl-sm border border-slate-100 bg-slate-50 text-slate-700"
                                        }`}
                                >
                                    {resposta && (
                                        <div className="mb-3 flex flex-wrap items-center gap-2">
                                            <span className="flex items-center gap-1.5 text-xs font-semibold text-blue-700">
                                                {obterIconeModo(resposta.modo)}
                                                {resposta.titulo}
                                            </span>
                                            <span className="rounded-full bg-violet-50 px-2 py-0.5 text-[10px] font-medium text-violet-700">
                                                {obterTituloFase(resposta.fasePedagogica)}
                                            </span>

                                            <span className="rounded-full bg-blue-100 px-2 py-0.5 text-[10px] font-medium text-blue-700">
                                                {obterTituloEtapa(resposta.etapa)}
                                            </span>
                                        </div>
                                    )}

                                    {/* <p className="whitespace-pre-wrap">{mensagem.content}</p>
                   */}
                                    <MathText content={mensagem.content} />

                                    {/* Dados identificados */}
                                    {resposta && resposta.dados.length > 0 && (
                                        <div className="mt-4 overflow-hidden rounded-xl border border-slate-200 bg-white">
                                            <div className="border-b border-slate-100 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-600">
                                                Dados do exercício
                                            </div>

                                            <div className="divide-y divide-slate-100">
                                                {resposta.dados.map((dado, index) => (
                                                    <div
                                                        key={`${mensagem.id}-dado-${index}`}
                                                        className="grid grid-cols-3 gap-2 px-3 py-2 text-xs"
                                                    >
                                                        <span className="font-semibold text-slate-700">
                                                            <MathText content={dado.simbolo} />
                                                        </span>

                                                        <span className="text-slate-600">
                                                            <MathText content={dado.valor} />
                                                        </span>

                                                        <span className="text-slate-500">
                                                            <MathText content={dado.unidade || "—"} />
                                                        </span>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}

                                    {/* Fórmula */}

                                    {resposta?.formulaLatex?.trim() && (
                                        <div className="mt-4 rounded-xl border border-blue-100 bg-blue-50 p-3">
                                            <p className="mb-3 text-xs font-semibold text-blue-700">
                                                Fórmula
                                            </p>

                                            <div className="min-w-0 overflow-x-auto text-center text-base text-slate-800">
                                                <MathText
                                                    content={resposta.formulaLatex}
                                                    block
                                                />
                                            </div>

                                            <p className="mt-2 text-[10px] text-slate-500">
                                                Notação matemática da fórmula
                                            </p>
                                        </div>
                                    )}


                                    {/* Pergunta */}
                                    {resposta?.pergunta && (
                                        <div className="mt-4 font-semibold text-slate-800">
                                            <MathText content={resposta.pergunta} />
                                        </div>
                                    )}

                                    {/* Opções */}
                                    {resposta && resposta.opcoes.length > 0 && (
                                        <div className="mt-4 space-y-2">
                                            {/* {resposta.opcoes.map((opcao, index) => (
                                                <button
                                                    key={`${mensagem.id}-${index}`}
                                                    type="button"
                                                    disabled={carregando}
                                                    onClick={() => selecionarOpcao(opcao)}
                                                    className="flex w-full items-center gap-3 rounded-xl border border-slate-200 bg-white px-3 py-3 text-left text-sm text-slate-700 transition hover:border-blue-400 hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-50"
                                                >
                                                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-xs font-semibold text-slate-600">
                                                        {String.fromCharCode(65 + index)}
                                                    </span>

                                                    {opcao}
                                                </button>
                                            ))} */}


                                            {resposta.opcoes.map((opcao, index) => (
                                                <button
                                                    key={`${mensagem.id}-${index}`}
                                                    type="button"
                                                    disabled={carregando}
                                                    onClick={() => selecionarOpcao(opcao)}
                                                    className="flex w-full items-center gap-3 rounded-xl border border-slate-200 bg-white px-3 py-3 text-left text-sm text-slate-700 transition hover:border-blue-400 hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-50"
                                                >
                                                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-xs font-semibold text-slate-600">
                                                        {String.fromCharCode(65 + index)}
                                                    </span>

                                                    <span className="min-w-0 flex-1">
                                                        <MathText content={opcao} />
                                                    </span>
                                                </button>
                                            ))}

                                        </div>
                                    )}

                                    {/* Ajuda contextual */}
                                    {resposta && resposta.aguardaResposta && (
                                        <div className="mt-4 flex flex-wrap gap-2 border-t border-slate-200 pt-3">
                                            <button
                                                type="button"
                                                disabled={carregando}
                                                onClick={pedirPista}
                                                className="rounded-lg border border-blue-200 bg-blue-50 px-3 py-2 text-xs font-medium text-blue-700 transition hover:bg-blue-100 disabled:opacity-50"
                                            >
                                                <span className="inline-flex items-center gap-1.5">
                                                    <Sparkles size={13} />
                                                    Preciso de uma pista
                                                </span>
                                            </button>

                                            <button
                                                type="button"
                                                disabled={carregando}
                                                onClick={pedirExplicacao}
                                                className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-600 transition hover:bg-slate-100 disabled:opacity-50"
                                            >
                                                Explica novamente
                                            </button>
                                        </div>
                                    )}

                                    {/* Visual conceptual */}
                                    {resposta?.visual && (
                                        <div className="mt-4 rounded-xl border border-slate-200 bg-white p-3">
                                            <div className="mb-1 flex items-center gap-2 text-xs font-semibold text-slate-700">
                                                <Sparkles size={14} className="text-blue-600" />
                                                Visualização
                                            </div>

                                            <p className="text-xs leading-5 text-slate-600">
                                                {resposta.visual.descricao}
                                            </p>
                                        </div>
                                    )}


                                    {resposta && (
                                        <div className="mt-3 rounded-xl border border-slate-200 bg-white p-3">
                                            <div className="mb-2 flex items-center justify-between gap-2">
                                                <span className="text-xs font-semibold text-slate-700">
                                                    Percurso de aprendizagem
                                                </span>

                                                <span className="rounded-full bg-blue-50 px-2 py-1 text-[10px] font-medium capitalize text-blue-700">
                                                    Nível {resposta.diagnostico.nivel}
                                                </span>
                                            </div>

                                            {resposta.diagnostico.conhecimentosDominados.length > 0 && (
                                                <div className="mb-2">
                                                    <p className="mb-1 text-[10px] font-semibold uppercase text-emerald-700">
                                                        Já demonstrou compreender
                                                    </p>

                                                    <div className="flex flex-wrap gap-1.5">
                                                        {resposta.diagnostico.conhecimentosDominados.map(
                                                            (item, index) => (
                                                                <span
                                                                    key={`${mensagem.id}-dominado-${index}`}
                                                                    className="rounded-full bg-emerald-50 px-2 py-1 text-[10px] text-emerald-700"
                                                                >
                                                                    {item}
                                                                </span>
                                                            ),
                                                        )}
                                                    </div>
                                                </div>
                                            )}

                                            {resposta.diagnostico.dificuldades.length > 0 && (
                                                <div>
                                                    <p className="mb-1 text-[10px] font-semibold uppercase text-amber-700">
                                                        Conceitos a reforçar
                                                    </p>

                                                    <div className="flex flex-wrap gap-1.5">
                                                        {resposta.diagnostico.dificuldades.map(
                                                            (item, index) => (
                                                                <span
                                                                    key={`${mensagem.id}-dificuldade-${index}`}
                                                                    className="rounded-full bg-amber-50 px-2 py-1 text-[10px] text-amber-700"
                                                                >
                                                                    {item}
                                                                </span>
                                                            ),
                                                        )}
                                                    </div>
                                                </div>
                                            )}

                                            {resposta.diagnostico.dificuldades.length === 0 &&
                                                resposta.diagnostico.conhecimentosDominados.length === 0 && (
                                                    <p className="text-xs leading-5 text-slate-500">
                                                        Estamos a conhecer o teu nível de compreensão.
                                                    </p>
                                                )}
                                        </div>
                                    )}

                                </div>
                            </div>
                        </div>
                    );
                })}

                {carregando && (
                    <div className="flex items-start gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-white">
                            <Bot size={19} />
                        </div>

                        <div className="rounded-2xl rounded-tl-sm bg-slate-50 px-4 py-3">
                            <div className="flex items-center gap-2 text-sm text-slate-500">
                                <Loader2 size={16} className="animate-spin" />
                                O tutor está a preparar a próxima etapa...
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* Erro */}
            {erro && (
                <div className="mx-4 mb-3 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700 sm:mx-6">
                    <span className="flex-1">{erro}</span>

                    <button
                        type="button"
                        onClick={() => setErro(null)}
                        aria-label="Fechar erro"
                    >
                        <X size={17} />
                    </button>
                </div>
            )}

            {/* Pré-visualização da imagem */}
            {imagemPreview && (
                <div className="mx-4 mb-3 flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3 sm:mx-6">
                    <img
                        src={imagemPreview}
                        alt="Pré-visualização do exercício"
                        className="h-16 w-16 rounded-lg object-cover"
                    />

                    <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium text-slate-700">
                            {imagem?.name}
                        </p>

                        <p className="text-xs text-slate-400">
                            Imagem pronta para enviar
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={removerImagem}
                        aria-label="Remover imagem"
                        className="rounded-lg p-2 text-slate-500 hover:bg-slate-200"
                    >
                        <X size={18} />
                    </button>
                </div>
            )}

            {/* Formulário */}
            <form
                onSubmit={(event) => enviarMensagem(event)}
                className="border-t border-slate-100 bg-white p-4 sm:p-5"
            >
                <div className="flex items-end gap-2 rounded-2xl border border-slate-200 bg-slate-50 p-2 transition focus-within:border-blue-400 focus-within:ring-2 focus-within:ring-blue-100">
                    <input
                        ref={inputImagemRef}
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        onChange={adicionarImagem}
                        className="hidden"
                        aria-label="Anexar fotografia"
                    />

                    <button
                        type="button"
                        onClick={() => inputImagemRef.current?.click()}
                        disabled={carregando}
                        title="Enviar fotografia do exercício"
                        className="mb-1 rounded-xl p-2.5 text-slate-500 transition hover:bg-slate-200 hover:text-blue-600 disabled:opacity-50"
                    >
                        <ImagePlus size={21} />
                    </button>

                    <button
                        type="button"
                        onClick={() => inputImagemRef.current?.click()}
                        disabled={carregando}
                        title="Fotografar ou seleccionar imagem"
                        className="mb-1 rounded-xl p-2.5 text-slate-500 transition hover:bg-slate-200 hover:text-blue-600 disabled:opacity-50 sm:hidden"
                    >
                        <Camera size={20} />
                    </button>

                    <textarea
                        value={texto}
                        onChange={(event) => setTexto(event.target.value)}
                        placeholder="tua dúvida ou resposta..."
                        rows={1}
                        disabled={carregando}
                        className="max-h-32 min-h-11 flex-1 resize-y bg-transparent px-2 py-3 text-sm text-slate-800 outline-none placeholder:text-slate-400 disabled:opacity-50"
                        onKeyDown={(event) => {
                            if (event.key === "Enter" && !event.shiftKey) {
                                event.preventDefault();

                                if (texto.trim() || imagem) {
                                    void enviarMensagem();
                                }
                            }
                        }}
                    />

                    <button
                        type="submit"
                        disabled={carregando || (!texto.trim() && !imagem)}
                        aria-label="Enviar mensagem"
                        className="mb-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300"
                    >
                        {carregando ? (
                            <Loader2 size={19} className="animate-spin" />
                        ) : (
                            <Send size={19} />
                        )}
                    </button>
                </div>

                {/* <p className="mt-3 text-center text-xs text-slate-400">
          O objectivo é aprenderes a resolver, não apenas copiar respostas.
        </p> */}
            </form>
        </section>
    );
}

