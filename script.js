// --- Theme Management ---
let savedTheme = localStorage.getItem('theme') || 'dark';
if (savedTheme === 'light') {
    document.documentElement.setAttribute('data-theme', 'light');
}

document.addEventListener('DOMContentLoaded', () => {
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        // Set initial icon
        themeToggle.innerHTML = savedTheme === 'light' ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
        
        themeToggle.addEventListener('click', () => {
            let isLight = document.documentElement.getAttribute('data-theme') === 'light';
            if (isLight) {
                document.documentElement.removeAttribute('data-theme');
                localStorage.setItem('theme', 'dark');
                themeToggle.innerHTML = '<i class="fa-solid fa-moon"></i>';
            } else {
                document.documentElement.setAttribute('data-theme', 'light');
                localStorage.setItem('theme', 'light');
                themeToggle.innerHTML = '<i class="fa-solid fa-sun"></i>';
            }
        });
    }
});

let currentStep = 1;
const totalSteps = 3;

// Navigation
function nextStep(step) {
    if (!validateStep(step)) return;

    document.querySelector(`.form-step[data-step="${step}"]`).classList.remove('active');
    currentStep = step + 1;
    document.querySelector(`.form-step[data-step="${currentStep}"]`).classList.add('active');
    updateProgress();
}

function prevStep(step) {
    document.querySelector(`.form-step[data-step="${step}"]`).classList.remove('active');
    currentStep = step - 1;
    document.querySelector(`.form-step[data-step="${currentStep}"]`).classList.add('active');
    updateProgress();
}

function updateProgress() {
    const progress = (currentStep / totalSteps) * 100;
    document.getElementById('progressBar').style.width = `${progress}%`;
}

function validateStep(step) {
    let valid = true;
    const currentStepEl = document.querySelector(`.form-step[data-step="${step}"]`);
    const inputs = currentStepEl.querySelectorAll('input[required], select[required]');

    inputs.forEach(input => {
        if (!input.value) {
            valid = false;
            input.style.borderColor = '#ff5a5a';
            setTimeout(() => input.style.borderColor = '', 2000);
        }
    });
    return valid;
}

// File Upload Handling
const fileInput = document.getElementById('fileInput');
const dropArea = document.getElementById('dropArea');
const fileList = document.getElementById('fileList');

fileInput.addEventListener('change', (e) => showFiles(e.target.files));

// Drag and drop events
['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
    dropArea.addEventListener(eventName, preventDefaults, false);
});

function preventDefaults(e) {
    e.preventDefault();
    e.stopPropagation();
}

dropArea.addEventListener('drop', (e) => {
    const dt = e.dataTransfer;
    const files = dt.files;
    fileInput.files = files; // Update input files
    showFiles(files);
});

function showFiles(files) {
    fileList.innerHTML = '';
    for (let i = 0; i < files.length; i++) {
        const file = files[i];
        const item = document.createElement('div');
        item.innerHTML = `<i class="fa-solid fa-file"></i> ${file.name}`;
        fileList.appendChild(item);
    }
}

// Form Submission & Logic
document.getElementById('healthForm').addEventListener('submit', function(e) {
    e.preventDefault();
    console.log("Form submitted, beginning UI transition...");

    // UI Transition
    document.getElementById('assessment-form').classList.add('hidden');
    document.getElementById('results-panel').classList.remove('hidden');
    document.getElementById('loadingState').classList.remove('hidden');

    // Simulate AI Processing (Network request time)
    // document.getElementById('loadingState').classList.remove('hidden');
    
    // Call basic simulation directly
    // Call the new async function
    analyzeRisk();

});

let riskScore = 0;

// --- Settings & Configuration ---
let apiKey = localStorage.getItem('gemini_api_key') || "";
let currentModel = localStorage.getItem('gemini_model') || 'gemini-1.5-flash-001';

const settingsModal = document.getElementById('settingsModal');
const settingsBtn = document.getElementById('settingsBtn');
const closeSettings = document.getElementById('closeSettings');
const saveSettings = document.getElementById('saveSettings');
const modelSelect = document.getElementById('modelSelect');
const apiKeyInput = document.getElementById('apiKeyInput');

