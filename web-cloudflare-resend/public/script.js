const form = document.getElementById("contact-form");
const status = document.getElementById("form-status");
const submitButton = document.getElementById("submit-button");

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const formData = new FormData(form);
  const payload = {
    name: formData.get("name")?.toString().trim(),
    phone: formData.get("phone")?.toString().trim(),
    email: formData.get("email")?.toString().trim(),
    message: formData.get("message")?.toString().trim(),
    privacy: formData.get("privacy") === "on",
    company: formData.get("company")?.toString().trim(),
  };

  status.textContent = "Enviando mensaje...";
  status.className = "form-status";
  submitButton.disabled = true;

  try {
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    const result = await response.json();

    if (!response.ok || !result.ok) {
      throw new Error(result?.message || "Error al enviar el formulario.");
    }

    status.textContent =
      "Mensaje enviado correctamente. Te responderemos lo antes posible.";
    status.className = "form-status success";
    form.reset();
  } catch (error) {
    status.textContent =
      error.message ||
      "Ocurrió un error inesperado. Por favor, inténtalo de nuevo.";
    status.className = "form-status error";
  } finally {
    submitButton.disabled = false;
  }
});
