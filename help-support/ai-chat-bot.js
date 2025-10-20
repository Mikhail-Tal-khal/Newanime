// AI Chatbot Functionality
class MamaAIChatbot {
    constructor() {
        this.chatbotToggle = document.getElementById('chatbot-toggle');
        this.chatbotContainer = document.getElementById('chatbot-container');
        this.chatbotClose = document.getElementById('chatbot-close');
        this.chatbotMessages = document.getElementById('chatbot-messages');
        this.chatbotInput = document.getElementById('chatbot-input');
        this.chatbotSend = document.getElementById('chatbot-send');

        this.responses = {
            'book': {
                keywords: ['book', 'ride', 'booking', 'reserve', 'schedule'],
                response: "To book a ride with Mama Ride:\n\n1. Visit our Book Ride page or download the app\n2. Enter your pickup and destination locations\n3. Choose your preferred ride category\n4. Select date and time\n5. Choose payment method (M-Pesa, Card, or Cash)\n6. Confirm your booking\n\nYou'll receive confirmation and driver details once matched!"
            },
            'payment': {
                keywords: ['payment', 'pay', 'money', 'cost', 'price', 'billing', 'mpesa', 'card', 'cash'],
                response: "Mama Ride accepts multiple payment methods:\n\n💳 M-Pesa - Most popular option\n💳 Credit/Debit Cards - Visa, Mastercard\n💰 Cash - Pay directly to driver\n\nPricing starts from:\n• Economy: KSh 150\n• Comfort: KSh 200\n• Premium: KSh 300\n• XL: KSh 250\n\nFinal price depends on distance and time."
            },
            'driver': {
                keywords: ['driver', 'driving', 'earn', 'work', 'job', 'apply', 'become'],
                response: "Great! Here's how to become a Mama Ride driver:\n\n📋 Requirements:\n• Valid Kenyan driving license (2+ years)\n• Age 21-65 years\n• Clean driving record\n• 4-door vehicle (2010 or newer)\n• Comprehensive insurance\n\n💰 Benefits:\n• Earn KSh 2,000+ daily\n• Keep 85% of earnings\n• Flexible schedule\n• Weekly payouts\n\nVisit our 'Become a Driver' page to apply!"
            },
            'safety': {
                keywords: ['safety', 'safe', 'emergency', 'sos', 'security', 'help', 'danger'],
                response: "Your safety is our top priority! 🛡️\n\nSafety Features:\n• SOS emergency button in app\n• Real-time GPS tracking\n• Vetted drivers with background checks\n• 24/7 emergency hotline: +254 700 911 911\n• Share trip details with contacts\n• Driver photo and vehicle info\n\nFor immediate emergencies, call 999 or use the SOS button in the app."
            },
            'cancel': {
                keywords: ['cancel', 'cancellation', 'refund', 'change'],
                response: "To cancel or modify your ride:\n\n📱 Through the app:\n• Open your active ride\n• Tap 'Cancel Ride' or 'Modify'\n• Follow the prompts\n\n📞 Call support: +254 700 123 456\n\n💡 Cancellation Policy:\n• Free cancellation within 5 minutes\n• Small fee may apply after 5 minutes\n• No charge if driver is significantly late"
            },
            'areas': {
                keywords: ['area', 'location', 'service', 'coverage', 'mombasa', 'where'],
                response: "Mama Ride Service Areas:\n\n📍 Currently Operating:\n• Mombasa and surrounding areas\n• Nyali, Bamburi, Likoni\n• Mombasa CBD and suburbs\n\n🚀 Coming Soon:\n• Nairobi\n• Kisumu\n• Nakuru\n• Other major Kenyan cities\n\nCheck the app for real-time availability in your area!"
            },
            'contact': {
                keywords: ['contact', 'phone', 'email', 'support', 'help', 'call'],
                response: "Contact Mama Ride Support:\n\n📞 Phone: +254 700 123 456 (24/7)\n📧 Email: support@mamaride.co.ke\n💬 Live Chat: Available 6 AM - 10 PM\n🚨 Emergency: +254 700 911 911\n\nResponse times:\n• Phone: Immediate\n• Email: Within 2 hours\n• Chat: Within 5 minutes"
            }
        };

        this.init();
    }

