
// --- Chatbot State ---
const chatbotState = {
    messages: [],
    userData: null,
    appFeatureQuestionCount: 0,
    askedQuestionIds: [],
    isChatbotOpen: false,
    currentInputType: 'initialForm', // 'initialForm', 'appFeatures', 'messageInput'
    formSubmitted: false,
};

// --- App Features Data (from Chatbot/data/appFeatures.json) ---
const appFeatures = [
    {
        "id": 1,
        "question": "How to manage user roles and access?",
        "answer": "You can manage user roles and access permissions from the 'Roles & Access' section in the admin panel. Here you can create new roles, assign permissions, and link them to specific users."
    },
    {
        "id": 2,
        "question": "Where can I view system logs?",
        "answer": "System call logs can be viewed under the 'Admin Call Logs' section. This provides detailed records of system activities and user interactions."
    },
    {
        "id": 3,
        "question": "How do I configure email settings?",
        "answer": "Email settings, including SMTP configurations and notification templates, are available in the 'Mail Settings' area. You can customize outgoing email behavior here."
    },
    {
        "id": 4,
        "question": "Can I manage multiple branches?",
        "answer": "Yes, the system supports multi-branch management. You can add, edit, and view details for all your branches in the 'Branches' section, allowing for centralized control."
    },
    {
        "id": 5,
        "question": "How to onboard new customers?",
        "answer": "New customer onboarding workflows are handled in the 'Onboardings' module. This guides you through the process of setting up new customer accounts and initial configurations."
    },
    {
        "id": 6,
        "question": "Is support available?",
        "answer": "Yes. All plans include dedicated support, and Premium users receive priority service."
    },
    {
        "id": 7,
        "question": "Can I customize the menu and offers?",
        "answer": "Yes. The Premium Plan provides full access to customizable menus and promotional configurations."
    },
    {
        "id": 8,
        "question": "Is there a free trial?",
        "answer": "Yes. The Basic Plan is offered at no cost and includes essential features. Additional capabilities are available through paid upgrades."
    },
    {
        "id": 9,
        "question": "Does it work with my website or Google?",
        "answer": "Yes. V Reserve U offers seamless integration with Google, social media platforms, and your website to enable round-the-clock online reservations."
    },
    {
        "id": 10,
        "question": "Do I need technical skills to set it up?",
        "answer": "No. The platform’s intuitive interface ensures effortless setup without any technical expertise."
    },
    {
        "id": 11,
        "question": "Is customer support included?",
        "answer": "Yes. Email support is available across all plans, with priority assistance provided to Premium subscribers."
    },
    {
        "id": 12,
        "question": "Will my customers receive booking notifications?",
        "answer": "Yes. V Reserve U offers automated SMS and email notifications to ensure guests stay informed about their reservations. SMS notifications are billed at ₹0.18 per message. Email notifications are complimentary for up to 100 messages per day; thereafter, a fee of ₹5 minimum or ₹0.04 per email applies, whichever is greater."
    },
    {
        "id": 13,
        "question": "Other",
        "answer": "Please type your question below."
    }
];

// --- Helper Functions ---

// Mimics initCaps from CommonJs
function initCaps(str) {
    if (!str) return '';
    return str.toLowerCase().split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
}

function createChatBotMessage(text, options = {}) {
    return {
        text,
        type: 'bot',
        widget: options.widget,
        delay: options.delay || 0,
        widgetHtml: options.widgetHtml || null, // New property for widget HTML
    };
}

function createClientMessage(text) {
    return {
        text,
        type: 'user',
    };
}

function addMessageToBotState(message) {
    chatbotState.messages.push(message);
    renderChatbot();
}

function setStateFunc(callback) {
    const newState = callback(chatbotState);
    Object.assign(chatbotState, newState);
    renderChatbot();
}

// --- DOM Elements ---
let chatbotContainer;
let chatbotMessagesContainer;
let chatbotInputArea;
let chatbotToggleButton;

