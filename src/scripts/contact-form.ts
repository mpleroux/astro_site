// Send the contact form in the background so visitors stay on the page
const form = document.querySelector<HTMLFormElement>("#contact-form");
const statusMessage =
  document.querySelector<HTMLParagraphElement>("#contact-status");
const submitButton = form?.querySelector<HTMLButtonElement>(
  'button[type="submit"]',
);

const messages = {
  sending: "Sending…",
  success: "Thanks! Your message has been sent.",
  error: "Something went wrong. Please try again in a moment.",
} as const;

type FormState = keyof typeof messages;

// Show the current state and block repeat submits while a request is running
function setFormState(state: FormState): void {
  if (statusMessage) statusMessage.textContent = messages[state];
  if (submitButton) submitButton.disabled = state === "sending";
}

if (form) {
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    setFormState("sending");

    // Convert the fields to URL-encoded text, the only format Netlify accepts
    const body = new URLSearchParams();
    for (const [key, value] of new FormData(form)) {
      if (typeof value === "string") body.append(key, value);
    }

    try {
      const response = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body.toString(),
      });

      if (response.ok) form.reset();
      setFormState(response.ok ? "success" : "error");
    } catch {
      // Handle network failures, such as the visitor going offline
      setFormState("error");
    }
  });
}
