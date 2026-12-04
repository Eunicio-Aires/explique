
type StudentSelectorProps = {
  value: boolean | null;
  onChange: (value: boolean) => void;
};

export default function StudentSelector({
  value,
  onChange,
}: StudentSelectorProps) {
  return (
    <div>
      <label className="mb-3 block text-sm font-semibold text-slate-700">
        É estudante atualmente?
      </label>

      <div className="grid grid-cols-2 gap-3">
        {[
          { label: "Sim, sou estudante", value: true },
          { label: "Não", value: false },
        ].map((option) => (
          <button
            key={option.label}
            type="button"
            onClick={() => onChange(option.value)}
            className={`rounded-xl border p-4 text-sm font-medium transition ${
              value === option.value
                ? "border-blue-600 bg-blue-50 text-blue-700"
                : "border-slate-200 text-slate-600 hover:border-blue-300"
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}