// Initialize Settings UI
if (settingsBtn) {
    // Initial State is set on Open, see below

    closeSettings.addEventListener('click', () => settingsModal.classList.add('hidden'));

    // Custom Model Toggle
    modelSelect.addEventListener('change', () => {
        const customInput = document.getElementById('customModelInput');
        if (modelSelect.value === 'custom') {
            customInput.classList.remove('hidden');
        } else {
            customInput.classList.add('hidden');
        }
    });

    // OPEN Handlers
    settingsBtn.addEventListener('click', () => {
        settingsModal.classList.remove('hidden');
        apiKeyInput.value = ''; 
        apiKeyInput.placeholder = localStorage.getItem('gemini_api_key') ? '(Key Saved - Enter new to overwrite)' : 'Enter Gemini API Key';

        // Check if current model is in select options
        const options = Array.from(modelSelect.options).map(o => o.value);
        if (options.includes(currentModel)) {
            modelSelect.value = currentModel;
            document.getElementById('customModelInput').classList.add('hidden');
        } else {
            modelSelect.value = 'custom';
            document.getElementById('customModelInput').value = currentModel;
            document.getElementById('customModelInput').classList.remove('hidden');
        }
    });

    // SAVE Handler
    saveSettings.addEventListener('click', () => {
        const newKey = apiKeyInput.value.trim();
        const newModel = modelSelect.value;
        
        if (newKey) {
            localStorage.setItem('gemini_api_key', newKey);
            apiKey = newKey;
            alert("Configuration Saved! (API Key updated)");
        } else {
             alert("Configuration Saved! (API Key unchanged)");
        }

        if (newModel !== undefined) {
             let modelToSave = newModel;
             if (newModel === 'custom') {
                 modelToSave = document.getElementById('customModelInput').value.trim();
             }
             if (modelToSave) {
                 localStorage.setItem('gemini_model', modelToSave);
                 currentModel = modelToSave;
             }
        }
        
        settingsModal.classList.add('hidden');
    });
    
    // Toggle Visibility
    const toggleBtn = document.getElementById('toggleApiKey');
    toggleBtn.addEventListener('click', () => {
        const type = apiKeyInput.getAttribute('type') === 'password' ? 'text' : 'password';
        apiKeyInput.setAttribute('type', type);
        toggleBtn.innerHTML = type === 'password' ? '<i class="fa-solid fa-eye"></i>' : '<i class="fa-solid fa-eye-slash"></i>';
    });

    // Reset API Key
    const resetBtn = document.getElementById('resetApiKey');
    if (resetBtn) {
        resetBtn.addEventListener('click', () => {
             if(confirm("Remove custom API Key and revert to default?")) {
                 localStorage.removeItem('gemini_api_key');
                 apiKey = ""; // Remove default
                 apiKeyInput.value = '';
                 apiKeyInput.placeholder = 'Enter Gemini API Key';
                 alert("Custom Key Removed. Please enter a new key in settings.");
             }
        });
    }
} else {
    console.error("Settings elements not found in DOM");
}


async function analyzeRisk() {
    // Show Loading
    document.getElementById('loadingState').classList.remove('hidden');

    // FORCE BASIC SIMULATION (User request)
    setTimeout(() => {
        runBasicSimulation();
    }, 1000); // Small delay for UX
    return; 

    // Collect Data
    const age = document.getElementById('age').value;
    const gender = document.getElementById('gender').value;
    const weight = document.getElementById('weight').value;
    const height = document.getElementById('height').value;
    const activity = document.querySelector('input[name="activity"]:checked').value;
    const smoking = document.getElementById('smoking').value;
    const alcohol = document.getElementById('alcohol').value;
    const history = document.getElementById('familyHistory').value;
    const bpSys = document.getElementById('bp_systolic').value || '120';
    const bpDia = document.getElementById('bp_diastolic').value || '80';
    const stress = document.getElementById('stress').value;
    const sleep = document.getElementById('sleep').value || '7';

    // Check for API Key
    if (!apiKey) {
        // If no key, open settings automatically or prompt
        document.getElementById('loadingState').classList.add('hidden');
        if (confirm("API Key is missing. Open Settings to configure?")) {
            settingsModal.classList.remove('hidden');
        } else {
            if (confirm("Proceed with basic simulation instead?")) {
                runBasicSimulation();
            } else {
                // Return to form
                document.getElementById('assessment-form').classList.remove('hidden');
                document.getElementById('results-panel').classList.add('hidden');
            }
        }
        return;
    }

    // Construct Prompt
    const userData = {
        age, gender, weight, height, activity, smoking, alcohol, history,
        blood_pressure: `${bpSys}/${bpDia}`,
        stress_level: `${stress}/10`,
        sleep_duration: `${sleep} hours/night`
    };

    const promptText = `
    Act as an advanced medical risk assessment AI using ${currentModel}. Analyze the following health data:
    ${JSON.stringify(userData)}

    Provide a health risk assessment in strictly VALID JSON format (no markdown, no backticks).
    The JSON structure must be:
    {
        "risk_score": <number 0-100>,
        "risk_level": "<Low|Moderate|High>",
        "breakdown": {
            "cardiac": <number 0-100>,
            "diabetes": <number 0-100>,
            "stress": <number 0-100>
        },
        "factors": ["<string>", "<string>"],
        "suggestions": ["<string>", "<string>"]
    }
    Base the risk on medical guidelines (BMI, hypertension stages, etc). Be realistic but cautious.
    `;

    try {
        const result = await callGeminiAPI(promptText);
        updateUI(result);
    } catch (error) {
        console.error("AI Error:", error);
        alert(`AI Analysis failed (${error.message}). Switching to simulation mode.`);
        runBasicSimulation();
    }
}
async function callGeminiAPI(prompt) {
  console.log("Using Gemini API");

  const url = `https://generativelanguage.googleapis.com/v1beta/models/${currentModel}:generateContent?key=${apiKey}`;

  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [
        {
          parts: [
            { text: prompt }   // ✅ Correct field
          ]
        }
      ],
      generationConfig: {
        temperature: 0.4,
        maxOutputTokens: 512
      }
    })
  });

  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.error?.message || "Gemini API failed");
  }

  const data = await response.json();
  const textResponse = data.candidates[0].content.parts[0].text;

  return textResponse;
}


