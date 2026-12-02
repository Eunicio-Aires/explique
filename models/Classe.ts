// models/Classe.ts
import { Schema, model, models } from "mongoose";

const classeSchema = new Schema(
  {
    numero: { type: Number, required: true, unique: true }, // 8, 9, 10, 11, 12
    nome: { type: String, required: true },                 // "10.ª classe"
    ciclo: { type: String },                                // ex.: "1.º ciclo", "2.º ciclo"
  },
  { timestamps: true }
);

export const Classe = models.Classe || model("Classe", classeSchema);