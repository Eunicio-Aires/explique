// import { connectDB } from "@/lib/db";

// export async function GET() {
//   const m = await connectDB();
//   return Response.json({ ok: true, base: m.connection.name });
// }

import { NextResponse } from "next/server";
import mongoose from "mongoose";
import { connectDB } from "@/lib/db"; // ajusta o caminho conforme o teu projeto

export async function GET() {
  const inicio = Date.now();

  try {
    await connectDB();

    // Garante que o ping ao servidor MongoDB responde de facto
    const adminDb = mongoose.connection.db?.admin();
    const ping = adminDb ? await adminDb.ping() : null;

    return NextResponse.json(
      {
        ok: true,
        mensagem: "Conexão ao MongoDB estabelecida com sucesso.",
        baseDeDados: mongoose.connection.name,
        estadoConexao: mongoose.connection.readyState, // 1 = conectado
        pingOk: ping?.ok === 1,
        latenciaMs: Date.now() - inicio,
      },
      { status: 200 }
    );
  } catch (erro) {
    console.error("Erro ao testar conexão com o MongoDB:", erro);

    return NextResponse.json(
      {
        ok: false,
        mensagem: "Falha ao conectar ao MongoDB.",
        latenciaMs: Date.now() - inicio,
        detalhe: erro instanceof Error ? erro.message : "Erro desconhecido",
      },
      { status: 500 }
    );
  }
}