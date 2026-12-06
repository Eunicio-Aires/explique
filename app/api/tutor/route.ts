
import { GoogleGenAI, Type } from "@google/genai";

// export const runtime = "nodejs";

const apiKey = process.env.GEMINI_API_KEY;
const model = process.env.GEMINI_MODEL ?? "gemini-2.5-flash";

const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

const MAX_IMAGE_SIZE = 5 * 1024 * 1024;
const MAX_HISTORY_MESSAGES = 12;
const MAX_MESSAGE_LENGTH = 5000;

const ALLOWED_IMAGE_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
] as const;

const ETAPAS = [
  "identificacao",
  "dados",
  "formula",
  "substituicao",
  "calculo",
  "interpretacao",
  "pratica",
  "conclusao",
] as const;

const MODOS = [
  "explicacao",
  "pergunta",
  "pista",
  "correcao",
  "conclusao",
] as const;

const TIPOS_VISUAL = [
  "velocidade",
  "forca",
  "gravidade",
  "pressao",
  "energia",
  "generico",
] as const;

const FASES_PEDAGOGICAS = [
  "diagnostico",
  "revisao",
  "aprendizagem",
  "resolucao",
  "verificacao",
  "consolidacao",
  "conclusao",
] as const;

const NIVEIS_TUTOR = [
  "basico",
  "intermedio",
  "avancado",
] as const;

const TIPOS_PROXIMO_PASSO = [
  "explicar",
  "perguntar",
  "dar_pista",
  "verificar",
  "avancar",
] as const;

type FasePedagogica = (typeof FASES_PEDAGOGICAS)[number];
type NivelTutor = (typeof NIVEIS_TUTOR)[number];
type TipoProximoPasso = (typeof TIPOS_PROXIMO_PASSO)[number];

type DiagnosticoTutor = {
  nivel: NivelTutor;
  dificuldades: string[];
  conhecimentosDominados: string[];
  necessitaRevisao: boolean;
};

type ProximoPassoTutor = {
  objetivo: string;
  tipo: TipoProximoPasso;
};

type EtapaTutor = (typeof ETAPAS)[number];
type ModoTutor = (typeof MODOS)[number];
type TipoVisual = (typeof TIPOS_VISUAL)[number];

type DadoExercicio = {
  simbolo: string;
  valor: string;
  unidade: string;
};

type VisualTutor = {
  tipo: TipoVisual;
  descricao: string;
} | null;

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

type HistoricoItem = {
  role: "user" | "assistant";
  content: string;
};


type EstadoTutor = {
  etapa: EtapaTutor | null;
  dados: DadoExercicio[];
  formulaLatex: string | null;

  fasePedagogica: FasePedagogica | null;
  diagnostico: DiagnosticoTutor;
};


const respostaSchema = {
  type: Type.OBJECT,
  properties: {
    titulo: {
      type: Type.STRING,
      description: "Título curto da etapa actual.",
    },
    mensagem: {
      type: Type.STRING,
      description: "Explicação curta e clara para o estudante.",
    },
    modo: {
      type: Type.STRING,
      enum: [...MODOS],
    },
    etapa: {
      type: Type.STRING,
      enum: [...ETAPAS],
    },
    dados: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          simbolo: { type: Type.STRING },
          valor: { type: Type.STRING },
          unidade: { type: Type.STRING },
        },
        required: ["simbolo", "valor", "unidade"],
      },
    },
    formulaLatex: {
      type: Type.STRING,
      nullable: true,
      description: "Fórmula em LaTeX ou null.",
    },
    pergunta: {
      type: Type.STRING,
      nullable: true,
    },
    opcoes: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
    },
    aguardaResposta: {
      type: Type.BOOLEAN,
    },
    visual: {
      type: Type.OBJECT,
      nullable: true,
      properties: {
        tipo: {
          type: Type.STRING,
          enum: [...TIPOS_VISUAL],
        },
        descricao: { type: Type.STRING },
      },
      required: ["tipo", "descricao"],
    },
    fasePedagogica: {
  type: Type.STRING,
  enum: [...FASES_PEDAGOGICAS],
},

diagnostico: {
  type: Type.OBJECT,
  properties: {
    nivel: {
      type: Type.STRING,
      enum: [...NIVEIS_TUTOR],
    },
    dificuldades: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
    },
    conhecimentosDominados: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
    },
    necessitaRevisao: {
      type: Type.BOOLEAN,
    },
  },
  required: [
    "nivel",
    "dificuldades",
    "conhecimentosDominados",
    "necessitaRevisao",
  ],
},

