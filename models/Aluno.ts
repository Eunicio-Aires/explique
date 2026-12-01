import { Schema, model, models, type InferSchemaType, type Model } from "mongoose";

const REGEX_TELEFONE_MZ = /^\+258(82|83|84|85|86|87)\d{7}$/;

export const PROVINCIAS_MZ = [
  "Niassa",
  "Cabo Delgado",
  "Nampula",
  "Zambézia",
  "Tete",
  "Manica",
  "Sofala",
  "Inhambane",
  "Gaza",
  "Maputo Província",
  "Maputo Cidade",
] as const;

const AlunoSchema = new Schema(
  {
    telefone: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      match: [REGEX_TELEFONE_MZ, "Número inválido. Use o formato +2588XXXXXXXX."],
    },
    nome: { type: String, trim: true, maxlength: 80 },
    classe: { type: Number, min: 8, max: 12 },
    escola: { type: String, trim: true, maxlength: 120 },
    provincia: { type: String, enum: PROVINCIAS_MZ },
    disciplinas: { type: [String], default: [] }, // chaves de DISCIPLINAS
    objetivo: { type: String, trim: true, maxlength: 200 },
    dataExame: { type: Date },

    // Menores: contacto do encarregado e consentimento
    maiorDeIdade: { type: Boolean, default: false },
    telefoneEncarregado: {
      type: String,
      trim: true,
      validate: {
        validator(this: { maiorDeIdade?: boolean }, valor?: string) {
          if (this.maiorDeIdade) return true;
          return Boolean(valor && REGEX_TELEFONE_MZ.test(valor));
        },
        message: "Contacto do encarregado obrigatório para menores (+2588XXXXXXXX).",
      },
    },
    consentimentoEncarregado: { type: Boolean, default: false },
    dataConsentimentoEncarregado: { type: Date },

    integracaoConcluida: { type: Boolean, default: false }, // antigo "onboarded"

    // Sequência de estudo (com perdão de 1 dia)
    sequenciaDias: { type: Number, default: 0, min: 0 }, // antigo "streakCount"
    ultimaDataEstudo: { type: String, match: /^\d{4}-\d{2}-\d{2}$/ }, // AAAA-MM-DD (hora de Maputo)
  },
  {
    timestamps: {
      createdAt: "criadoEm",
      updatedAt: "atualizadoEm",
    },
  }
);

export type AlunoDoc = InferSchemaType<typeof AlunoSchema>;
export const Aluno: Model<AlunoDoc> =
  (models.Aluno as Model<AlunoDoc>) ||
  model<AlunoDoc>("Aluno", AlunoSchema);