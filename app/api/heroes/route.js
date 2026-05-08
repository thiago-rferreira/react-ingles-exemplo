import { NextResponse } from "next/server";
import { createHero, getHeroes } from "@/lib/heroes";
import { validateHeroPayload } from "@/lib/hero-validation";

export async function GET() {
  // GET lista todos os heróis cadastrados.
  const heroes = getHeroes();

  return NextResponse.json({
    items: heroes,
    total: heroes.length
  });
}

export async function POST(request) {
  // O corpo da requisição chega em formato JSON.
  const body = await request.json();
  const validation = validateHeroPayload(body);

  // Se os dados não forem válidos, devolvemos erro 400.
  if (!validation.success) {
    return NextResponse.json({ error: validation.error }, { status: 400 });
  }

  // Se estiver tudo certo, criamos o herói e retornamos status 201.
  const hero = createHero(validation.data);
  return NextResponse.json(hero, { status: 201 });
}