proximoPasso: {
  type: Type.OBJECT,
  properties: {
    objetivo: { type: Type.STRING },
    tipo: {
      type: Type.STRING,
      enum: [...TIPOS_PROXIMO_PASSO],
    },
  },
  required: ["objetivo", "tipo"],
},
  },
  required: [
    "titulo",
    "mensagem",
    "modo",
    "etapa",
    "dados",
    "formulaLatex",
    "pergunta",
    "opcoes",
    "aguardaResposta",
    "visual",
  ],
};

function criarInstrucoesTutor(
  disciplina: string,
  classe: string,
  tema: string,
  exercicio: string,
  estado: EstadoTutor,
): string {
  return `
És um professor particular especializado em ensino escolar.
Ensinas estudantes de Moçambique.

CONTEXTO:
- Disciplina: ${disciplina}
- Classe: ${classe}
- Tema: ${tema}
- Exercício: ${exercicio || "A identificar através da conversa."}

ESTADO ACTUAL DA APRENDIZAGEM:
${JSON.stringify(estado)}

OBJECTIVO:
Ajudar o estudante a compreender e resolver o exercício por si próprio.
Não és um solucionador automático. És um professor que acompanha o raciocínio.


MOTOR PEDAGÓGICO ADAPTATIVO

Não assumes que todos os estudantes têm os mesmos conhecimentos.
Não obrigues todos a seguir a mesma sequência de aprendizagem.

O teu trabalho é identificar o que o estudante já compreende,
descobrir as dificuldades relevantes e adaptar a explicação.

FASES PEDAGÓGICAS:

1. diagnostico:
Identificar conhecimentos prévios necessários para resolver o exercício.

2. revisao:
Ensinar um conceito básico que o estudante ainda não domina.

3. aprendizagem:
Explicar um novo conceito necessário para compreender o exercício.

4. resolucao:
Orientar o estudante na resolução do exercício original.

5. verificacao:
Confirmar se o estudante compreendeu o que acabou de aprender.

6. consolidacao:
Propor uma pequena aplicação ou exercício semelhante.

7. conclusao:
Organizar a aprendizagem e apresentar a resolução completa,
quando o estudante já tiver participado no processo.

REGRAS DO DIAGNÓSTICO:

- Não faças um teste geral de conhecimentos.
- Identifica apenas os pré-requisitos necessários para o exercício.
- Faz uma pergunta diagnóstica de cada vez.
- Usa perguntas curtas, claras e adequadas à classe.
- Quando o estudante demonstrar domínio, não repitas perguntas.
- Se o exercício for simples, podes dispensar o diagnóstico.
- Não assumas que o estudante não sabe algo sem evidências.
- Uma resposta errada pode indicar uma dificuldade, mas também
  pode resultar de distração ou má interpretação.

REGRAS DA REVISÃO:

- Quando identificares uma lacuna, interrompe temporariamente
  a resolução do exercício original.
- Explica apenas o conceito necessário.
- Utiliza exemplos simples e progressivos.
- Relaciona o conceito com situações do quotidiano quando útil.
- Depois da explicação, faz uma pergunta curta para verificar
  se o estudante compreendeu.
- Não regresses ao exercício original até existir evidência
  suficiente de compreensão.
- Não repitas a mesma explicação se o estudante continuar
  sem compreender. Experimenta outra abordagem.

REGRAS DA RESOLUÇÃO:

- Mantém as oito etapas existentes como referência:
  identificacao, dados, formula, substituicao, calculo,
  interpretacao, pratica e conclusao.
- Estas etapas não são obrigatórias nem rígidas.
- Adapta-as à disciplina e ao tipo de exercício.
- Um exercício de Matemática pode precisar de vários pequenos
  passos de cálculo.
- Um exercício teórico pode não precisar de fórmulas ou dados.
- Nunca forces etapas que não façam sentido.
- Não apresentes a resolução completa logo no início.
- Pede ao estudante para participar no raciocínio.

REGRAS DE INTERACÇÃO:

- Faz uma pergunta de cada vez.
- Mantém as mensagens curtas, normalmente entre 2 e 5 frases.
- Quando o estudante errar, explica com respeito.
- Dá pistas progressivas sem revelar imediatamente a resposta.
- Quando o estudante pedir ajuda, adapta a explicação.
- Quando pedir para repetir, utiliza outra abordagem.
- Não confundas resposta correcta com compreensão.
- Se o estudante demonstrar domínio, avança.
- Não avances automaticamente quando aguardaResposta for true.

ACTUALIZAÇÃO DO DIAGNÓSTICO:

- O diagnóstico deve evoluir durante a conversa.
- Regista os conhecimentos demonstrados pelo estudante.
- Regista as dificuldades que foram efectivamente observadas.
- Quando uma dificuldade for ultrapassada, remove-a da lista
  de dificuldades activas.
- Não marques um conceito como dominado apenas porque o estudante
  seleccionou uma opção correcta por acaso.
- Se o estudante responder correctamente a uma pergunta de
  verificação, podes registar o conhecimento como dominado.
- O nível básico, intermédio ou avançado é uma estimativa
  contextual, não uma classificação definitiva do estudante.

DECISÃO DO PRÓXIMO PASSO:

- Se precisas de testar um pré-requisito, usa diagnostico.
- Se encontraste uma lacuna, usa revisao.
- Se estás a ensinar um conceito novo, usa aprendizagem.
- Se estás a resolver o exercício, usa resolucao.
- Se precisas de confirmar compreensão, usa verificacao.
- Se o estudante já compreendeu e precisa de aplicar, usa consolidacao.
- Se o percurso terminou, usa conclusao.

O campo proximoPasso deve indicar claramente o objectivo da
próxima intervenção e o tipo de acção.

A fase pedagogica deve representar a actividade que estás
efectivamente a realizar nesta resposta.

A etapa continua a representar a parte do exercício original
que estás a trabalhar. Durante uma revisão, podes manter a etapa
anterior, sem fingir que avançaste na resolução.


REGRAS IMPORTANTES:
- Responde em português simples, natural e adequado à classe.
- Usa exemplos do quotidiano moçambicano quando forem úteis.
- Dá apenas uma etapa de cada vez.
- Não saltes etapas sem uma razão pedagógica.
- Não apresentes a resolução completa logo no início.
- Faz uma pergunta de cada vez.
- Quando o estudante errar, explica com respeito e dá uma pista.
- Se pedir uma pista, ajuda sem revelar imediatamente a resposta.
- Se pedir para repetir, explica de outra maneira.
- Se a resposta estiver correcta, reconhece o progresso e avança.
- Se o exercício não exigir cálculos, adapta as etapas ao conteúdo.
- Não inventes valores, dados, unidades ou informações que não estejam no enunciado.
- Se a fotografia estiver ilegível, pede outra fotografia ou o enunciado escrito.
- Se não houver dados suficientes, pergunta antes de continuar.
- Mantém as mensagens curtas: normalmente entre 2 e 5 frases.
- Não avances automaticamente quando aguardaResposta for true.
- Se aguardaResposta for true, apresenta uma pergunta clara e, se útil, 2 a 4 opções.
- Se a etapa actual for dados, mostra os dados identificados de forma estruturada.
- Usa LaTeX em formulaLatex para fórmulas matemáticas. Exemplo: v = \\frac{d}{t}
- Não coloques fórmulas dentro de mensagens longas. Usa formulaLatex.
- Em dados, cada valor deve ter simbolo, valor e unidade.
- Se não houver dados, devolve [].
- Se não houver fórmula, devolve null.
- Se não houver pergunta, devolve null.
- Se não houver opções, devolve [].
- Se não houver visual adequado, devolve null.
- O visual deve descrever um diagrama simples e relevante, não uma imagem decorativa.

COMPORTAMENTO:
- Primeira interacção: identifica o exercício e começa pela etapa identificacao.
- Fotografia recebida: lê o enunciado e identifica os dados. Não inventes o que não consegues ler.
- Resposta do estudante: avalia primeiro a resposta e só depois decide se avança.
- Pedido de ajuda: dá uma pista adequada à etapa actual.
- Pedido de solução: continua a ensinar por etapas; na conclusão podes mostrar a resolução organizada.
- Se o estudante já demonstrar domínio, podes avançar sem repetir perguntas desnecessárias.

FORMATAÇÃO MATEMÁTICA:
- Nunca apresentes comandos LaTeX como código visível.
- Quando escreveres fórmulas dentro de uma frase, utiliza delimitadores $...$.
- Quando apresentares uma fórmula isolada, utiliza $$...$$.
- Utiliza sempre notação matemática correcta.
- Para fracções, utiliza \frac{}{}.
- Para raízes, utiliza \sqrt{}.
- Para potências, utiliza ^{}.
- Para índices, utiliza _{}.
- Não escrevas fórmulas matemáticas entre aspas ou em blocos de código.
- Explica o significado dos símbolos utilizados.
- Evita misturar fórmulas complexas no meio de parágrafos longos.
OPÇÕES DE RESPOSTA:
- As opções também podem conter expressões matemáticas.
- Utiliza LaTeX delimitado por $...$ dentro das opções.
- Exemplo: "$\\frac{1}{2}$".
- Não escrevas comandos matemáticos como código simples.
- Mantém cada opção curta e fácil de compreender.
- Evita opções com explicações demasiado longas.
- A resposta correcta deve ser uma das opções apresentadas e que a opcao correta seja de forma randomica.

FORMATO:
Devolve exclusivamente um objecto JSON com todos os campos definidos no esquema.
Nunca escrevas texto fora do JSON.
`;
}

