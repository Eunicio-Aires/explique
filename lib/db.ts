// import mongoose from "mongoose";

// const uri = process.env.MONGODB_URI;
// if (!uri) throw new Error("Falta MONGODB_URI no .env.local");

// // Guardamos a ligação numa variável global.
// // Em desenvolvimento o Next.js recarrega o código muitas vezes,
// // e sem isto abriria uma ligação nova a cada recarga.
// const g = globalThis as unknown as { _mongoose?: Promise<typeof mongoose> };

// export function connectDB() {
//   if (!g._mongoose) g._mongoose = mongoose.connect(uri!);
//   return g._mongoose;
// }

import mongoose from 'mongoose'

const MONGODB_URI = process.env.MONGODB_URI as string

if (!MONGODB_URI) {
  throw new Error('⚠️ Defina a variável de ambiente MONGODB_URI no .env.local')
}

// Tipagem segura para o cache
interface MongooseGlobal {
  conn: typeof mongoose | null
  promise: Promise<typeof mongoose> | null
}

// Adiciona a propriedade ao objeto global
declare global {
  // eslint-disable-next-line no-var
  var mongooseGlobal: MongooseGlobal | undefined
}

// Inicializa o cache se ainda não existir
const cached: MongooseGlobal = global.mongooseGlobal ?? {
  conn: null,
  promise: null,
}

export async function connectDB() {
  if (cached.conn) return cached.conn

  if (!cached.promise) {
    cached.promise = mongoose.connect(MONGODB_URI, {
      dbName: 'explique',
      bufferCommands: false,
    })
  }

  
  try {
    cached.conn = await cached.promise
  } catch (error) {
    cached.promise = null
    throw error
  }

  global.mongooseGlobal = cached
  return cached.conn
}