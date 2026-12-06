`use client`;
import TutorIA from "@/components/aprendizagem/TutorIA";

export default function FisicaPage() {
  return (
    <TutorIA
      disciplina="Matematica"
      classe="8.ª Classe"
      tema="equações do 1.º grau com uma incógnita"
      exercicio="Resolve a seguinte equação em \(\mathbb{Q}\) (conjunto dos números racionais): 3(x-2)+4=2x+5"
    />
  );
}