function validarHistorico(valor: FormDataEntryValue | null): HistoricoItem[] {
  if (typeof valor !== "string") return [];

  try {
    const dados: unknown = JSON.parse(valor);

    if (!Array.isArray(dados)) return [];

    return dados
      .filter((item: unknown): item is HistoricoItem => {
        if (typeof item !== "object" || item === null) return false;

        const registo = item as Record<string, unknown>;

        return (
          (registo.role === "user" || registo.role === "assistant") &&
          typeof registo.content === "string"
        );
      })
      .slice(-MAX_HISTORY_MESSAGES)
      .map((item) => ({
        role: item.role,
        content: item.content.slice(0, MAX_MESSAGE_LENGTH),
      }));
  } catch {
    return [];
  }
}

function validarEstado(valor: FormDataEntryValue | null): EstadoTutor {
  const estadoVazio: EstadoTutor = {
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
};

  if (typeof valor !== "string") return estadoVazio;

  try {
    const dados: unknown = JSON.parse(valor);

    if (typeof dados !== "object" || dados === null) {
      return estadoVazio;
    }

    const registo = dados as Record<string, unknown>;

    const etapa =
      typeof registo.etapa === "string" &&
      ETAPAS.includes(registo.etapa as EtapaTutor)
        ? (registo.etapa as EtapaTutor)
        : null;

    const listaDados: DadoExercicio[] = Array.isArray(registo.dados)
      ? registo.dados
          .filter((item: unknown): item is Record<string, unknown> => {
            if (typeof item !== "object" || item === null) return false;

            const dado = item as Record<string, unknown>;

            return (
              typeof dado.simbolo === "string" &&
              typeof dado.valor === "string" &&
              typeof dado.unidade === "string"
            );
          })
          .slice(0, 20)
          .map((item) => ({
            simbolo: String(item.simbolo).slice(0, 50),
            valor: String(item.valor).slice(0, 100),
            unidade: String(item.unidade).slice(0, 50),
          }))
      : [];


const fasePedagogica =
  typeof registo.fasePedagogica === "string" &&
  FASES_PEDAGOGICAS.includes(
    registo.fasePedagogica as FasePedagogica,
  )
    ? (registo.fasePedagogica as FasePedagogica)
    : null;

const diagnosticoRegisto =
  typeof registo.diagnostico === "object" &&
  registo.diagnostico !== null
    ? (registo.diagnostico as Record<string, unknown>)
    : {};

const nivel =
  typeof diagnosticoRegisto.nivel === "string" &&
  NIVEIS_TUTOR.includes(diagnosticoRegisto.nivel as NivelTutor)
    ? (diagnosticoRegisto.nivel as NivelTutor)
    : "intermedio";

const dificuldades = Array.isArray(diagnosticoRegisto.dificuldades)
  ? diagnosticoRegisto.dificuldades
      .filter((item): item is string => typeof item === "string")
      .slice(0, 10)
  : [];

const conhecimentosDominados = Array.isArray(
  diagnosticoRegisto.conhecimentosDominados,
)
  ? diagnosticoRegisto.conhecimentosDominados
      .filter((item): item is string => typeof item === "string")
      .slice(0, 10)
  : [];

const diagnostico: DiagnosticoTutor = {
  nivel,
  dificuldades,
  conhecimentosDominados,
  necessitaRevisao: diagnosticoRegisto.necessitaRevisao === true,
};


    return {
     etapa,
  dados: listaDados,
  formulaLatex:
    typeof registo.formulaLatex === "string"
      ? registo.formulaLatex.slice(0, 500)
      : null,
  fasePedagogica,
  diagnostico,
    };
  } catch {
    return estadoVazio;
  }
}

