export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Corpo JSON inválido" }, { status: 400 });
  }

  if (typeof body !== "object" || body === null) {
    return Response.json({ error: "Corpo inválido" }, { status: 400 });
  }

  const { name, email, service, message } = body as Record<string, unknown>;

  if (
    typeof name !== "string" ||
    !name.trim() ||
    typeof email !== "string" ||
    !email.trim() ||
    typeof message !== "string" ||
    !message.trim()
  ) {
    return Response.json(
      { error: "Os campos nome, e-mail e mensagem são obrigatórios" },
      { status: 400 },
    );
  }

  const endpoint = process.env.CONTACT_WEBHOOK_URL;
  if (!endpoint) {
    return Response.json(
      { error: "CONTACT_WEBHOOK_URL não está configurado" },
      { status: 501 },
    );
  }

  try {
    await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, service, message }),
    });
  } catch {
    return Response.json({ error: "Falha ao entregar o formulário" }, { status: 502 });
  }

  return Response.json({ ok: true });
}
