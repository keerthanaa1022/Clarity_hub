document.addEventListener("DOMContentLoaded", () => {
    console.log("✅ Script loaded successfully");

    
    const startBtn = document.getElementById("start-tracking-btn");
    const landingPage = document.getElementById("landing-page");
    const trackerPage = document.getElementById("tracker-page");
    const tabButtons = document.querySelectorAll(".tab-btn");
    const tabContents = document.querySelectorAll(".tab-content");
    const moodButtons = document.querySelectorAll(".mood-btn");
    const saveMoodBtn = document.getElementById("save-mood-btn");
    const saveMessage = document.getElementById("save-message");
    const journalInput = document.getElementById("journal-input");
    const currentDate = document.getElementById("current-date");

    const capsuleInput = document.getElementById("capsule-input");
    const saveCapsuleBtn = document.getElementById("save-capsule-btn");
    const capsuleOutput = document.getElementById("capsule-output");
    const capsuleText = document.getElementById("capsule-text");
    const capsuleDate = document.getElementById("capsule-date");

   
    const motivationalContent = document.getElementById("motivational-content");
    const newTipBtn = document.getElementById("new-tip-btn");

    
    currentDate.textContent = new Date().toDateString();

    
    startBtn.addEventListener("click", () => {
        landingPage.classList.add("hidden");
        trackerPage.classList.remove("hidden");
    });

    
    tabButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            tabButtons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");

            tabContents.forEach(c => c.classList.add("hidden"));
            document.getElementById(`${btn.dataset.tab}-tab`).classList.remove("hidden");
        });
    });

   
    let selectedMood = null;
    moodButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            moodButtons.forEach(b => b.classList.remove("selected"));
            btn.classList.add("selected");
            selectedMood = {
                mood: btn.dataset.mood,
                emoji: btn.dataset.emoji
            };
            console.log("Selected mood:", selectedMood);
        });
    });

   
    saveMoodBtn.addEventListener("click", () => {
        if (!selectedMood) {
            alert("Please select your mood before saving!");
            return;
        }

        const journalText = journalInput.value.trim();
        if (journalText === "") {
            alert("Please write a short note about your day!");
            return;
        }

        const entry = {
            date: new Date().toDateString(),
            mood: selectedMood.mood,
            emoji: selectedMood.emoji,
            note: journalText
        };

        let savedEntries = JSON.parse(localStorage.getItem("clarityHubMoods")) || [];
        savedEntries.push(entry);
        localStorage.setItem("clarityHubMoods", JSON.stringify(savedEntries));

        console.log("💾 Mood saved:", entry);

        saveMessage.classList.remove("hidden");
        saveMessage.textContent = "Mood Logged for Today!";
        setTimeout(() => saveMessage.classList.add("hidden"), 3000);

        // Clear inputs
        journalInput.value = "";
        moodButtons.forEach(b => b.classList.remove("selected"));
        selectedMood = null;
    });

    // Time capsule saving
    saveCapsuleBtn.addEventListener("click", () => {
        const message = capsuleInput.value.trim();
        if (message === "") {
            alert("Please write a message before sealing!");
            return;
        }

        const today = new Date().toDateString();
        localStorage.setItem("clarityHubCapsule", JSON.stringify({ message, date: today }));

        capsuleDate.textContent = today;
        capsuleText.textContent = message;
        capsuleOutput.classList.remove("hidden");

        capsuleInput.value = "";
        alert("🕊️ Your message has been sealed successfully!");
    });

    // Load capsule if exists
    const savedCapsule = JSON.parse(localStorage.getItem("clarityHubCapsule"));
    if (savedCapsule) {
        capsuleDate.textContent = savedCapsule.date;
        capsuleText.textContent = savedCapsule.message;
        capsuleOutput.classList.remove("hidden");
    }

    // 🌟 Motivational Tips Feature
    const tips = [
        "You are doing better than you think — trust the process.",
        "Every step, no matter how small, is still progress.",
        "Take a moment to breathe — calm minds find better solutions.",
        "Mistakes mean you're trying, and that's what matters most.",
        "Don’t compare your chapter 1 to someone else’s chapter 20.",
        "Progress, not perfection — keep moving forward.",
        "You’ve handled so much already. You can handle this too.",
        "Be patient with yourself. Growth takes time.",
        "You don’t need to have it all figured out to move forward.",
        "Every day is a new chance to try again."
    ];

    // Load last saved tip (optional)
    const savedTip = localStorage.getItem("clarityHubTip");
    if (savedTip) motivationalContent.textContent = savedTip;

    newTipBtn.addEventListener("click", () => {
        let newTip;
        do {
            newTip = tips[Math.floor(Math.random() * tips.length)];
        } while (newTip === motivationalContent.textContent);

        motivationalContent.textContent = newTip;
        localStorage.setItem("clarityHubTip", newTip); // Save tip
    });
    // 🤖 Chatbot Functionality
const chatSendBtn = document.getElementById("chat-send-btn");
const chatInput = document.getElementById("chat-user-input");
const chatHistory = document.getElementById("chat-history");

if (chatSendBtn && chatInput && chatHistory) {
    chatSendBtn.addEventListener("click", sendMessage);
    chatInput.addEventListener("keypress", (e) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    });
}

function sendMessage() {
    const userMessage = chatInput.value.trim();
    if (!userMessage) return;

    appendMessage("user", userMessage);
    chatInput.value = "";

    setTimeout(() => {
        const botReply = getBotResponse(userMessage);
        appendMessage("bot", botReply);
    }, 700);
}

function appendMessage(sender, text) {
    const li = document.createElement("li");
    li.classList.add(sender === "user" ? "user-msg" : "bot-msg");
    li.textContent = text;
    chatHistory.appendChild(li);
    chatHistory.scrollTop = chatHistory.scrollHeight;
}

function getBotResponse(input) {
    input = input.toLowerCase();
    if (input.includes("sad") || input.includes("upset"))
        return "I'm sorry you're feeling that way 💙. Try writing about what caused it?";
    if (input.includes("happy"))
        return "That’s awesome! Keep that positive energy going 🌞";
    if (input.includes("angry"))
        return "sounds like something is bothering you,do you wanna tell me about it";
    
    if (input.includes("stress") || input.includes("anxious"))
        return "Take a few deep breaths and remind yourself: this feeling will pass 🌿";
    return "Interesting! Tell me more about how you feel.";
}


});