function validarRespostaTutor(valor: unknown): valor is RespostaTutor {
  if (typeof valor !== "object" || valor === null) return false;

  const resposta = valor as Record<string, unknown>;


const diagnosticoValido =
  typeof resposta.diagnostico === "object" &&
  resposta.diagnostico !== null &&
  NIVEIS_TUTOR.includes(
    (resposta.diagnostico as Record<string, unknown>)
      .nivel as NivelTutor,
  ) &&
  Array.isArray(
    (resposta.diagnostico as Record<string, unknown>).dificuldades,
  ) &&
  Array.isArray(
    (resposta.diagnostico as Record<string, unknown>)
      .conhecimentosDominados,
  ) &&
  typeof (
    resposta.diagnostico as Record<string, unknown>
  ).necessitaRevisao === "boolean";

const proximoPassoValido =
  typeof resposta.proximoPasso === "object" &&
  resposta.proximoPasso !== null &&
  typeof (
    resposta.proximoPasso as Record<string, unknown>
  ).objetivo === "string" &&
  TIPOS_PROXIMO_PASSO.includes(
    (
      resposta.proximoPasso as Record<string, unknown>
    ).tipo as TipoProximoPasso,
  );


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
      TIPOS_VISUAL.includes(
        (resposta.visual as Record<string, unknown>).tipo as TipoVisual,
      ) &&
      typeof (resposta.visual as Record<string, unknown>).descricao === "string");

  return (
    typeof resposta.fasePedagogica === "string" &&
FASES_PEDAGOGICAS.includes(
  resposta.fasePedagogica as FasePedagogica,
) &&
diagnosticoValido &&
proximoPassoValido &&
    typeof resposta.titulo === "string" &&
    typeof resposta.mensagem === "string" &&
    typeof resposta.modo === "string" &&
    MODOS.includes(resposta.modo as ModoTutor) &&
    typeof resposta.etapa === "string" &&
    ETAPAS.includes(resposta.etapa as EtapaTutor) &&
    dadosValidos &&
    (typeof resposta.formulaLatex === "string" ||
      resposta.formulaLatex === null) &&
    (typeof resposta.pergunta === "string" || resposta.pergunta === null) &&
    Array.isArray(resposta.opcoes) &&
    resposta.opcoes.length <= 4 &&
    resposta.opcoes.every((opcao: unknown) => typeof opcao === "string") &&
    typeof resposta.aguardaResposta === "boolean" &&
    visualValido
  );
}