function runBasicSimulation() {
     // Re-implement basic logic for fallback
    const age = parseInt(document.getElementById('age').value) || 30;
    const weight = parseFloat(document.getElementById('weight').value) || 70;
    const height = parseFloat(document.getElementById('height').value) || 170;
    const bmi = weight / ((height/100) ** 2);
    const activityEl = document.querySelector('input[name="activity"]:checked');
    const activity = activityEl ? activityEl.value : 'moderate';
    const smoking = document.getElementById('smoking').value;
    const alcohol = document.getElementById('alcohol').value;
    const history = document.getElementById('familyHistory').value;
    const bpSys = parseInt(document.getElementById('bp_systolic').value) || 120;
    const stress = parseInt(document.getElementById('stress').value) || 5;
    const sleep = parseFloat(document.getElementById('sleep').value) || 7;

    let score = 0;
    let factors = [];
    let suggestions = [];

    if (bmi > 30) { score += 20; factors.push("High BMI (Obesity)"); suggestions.push("Caloric deficit diet."); }
    else if (bmi > 25) { score += 10; factors.push("Overweight"); suggestions.push("Increase cardio."); }
    
    if (age > 45) score += 15;
    if (activity === 'sedentary') { score += 15; factors.push("Sedentary Lifestyle"); suggestions.push("10k steps/day."); }
    if (smoking === 'current') { score += 25; factors.push("Smoking"); suggestions.push("Stop smoking immediately."); }
    if (alcohol === 'heavy' || alcohol === 'frequent') { score += 15; factors.push("High Alcohol Consumption"); suggestions.push("Reduce alcohol intake."); }
    if (history !== 'none') { score += 20; factors.push(`Family History: ${history}`); }
    if (bpSys > 140) { score += 20; factors.push("High Blood Pressure"); suggestions.push("Consult doctor for hypertension."); }
    if (stress > 7) { score += 15; factors.push("High Stress"); suggestions.push("Meditation/Therapy."); }
    if (sleep < 6) { score += 15; factors.push("Insufficient Sleep"); suggestions.push("Aim for 7-8 hours of sleep."); }
    else if (sleep > 10) { score += 10; factors.push("Excessive Sleep"); suggestions.push("Check for underlying fatigue causes."); }

    score = Math.min(99, Math.max(2, score));

    updateUI({
        risk_score: score,
        risk_level: score > 60 ? "High" : (score > 30 ? "Moderate" : "Low"),
        breakdown: {
            cardiac: Math.min(100, score + (smoking==='current'?20:0)),
            diabetes: Math.min(100, score + (bmi>30?20:0)),
            stress: Math.min(100, stress * 10)
        },
        factors: factors,
        suggestions: suggestions
    });
}

