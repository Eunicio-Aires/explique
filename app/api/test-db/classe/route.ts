import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";
import { connectDB } from "@/lib/db";
import { Classe } from "@/models/Classe";

// export const dynamic = "force-dynamic";

export async function POST(req: NextRequest): Promise<NextResponse> {
  try {
    await connectDB();

    const body = await req.json();
    const numero = Number(body?.numero);
    const nome = typeof body?.nome === "string" ? body.nome.trim() : "";
    const ciclo = typeof body?.ciclo === "string" ? body.ciclo.trim() : undefined;

    if (!Number.isInteger(numero) || numero < 8 || numero > 12) {
      return NextResponse.json(
        { ok: false, mensagem: "O campo 'numero' deve ser um inteiro entre 8 e 12." },
        { status: 400 }
      );
    }

    if (!nome) {
      return NextResponse.json(
        { ok: false, mensagem: "O campo 'nome' é obrigatório (ex.: '10.ª classe')." },
        { status: 400 }
      );
    }

    const classeCriada = await Classe.create({
      numero,
      nome,
      ...(ciclo ? { ciclo } : {}),
    });

    return NextResponse.json(
      { ok: true, data: classeCriada },
      { status: 201 }
    );
  } catch (erro: unknown) {
    if (
      typeof erro === "object" &&
      erro !== null &&
      "code" in erro &&
      (erro as { code?: number }).code === 11000
    ) {
      return NextResponse.json(
        { ok: false, mensagem: "Já existe uma classe registada com esse número." },
        { status: 409 }
      );
    }

    if (erro instanceof mongoose.Error.ValidationError) {
      return NextResponse.json(
        { ok: false, mensagem: "Erro de validação nos dados da classe.", detalhes: erro.errors },
        { status: 400 }
      );
    }

    console.error("Erro ao criar classe:", erro);
    return NextResponse.json(
      { ok: false, mensagem: "Erro interno ao criar classe." },
      { status: 500 }
    );
  }
}