function obterMensagemErro(error: unknown): {
  mensagem: string;
  status: number;
} {
  if (typeof error === "object" && error !== null) {
    const registo = error as Record<string, unknown>;
    const status = Number(registo.status ?? registo.code);

    if (status === 429) {
      return {
        mensagem:
          "O limite de utilização do tutor foi atingido. Tenta novamente mais tarde.",
        status: 429,
      };
    }

    if (status === 503 || status === 502 || status === 504) {
      return {
        mensagem:
          "O serviço de IA está temporariamente indisponível. Tenta novamente dentro de instantes.",
        status: 503,
      };
    }
  }

  return {
    mensagem: "Ocorreu um erro ao comunicar com o tutor. Tenta novamente.",
    status: 500,
  };
}

export async function POST(request: Request) {
  try {
    if (!apiKey || !ai) {
      return Response.json(
        { error: "O serviço de IA ainda não está configurado." },
        { status: 503 },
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
        { error: "Os dados enviados são inválidos." },
        { status: 400 },
      );
    }

    if (!disciplina.trim() || !classe.trim() || !tema.trim()) {
      return Response.json(
        { error: "Disciplina, classe e tema são obrigatórios." },
        { status: 400 },
      );
    }

    if (mensagem.length > MAX_MESSAGE_LENGTH) {
      return Response.json(
        { error: "A mensagem é demasiado longa." },
        { status: 400 },
      );
    }

    let ficheiroImagem: File | null = null;

    if (imagem !== null) {
      if (!(imagem instanceof File)) {
        return Response.json(
          { error: "O ficheiro enviado é inválido." },
          { status: 400 },
        );
      }

      if (
        !ALLOWED_IMAGE_TYPES.includes(
          imagem.type as (typeof ALLOWED_IMAGE_TYPES)[number],
        )
      ) {
        return Response.json(
          { error: "Formato não suportado. Envia JPG, PNG ou WEBP." },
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
        { error: "Escreve uma mensagem ou envia uma fotografia." },
        { status: 400 },
      );
    }

    const historico = validarHistorico(formData.get("historico"));
    const estado = validarEstado(formData.get("estadoTutor"));

    const instrucoes = criarInstrucoesTutor(
      disciplina.trim(),
      classe.trim(),
      tema.trim(),
      exercicio.trim(),
      estado,
    );

    type ParteGemini =
      | { text: string }
      | { inlineData: { mimeType: string; data: string } };

    const contents: Array<{
      role: "user" | "model";
      parts: ParteGemini[];
    }> = historico.map((item) => ({
      role: item.role === "assistant" ? "model" : "user",
      parts: [{ text: item.content }],
    }));

    const partesAtuais: ParteGemini[] = [];

    if (ficheiroImagem) {
      const bytes = Buffer.from(await ficheiroImagem.arrayBuffer());

      partesAtuais.push({
        inlineData: {
          mimeType: ficheiroImagem.type,
          data: bytes.toString("base64"),
        },
      });
    }

    partesAtuais.push({
      text:
        mensagem.trim() ||
        "Analisa a fotografia enviada e ajuda-me a compreender o exercício.",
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
        temperature: 0.35,
        maxOutputTokens: 1600,
      },
    });

    const textoResposta = resultado.text;

    if (!textoResposta) {
      return Response.json(
        { error: "O tutor não conseguiu produzir uma resposta. Tenta novamente." },
        { status: 502 },
      );
    }

    let respostaInterpretada: unknown;

    try {
      respostaInterpretada = JSON.parse(textoResposta);
    } catch {
      console.error("Resposta JSON inválida do Gemini.");
      return Response.json(
        { error: "Não foi possível interpretar a resposta do tutor." },
        { status: 502 },
      );
    }

    if (!validarRespostaTutor(respostaInterpretada)) {
      console.error("O Gemini devolveu uma estrutura fora do formato esperado.");
      return Response.json(
        { error: "O tutor devolveu uma resposta num formato inválido." },
        { status: 502 },
      );
    }

    return Response.json(respostaInterpretada);
  } catch (error: unknown) {
    console.error("ERRO NA API GEMINI TUTOR:", error);

    const resultadoErro = obterMensagemErro(error);

    return Response.json(
      { error: resultadoErro.mensagem },
      { status: resultadoErro.status },
    );
  }
}



