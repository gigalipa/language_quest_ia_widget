# 🎮 Language Quest IA Widget

A **fantasy RPG-themed language learning widget** designed to be embedded in Notion dashboards. This interactive widget transforms language learning into an epic quest adventure, powered by AI-assisted vocabulary guidance.

## ✨ Features

- **🐉 Fantasy RPG Aesthetic** - Pixel art styling with immersive RPG theming
- **🤖 AI-Powered Learning** - Integrated Gemini 3.1 Flash AI for intelligent vocabulary suggestions and learning support
- **🌍 Multilingual Support** - Learn and practice in English, Spanish, French, and Portuguese
- **📱 Notion Embed Ready** - Designed as a lightweight widget for seamless Notion dashboard integration
- **🎯 Gamified Interface** - Quest-style progression and interactive challenges
- **🎨 Theme System** - Customizable visual themes to enhance learning experience

## 🏗️ System Architecture

### Frontend Components
- **`index.html`** - Main widget entry point and structure
- **`js/app.js`** - Core application logic and state management
- **`js/ui.js`** - User interface rendering and interactions
- **`js/api.js`** - Communication with AI backend and external services
- **`js/i18n.js`** - Internationalization engine
- **`js/strings.js`** - String management and localization
- **`js/templates.js`** - HTML template system for dynamic content

### Styling
- **`css/main.css`** - Core styling
- **`css/pixel-rpg.css`** - Pixel art and RPG visual effects
- **`css/themes.css`** - Theme system and color palettes

### Backend
- **`netlify/functions/ask-gemma/`** - Serverless function for AI-powered vocabulary assistance
  - Integrates with Google's Gemini 3.1 Flash AI model
  - Provides contextual language learning hints and suggestions

### Localization
- **`strings_en.xml`** - English language strings
- **`strings_es.xml`** - Spanish language strings
- **`strings_fr.xml`** - French language strings
- **`strings_pt.xml`** - Portuguese language strings

## 🚀 Getting Started

### Prerequisites
- Node.js (v16+)
- npm or yarn
- Netlify account (for serverless functions)

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd language_quest_ia_widget

# Install dependencies
npm install
```

### Environment Configuration

The widget requires a Gemini AI API key to function. Configure it in **Netlify's environment variables**:

**To set up the API key in Netlify:**
1. Go to your Netlify project dashboard
2. Navigate to **Site settings** → **Build & deploy** → **Environment**
3. Click **Edit variables**
4. Add the following environment variable:
   - **Key:** `GEMMA_API_KEY`
   - **Value:** Your Gemini API key

**To obtain a Gemini API Key:**
1. Go to [Google AI Studio](https://aistudio.google.com/app/apikey)
2. Click "Create API Key"
3. Copy the generated key and add it as `GEMMA_API_KEY` in Netlify's environment settings

**Local Development (.env.local):**

For local development, optionally create a `.env.local` file:

```env
# Gemma AI API Key (required for AI features)
GEMMA_API_KEY=your_gemma_api_key_here   
```

### Deployment

```bash
# Deploy to Netlify
netlify deploy --prod
```

### Embedding in Notion

1. Deploy the widget to Netlify
2. In your Notion page, click **+ Add a block**
3. Select **Embed** and paste the widget URL
4. Configure the widget settings within Notion

## 🎮 How It Works

1. **Select Language** - Choose your target language (ES, FR, PT, EN)
2. **Enter Vocabulary** - Input words or phrases you want to learn
3. **Ask Gemma AI** - Get intelligent definitions, pronunciation guides, and contextual usage
4. **Track Progress** - Build your quest progress as you complete learning milestones
5. **Customize Theme** - Select an RPG-themed visual style for your learning environment

## 🤖 AI Integration

The widget uses **Gemma AI** for intelligent language learning support:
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

## 🛠️ Development

### Project Structure
```
language_quest_ia_widget/
├── src/
│   ├── index.html
│   ├── js/
│   ├── css/
│   ├── assets/
│   └── strings_*.xml
├── netlify/
│   └── functions/
│       └── ask-gemma/
└── package.json
```

### Building
```bash
npm run build
```

### Testing
```bash
npm run test
```

### Deployment
```bash
netlify deploy --prod
```

## 📝 License

Private project for the author's gamified language learning dashboard.

## 👤 Author

Daniel Peraza


Created as a specialized widget for immersive language learning through RPG gamification.

---

**Ready to embark on your language learning quest? 🎯⚔️**