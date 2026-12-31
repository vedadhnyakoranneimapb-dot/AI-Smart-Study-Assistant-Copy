const form = document.getElementById("chat-form");
const input = document.getElementById("question");
const chat = document.getElementById("chat");
const send = document.getElementById("send");

function addMessage(who, text, topic) {
  const item = document.createElement("div");
  item.className = "message " + who;
  const label = document.createElement("b");
  label.textContent = who === "user" ? "You" : (topic ? "Assistant · " + topic : "Assistant");
  const body = document.createElement("div");
  body.textContent = text;
  item.appendChild(label);
  item.appendChild(document.createElement("br"));
  item.appendChild(body);
  chat.appendChild(item);
  chat.scrollTop = chat.scrollHeight;
}
async function ask(question) {
  addMessage("user", question);
  send.disabled = true;
  try {
    const response = await fetch("/ask", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({message: question})
    });
    const data = await response.json();
    addMessage("bot", data.answer || "Sorry, something went wrong.", data.topic);
  } catch (error) {
    addMessage("bot", "Could not connect to the server. Please check that the app is running.");
  } finally {
    send.disabled = false;
    input.focus();
  }
}
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const question = input.value.trim();
  if (!question) return;
  input.value = "";
  ask(question);
});
document.querySelectorAll(".suggestion").forEach(button => {
  button.addEventListener("click", () => ask(button.dataset.q));
});
document.getElementById("clear").addEventListener("click", () => {
  chat.innerHTML = '<div class="message bot"><b>Assistant</b><br>Chat cleared. Ask me a new study question!</div>';
});