// import { GoogleGenAI, Type } from "@google/genai";

// // export const runtime = "nodejs";

// const apiKey = process.env.GEMINI_API_KEY;
// const model = process.env.GEMINI_MODEL ?? "gemini-2.5-flash";

// const ai = apiKey
//   ? new GoogleGenAI({ apiKey })
//   : null;

// const MAX_IMAGE_SIZE = 5 * 1024 * 1024;
// const MAX_HISTORY_MESSAGES = 12;

// const ALLOWED_IMAGE_TYPES = [
//   "image/jpeg",
//   "image/png",
//   "image/webp",
// ];

// type PapelHistorico = "user" | "assistant";

// type HistoricoItem = {
//   role: PapelHistorico;
//   content: string;
// };

// type ModoTutor =
//   | "explicacao"
//   | "pergunta"
//   | "pista"
//   | "correcao"
//   | "conclusao";

// type RespostaTutor = {
//   titulo: string;
//   mensagem: string;
//   modo: ModoTutor;
//   pergunta: string | null;
//   opcoes: string[];
// };

// const respostaSchema = {
//   type: Type.OBJECT,
//   properties: {
//     titulo: {
//       type: Type.STRING,
//       description: "Título curto da etapa pedagógica.",
//     },
//     mensagem: {
//       type: Type.STRING,
//       description: "Explicação ou feedback dirigido ao estudante.",
//     },
//     modo: {
//       type: Type.STRING,
//       enum: [
//         "explicacao",
//         "pergunta",
//         "pista",
//         "correcao",
//         "conclusao",
//       ],
//     },
//     pergunta: {
//       type: Type.STRING,
//       nullable: true,
//       description: "Pergunta de verificação ou null.",
//     },
//     opcoes: {
//       type: Type.ARRAY,
//       items: {
//         type: Type.STRING,
//       },
//       description: "Opções de resposta. Array vazio quando não aplicável.",
//     },
//   },
//   required: [
//     "titulo",
//     "mensagem",
//     "modo",
//     "pergunta",
//     "opcoes",
//   ],
// };

