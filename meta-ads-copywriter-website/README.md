# Meta Ads Copywriter Copy website automation

This is a small website version of the Meta Ads Copywriter Copy workflow.

## Features

- Browser language detection with `navigator.languages`
- Manual language switcher
- Supported UI languages:
  - 日本語
  - English (United States)
  - Español
  - 繁體中文（台灣）
  - 繁體中文（香港）
  - 한국어
- Framework choices:
  - PAS
  - BAB
  - Hero's Journey
- Copywriting style choices:
  - Sabri Suby
  - Joseph Sugarman
  - Gary Halbert
  - Seth Godin
- Random framework + style button
- Help guides shown only when requested
- Meta ad output format:
  - # **Primary text:**
  - # **Headlines:**
  - # **Descriptions:**
- Exactly 5 requested headlines and 5 requested descriptions
- No em dash rule included in the system prompt

## Setup

1. Install dependencies.

```bash
npm install
```

2. Copy the environment file.

```bash
cp .env.example .env
```

3. Add your OpenAI API key to `.env`.

```bash
OPENAI_API_KEY=your_api_key_here
```

4. Run locally.

```bash
npm run dev
```

5. Open the site.

```bash
http://localhost:3000
```

## Notes

Keep the API key on the server only. Do not put it in `public/app.js`.
