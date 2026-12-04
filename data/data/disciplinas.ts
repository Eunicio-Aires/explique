import type { Disciplina } from "@/types/aprendizagem";

export const disciplinas: Disciplina[] = [
  {
    id: "fisica-8",
    nome: "Física",
    classe: "8ª Classe",
    descricao: "Aprende os fundamentos da Física através de explicações, exemplos e exercícios.",
    modulos: [
      {
        id: "introducao-fisica",
        titulo: "Introdução à Física",
        descricao: "Conhece a Física e a sua importância no nosso dia a dia.",
        aulas: [
          {
            id: "o-que-e-fisica",
            titulo: "O que é a Física?",
            descricao: "Introdução ao estudo da Física.",
            conteudo: [
              "A Física é uma ciência que estuda a natureza, a matéria, a energia e os fenómenos que acontecem à nossa volta.",
              "Está presente em muitas situações do nosso quotidiano, como o movimento de um carro, a queda de um objecto, a luz e o som.",
              "A Física permite compreender como e por que razão esses fenómenos acontecem."
            ],
            exemplos: [
              {
                pergunta: "Por que razão uma bola cai quando a largamos?",
                resolucao:
                  "A bola cai devido à força da gravidade, que atrai os objectos em direcção à Terra."
              }
            ],
            exercicios: [
              {
                id: "ex-1",
                pergunta: "Qual é o principal objecto de estudo da Física?",
                opcoes: [
                  "Apenas os seres vivos",
                  "A matéria, a energia e os fenómenos naturais",
                  "Apenas os números",
                  "Apenas os planetas"
                ],
                respostaCorreta: "A matéria, a energia e os fenómenos naturais",
                explicacao:
                  "Correcto! A Física procura compreender a matéria, a energia e os fenómenos naturais."
              },
              {
                id: "ex-2",
                pergunta: "Qual destas situações está relacionada com a Física?",
                opcoes: [
                  "O crescimento de uma planta",
                  "A queda de uma pedra",
                  "A classificação dos animais",
                  "A escrita de um poema"
                ],
                respostaCorreta: "A queda de uma pedra",
                explicacao:
                  "A queda de uma pedra envolve movimento e gravidade, fenómenos estudados pela Física."
              }
            ]
          },
          {
            id: "grandezas-fisicas",
            titulo: "Grandezas físicas",
            descricao: "Compreende o que são grandezas físicas e como podem ser medidas.",
            conteudo: [
              "Uma grandeza física é uma propriedade que pode ser medida.",
              "Alguns exemplos são o comprimento, a massa, o tempo e a temperatura.",
              "Para medir uma grandeza, utilizamos instrumentos e unidades de medida."
            ],
            exemplos: [
              {
                pergunta: "Como podemos medir o comprimento de uma mesa?",
                resolucao:
                  "Podemos utilizar uma fita métrica ou uma régua. O resultado pode ser expresso em metros ou centímetros."
              }
            ],
            exercicios: [
              {
                id: "ex-3",
                pergunta: "Qual destas opções representa uma grandeza física?",
                opcoes: ["Beleza", "Comprimento", "Alegria", "Coragem"],
                respostaCorreta: "Comprimento",
                explicacao:
                  "O comprimento é uma grandeza física porque pode ser medido."
              }
            ]
          }
        ]
      }
    ]
  }
];