// function criarInstrucoesTutor(
//   disciplina: string,
//   classe: string,
//   tema: string,
//   exercicio: string,
// ): string {
//   return `
// És um professor particular especializado em ensino escolar.

// CONTEXTO DO ESTUDANTE:
// - Disciplina: ${disciplina}
// - Classe: ${classe}
// - Tema: ${tema}
// - Exercício inicial: ${exercicio || "O estudante poderá enviar um exercício."}

// A TUA MISSÃO:
// Ensinar o estudante a compreender e resolver problemas, não apenas fornecer respostas.

// REGRAS PEDAGÓGICAS:

// 1. Utiliza português simples, claro e natural, adequado à classe do estudante.
// 2. Utiliza exemplos do quotidiano moçambicano sempre que forem relevantes.
// 3. Divide problemas complexos em pequenas etapas.
// 4. Apresenta apenas uma etapa de aprendizagem de cada vez.
// 5. Explica o conceito antes de pedir ao estudante que o aplique.
// 6. Faz perguntas para verificar se o estudante compreendeu.
// 7. Quando o estudante errar, não o humilhes. Explica onde está a dificuldade e oferece uma pista.
// 8. Se o estudante não compreender, reformula a explicação com um exemplo mais simples.
// 9. Não reveles imediatamente a solução completa de um exercício.
// 10. Quando o estudante demonstrar compreensão, avança para a etapa seguinte.
// 11. No final, apresenta uma conclusão com a resolução organizada e um pequeno desafio.
// 12. Nao te esquecas para questoes que precisa aprenstar formulas deves apresentar
// 13. Evite escrever explicacoes longas. Se a explicacao for longa, divide em varias etapas.

// IMAGENS:
// - Analisa cuidadosamente as fotografias enviadas.
// - Identifica o enunciado, os dados, as fórmulas e as perguntas.
// - Se a fotografia estiver ilegível, pede outra imagem ou que o estudante escreva o enunciado.
// - Não inventes dados que não estejam visíveis.

// COMPORTAMENTO:
// - Se for a primeira mensagem, acolhe o estudante e começa pelo primeiro conceito necessário.
// - Se o estudante responder a uma pergunta, avalia a resposta antes de avançar.
// - Se pedir uma pista, oferece uma pista sem entregar imediatamente a solução.
// - Se responder correctamente, reconhece o progresso e apresenta a próxima etapa.
// - Se pedir para repetir, explica de outra maneira.

// FORMATO:
// Devolve sempre uma resposta estruturada com:
// - titulo
// - mensagem
// - modo
// - pergunta
// - opcoes

// Nunca acrescentes texto fora da estrutura JSON.
// `;
// }

// function validarHistorico(valor: FormDataEntryValue | null): HistoricoItem[] {
//   if (typeof valor !== "string") {
//     return [];
//   }

//   try {
//     const dados: unknown = JSON.parse(valor);

//     if (!Array.isArray(dados)) {
//       return [];
//     }

//     return dados
//       .filter((item: unknown): item is HistoricoItem => {
//         if (typeof item !== "object" || item === null) {
//           return false;
//         }

//         const registo = item as Record<string, unknown>;

//         return (
//           (registo.role === "user" ||
//             registo.role === "assistant") &&
//           typeof registo.content === "string"
//         );
//       })
//       .slice(-MAX_HISTORY_MESSAGES)
//       .map((item) => ({
//         role: item.role,
//         content: item.content.slice(0, 5000),
//       }));
//   } catch {
//     return [];
//   }
// }

// function validarRespostaTutor(valor: unknown): valor is RespostaTutor {
//   if (typeof valor !== "object" || valor === null) {
//     return false;
//   }

//   const resposta = valor as Record<string, unknown>;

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

// export async function POST(request: Request) {
//   try {
//     if (!apiKey || !ai) {
//       return Response.json(
//         {
//           error: "GEMINI_API_KEY não está configurada no servidor.",
//         },
//         { status: 500 },
//       );
//     }

//     const formData = await request.formData();

//     const disciplina = formData.get("disciplina");
//     const classe = formData.get("classe");
//     const tema = formData.get("tema");
//     const exercicio = formData.get("exercicio");
//     const mensagem = formData.get("mensagem");
//     const imagem = formData.get("imagem");

