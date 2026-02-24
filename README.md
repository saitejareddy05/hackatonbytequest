# GFGBQ-Team-alpha-1

# Silent Disease Early Risk Prediction System

## Deployed Link 
https://gfgbq-team-alpha-1.vercel.app/
__________________________

## 2-minute Demonstration Video
https://drive.google.com/drive/folders/1xg2iVgEDhV-8BxJYFOnftsU6DepHFLTA?usp=sharing
__________________________

## PPT Link
https://drive.google.com/drive/folders/1xg2iVgEDhV-8BxJYFOnftsU6DepHFLTA?usp=sharing
__________________________
---
## 📌 Project Overview
Many serious diseases such as **diabetes, hypertension, cardiac conditions, and mental health disorders** develop silently without noticeable symptoms in the early stages.  
Although early warning signs exist in **lifestyle habits, stress levels, family history, lab reports, and routine medical checkups**, they are often analyzed separately or ignored.

This project presents an **AI‑based early risk prediction system** that aggregates these diverse health signals to estimate **risk probability scores** and provide **preventive recommendations** before symptoms appear.

⚠️ **Note:** This system does **not** provide medical diagnosis. It only predicts early risk to encourage preventive healthcare actions.
---

## 🎯 Key Features
- Early risk prediction for silent diseases
- Combines lifestyle data, stress levels, family history, and lab reports
- Probability‑based risk scores (Low / Medium / High)
- Explainable AI output (reasons behind risk)
- Preventive recommendations
- User‑friendly web interface
- Medical disclaimer for ethical compliance

---

## 🧪 Diseases Covered
- Diabetes Risk
- Hypertension / Cardiac Risk
- Mental Stress Risk

---

## 🧱 System Architecture

```mermaid
flowchart TD
    A[User] -->|Inputs Personal/Health Data| B(Web Interface: HTML/CSS/JS)
    B -->|Sends Data & Prompt| C{Gemini AI Engine}
    C -->|Returns JSON Analysis| D[Risk Assessment Report]
    D -->|Displays| E[Risk Probability %]
    D -->|Displays| F[Explainable Factors]
    D -->|Displays| G[Preventive Recommendations]
```

---

## 🛠️ Technologies Used
- **Frontend:** HTML5, CSS3 (Glassmorphism), Vanilla JavaScript
- **AI Engine:** Gemini AI API
- **Icons:** Font Awesome (CDN)
- **Fonts:** Google Fonts (Outfit, Inter)
- **Logic:** Hybrid (Rule‑based thresholds + AI reasoning)

---

## 📥 Input Data
### Personal & Lifestyle Data
- Age, Gender, Weight, Height
- Sleep duration
- Physical activity level
- Smoking & Alcohol habits
- Stress level
- Family history

### Clinical Data
- Blood pressure (Systolic & Diastolic)
- Medical report uploads

---

## 📤 Output
- Total Risk Score (0-100%)
- Risk Level (Low / Moderate / High)
- Specific Risk Breakdown (Cardiac, Diabetes, Stress)
- Key Contributing Factors
- Preventive Suggestions
- Medical Disclaimer

---

## 🚀 How to Run the Project Locally

### 1️⃣ Clone the Repository
```bash
git clone https://github.com/ByteQuest-2025/GFGBQ-Team-alpha-1.git
cd GFGBQ-Team-alpha-1
```

### 2️⃣ Open the App
Simply open the `index.html` file in any modern web browser.

### 3️⃣ Configure API (Required for AI)
- Click on the **Settings (Gear)** icon in the top right.
- Enter your **Gemini API Key**.
- Select your preferred Gemini Model.
- Click **Save Changes**.

---
🖼️ Screenshots

<img width="1911" height="977" alt="image" src="https://github.com/user-attachments/assets/c5112e4d-a740-4342-b727-73c6098d45ee" />
<img width="1912" height="974" alt="image" src="https://github.com/user-attachments/assets/978f7046-5fdd-41b9-8d8e-38ac5d34cff1" />
<img width="1913" height="1014" alt="image" src="https://github.com/user-attachments/assets/e5a23714-4374-4e61-b426-5dd831b9e208" />
<img width="870" height="972" alt="image" src="https://github.com/user-attachments/assets/b81110de-2fb3-431f-bc60-8dd69a1eafb1" />
<img width="1315" height="943" alt="image" src="https://github.com/user-attachments/assets/b48723e1-6e17-4443-a6a7-386fc985602a" />