document.addEventListener('DOMContentLoaded', () => {
    try {
        chatbotContainer = document.getElementById('chatbot-container');
        chatbotMessagesContainer = document.getElementById('chatbot-messages');
        chatbotInputArea = document.getElementById('chatbot-input-area');
        chatbotToggleButton = document.getElementById('chatbot-toggle-button');

        if (chatbotToggleButton) {
            chatbotToggleButton.addEventListener('click', toggleChatbot);
        }

        // Initial render
        renderChatbot();
    } catch (error) {
        console.error("Error in DOMContentLoaded:", error);
    }
});

// --- Render Functions ---

function renderChatbot() {
    try {
        if (!chatbotContainer || !chatbotMessagesContainer || !chatbotInputArea) return;

        // Toggle visibility
        if (chatbotState.isChatbotOpen) {
            chatbotContainer.classList.add('open');
            if (chatbotToggleButton) {
                chatbotToggleButton.style.display = 'none'; // Hide toggle button when open
            }
        } else {
            chatbotContainer.classList.remove('open');
            if (chatbotToggleButton) {
                chatbotToggleButton.style.display = 'flex'; // Show toggle button when closed
            }
        }

        renderMessages();
        renderInputArea(); // Render the input area (only for message input)

        // Attach listeners to the last rendered widget if any
        const lastMessage = chatbotState.messages[chatbotState.messages.length - 1];
        if (lastMessage) {
            if (lastMessage.widget === "initialFormWidget") {
                attachInitialFormListeners();
            } else if (lastMessage.widget === "appFeaturesWidget") {
                attachAppFeaturesListeners();
            }
        }
        // Attach listeners for the message input if it's currently rendered
        if (chatbotState.currentInputType === 'messageInput') {
            attachMessageInputListeners();
        }
    } catch (error) {
        console.error("Error in renderChatbot:", error);
    }
}
function renderMessages() {
    chatbotMessagesContainer.innerHTML = ''; // Clear existing messages

    chatbotState.messages.forEach(message => {
        const messageElement = document.createElement('div');
        messageElement.classList.add('chatbot-message', message.type);

        if (message.widgetHtml) {
            messageElement.classList.add('chatbot-message-widget'); // Add new class for widgets
            messageElement.innerHTML = message.widgetHtml; // Render HTML for widgets
        } else {
            messageElement.textContent = message.text;
        }
        chatbotMessagesContainer.appendChild(messageElement);
    });

    // Scroll to bottom
    const lastMessage = chatbotState.messages[chatbotState.messages.length - 1];
    if (!lastMessage || lastMessage.widget !== "appFeaturesWidget") {
        chatbotMessagesContainer.scrollTop = chatbotMessagesContainer.scrollHeight;
    }
}

function renderInputArea() {
    chatbotInputArea.innerHTML = ''; // Clear existing input area

    if (chatbotState.currentInputType === 'messageInput') {
        const widgetDiv = document.createElement('div');
        widgetDiv.classList.add('message-input-widget-container');
        widgetDiv.innerHTML = getMessageInputWidgetHtml();
        chatbotInputArea.appendChild(widgetDiv);
        // Listeners for message input are attached in renderChatbot
    } else if (chatbotState.currentInputType === 'postSubmit') {
        const widgetDiv = document.createElement('div');
        widgetDiv.classList.add('post-submit-message-container'); // Add a container class
        widgetDiv.innerHTML = getPostSubmitMessageHtml();
        chatbotInputArea.appendChild(widgetDiv);
    }
    // No other widgets are rendered here anymore
}

function getPostSubmitMessageHtml() {
    return `
        <div class="post-submit-message">
            <p>Thank you for your message. We will get back to you shortly.</p>
        </div>
    `;
}


// --- Widget Render Functions ---