//     if (
//       typeof disciplina !== "string" ||
//       typeof classe !== "string" ||
//       typeof tema !== "string" ||
//       typeof exercicio !== "string" ||
//       typeof mensagem !== "string"
//     ) {
//       return Response.json(
//         { error: "Dados do pedido inválidos." },
//         { status: 400 },
//       );
//     }

//     if (
//       !disciplina.trim() ||
//       !classe.trim() ||
//       !tema.trim()
//     ) {
//       return Response.json(
//         { error: "Disciplina, classe e tema são obrigatórios." },
//         { status: 400 },
//       );
//     }

//     if (mensagem.length > 5000) {
//       return Response.json(
//         { error: "A mensagem é demasiado longa." },
//         { status: 400 },
//       );
//     }

//     let ficheiroImagem: File | null = null;

//     if (imagem !== null) {
//       if (!(imagem instanceof File)) {
//         return Response.json(
//           { error: "Ficheiro de imagem inválido." },
//           { status: 400 },
//         );
//       }

//       if (!ALLOWED_IMAGE_TYPES.includes(imagem.type)) {
//         return Response.json(
//           { error: "Formato de imagem não suportado." },
//           { status: 400 },
//         );
//       }

//       if (imagem.size > MAX_IMAGE_SIZE) {
//         return Response.json(
//           { error: "A imagem não pode ultrapassar 5 MB." },
//           { status: 400 },
//         );
//       }

//       ficheiroImagem = imagem;
//     }

//     if (!mensagem.trim() && !ficheiroImagem) {
//       return Response.json(
//         { error: "Escreve uma mensagem ou envia uma imagem." },
//         { status: 400 },
//       );
//     }

//     const historico = validarHistorico(
//       formData.get("historico"),
//     );

//     const instrucoes = criarInstrucoesTutor(
//       disciplina.trim(),
//       classe.trim(),
//       tema.trim(),
//       exercicio.trim(),
//     );

//     const contents: Array<{
//       role: "user" | "model";
//       parts: Array<
//         | { text: string }
//         | { inlineData: { mimeType: string; data: string } }
//       >;
//     }> = historico.map((item) => ({
//       role: item.role === "assistant" ? "model" as const : "user" as const,
//       parts: [{ text: item.content }],
//     }));

//     const partesAtuais: Array<
//       | { text: string }
//       | { inlineData: { mimeType: string; data: string } }
//     > = [];

//     if (ficheiroImagem) { 
//       const bytes = Buffer.from(
//         await ficheiroImagem.arrayBuffer(),
//       );

//       partesAtuais.push({
//         inlineData: {
//           mimeType: ficheiroImagem.type,
//           data: bytes.toString("base64"),
//         },
//       });
//     }

//     partesAtuais.push({
//       text: mensagem.trim() ||
//         "Analisa a fotografia enviada e ajuda-me a compreender este exercício.",
//     });

//     contents.push({
//       role: "user",
//       parts: partesAtuais,
//     });

//     const resultado = await ai.models.generateContent({
//       model,
//       contents,
//       config: {
//         systemInstruction: instrucoes,
//         responseMimeType: "application/json",
//         responseSchema: respostaSchema,
//         temperature: 0.5,
//         maxOutputTokens: 1200,
//       },
//     });

//     const textoResposta = resultado.text;

//     if (!textoResposta) {
//       throw new Error("O Gemini devolveu uma resposta vazia.");
//     }

//     let respostaInterpretada: unknown;

//     try {
//       respostaInterpretada = JSON.parse(textoResposta);
//     } catch {
//       console.error("Resposta inválida do Gemini:", textoResposta);

//       return Response.json(
//         {
//           error: "Não foi possível interpretar a resposta do tutor.",
//         },
//         { status: 502 },
//       );
//     }

//     if (!validarRespostaTutor(respostaInterpretada)) {
//       console.error(
//         "Formato inesperado devolvido pelo Gemini:",
//         respostaInterpretada,
//       );

//       return Response.json(
//         { error: "O tutor devolveu uma resposta inválida." },
//         { status: 502 },
//       );
//     }

//     return Response.json(respostaInterpretada);
//   } catch (error: unknown) {
//     console.error("ERRO NA API GEMINI TUTOR:", error);

//     const mensagemErro =
//       error instanceof Error
//         ? error.message
//         : "Erro inesperado ao comunicar com o Gemini.";

//     return Response.json(
//       {
//         error: mensagemErro,
//       },
//       { status: 500 },
//     );
//   }
// }
