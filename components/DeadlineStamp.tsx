import { categoryLabel, daysUntil } from "@/lib/format";
import type { Item } from "@/lib/types";

/** Selo com o prazo: dia, mês e quantos dias faltam. Sem prazo, mostra a categoria. */
export default function DeadlineStamp({ item }: { item: Pick<Item, "deadline" | "category"> }) {
  if (!item.deadline) {
    return (
      <div className="stamp none">
        <span className="month">{categoryLabel(item.category)}</span>
      </div>
    );
  }

  const date = new Date(`${item.deadline}T12:00:00Z`);
  const day = date.getUTCDate();
  const month = date
    .toLocaleDateString("pt-PT", { month: "short", timeZone: "UTC" })
    .replace(".", "");
  const left = daysUntil(item.deadline);

  let status: string;
  let tone: string;
  if (left < 0) {
    status = "Prazo terminado";
    tone = "past";
  } else if (left === 0) {
    status = "Termina hoje";
    tone = "soon";
  } else if (left === 1) {
    status = "Falta 1 dia";
    tone = "soon";
  } else {
    status = `Faltam ${left} dias`;
    tone = left <= 7 ? "soon" : "";
  }

  return (
    <div className={`stamp ${tone}`.trim()} aria-label={`Prazo: ${day} de ${month}. ${status}`}>
      <span className="day">{day}</span>
      <span className="month">{month}</span>
      <span className="left">{status}</span>
    </div>
  );
}
