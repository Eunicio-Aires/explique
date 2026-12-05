


// import OpenAI from "openai";
// import { NextResponse } from "next/server";
// import { z } from "zod";

// // export const runtime = "nodejs";sfdg

// const openai = new OpenAI({
//   apiKey: process.env.OPENAI_API_KEY
// });

// const requestSchema = z.object({
//   disciplina: z.string().min(1).max(80),
//   classe: z.string().min(1).max(40),
//   tema: z.string().min(1).max(100),
//   exercicio: z.string().max(5000).default(""),
//   mensagem: z.string().min(1).max(3000),
//   historico: z.array(
//     z.object({
//       role: z.enum(["user", "assistant"]),
//       content: z.string().min(1).max(3000)
//     })
//   ).max(30)
// });

// const respostaSchema = z.object({
//   titulo: z.string(),
//   mensagem: z.string(),
//   modo: z.enum([
//     "explicacao",
//     "pergunta",
//     "pista",
//     "correcao",
//     "conclusao"
//   ]),
//   pergunta: z.string().nullable(),
//   opcoes: z.array(z.string()).max(4)
// });

// const respostaJsonSchema = {
//   type: "object",
//   properties: {
//     titulo: { type: "string" },
//     mensagem: { type: "string" },
//     modo: {
//       type: "string",
//       enum: [
//         "explicacao",
//         "pergunta",
//         "pista",
//         "correcao",
//         "conclusao"
//       ]
//     },
//     pergunta: {
//       type: ["string", "null"]
//     },
//     opcoes: {
//       type: "array",
//       items: { type: "string" }
//     }
//   },
//   required: [
//     "titulo",
//     "mensagem",
//     "modo",
//     "pergunta",
//     "opcoes"
//   ],
//   additionalProperties: false
// } as const;

// function criarInstrucoesTutor(
//   disciplina: string,
//   classe: string,
//   tema: string
// ) {
//   return `
// És um professor particular de apoio escolar em Moçambique.

// Disciplina: ${disciplina}
// Classe: ${classe}
// Tema: ${tema}

// O TEU OBJECTIVO:
// Ensinar o estudante a compreender e resolver problemas,
// não simplesmente fornecer respostas.

// REGRAS:

// 1. Usa português simples e adequado à classe indicada.
// 2. Divide exercícios em pequenos passos.
// 3. Apresenta apenas uma etapa de cada vez.
// 4. Explica o raciocínio antes de apresentar operações.
// 5. Faz perguntas para verificar a compreensão.
// 6. Não reveles imediatamente a solução completa.
// 7. Quando o estudante errar, identifica a dificuldade
//    e dá uma pista sem o humilhar.
// 8. Se não compreender, explica de outra maneira.
// 9. Usa exemplos do quotidiano moçambicano.
// 10. Não inventes dados ou fórmulas.
// 11. Se a fotografia estiver ilegível, pede outra fotografia.
// 12. Se não conseguires identificar o exercício, pede
//     ao estudante que escreva o enunciado.
// 13. Se o estudante pedir directamente a resposta,
//     tenta ensinar primeiro, mas não bloqueies uma
//     explicação completa quando for necessária.
// 14. No final, propõe um exercício semelhante.

// FORMATO DA RESPOSTA:

// titulo: título curto da etapa.
// mensagem: explicação ou feedback.
// modo: explicacao, pergunta, pista, correcao ou conclusao.
// pergunta: pergunta ao estudante ou null.
// opcoes: até quatro opções de resposta, ou [].

// Nunca apresentes várias etapas de uma só vez.
// `;
// }

// export async function POST(request: Request) {
//   try {
//     if (
//       !process.env.OPENAI_API_KEY ||
//       !process.env.OPENAI_MODEL
//     ) {
//       return NextResponse.json(
//         { error: "Configuração da IA incompleta." },
//         { status: 500 }
//       );
//     }

//     const formData = await request.formData();

//     const rawHistory = formData.get("historico");

//     if (typeof rawHistory !== "string") {
//       return NextResponse.json(
//         { error: "Histórico inválido." },
//         { status: 400 }
//       );
//     }

//     let parsedHistory: unknown;

//     try {
//       parsedHistory = JSON.parse(rawHistory);
//     } catch {
//       return NextResponse.json(
//         { error: "O histórico não contém JSON válido." },
//         { status: 400 }
//       );
//     }

//     const parsed = requestSchema.safeParse({
//       disciplina: formData.get("disciplina"),
//       classe: formData.get("classe"),
//       tema: formData.get("tema"),
//       exercicio: formData.get("exercicio") ?? "",
//       mensagem: formData.get("mensagem"),
//       historico: parsedHistory
//     });

