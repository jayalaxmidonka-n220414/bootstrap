function send() {
    let input = document.getElementById("input");
    let text = input.value.trim();

    if (text === "") return;

    let chatBox = document.getElementById("chatBox");

    // User message
    let userMsg = document.createElement("div");
    userMsg.className = "message user";
    userMsg.innerText = text;
    chatBox.appendChild(userMsg);

    // Typing indicator
    let typing = document.createElement("div");
    typing.className = "message bot typing";
    typing.innerText = "Typing...";
    chatBox.appendChild(typing);

    chatBox.scrollTop = chatBox.scrollHeight;

    setTimeout(() => {
        typing.remove();

        let botMsg = document.createElement("div");
        botMsg.className = "message bot";
        botMsg.innerText = getReply(text);
        chatBox.appendChild(botMsg);

        chatBox.scrollTop = chatBox.scrollHeight;
    }, 800);

    input.value = "";
}

function getReply(msg) {
    msg = msg.toLowerCase();

    if (msg.includes("hello") || msg.includes("hi")) return "Hello! 👋";
    if (msg.includes("name")) return "I'm Chimtu AI 🤖";
    if (msg.includes("how are you")) return "I'm doing great 😊";
    if (msg.includes("bye")) return "Goodbye! 👋";

    return "This is a professional frontend demo 🚀";
}

function handleKey(e) {
    if (e.key === "Enter") send();
}

function newChat() {
    document.getElementById("chatBox").innerHTML =
        '<div class="message bot">New chat started 🚀</div>';
}