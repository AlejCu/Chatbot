//Bot Answers
const botResponses = {
    "hello": "Hello! How are you doing today?",
    "goodbye": "goodbye! Have a great day!",
    "bye": "goodbye! Have a great day!",
    "how are you": "I'm just a bot, but I'm here to help you or talk!",
    "who are you": "I'm a simple chatbot created to assist you.",
    ":)": "I can also do one of these :)",
    ":(": "Don't be sad! I'm here to help :)",
    "help": "Sure! Ask me anything.",
    "default": "I am sorry my answers are limited. Can you try asking something else?"
};

const chatBox = document.getElementById('chat-box');
const chatForm = document.getElementById('chat-form');
const userInput = document.getElementById('user-input');

//Function to add user message
function addUserMessage(message) {
    const userMsgContainer = document.createElement('div');
    userMsgContainer.className = 'user-msg-container';
    userMsgContainer.innerHTML = `
        <div class="user-msg-child">
            <p>${message}</p>
        </div>
    `;
    chatBox.appendChild(userMsgContainer);
    chatBox.scrollTop = chatBox.scrollHeight;
}

//Function to add bot message
function addBotMessage(message, isHtml = false) {
    const botMsgContainer = document.createElement('div');
    botMsgContainer.className = 'bot-msg-container';
    botMsgContainer.innerHTML = `
        <div class="bot-msg-child">
            ${isHtml ? message : `<p>${message}</p>`}
        </div>
    `;
    chatBox.appendChild(botMsgContainer);
    chatBox.scrollTop = chatBox.scrollHeight;
}

//Function to get the bot response
function getBotResponse(userText) {
    const text = userText.trim().toLowerCase();
    return botResponses[text] || botResponses["default"];
}

//Event listener for form submission
chatForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const message = userInput.value.trim();
    if (message === "") return;
    addUserMessage(message);
    userInput.value = "";
    setTimeout(() => {
        const botReply = getBotResponse(message);
        if (botReply === botResponses["default"]) {
            // Genera la lista de opciones (excluyendo "default")
            const options = Object.keys(botResponses)
                .filter(key => key !== "default")
                .map(key => `<li>${key}</li>`)
                .join("");
            const html = `<p>${botReply}</p><p>Available options:</p><ul>${options}</ul>`;
            addBotMessage(html, true);
        } else {
            addBotMessage(botReply);
        }
    }, 500);
});