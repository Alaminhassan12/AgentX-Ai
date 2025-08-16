document.addEventListener('DOMContentLoaded', () => {
    const messageInput = document.getElementById('message-input');
    const sendButton = document.getElementById('send-button');
    const chatMessages = document.getElementById('chat-messages');

    // মেসেজ পাঠানোর ফাংশন
    const sendMessage = async () => {
        const userText = messageInput.value.trim();
        if (userText === '') return;

        // ব্যবহারকারীর মেসেজ চ্যাটবক্সে দেখানো
        appendMessage(userText, 'user-message');
        messageInput.value = '';

        try {
            // সার্ভারে /chat এন্ডপয়েন্টে রিকোয়েস্ট পাঠানো
            const response = await fetch('/chat', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ prompt: userText }),
            });

            if (!response.ok) {
                throw new Error('Network response was not ok');
            }

            const data = await response.json();
            
            // AI-এর উত্তর চ্যাটবক্সে দেখানো
            appendMessage(data.response, 'ai-message');

        } catch (error) {
            console.error('Error:', error);
            appendMessage('দুঃখিত, একটি সমস্যা হয়েছে। আবার চেষ্টা করুন।', 'ai-message');
        }
    };

    // চ্যাটবক্সে নতুন মেসেজ যোগ করার ফাংশন
    const appendMessage = (text, className) => {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${className}`;
        messageDiv.textContent = text;
        chatMessages.appendChild(messageDiv);
        
        // সর্বশেষ মেসেজে অটো-স্ক্রল
        chatMessages.scrollTop = chatMessages.scrollHeight;
    };

    // ইভেন্ট লিসেনার
    sendButton.addEventListener('click', sendMessage);
    messageInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });
});