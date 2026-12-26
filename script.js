console.log("Welcome to SkillNest AI!");

const exploreButton = document.querySelector(".btn");

if (exploreButton) {
    exploreButton.addEventListener("click", function() {
        console.log("Opening Learning Space...");
    });
}
// SkillNest AI - TUTOR CHAT

const chatBox = document.getElementById("chat-box");
const questionInput = document.getElementById("question");

// Send Message
function sendMessage() {

    const question = questionInput.value.trim();

    if (question === "") {
        return;
    }

    addMessage(question, "user-message");

    questionInput.value = "";

    showReply(question);
}

// Add Message
function addMessage(message, className) {

    const messageDiv = document.createElement("div");

    messageDiv.className = className;
    messageDiv.textContent = message;

    chatBox.appendChild(messageDiv);

    chatBox.scrollTop = chatBox.scrollHeight;
}

// Suggested Questions
function askQuestion(question) {

    questionInput.value = question;
    sendMessage();

}

// Demo AI Reply
function showReply(question) {

    let reply = "";

    const q = question.toLowerCase();

    if (q.includes("python")) {

        reply = "Python is a beginner-friendly programming language used in AI, web development and automation.";

    } else if (q.includes("artificial intelligence") || q.includes(" ai")) {

        reply = "Artificial Intelligence (AI) is a technology that helps computers perform tasks that normally require human intelligence.";

    } else if (q.includes("data structure")) {

        reply = "Data Structures are ways of organizing and storing data. Examples include Arrays, Linked Lists, Stacks and Queues.";

    } else if (q.includes("java")) {

        reply = "Java is an object-oriented programming language used for software, web and application development.";

    } else {

        reply = "Thank you for your question! I am your SkillNest AI Tutor demo. Actual AI-powered answers will be available after backend and AI API integration.";

    }

    setTimeout(function () {
        addMessage(reply, "bot-message");
    }, 500);

}

// Clear Chat
function clearChat() {

    chatBox.innerHTML = "";

    addMessage(
        "Hello! I am your AI Tutor. Ask me anything!",
        "bot-message"
    );

}

// Enter Key Support
questionInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        sendMessage();
    }

});