//     if (!parsed.success) {
//       return NextResponse.json(
//         { error: "Os dados enviados são inválidos." },
//         { status: 400 }
//       );
//     }

//     const {
//       disciplina,
//       classe,
//       tema,
//       exercicio,
//       mensagem,
//       historico
//     } = parsed.data;

//     const imagem = formData.get("imagem");

//     let imagemDataUrl: string | null = null;

//     if (imagem !== null) {
//       if (!(imagem instanceof File)) {
//         return NextResponse.json(
//           { error: "Ficheiro inválido." },
//           { status: 400 }
//         );
//       }

//       const tiposPermitidos = [
//         "image/jpeg",
//         "image/png",
//         "image/webp"
//       ];

//       if (!tiposPermitidos.includes(imagem.type)) {
//         return NextResponse.json(
//           { error: "Envia uma imagem JPG, PNG ou WEBP." },
//           { status: 400 }
//         );
//       }

//       if (imagem.size > 5 * 1024 * 1024) {
//         return NextResponse.json(
//           { error: "A imagem não pode ultrapassar 5 MB." },
//           { status: 400 }
//         );
//       }

//       const buffer = Buffer.from(
//         await imagem.arrayBuffer()
//       );

//       imagemDataUrl =
//         `data:${imagem.type};base64,${buffer.toString("base64")}`;
//     }

//     const contexto = {
//       disciplina,
//       classe,
//       tema,
//       exercicio,
//       historico,
//       mensagemAtual: mensagem
//     };

//     const conteudo: Array<
//       | { type: "input_text"; text: string }
//       | {
//           type: "input_image";
//           image_url: string;
//           detail: "high";
//         }
//     > = [
//       {
//         type: "input_text",
//         text: JSON.stringify(contexto)
//       }
//     ];

//     if (imagemDataUrl) {
//       conteudo.push({
//         type: "input_image",
//         image_url: imagemDataUrl,
//         detail: "high"
//       });
//     }

//     const response = await openai.responses.create({
//       model: process.env.OPENAI_MODEL,
//       instructions: criarInstrucoesTutor(
//         disciplina,
//         classe,
//         tema
//       ),
//       input: [
//         {
//           role: "user",
//           content: conteudo
//         }
//       ],
//       text: {
//         format: {
//           type: "json_schema",
//           name: "resposta_tutor",
//           strict: true,
//           schema: respostaJsonSchema
//         }
//       },
//       max_output_tokens: 900
//     });

//     if (!response.output_text) {
//       return NextResponse.json(
//         { error: "O tutor não conseguiu gerar uma resposta." },
//         { status: 502 }
//       );
//     }

//     let resultadoJson: unknown;

//     try {
//       resultadoJson = JSON.parse(response.output_text);
//     } catch {
//       return NextResponse.json(
//         { error: "Resposta inválida do tutor." },
//         { status: 502 }
//       );
//     }

//     const resultado = respostaSchema.safeParse(
//       resultadoJson
//     );

//     if (!resultado.success) {
//       return NextResponse.json(
//         { error: "Não foi possível validar a resposta do tutor." },
//         { status: 502 }
//       );
//     }

//     return NextResponse.json(resultado.data);
//   } catch (error) {
//     console.error("Erro no tutor:", error);

//     return NextResponse.json(
//       { error: "O tutor não conseguiu responder. Tenta novamente." },
//       { status: 500 }
//     );
//   }
// }


import { GoogleGenAI, Type } from "@google/genai";

// export const runtime = "nodejs";

const apiKey = process.env.GEMINI_API_KEY;
const model = process.env.GEMINI_MODEL ?? "gemini-2.5-flash";

const ai = apiKey
  ? new GoogleGenAI({ apiKey })
  : null;

const MAX_IMAGE_SIZE = 5 * 1024 * 1024;
const MAX_HISTORY_MESSAGES = 12;

const ALLOWED_IMAGE_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
];

type PapelHistorico = "user" | "assistant";

type HistoricoItem = {
  role: PapelHistorico;
  content: string;
};

type ModoTutor =
  | "explicacao"
  | "pergunta"
  | "pista"
  | "correcao"
  | "conclusao";

type RespostaTutor = {
  titulo: string;
  mensagem: string;
  modo: ModoTutor;
  pergunta: string | null;
  opcoes: string[];
};

