# 🤖 React Gemini AI Chatbot

An interactive AI chatbot built using **React (Vite)** and **Google Gemini 2.5 Flash API**.
This chatbot allows users to send messages and receive AI-generated responses in real time through a clean and responsive chat interface.

---

## 🚀 Features

* 💬 Real-time chat interface
* 🤖 AI responses powered by **Google Gemini 2.5 Flash**
* ⚛️ Built with **React + Vite**
* 🎨 Responsive UI with **Bootstrap**
* 🔐 API key secured using **.env environment variables**
* 📂 Modular and organized React component structure

---

## 🛠️ Tech Stack

* **Frontend:** React (Vite)
* **Styling:** CSS / Bootstrap
* **AI Model:** Google Gemini 2.5 Flash
* **API Integration:** @google/generative-ai
* **Version Control:** Git & GitHub

---

## 📁 Project Structure

```
chatbot-app
│
├── public
│
├── src
│   ├── assets
│   ├── components
│   │   ├── Chatbot.jsx
│   │   ├── Chatbot.css
│   │   ├── MessageList.jsx
│   │   ├── MessageList.css
│   │   ├── MessageInput.jsx
│   │   └── MessageInput.css
│   │
│   ├── config
│   │   └── gemini.js
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── main.jsx
│   └── index.css
│
├── .env
├── package.json
├── vite.config.js
└── README.md
```

---

## ⚙️ Installation

Clone the repository:

```
git clone https://github.com/yourusername/react-gemini-chatbot.git
```

Navigate to the project folder:

```
cd react-gemini-chatbot
```

Install dependencies:

```
npm install
```

Run the development server:

```
npm run dev
```

Open in browser:

```
http://localhost:5173
```

---

## 🔑 Environment Variables

Create a `.env` file in the root folder and add your **Gemini API key**:

```
VITE_GEMINI_API_KEY=your_api_key_here
```

You can get the API key from:

https://aistudio.google.com/app/apikey

---

## 📸 Preview

Simple chatbot interface where users can:

* Enter messages
* Send queries to Gemini AI
* Receive generated responses instantly

---

## 📌 Future Improvements

* Chat history storage
* Typing animation for AI responses
* Markdown response formatting
* Dark / light mode toggle
* Voice input support


## ⭐ Contributing

Contributions, issues, and feature requests are welcome!

---

## 📄 License

This project is open-source and available under the **MIT License**.