function updateUI(data) {
    riskScore = data.risk_score;
    
    // Risk Text
    const riskLabel = document.getElementById('riskLabel');
    riskLabel.innerText = data.risk_level + " Risk Profile";
    
    if (data.risk_score < 30) {
        riskLabel.style.color = "#238636";
    } else if (data.risk_score < 60) {
        riskLabel.style.color = "#e2b102";
    } else {
        riskLabel.style.color = "#f85149";
    }
    
    document.getElementById('riskPercentage').innerText = data.risk_score + "%";

    // Disease sub-bars
    document.getElementById('cardiacBar').style.width = data.breakdown.cardiac + "%";
    document.getElementById('diabetesBar').style.width = data.breakdown.diabetes + "%";
    document.getElementById('stressBar').style.width = data.breakdown.stress + "%";

    // Set percentage text
    document.getElementById('cardiacRiskVal').innerText = (data.breakdown.cardiac || 0) + "%";
    document.getElementById('diabetesRiskVal').innerText = (data.breakdown.diabetes || 0) + "%";
    document.getElementById('stressRiskVal').innerText = (data.breakdown.stress || 0) + "%";

    // Lists
    const factorsList = document.getElementById('factorsList');
    factorsList.innerHTML = data.factors.map(f => `<li>${f}</li>`).join('');

    const suggestionsList = document.getElementById('suggestionsList');
    suggestionsList.innerHTML = data.suggestions.map(s => `<li>${s}</li>`).join('');

    if (data.suggestions.length === 0) {
        suggestionsList.innerHTML = "<li>Maintain your current healthy lifestyle!</li>";
    }
    // Hide loader and show content
    document.getElementById('loadingState').classList.add('hidden');
    document.getElementById('reportContent').classList.remove('hidden');
    
    // Trigger animations
    console.log("Risk Assessment UI updated successfully.");
    setTimeout(() => updateCircle(riskScore), 100);
}

function updateCircle(percent) {
    const circle = document.getElementById('riskCircle');
    if (!circle) return;
    
    // Use a more robust way to get radius
    const radius = circle.getAttribute('r') || 70;
    const circumference = radius * 2 * Math.PI;
    const offset = circumference - (percent / 100) * circumference;
    
    circle.style.strokeDashoffset = offset;
    
    // Color
    if (percent < 30) circle.style.stroke = "#238636"; // Green
    else if (percent < 60) circle.style.stroke = "#e2b102"; // Yellow
    else circle.style.stroke = "#f85149"; // Red
}

// --- Chatbot Logic ---
const chatContainer = document.getElementById('chatbot-container');
const chatToggleBtn = document.getElementById('chatToggleBtn');
const closeChat = document.getElementById('closeChat');
const chatInput = document.getElementById('chatInput');
const sendChat = document.getElementById('sendChat');
const chatMessages = document.getElementById('chatMessages');

if (chatToggleBtn) {
    const chatTooltip = document.getElementById('chatTooltip');
    
    chatToggleBtn.addEventListener('click', () => {
        chatContainer.classList.remove('hidden');
        chatToggleBtn.classList.add('hidden');
        if (chatTooltip) chatTooltip.classList.add('hidden');
    });

    closeChat.addEventListener('click', () => {
        chatContainer.classList.add('hidden');
        chatToggleBtn.classList.remove('hidden');
        if (chatTooltip) chatTooltip.classList.remove('hidden');
    });

    sendChat.addEventListener('click', handleChatSubmit);
    
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleChatSubmit();
    });
}

async function handleChatSubmit() {
    const text = chatInput.value.trim();
    if (!text) return;

    // Add User Message
    addMessage(text, 'user-message');
    chatInput.value = '';

    // Show Typing Indicator
    const typingId = 'typing-' + Date.now();
    addMessage('Thinking...', 'bot-message', typingId);

    try {
        // reuse callGeminiAPI or a modified version
        // We need a specific prompt for chat
        const chatPrompt = `
        You are a helpful Medical Assistant. 
        User Question: ${text}
        
        Keep your answer concise (max 3 sentences) and helpful. 
        If the question is serious, recommend seeing a doctor.
        `;

        const response = await callGeminiAPI(chatPrompt);
        
        // Remove typing indicator
        const typingEl = document.getElementById(typingId);
        if (typingEl) typingEl.remove();

        // Add Bot Response
        addMessage(response, 'bot-message');

    } catch (error) {
        const typingEl = document.getElementById(typingId);
        if (typingEl) typingEl.remove();
        console.error("Chat Error:", error);
        addMessage(`Connection Error: ${error.message}`, 'bot-message');
    }
}

function addMessage(text, className, id = null) {
    const div = document.createElement('div');
    div.className = `message ${className}`;
    div.innerText = text;
    if (id) div.id = id;
    chatMessages.appendChild(div);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Global function for Quick Chips
window.sendQuickMessage = function(msg) {
    const chatInput = document.getElementById('chatInput');
    if (chatInput) {
        chatInput.value = msg;
        handleChatSubmit();
    }
};
