
export type PreferenciaContacto =
  | "WhatsApp"
  | "Chamada telefónica"
  | "Email";

export type DadosAcademicos = {
  estudante: boolean;
  escola?: string;
  classe?: string;
  disciplinas: string[];
};

export type DadosPessoais = {
  nomeCompleto: string;
  telefone: string;
  email: string;
  dataNascimento?: string;
  genero?: string;
  provincia: string;
  cidade: string;
  bairro?: string;
  contactoPreferido: PreferenciaContacto;
};

export type Inscricao = {
  academico: DadosAcademicos;
  pessoal: DadosPessoais;
  consentimento: boolean;
};

export type InscricaoResponse = {
  success: boolean;
  message: string;
  inscricaoId?: string;
};