    init() {
        this.chatbotToggle.addEventListener('click', () => this.toggleChat());
        this.chatbotClose.addEventListener('click', () => this.closeChat());
        this.chatbotSend.addEventListener('click', () => this.sendMessage());
        this.chatbotInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.sendMessage();
        });

        // Quick action buttons
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('quick-action')) {
                const message = e.target.getAttribute('data-message');
                this.chatbotInput.value = message;
                this.sendMessage();
            }
        });
    }

    toggleChat() {
        this.chatbotContainer.classList.toggle('active');
        if (this.chatbotContainer.classList.contains('active')) {
            this.chatbotInput.focus();
            // Hide notification
            const notification = this.chatbotToggle.querySelector('.chatbot-notification');
            if (notification) notification.style.display = 'none';
        }
    }

    closeChat() {
        this.chatbotContainer.classList.remove('active');
    }

    sendMessage() {
        const message = this.chatbotInput.value.trim();
        if (!message) return;

        this.addMessage(message, 'user');
        this.chatbotInput.value = '';

        // Show typing indicator
        this.showTypingIndicator();

        // Generate AI response
        setTimeout(() => {
            this.hideTypingIndicator();
            const response = this.generateResponse(message);
            this.addMessage(response, 'bot');
        }, 1500);
    }

    addMessage(text, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}-message`;

        const avatar = document.createElement('div');
        avatar.className = 'message-avatar';

        if (sender === 'bot') {
            avatar.innerHTML = `
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" fill="#5B4C8B"/>
                        </svg>
                    `;
        } else {
            avatar.innerHTML = `
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" stroke="white" stroke-width="2"/>
                            <circle cx="12" cy="7" r="4" stroke="white" stroke-width="2"/>
                        </svg>
                    `;
        }

        const content = document.createElement('div');
        content.className = 'message-content';
        content.innerHTML = `<p>${text.replace(/\n/g, '<br>')}</p>`;

        messageDiv.appendChild(avatar);
        messageDiv.appendChild(content);

        this.chatbotMessages.appendChild(messageDiv);
        this.chatbotMessages.scrollTop = this.chatbotMessages.scrollHeight;
    }

    showTypingIndicator() {
        const typingDiv = document.createElement('div');
        typingDiv.className = 'message bot-message typing-message';
        typingDiv.innerHTML = `
                    <div class="message-avatar">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" fill="#5B4C8B"/>
                        </svg>
                    </div>
                    <div class="message-content">
                        <div class="typing-indicator">
                            <div class="typing-dot"></div>
                            <div class="typing-dot"></div>
                            <div class="typing-dot"></div>
                        </div>
                    </div>
                `;

        this.chatbotMessages.appendChild(typingDiv);
        this.chatbotMessages.scrollTop = this.chatbotMessages.scrollHeight;
    }

    hideTypingIndicator() {
        const typingMessage = this.chatbotMessages.querySelector('.typing-message');
        if (typingMessage) {
            typingMessage.remove();
        }
    }

    generateResponse(message) {
        const lowerMessage = message.toLowerCase();

        // Check for greetings
        if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
            return "Hello! Welcome to Mama Ride support. I'm here to help you with any questions about our ride-hailing service. What can I assist you with today?";
        }

        // Check for thanks
        if (lowerMessage.includes('thank') || lowerMessage.includes('thanks')) {
            return "You're welcome! Is there anything else I can help you with regarding Mama Ride services?";
        }

        // Find matching response category
        for (const [category, data] of Object.entries(this.responses)) {
            if (data.keywords.some(keyword => lowerMessage.includes(keyword))) {
                return data.response;
            }
        }

        // Default response for unmatched queries
        return "I understand you need help with that. For specific assistance, you can:\n\n📞 Call our support team: +254 706 848 094\n📧 Email us: mamaridemombasa@gmail.com\n💬 Use our live chat during business hours\n\nOr try asking about:\n• Booking rides\n• Payment methods\n• Becoming a driver\n• Safety features\n• Service areas";
    }
}

// Initialize chatbot when page loads
document.addEventListener('DOMContentLoaded', () => {
    new MamaAIChatbot();
});