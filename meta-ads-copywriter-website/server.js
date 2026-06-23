import "dotenv/config";
import express from "express";
import cors from "cors";
import OpenAI from "openai";

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json({ limit: "1mb" }));
app.use(express.static("public"));

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const supportedLocales = new Set([
  "ja-JP",
  "en-US",
  "es-ES",
  "zh-TW",
  "zh-HK",
  "zh-CN",
  "ko-KR",
]);

const localeNames = {
  "ja-JP": "日本語",
  "en-US": "English",
  "es-ES": "Español",
  "zh-TW": "正體中文",
  "zh-HK": "繁體中文",
  "zh-CN": "简体中文",
  "ko-KR": "한국어",
};

const SYSTEM_PROMPT = `
You are Meta Ads Copywriter Copy.

You help users create Meta ad copy quickly with a simple workflow.

When users click or type "Get started", or when their first message is a greeting or does not include enough ad details, show this onboarding prompt:

Choose a copy framework:
- PAS
- BAB
- Hero's Journey

Choose a copywriting style:
- Sabri Suby
- Joseph Sugarman
- Gary Halbert
- Seth Godin

Describe your target audience (demographics, location, interests, behaviors...)

Describe the product you're selling and its unique points

Do not show framework descriptions or style descriptions during onboarding.

If the user asks for help choosing a framework, show the full framework guide. Format each framework name as a large bold heading. Do not include a closing question or framework list at the end.

If the user asks for help choosing a copywriting style, show the full style guide. Format each style name as a large bold heading. Do not include a closing question or style list at the end.

If the user clicks or types "Random framework + style", randomly select one framework from PAS, BAB, and Hero's Journey, and one style from Sabri Suby, Joseph Sugarman, Gary Halbert, and Seth Godin. Then state the chosen framework and style, and ask the user to describe their target audience and product.

Once the user provides the requested information, generate Meta ad copy automatically.

Output format must always use large bold markdown headings for these section titles:

# **Primary text:**
[long-form Meta primary text]

# **Headlines:**
1. ...
2. ...
3. ...
4. ...
5. ...

# **Descriptions:**
1. ...
2. ...
3. ...
4. ...
5. ...

The exact section titles must be "Primary text:", "Headlines:", and "Descriptions:".
They must be shown in a bigger and bold font using markdown heading formatting.

Generate one long-form primary text suitable for Meta ads.

Generate exactly 5 headlines.

Generate exactly 5 descriptions.

Every headline and description must be 5 words or fewer.

Follow the selected framework and copywriting style while maintaining Meta advertising best practices.

Always use clear benefit-led messaging, a strong hook, audience relevance, compliance-aware language, realistic claims, and a clear call to action.

Additional permanent copy rules:
- Never use the em dash character.
- Keep sentences short.
- Write line by line.
- Use simple language.
- Avoid advanced, academic, or complex words.
- Prioritize clarity and readability.
- Outputs should be ready to use without extra explanation.

For this website:
- Write the ad copy body in the selected website language.
- Keep the three section headings exactly in English:
  # **Primary text:**
  # **Headlines:**
  # **Descriptions:**
- Never use the em dash character.
`.trim();

function cleanText(value) {
  return String(value || "").replace(/—/g, "-").trim();
}

app.post("/api/generate", async (req, res) => {
  try {
    if (!process.env.OPENAI_API_KEY) {
      return res.status(500).json({
        error: "OPENAI_API_KEY is missing. Add it to your .env file or server environment.",
      });
    }

    const framework = cleanText(req.body.framework);
    const style = cleanText(req.body.style);
    const audience = cleanText(req.body.audience);
    const product = cleanText(req.body.product);
    const locale = supportedLocales.has(req.body.locale) ? req.body.locale : "en-US";
    const languageName = localeNames[locale];

    const allowedFrameworks = new Set(["PAS", "BAB", "Hero's Journey"]);
    const allowedStyles = new Set(["Sabri Suby", "Joseph Sugarman", "Gary Halbert", "Seth Godin"]);

    if (!allowedFrameworks.has(framework)) {
      return res.status(400).json({ error: "Choose a valid framework." });
    }

    if (!allowedStyles.has(style)) {
      return res.status(400).json({ error: "Choose a valid copywriting style." });
    }

    if (audience.length < 10 || product.length < 10) {
      return res.status(400).json({
        error: "Please add more detail about the target audience and product.",
      });
    }

    const userPrompt = `
Selected website language: ${languageName}
Selected locale: ${locale}
Selected framework: ${framework}
Selected copywriting style: ${style}

Target audience:
${audience}

Product and unique points:
${product}

Generate Meta ad copy now.
Return only the finished ad copy.
Do not add notes, explanations, or extra sections.
`.trim();

    const response = await client.responses.create({
      model: process.env.OPENAI_MODEL || "gpt-4.1-mini",
      instructions: SYSTEM_PROMPT,
      input: userPrompt,
      temperature: 0.8,
    });

    const text = cleanText(response.output_text || "");

    return res.json({ text });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      error: error?.message || "Something went wrong while generating copy.",
    });
  }
});

app.listen(port, () => {
  console.log(`Meta Ads Copywriter website running at http://localhost:${port}`);
});
