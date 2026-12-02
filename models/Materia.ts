// models/Materia.ts
import { Schema, model, models } from "mongoose";

const materiaSchema = new Schema(
  {
    disciplina: { type: Schema.Types.ObjectId, ref: "Disciplina", required: true },
    classe: { type: Schema.Types.ObjectId, ref: "Classe", required: true },
    titulo: { type: String, required: true, trim: true },   // "Factorização"
    slug: { type: String, required: true, lowercase: true },
    ordem: { type: Number, default: 0 },                    // posição dentro da disciplina/classe
    prerequisitos: [{ type: Schema.Types.ObjectId, ref: "Materia" }],
  },
  { timestamps: true }
);

// Dentro da mesma disciplina e classe, o slug não se repete
materiaSchema.index({ disciplina: 1, classe: 1, slug: 1 }, { unique: true });

export const Materia = models.Materia || model("Materia", materiaSchema);