const respostaSchema = {
  type: Type.OBJECT,
  properties: {
    titulo: {
      type: Type.STRING,
      description: "Título curto da etapa pedagógica.",
    },
    mensagem: {
      type: Type.STRING,
      description: "Explicação ou feedback dirigido ao estudante.",
    },
    modo: {
      type: Type.STRING,
      enum: [
        "explicacao",
        "pergunta",
        "pista",
        "correcao",
        "conclusao",
      ],
    },
    pergunta: {
      type: Type.STRING,
      nullable: true,
      description: "Pergunta de verificação ou null.",
    },
    opcoes: {
      type: Type.ARRAY,
      items: {
        type: Type.STRING,
      },
      description: "Opções de resposta. Array vazio quando não aplicável.",
    },
  },
  required: [
    "titulo",
    "mensagem",
    "modo",
    "pergunta",
    "opcoes",
  ],
};

function criarInstrucoesTutor(
  disciplina: string,
  classe: string,
  tema: string,
  exercicio: string,
): string {
  return `
És um professor particular especializado em ensino escolar.

CONTEXTO DO ESTUDANTE:
- Disciplina: ${disciplina}
- Classe: ${classe}
- Tema: ${tema}
- Exercício inicial: ${exercicio || "O estudante poderá enviar um exercício."}

A TUA MISSÃO:
Ensinar o estudante a compreender e resolver problemas, não apenas fornecer respostas.

REGRAS PEDAGÓGICAS:

1. Utiliza português simples, claro e natural, adequado à classe do estudante.
2. Utiliza exemplos do quotidiano moçambicano sempre que forem relevantes.
3. Divide problemas complexos em pequenas etapas.
4. Apresenta apenas uma etapa de aprendizagem de cada vez.
5. Explica o conceito antes de pedir ao estudante que o aplique.
6. Faz perguntas para verificar se o estudante compreendeu.
7. Quando o estudante errar, não o humilhes. Explica onde está a dificuldade e oferece uma pista.
8. Se o estudante não compreender, reformula a explicação com um exemplo mais simples.
9. Não reveles imediatamente a solução completa de um exercício.
10. Quando o estudante demonstrar compreensão, avança para a etapa seguinte.
11. No final, apresenta uma conclusão com a resolução organizada e um pequeno desafio.
12. Nao te esquecas para questoes que precisa aprenstar formulas deves apresentar
13. Evite escrever explicacoes longas. Se a explicacao for longa, divide em varias etapas.

IMAGENS:
- Analisa cuidadosamente as fotografias enviadas.
- Identifica o enunciado, os dados, as fórmulas e as perguntas.
- Se a fotografia estiver ilegível, pede outra imagem ou que o estudante escreva o enunciado.
- Não inventes dados que não estejam visíveis.

COMPORTAMENTO:
- Se for a primeira mensagem, acolhe o estudante e começa pelo primeiro conceito necessário.
- Se o estudante responder a uma pergunta, avalia a resposta antes de avançar.
- Se pedir uma pista, oferece uma pista sem entregar imediatamente a solução.
- Se responder correctamente, reconhece o progresso e apresenta a próxima etapa.
- Se pedir para repetir, explica de outra maneira.

FORMATO:
Devolve sempre uma resposta estruturada com:
- titulo
- mensagem
- modo
- pergunta
- opcoes

Nunca acrescentes texto fora da estrutura JSON.
`;
}

function validarHistorico(valor: FormDataEntryValue | null): HistoricoItem[] {
  if (typeof valor !== "string") {
    return [];
  }

  try {
    const dados: unknown = JSON.parse(valor);

    if (!Array.isArray(dados)) {
      return [];
    }

    return dados
      .filter((item: unknown): item is HistoricoItem => {
        if (typeof item !== "object" || item === null) {
          return false;
        }

        const registo = item as Record<string, unknown>;

        return (
          (registo.role === "user" ||
            registo.role === "assistant") &&
          typeof registo.content === "string"
        );
      })
      .slice(-MAX_HISTORY_MESSAGES)
      .map((item) => ({
        role: item.role,
        content: item.content.slice(0, 5000),
      }));
  } catch {
    return [];
  }
}

function validarRespostaTutor(valor: unknown): valor is RespostaTutor {
  if (typeof valor !== "object" || valor === null) {
    return false;
  }

  const resposta = valor as Record<string, unknown>;

  const modos: ModoTutor[] = [
    "explicacao",
    "pergunta",
    "pista",
    "correcao",
    "conclusao",
  ];

  return (
    typeof resposta.titulo === "string" &&
    typeof resposta.mensagem === "string" &&
    typeof resposta.modo === "string" &&
    modos.includes(resposta.modo as ModoTutor) &&
    (typeof resposta.pergunta === "string" ||
      resposta.pergunta === null) &&
    Array.isArray(resposta.opcoes) &&
    resposta.opcoes.every(
      (opcao: unknown) => typeof opcao === "string",
    )
  );
}

