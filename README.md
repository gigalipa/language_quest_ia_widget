# 🎮 Language Quest IA Widget

A **fantasy RPG-themed language learning widget** designed to be embedded in Notion dashboards. This interactive widget transforms language learning into an epic quest adventure, powered by AI-assisted vocabulary guidance.

## ✨ Features

- **🐉 Fantasy RPG Aesthetic** - Pixel art styling with immersive RPG theming and light/dark mode support.
- **🤖 AI-Powered Learning** - Integrated Gemini 3.1 Flash Lite for intelligent vocabulary suggestions, context explanations, and learning support.
- **🌍 Multilingual Support** - Interface and explanations adapt to your native language (English, Spanish, French, and Portuguese).
- **📱 Notion Embed Ready** - Lightweight, zero-dependency web widget designed for seamless `/embed` integration in Notion.
- **💾 Persistent Settings** - LocalStorage integration to save visual themes and language preferences.
- **🔒 Serverless Security** - Zero-client API Key exposure using Netlify Serverless Functions as a backend proxy.

## 🏗️ System Architecture & Project Structure

```text
language_quest_ia_widget/
├── css/
│   ├── main.css           # Core layout & styling
│   ├── pixel-rpg.css      # Pixel art & RPG visual effects
│   └── themes.css         # Theme system & color palettes
├── js/
│   ├── app.js             # Core application logic & state management
│   ├── ui.js              # UI rendering & DOM interactions
│   ├── api.js             # Client interface to serverless backend
│   ├── i18n.js            # Internationalization engine
│   ├── strings.js         # String management
│   └── templates.js       # Dynamic HTML templates
├── netlify/
│   └── functions/
│       └── ask-gemma/     # Serverless function proxy (Google AI Studio)
├── strings_en.xml         # Localization assets
├── strings_es.xml
├── strings_fr.xml
├── strings_pt.xml
├── index.html             # Main widget entry point
└── package.json

## 🚀 Getting Started

### Prerequisites
- Node.js (v16+)
- npm or yarn
- Netlify account (for serverless function hosting)

### Installation

```bash
# Clone the repository
git clone [https://github.com/gigalipa/laguage_quest_ia_widget.git](https://github.com/gigalipa/laguage_quest_ia_widget.git)
cd laguage_quest_ia_widget

# Install dependencies
npm install
```

### Environment Configuration

The widget requires a Gemini AI API key to function. Configure it in **Netlify's environment variables** to ensure security:

**To set up the API key in Netlify:**
1. Go to your Netlify project dashboard
2. Navigate to **Site settings** → **Build & deploy** → **Environment**
3. Click **Edit variables**
4. Add the following environment variable:
   - **Key:** `GEMMA_API_KEY`
   - **Value:** Your Google AI Studio API key

**To obtain a Gemini API Key:**
1. Go to [Google AI Studio](https://aistudio.google.com/app/apikey)
2. Click "Create API Key"
3. Copy the generated key and add it as `GEMMA_API_KEY` in Netlify's environment settings

**Local Development (.env.local):**

For local testing via Netlify CLI (netlify dev), create a `.env.local` file in the root folder:

```env
# Gemma AI API Key (required for AI features)
GEMMA_API_KEY=your_google_ai_studio_api_key_here
```

### Embedding in Notion

1. Deploy the widget to Netlify
2. In your Notion page, click **+ Add a block**
3. Select **Embed** and paste the widget URL
4. Configure the widget settings within Notion

## 🎮 How It Works

1. **Set up your grimoire** - Choose your prefered theme (dark/light) and your interface's language.
2. **Select target & native languages** - Choose the language you are learning and your native language for contextual hints.
3. **Ask the grimoire** - Select the category of your query and enter the word, phrase, reading, or text you want to learn about.
4. **Get a structured AI response** - Gemini returns strict JSON-formatted responses parsed into clean UI blocks (definitions, pronunciation guides, and contextual usage).

## 🤖 AI Integration

The widget uses **Google's AI** for intelligent language learning support:
- **Vocabulary Definitions** - Clear, contextual explanations
- **Pronunciation Guidance** - Phonetic guides and pronunciation tips
- **Usage Examples** - Real-world sentences and usage patterns
- **Learning Tips** - Mnemonic devices and memory aids

### API Endpoint
```
POST /api/ask-gemma
```

**Request Body:**
```json
{
  "word": "vocabulary_word",
  "language": "es|fr|pt|en",
  "context": "optional_context"
}
```

## 🌐 Multilingual Support

The widget supports dynamic language switching with full localization:
- UI elements automatically translate
- String files (`strings_*.xml`) manage all text content
- Easy to add new languages by creating new string files

## 📝 License

This project is open-source and available under the MIT License.

## 👥 Credits & Ecosystem
- Widget Developer: Daniel Peraza
- Language Quest Ecosystem: Developed as an interactive module for Language Quest, a gamified Notion language-learning system designed by Yennifer Abreu.

---

**Ready to embark on your language learning quest? 🎯⚔️**