function getInitialFormWidgetHtml() {
    return `
        <div class="initial-form-widget">
            <p class="initial-form-header">Please provide your details to get started:</p>
            <div class="initial-form-inputs">
                <div>
                    <input type="text" placeholder="Organization" id="initial-form-org" class="initial-form-input" />
                    <p class="error-message" id="error-org"></p>
                </div>
                <div>
                    <input type="text" placeholder="Name" id="initial-form-name" class="initial-form-input" />
                    <p class="error-message" id="error-name"></p>
                </div>
                <div>
                    <input type="text" placeholder="Mobile Number" id="initial-form-mobnum" class="initial-form-input" maxlength="10" />
                    <p class="error-message" id="error-mobnum"></p>
                </div>
                <div>
                    <input type="text" placeholder="Email" id="initial-form-email" class="initial-form-input" />
                    <p class="error-message" id="error-email"></p>
                </div>
            </div>
            <button id="initial-form-submit" class="initial-form-submit-button">Submit</button>
        </div>
    `;
}

// This function will now be responsible for attaching event listeners after the HTML is rendered
function attachInitialFormListeners() {
    const orgInput = document.getElementById('initial-form-org');
    const nameInput = document.getElementById('initial-form-name');
    const mobNumInput = document.getElementById('initial-form-mobnum');
    const emailInput = document.getElementById('initial-form-email');
    const submitButton = document.getElementById('initial-form-submit');

    if (!orgInput || !nameInput || !mobNumInput || !emailInput || !submitButton) {
        // Form not currently rendered, or already submitted
        return;
    }

    const errorOrg = document.getElementById('error-org');
    const errorName = document.getElementById('error-name');
    const errorMobNum = document.getElementById('error-mobnum');
    const errorEmail = document.getElementById('error-email');

    const clearErrors = () => {
        if (errorOrg) errorOrg.textContent = '';
        if (errorName) errorName.textContent = '';
        if (errorMobNum) errorMobNum.textContent = '';
        if (errorEmail) errorEmail.textContent = '';
    };

    orgInput.addEventListener('input', (e) => {
        e.target.value = initCaps(e.target.value);
        clearErrors();
    });
    nameInput.addEventListener('input', (e) => {
        e.target.value = initCaps(e.target.value);
        clearErrors();
    });
    mobNumInput.addEventListener('input', clearErrors);
    emailInput.addEventListener('input', clearErrors);

    mobNumInput.addEventListener('keypress', (event) => {
        if (!/[0-9]/.test(event.key)) {
            event.preventDefault();
        }
    });

    submitButton.addEventListener('click', () => {
        const formData = {
            org: orgInput.value,
            name: nameInput.value,
            mobNum: mobNumInput.value,
            emID: emailInput.value,
        };
        validateAndSubmitInitialForm(formData, { errorOrg, errorName, errorMobNum, errorEmail });
    });
}

function validateAndSubmitInitialForm(formData, errorElements) {
    const emailValid = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+[\.]{1}[a-zA-Z]{2,5}$/;
    let isValid = true;

    if (!formData.org.trim()) {
        errorElements.errorOrg.textContent = 'Organization is required.';
        isValid = false;
    } else if (!formData.name.trim()) {
        errorElements.errorName.textContent = 'Name is required.';
        isValid = false;
    } else if (!formData.mobNum.trim()) {
        errorElements.errorMobNum.textContent = 'Mobile Number is required.';
        isValid = false;
    } else if (!/^\d{10}$/.test(formData.mobNum)) {
        errorElements.errorMobNum.textContent = 'Mobile Number must be 10 digits.';
        isValid = false;
    } else if (!formData.emID.trim()) {
        errorElements.errorEmail.textContent = 'Email is required.';
        isValid = false;
    } else if (!emailValid.test(formData.emID)) {
        errorElements.errorEmail.textContent = 'Invalid Email';
        isValid = false;
    } else {
        errorElements.errorOrg.textContent = '';
        errorElements.errorName.textContent = '';
        errorElements.errorMobNum.textContent = '';
        errorElements.errorEmail.textContent = '';
    }
    if (isValid) {
        const reqBody = {
            org: formData.org,
            name: formData.name,
            mobNum: formData.mobNum,
            mobCc: '+91',
            mobCcNum: '+91 ' + formData.mobNum,
            emID: formData.emID
        };

        fetch('https://vrub2bapi.vreserveu.com/vrub2b/swit/admin/chatbot/query/create', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(reqBody),
        })
            .then(response => response.json())
            .then(data => {
                if (data.status == '200') {
                    actionProvider.handleInitialFormSubmit(data.resData.result);
                } else {
                    actionProvider.handleInitialFormSubmit(formData);
                }
            })
            .catch(error => {
                alert('Failed to submit form. Please try again later.');
            });
    }
}

