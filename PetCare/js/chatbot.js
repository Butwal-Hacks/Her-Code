
function getApiKey() {
    return localStorage.getItem('gemini_api_key');
}

// Save API key
function saveApiKey() {
    const key = prompt(
        'Enter your Gemini API key:\n\n' +
        'Get it from:\nhttps://aistudio.google.com/app/apikey\n\n' +
        '⚠️ Do NOT use Google Cloud or Firebase keys'
    );

    if (key && key.trim()) {
        localStorage.setItem('gemini_api_key', key.trim());
        alert('API key saved! Reload the page if needed.');
    }
}

// Toggle chatbot
function toggleChatbot() {
    document.getElementById('chatbotWindow').classList.toggle('active');
}

// Add message to chat
function addChatMessage(text, isUser) {
    const messagesDiv = document.getElementById('chatMessages');
    const messageDiv = document.createElement('div');

    messageDiv.className = 'chat-message ' + (isUser ? 'user' : 'bot');

    const bubble = document.createElement('div');
    bubble.className = 'message-bubble';
    bubble.textContent = text;

    messageDiv.appendChild(bubble);
    messagesDiv.appendChild(messageDiv);
    messagesDiv.scrollTop = messagesDiv.scrollHeight;
}

// Send message to Gemini
async function sendChatMessage() {
    const input = document.getElementById('chatInput');
    const message = input.value.trim();
    if (!message) return;

    const apiKey = getApiKey();
    if (!apiKey) {
        alert('Please add your Gemini API key first (⚙️)');
        return;
    }

    addChatMessage(message, true);
    input.value = '';
    addChatMessage('Thinking… 🐾', false);

    try {
        const response = await fetch(
            `https://generativelanguage.googleapis.com/v1/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
            {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    contents: [{
                        role: 'user',
                        parts: [{
                            text: `You are a friendly pet care assistant. Reply briefly:\n${message}`
                        }]
                    }]
                })
            }
        );

        const data = await response.json();

        // remove "Thinking..."
        const messagesDiv = document.getElementById('chatMessages');
        messagesDiv.removeChild(messagesDiv.lastChild);

        if (data.error) {
            addChatMessage('Error: ' + data.error.message, false);
            return;
        }

        const reply =
            data?.candidates?.[0]?.content?.parts?.[0]?.text;

        if (reply) {
            addChatMessage(reply, false);
        } else {
            addChatMessage('No response received. Try again.', false);
        }

    } catch (err) {
        const messagesDiv = document.getElementById('chatMessages');
        messagesDiv.removeChild(messagesDiv.lastChild);
        addChatMessage('Connection error. Check internet or API key.', false);
    }
}

// Enter key to send
document.addEventListener('DOMContentLoaded', () => {
    const chatInput = document.getElementById('chatInput');
    chatInput?.addEventListener('keydown', e => {
        if (e.key === 'Enter') sendChatMessage();
    });

    if (!getApiKey()) {
        setTimeout(() => {
            addChatMessage(
                // 'Welcome! 🐶\n\nClick ⚙️ to add your Gemini API key.\n\nGet it from:\nhttps://aistudio.google.com/app/apikey',
                // false
            );
        }, 500);
    }
});
