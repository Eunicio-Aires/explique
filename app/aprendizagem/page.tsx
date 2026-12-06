`use client`;
import TutorIA from "@/components/aprendizagem/TutorIA";

export default function FisicaPage() {
  return (
    <TutorIA
      disciplina="Matematica"
      classe="11.ª classe"
      tema="equações exponenciais"
      exercicio="Resolve a seguinte equação exponencial em \(\mathbb{R}\) (conjunto dos números reais):
      \(2^{x+1}+2^{x}=24\)"
    />
  );
}