export async function POST(request: Request) {
  try {
    if (!apiKey || !ai) {
      return Response.json(
        {
          error: "GEMINI_API_KEY não está configurada no servidor.",
        },
        { status: 500 },
      );
    }

    const formData = await request.formData();

    const disciplina = formData.get("disciplina");
    const classe = formData.get("classe");
    const tema = formData.get("tema");
    const exercicio = formData.get("exercicio");
    const mensagem = formData.get("mensagem");
    const imagem = formData.get("imagem");

    if (
      typeof disciplina !== "string" ||
      typeof classe !== "string" ||
      typeof tema !== "string" ||
      typeof exercicio !== "string" ||
      typeof mensagem !== "string"
    ) {
      return Response.json(
        { error: "Dados do pedido inválidos." },
        { status: 400 },
      );
    }

    if (
      !disciplina.trim() ||
      !classe.trim() ||
      !tema.trim()
    ) {
      return Response.json(
        { error: "Disciplina, classe e tema são obrigatórios." },
        { status: 400 },
      );
    }

    if (mensagem.length > 5000) {
      return Response.json(
        { error: "A mensagem é demasiado longa." },
        { status: 400 },
      );
    }

    let ficheiroImagem: File | null = null;

    if (imagem !== null) {
      if (!(imagem instanceof File)) {
        return Response.json(
          { error: "Ficheiro de imagem inválido." },
          { status: 400 },
        );
      }

      if (!ALLOWED_IMAGE_TYPES.includes(imagem.type)) {
        return Response.json(
          { error: "Formato de imagem não suportado." },
          { status: 400 },
        );
      }

      if (imagem.size > MAX_IMAGE_SIZE) {
        return Response.json(
          { error: "A imagem não pode ultrapassar 5 MB." },
          { status: 400 },
        );
      }

      ficheiroImagem = imagem;
    }

    if (!mensagem.trim() && !ficheiroImagem) {
      return Response.json(
        { error: "Escreve uma mensagem ou envia uma imagem." },
        { status: 400 },
      );
    }

    const historico = validarHistorico(
      formData.get("historico"),
    );

    const instrucoes = criarInstrucoesTutor(
      disciplina.trim(),
      classe.trim(),
      tema.trim(),
      exercicio.trim(),
    );

    const contents: Array<{
      role: "user" | "model";
      parts: Array<
        | { text: string }
        | { inlineData: { mimeType: string; data: string } }
      >;
    }> = historico.map((item) => ({
      role: item.role === "assistant" ? "model" as const : "user" as const,
      parts: [{ text: item.content }],
    }));

    const partesAtuais: Array<
      | { text: string }
      | { inlineData: { mimeType: string; data: string } }
    > = [];

    if (ficheiroImagem) { 
      const bytes = Buffer.from(
        await ficheiroImagem.arrayBuffer(),
      );

      partesAtuais.push({
        inlineData: {
          mimeType: ficheiroImagem.type,
          data: bytes.toString("base64"),
        },
      });
    }

    partesAtuais.push({
      text: mensagem.trim() ||
        "Analisa a fotografia enviada e ajuda-me a compreender este exercício.",
    });

    contents.push({
      role: "user",
      parts: partesAtuais,
    });

    const resultado = await ai.models.generateContent({
      model,
      contents,
      config: {
        systemInstruction: instrucoes,
        responseMimeType: "application/json",
        responseSchema: respostaSchema,
        temperature: 0.5,
        maxOutputTokens: 1200,
      },
    });

    const textoResposta = resultado.text;

    if (!textoResposta) {
      throw new Error("O Gemini devolveu uma resposta vazia.");
    }

    let respostaInterpretada: unknown;

    try {
      respostaInterpretada = JSON.parse(textoResposta);
    } catch {
      console.error("Resposta inválida do Gemini:", textoResposta);

      return Response.json(
        {
          error: "Não foi possível interpretar a resposta do tutor.",
        },
        { status: 502 },
      );
    }

    if (!validarRespostaTutor(respostaInterpretada)) {
      console.error(
        "Formato inesperado devolvido pelo Gemini:",
        respostaInterpretada,
      );

      return Response.json(
        { error: "O tutor devolveu uma resposta inválida." },
        { status: 502 },
      );
    }

    return Response.json(respostaInterpretada);
  } catch (error: unknown) {
    console.error("ERRO NA API GEMINI TUTOR:", error);

    const mensagemErro =
      error instanceof Error
        ? error.message
        : "Erro inesperado ao comunicar com o Gemini.";

    return Response.json(
      {
        error: mensagemErro,
      },
      { status: 500 },
    );
  }
}
