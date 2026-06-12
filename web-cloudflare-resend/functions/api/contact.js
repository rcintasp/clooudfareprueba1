export async function onRequestPost(context) {
  const { request, env } = context;

  let data;
  try {
    data = await request.json();
  } catch (error) {
    return new Response(
      JSON.stringify({ ok: false, message: "JSON inválido en la solicitud." }),
      { status: 400, headers: { "Content-Type": "application/json" } },
    );
  }

  const name = String(data.name || "").trim();
  const phone = String(data.phone || "").trim();
  const email = String(data.email || "").trim();
  const message = String(data.message || "").trim();
  const privacy = Boolean(data.privacy);
  const company = String(data.company || "").trim();

  if (company) {
    return new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  }

  if (!name) {
    return validationError("El nombre es obligatorio.");
  }

  if (!phone) {
    return validationError("El teléfono es obligatorio.");
  }

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return validationError("Email obligatorio y debe tener formato válido.");
  }

  if (!message) {
    return validationError("El mensaje es obligatorio.");
  }

  if (!privacy) {
    return validationError("Debes aceptar la política de privacidad.");
  }

  if (name.length > 100) {
    return validationError("El nombre no puede superar 100 caracteres.");
  }

  if (phone.length > 30) {
    return validationError("El teléfono no puede superar 30 caracteres.");
  }

  if (email.length > 150) {
    return validationError("El email no puede superar 150 caracteres.");
  }

  if (message.length > 2000) {
    return validationError("El mensaje no puede superar 2000 caracteres.");
  }

  const apiKey = env.RESEND_API_KEY;
  const toEmail = env.CONTACT_TO_EMAIL;
  const fromEmail = env.CONTACT_FROM_EMAIL;

  console.log(apiKey, toEmail, fromEmail);

  if (!apiKey || !toEmail || !fromEmail) {
    return new Response(
      JSON.stringify({
        ok: false,
        message:
          "Configuración de correo incompleta. Contacta al administrador.",
      }),
      { status: 500, headers: { "Content-Type": "application/json" } },
    );
  }

  const subject = "Nuevo mensaje desde la web";
  const receivedAt = new Date().toLocaleString("es-ES", {
    timeZone: "Europe/Madrid",
  });

  const textContent = `Nuevo mensaje desde la web\n\nNombre: ${name}\nTeléfono: ${phone}\nEmail: ${email}\nMensaje: ${message}\nFecha: ${receivedAt}`;
  const htmlContent = `
    <div style="font-family: Arial, sans-serif; color: #102a43;">
      <h1>Nuevo mensaje desde la web</h1>
      <p><strong>Nombre:</strong> ${escapeHtml(name)}</p>
      <p><strong>Teléfono:</strong> ${escapeHtml(phone)}</p>
      <p><strong>Email:</strong> ${escapeHtml(email)}</p>
      <p><strong>Mensaje:</strong><br />${escapeHtml(message).replace(/\n/g, "<br />")}</p>
      <p><strong>Fecha:</strong> ${escapeHtml(receivedAt)}</p>
    </div>
  `;

  const resendResponse = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: fromEmail,
      to: toEmail,
      reply_to: email,
      subject,
      text: textContent,
      html: htmlContent,
    }),
  });

  if (!resendResponse.ok) {
    return new Response(
      JSON.stringify({ ok: false, message: "No se pudo enviar el email." }),
      { status: 500, headers: { "Content-Type": "application/json" } },
    );
  }

  return new Response(JSON.stringify({ ok: true }), {
    status: 200,
    headers: {
      "Content-Type": "application/json",
    },
  });
}

function validationError(message) {
  return new Response(JSON.stringify({ ok: false, message }), {
    status: 400,
    headers: {
      "Content-Type": "application/json",
    },
  });
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