function getAppFeaturesWidgetHtml() {
    const unaskedQuestions = appFeatures.filter(
        (feature) => !chatbotState.askedQuestionIds.includes(feature.id)
    );

    let featuresHtml = `<div class="app-features-widget">
        <p>Here are some application features you might be interested in:</p>
        <ul>`;
    unaskedQuestions.forEach(feature => {
        const disabledClass = chatbotState.formSubmitted ? 'disabled' : 'cursor-pointer';
        featuresHtml += `<li data-feature-id="${feature.id}" data-feature-question="${feature.question}" data-feature-answer="${feature.answer}" class='${disabledClass}'>${feature.question}</li>`;
    });
    featuresHtml += `</ul></div>`;
    return featuresHtml;
}

function attachAppFeaturesListeners() {
    if (chatbotState.formSubmitted) return;
    const appFeaturesWidgets = chatbotMessagesContainer.querySelectorAll('.app-features-widget');
    if (appFeaturesWidgets.length === 0) return;

    const lastAppFeaturesWidget = appFeaturesWidgets[appFeaturesWidgets.length - 1];

    lastAppFeaturesWidget.querySelectorAll('li').forEach(li => {
        if (li.onclick) return;

        li.onclick = (event) => {
            const featureId = parseInt(event.target.dataset.featureId);
            const featureQuestion = event.target.dataset.featureQuestion;
            const featureAnswer = event.target.dataset.featureAnswer;

            if (featureQuestion === 'Other') {
                actionProvider.handleOtherOption();
            } else {
                actionProvider.handleAppFeatureSelect(featureAnswer, featureId);
            }
        };
    });
}



function getMessageInputWidgetHtml() {
    return `
        <div class="message-input-widget">
            <input type="text" id="custom-message-input" placeholder="Type your message here..." />
            <button id="custom-message-submit">Send</button>
        </div>
        <p class="message-input-error" id="error-custom-message"></p>
    `;
}

function attachMessageInputListeners() {
    const messageInput = document.getElementById('custom-message-input');
    const submitButton = document.getElementById('custom-message-submit');
    const errorMessage = document.getElementById('error-custom-message');

    if (!messageInput || !submitButton) return;

    messageInput.addEventListener('input', () => {
        if (errorMessage && errorMessage.textContent) errorMessage.textContent = '';
        messageInput.classList.remove('input-error');
    });

    const handleSubmit = () => {
        const message = messageInput.value.trim();
        if (!message) {
            if (errorMessage) {
                errorMessage.textContent = 'Message is required';
            }
            messageInput.classList.add('input-error');
            return;
        }
        if (errorMessage) {
            errorMessage.textContent = '';
        }
        messageInput.classList.remove('input-error');
        actionProvider.handleUserMessageSubmit(message);
        messageInput.value = ''; // Clear input after sending
    };

    submitButton.addEventListener('click', handleSubmit);
    messageInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            handleSubmit();
        }
    });
}

