export type MensagemTutor = {
  role: "user" | "assistant";
  content: string;
};

export type RespostaTutor = {
  titulo: string;
  mensagem: string;
  modo: "explicacao" | "pergunta" | "pista" | "correcao" | "conclusao";
  pergunta: string | null;
  opcoes: string[];
  respostaEsperada: string | null;
};