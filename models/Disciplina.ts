// models/Disciplina.ts
import { Schema, model, models } from "mongoose";

const disciplinaSchema = new Schema(
  {
    nome: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true },
    descricao: { type: String, trim: true },
    activa: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const Disciplina = models.Disciplina || model("Disciplina", disciplinaSchema);