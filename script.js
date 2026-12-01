const chatForm = document.getElementById("chatForm");
const userInput = document.getElementById("userInput");
const chatWindow = document.getElementById("chatWindow");
const chatStatus = document.getElementById("chatStatus");
const sendBtn = document.getElementById("sendBtn");

// Replace this sample address with the URL of your deployed Cloudflare Worker.
const WORKER_URL = "https://loreal-chatbot.your-subdomain.workers.dev/";

const conversationHistory = [
  {
    role: "system",
    content:
      "You are a friendly L'Oréal beauty assistant. Help only with L'Oréal products, beauty, skincare, makeup, haircare, fragrance, and personal beauty routines or recommendations. If asked about something unrelated, politely explain that you can help with beauty topics and invite a relevant question. Ask a brief follow-up when useful to personalize a recommendation. Do not invent product ingredients, claims, prices, availability, or product details; say when you are unsure. Do not diagnose or treat medical conditions. For persistent irritation or health concerns, recommend speaking with a qualified healthcare professional. Keep replies warm, clear, and concise.",
  },
];

function addMessage(role, text) {
  const message = document.createElement("div");
  message.classList.add("message", role);

  const label = document.createElement("span");
  label.classList.add("message-label");
  label.textContent = role === "user" ? "You" : "L'Oréal Beauty Assistant";

  const content = document.createElement("p");
  content.classList.add("message-content");
  content.textContent = text;

  message.append(label, content);
  chatWindow.append(message);
  chatWindow.scrollTop = chatWindow.scrollHeight;
}

addMessage(
  "assistant",
  "Hi! I'm here to help you explore L'Oréal beauty. What are you looking for today?",
);

chatForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const message = userInput.value.trim();
  if (!message) return;

  addMessage("user", message);
  userInput.value = "";
  userInput.disabled = true;
  sendBtn.disabled = true;
  chatForm.setAttribute("aria-busy", "true");
  chatStatus.textContent = "Thinking...";

  try {
    if (WORKER_URL.includes("your-subdomain")) {
      throw new Error(
        "Add your deployed Cloudflare Worker URL in script.js before using the chat.",
      );
    }

    const response = await fetch(WORKER_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        messages: [...conversationHistory, { role: "user", content: message }],
      }),
    });

    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.error?.message || "The Worker request failed.");
    }

    const reply = data.choices?.[0]?.message?.content;
    if (typeof reply !== "string" || !reply.trim()) {
      throw new Error("The Worker returned an unexpected response.");
    }

    conversationHistory.push(
      { role: "user", content: message },
      { role: "assistant", content: reply },
    );
    addMessage("assistant", reply);
    chatStatus.textContent = "";
  } catch (error) {
    console.error("Unable to get a chatbot response:", error);
    chatStatus.textContent = error.message;
    addMessage(
      "assistant",
      "Sorry, I couldn't get a response just now. Please check the chat setup and try again.",
    );
  } finally {
    userInput.disabled = false;
    sendBtn.disabled = false;
    chatForm.removeAttribute("aria-busy");
    userInput.focus();
  }
});
