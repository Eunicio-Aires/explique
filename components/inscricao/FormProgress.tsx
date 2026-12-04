
import { CheckCircle2, UserRound } from "lucide-react";

type FormProgressProps = {
  etapa: 1 | 2;
};

export default function FormProgress({
  etapa,
}: FormProgressProps) {
  return (
    <div className="mb-8">
      <div className="mb-3 flex justify-between text-sm">
        <span className="font-semibold text-blue-700">
          Etapa {etapa} de 2
        </span>
        <span className="text-slate-500">
          {etapa === 1 ? "Perfil académico" : "Dados pessoais"}
        </span>
      </div>

      <div className="h-2 overflow-hidden rounded-full bg-slate-200">
        <div
          className={`h-full rounded-full bg-blue-700 transition-all duration-500 ${
            etapa === 1 ? "w-1/2" : "w-full"
          }`}
        />
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <div className={`flex items-center gap-2 text-sm ${
          etapa === 1 ? "font-semibold text-blue-700" : "text-green-600"
        }`}>
          <CheckCircle2 size={18} />
          Perfil académico
        </div>

        <div className={`flex items-center gap-2 text-sm ${
          etapa === 2 ? "font-semibold text-blue-700" : "text-slate-400"
        }`}>
          <UserRound size={18} />
          Dados pessoais
        </div>
      </div>
    </div>
  );
}
