// Вспомогательная функция для генерации случайной строки
function generateRandomString(length) {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < length; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
}

function sendMessage() {
    const input = document.querySelector('#messageInput');
    const messageText = input.value;
    
    if (!messageText.trim()) {
        alert('Сообщение не может быть пустым');
        return;
    }
    
    const message = {
        userId: "user" + generateRandomString(10),
        timestamp: Date.now(),
        text: messageText
    };

    saveMessage(message);
    input.value = "";
    displayMessages(getAllMessages());
}

function saveMessage(message) {
    const currentMessages = getAllMessages();
    currentMessages.push(message);
    localStorage.setItem("chatMessages", JSON.stringify(currentMessages));
}

function getAllMessages() {
    const storedMessages = localStorage.getItem("chatMessages");
    return storedMessages ? JSON.parse(storedMessages) : [];
}

function displayMessages(messages) {
    const chatBox = document.querySelector("#chatMessages");
    chatBox.innerHTML = ""; // Очищаем предыдущие сообщения
    
    messages.forEach((message) => {
        const messageDiv = document.createElement("div");
        messageDiv.className = "message";
        
        // Форматирование времени
        const time = new Date(message.timestamp);
        const timeString = `${time.getHours().toString().padStart(2, '0')}:${time.getMinutes().toString().padStart(2, '0')}`;
        
        messageDiv.innerHTML = `
            <span class="message-user">${message.userId}:</span>
           <p> <span class="message-text">${message.text}</span></p>
            <span class="message-time">${timeString}</span>
        `;
        
        chatBox.appendChild(messageDiv);
    });
    
    // Прокручиваем вниз к последнему сообщению
    chatBox.scrollTop = chatBox.scrollHeight;
}

window.onload = function() {
    // Кнопка отправки
    document.querySelector('#sendButton').addEventListener('click', sendMessage);
    
    // Enter для отправки
    document.querySelector('#messageInput').addEventListener('keypress', function(e) {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    });
    
    // Отображаем существующие сообщения
    displayMessages(getAllMessages());
    
    // Очистка чата (дополнительная функция)
    document.querySelector('#clearButton').addEventListener('click', function() {
        if (confirm('Очистить весь чат?')) {
            localStorage.removeItem("chatMessages");
            displayMessages([]);
        }
    });
};