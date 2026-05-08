import { NextResponse } from "next/server";
import { deleteHero, getHeroById, updateHero } from "@/lib/heroes";
import { validateHeroPayload } from "@/lib/hero-validation";

async function getId(context) {
  // Nas rotas dinâmicas do Next, o id vem em params.
  // Convertê-lo para número ajuda a comparar com nossos dados.
  const params = await context.params;
  return Number(params.id);
}

export async function GET(request, context) {
  // GET por id retorna um único herói.
  const id = await getId(context);
  const hero = getHeroById(id);

  if (!hero) {
    // 404 significa "não encontrado".
    return NextResponse.json({ error: "Heroi nao encontrado." }, { status: 404 });
  }

  return NextResponse.json(hero);
}

export async function PUT(request, context) {
  // PUT atualiza um herói existente.
  const id = await getId(context);
  const body = await request.json();
  const validation = validateHeroPayload(body);

  if (!validation.success) {
    return NextResponse.json({ error: validation.error }, { status: 400 });
  }

  const hero = updateHero(id, validation.data);

  if (!hero) {
    return NextResponse.json({ error: "Heroi nao encontrado." }, { status: 404 });
  }

  return NextResponse.json(hero);
}

export async function DELETE(request, context) {
  // DELETE remove o herói pelo id informado na URL.
  const id = await getId(context);
  const hero = deleteHero(id);

  if (!hero) {
    return NextResponse.json({ error: "Heroi nao encontrado." }, { status: 404 });
  }

  return NextResponse.json({
    message: "Heroi removido com sucesso.",
    hero
  });
}
