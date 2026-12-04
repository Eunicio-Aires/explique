export type Exercicio = {
  id: string;
  pergunta: string;
  opcoes: string[];
  respostaCorreta: string;
  explicacao: string;
};

export type Aula = {
  id: string;
  titulo: string;
  descricao: string;
  conteudo: string[];
  exemplos: {
    pergunta: string;
    resolucao: string;
  }[];
  exercicios: Exercicio[];
};

export type Modulo = {
  id: string;
  titulo: string;
  descricao: string;
  aulas: Aula[];
};

export type Disciplina = {
  id: string;
  nome: string;
  classe: string;
  descricao: string;
  modulos: Modulo[];
};
