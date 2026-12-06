`use client`;
import TutorIA from "@/components/aprendizagem/TutorIA";

export default function FisicaPage() {
  return (
    <TutorIA
      disciplina="Matematica"
      classe="12.ª classe"
      tema="números complexos"
          exercicio="Considera o número complexo:
    \(z=\frac{2+2\sqrt{3}i}{1+\sqrt{3}i}\quad \text{ou,\ para\ um\ desafio\ maior,\ seja\ }w=-1+\sqrt{3}i\)
    Vamos resolver o seguinte problema completo com \(w = -1 + \sqrt{3}i\):
    Determina o valor de \(w^{6}\) na forma algébrica, utilizando a forma trigonométrica."
        />
  );
}