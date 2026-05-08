function isLocalizedText(value) {
  // Esta função verifica se um campo possui exatamente a estrutura
  // esperada para textos bilíngues: { pt: "...", en: "..." }.
  if (!value || typeof value !== "object") {
    return false;
  }

  return typeof value.pt === "string" && typeof value.en === "string";
}

export function validateHeroPayload(payload) {
  // Antes de salvar ou editar um herói, validamos o corpo da requisição.
  // Isso evita que a API aceite dados incompletos ou em formato incorreto.
  if (!payload || typeof payload !== "object") {
    return {
      success: false,
      error: "Payload invalido."
    };
  }

  const requiredLocalizedFields = [
    "name",
    "city",
    "power",
    "team",
    "description",
    "catchphrase"
  ];

  for (const field of requiredLocalizedFields) {
    // Cada campo obrigatório precisa existir em português e inglês.
    if (!isLocalizedText(payload[field])) {
      return {
        success: false,
        error: `O campo ${field} precisa conter pt e en.`
      };
    }
  }

  // Além dos textos, também conferimos os campos simples do objeto.
  if (
    typeof payload.slug !== "string" ||
    typeof payload.color !== "string" ||
    typeof payload.image !== "string"
  ) {
    return {
      success: false,
      error: "Os campos slug, color e image precisam ser strings."
    };
  }

  return {
    success: true,
    // Retornamos apenas os dados que a aplicação espera persistir.
    data: {
      slug: payload.slug,
      color: payload.color,
      image: payload.image,
      name: payload.name,
      city: payload.city,
      power: payload.power,
      team: payload.team,
      description: payload.description,
      catchphrase: payload.catchphrase
    }
  };
}