// --- ActionProvider (adapted for plain JS) ---
const actionProvider = {
    handleInitialFormSubmit: (formData) => {
        const thankYouMessage = createChatBotMessage(`Thank you, ${formData.name}! We have received your details.`);

        setStateFunc((prevState) => {
            // Filter out the initial form message from the history
            const updatedMessages = prevState.messages.filter(
                (msg) => !(msg.widget === "initialFormWidget" && msg.widgetHtml)
            );

            return {
                ...prevState,
                messages: [...updatedMessages, thankYouMessage], // Add thank you message
                userData: formData,
                appFeatureQuestionCount: 0,
                askedQuestionIds: [],
                currentInputType: 'appFeatures', // Move to app features after form submission
            };
        });

        setTimeout(() => {
            const appFeaturesMessage = createChatBotMessage("Here are some application features you might be interested in:", {
                widget: "appFeaturesWidget",
                widgetHtml: getAppFeaturesWidgetHtml(), // Use the HTML directly
            });
            addMessageToBotState(appFeaturesMessage);
            chatbotMessagesContainer.scrollTop = 0;
        }, 3000);
    },

    handleAppFeatureSelect: (answer, featureId) => {
        const userMessage = createClientMessage(appFeatures.find(f => f.id === featureId).question);
        addMessageToBotState(userMessage); // Add user's question to chat

        const botAnswerMessage = createChatBotMessage(answer);
        addMessageToBotState(botAnswerMessage);

        setStateFunc((prevState) => {
            const newAskedQuestionIds = [...prevState.askedQuestionIds, featureId];

            setTimeout(() => {
                const nextQuestionMessage = createChatBotMessage("Here are some other features you might be interested in:", {
                    widget: "appFeaturesWidget",
                    widgetHtml: getAppFeaturesWidgetHtml(), // Use the HTML directly
                });
                addMessageToBotState(nextQuestionMessage);
            }, 4000);

            return { ...prevState, askedQuestionIds: newAskedQuestionIds };
        });
    },

    handleOtherOption: () => {
        setStateFunc(prevState => ({ ...prevState, currentInputType: 'messageInput' }));
    },

    handleUserMessageSubmit: (userMessageText) => {
        const userMessage = createClientMessage(userMessageText);
        addMessageToBotState(userMessage);

        setStateFunc(prevState => ({
            ...prevState,
            currentInputType: 'postSubmit',
            formSubmitted: true,
        }));
        const uData = chatbotState?.userData?._id ? {} : chatbotState?.userData;
        const reqBody = {
            msg: userMessageText,
            id: chatbotState?.userData?._id || '',
            uData
        };

        fetch('https://vrub2bapi.vreserveu.com/vrub2b/swit/admin/chatbot/msg/update', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(reqBody),
        })
            .then(response => response.json())
            .then(data => { })
            .catch(error => {
                alert('Failed to send Message. Please try again later.');
            });
    },

    handleUnknown: () => {
        const message = createChatBotMessage("I'm sorry, I don't understand. Can you please rephrase?"); // No widgetHtml here, as it's rendered in input area
        addMessageToBotState(message);
        // Keep current input type or switch to message input
        setStateFunc(prevState => ({ ...prevState, currentInputType: 'messageInput' }));
    },
};

// --- MessageParser (adapted for plain JS) ---
const messageParser = {
    parse: (message) => {
        const lowerCaseMessage = message.toLowerCase();

        if (lowerCaseMessage.includes("hello") || lowerCaseMessage.includes("hi")) {
            actionProvider.handleUnknown(); // As per original MessageParser
        } else {
            // Default to unknown if no specific keywords are matched
            actionProvider.handleUnknown();
        }
    }
};

// --- Chatbot Toggle ---
function toggleChatbot() {
    try {
        chatbotState.isChatbotOpen = !chatbotState.isChatbotOpen;
        if (chatbotState.isChatbotOpen && chatbotState.messages.length === 0) {
            // Add initial message only when chatbot is opened for the first time
            addMessageToBotState(createChatBotMessage('Please provide your details to get started:', {
                widget: "initialFormWidget",
                widgetHtml: getInitialFormWidgetHtml(), // Use the HTML directly
            }));
        }
        renderChatbot();
    } catch (error) {
        console.error("Error in toggleChatbot:", error);
    }
}

function closeChatbot() {
    chatbotState.isChatbotOpen = false;
    renderChatbot();
}

// Expose toggle for external use if needed (e.g., from an HTML button)
window.toggleChatbot = toggleChatbot;
window.closeChatbot = closeChatbot;
