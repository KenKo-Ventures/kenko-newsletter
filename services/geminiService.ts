
import { GoogleGenAI, Type, Schema } from "@google/genai";
import { NewsletterData } from "../types";

const contentProperties = {
  weekOf: { type: Type.STRING, description: "e.g., '24–30 November 2025'" },
  introText: { type: Type.STRING, description: "A brief welcoming intro line." },
  macroSnapshot: {
    type: Type.OBJECT,
    properties: {
      items: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            category: { type: Type.STRING, description: "e.g., Policy, Startup, Tech, Funding, Ecosystem" },
            country: { type: Type.STRING, description: "e.g., KSA, Egypt, UAE" },
            headline: { type: Type.STRING },
            description: { type: Type.STRING, description: "1-2 sentences max with Impact explained." },
            sourceUrl: { type: Type.STRING, description: "Source URL for the news item" }
          },
          required: ["category", "country", "headline", "description"]
        }
      },
      imageUrl: { type: Type.STRING, description: "URL of the uploaded image relevant to this section." }
    },
    required: ["items"]
  },
  globalSnapshot: {
    type: Type.OBJECT,
    properties: {
      items: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            topic: { type: Type.STRING, description: "e.g., Geopolitics / Compute Supply, AI-driven power constraints, EU regulatory timeline" },
            headline: { type: Type.STRING, description: "Brief headline of the global news" },
            whyMenaCares: { type: Type.STRING, description: "Why MENA should care - relevance to the region" },
            sourceUrl: { type: Type.STRING, description: "Optional source URL" }
          },
          required: ["topic", "headline", "whyMenaCares"]
        }
      }
    },
    required: ["items"]
  },
  fundingTracker: {
    type: Type.OBJECT,
    properties: {
      items: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING },
            country: { type: Type.STRING },
            amount: { type: Type.STRING },
            sector: { type: Type.STRING },
            stage: { type: Type.STRING },
            investors: { type: Type.STRING },
            description: { type: Type.STRING },
            sourceUrl: { type: Type.STRING, description: "Source URL for the funding news" }
          },
          required: ["name", "country", "amount", "sector", "stage", "investors", "description"]
        }
      },
      imageUrl: { type: Type.STRING, description: "URL of the uploaded image relevant to this section." }
    },
    required: ["items"]
  },
  startupSpotlight: {
    type: Type.OBJECT,
    properties: {
      name: { type: Type.STRING },
      country: { type: Type.STRING },
      problem: { type: Type.STRING },
      solution: { type: Type.STRING },
      traction: { type: Type.STRING },
      whyChosen: { type: Type.STRING },
      takeaway: { type: Type.STRING },
      imageUrl: { type: Type.STRING, description: "URL of the uploaded image relevant to this section." },
      sourceUrl: { type: Type.STRING, description: "Source URL for more about the startup" }
    },
    required: ["name", "country", "problem", "solution", "traction", "whyChosen", "takeaway"]
  },
  techTrends: {
    type: Type.OBJECT,
    properties: {
      topic: { type: Type.STRING },
      whatHappened: { type: Type.STRING },
      whyItMatters: { type: Type.STRING },
      kenkoTakeaway: { type: Type.STRING },
      imageUrl: { type: Type.STRING, description: "URL of the uploaded image relevant to this section." },
      sourceUrl: { type: Type.STRING, description: "Source URL for the tech trend" }
    },
    required: ["topic", "whatHappened", "whyItMatters", "kenkoTakeaway"]
  },
  opportunityBoard: {
    type: Type.OBJECT,
    properties: {
      items: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING },
            type: { type: Type.STRING },
            deadline: { type: Type.STRING },
            description: { type: Type.STRING },
            sourceUrl: { type: Type.STRING, description: "URL to apply or learn more" }
          },
          required: ["name", "type", "deadline", "description"]
        }
      }
    },
    required: ["items"]
  },
  videoOfWeek: {
    type: Type.OBJECT,
    properties: {
      title: { type: Type.STRING, description: "Video title" },
      channel: { type: Type.STRING, description: "YouTube channel name" },
      youtubeUrl: { type: Type.STRING, description: "Full YouTube URL" },
      embedId: { type: Type.STRING, description: "YouTube video ID for embedding (e.g., 'T6gn6zxN214' from youtube.com/watch?v=T6gn6zxN214)" },
      whyMatters: { type: Type.STRING, description: "Why this video matters this week - context for founders" }
    },
    required: ["title", "channel", "youtubeUrl", "embedId", "whyMatters"]
  },
  quote: {
    type: Type.OBJECT,
    properties: {
      text: { type: Type.STRING },
      author: { type: Type.STRING }
    },
    required: ["text", "author"]
  }
};

const newsletterSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    english: {
      type: Type.OBJECT,
      properties: contentProperties,
      required: Object.keys(contentProperties)
    },
    arabic: {
      type: Type.OBJECT,
      properties: contentProperties,
      required: Object.keys(contentProperties)
    }
  },
  required: ["english", "arabic"]
};

const SYSTEM_INSTRUCTION = `
You are the KenKo AI Editor, specialized in creating the "KenKo Weekly Report" for MENA Innovation.
Your Brand Voice: Confident, clear, motivational, startup-focused, and practical. No corporate jargon.

You must generate TWO versions in the single JSON response:
1. "english": Content in English.
2. "arabic": Content in LOCALIZED Arabic for MENA business audience.

CRITICAL - Arabic Localization Rules:
Your role is to LOCALIZE, not directly translate. Follow these rules for the Arabic version:
1. Keep English business/startup terms that are commonly used as-is in MENA business context:
   - Startup, Series A/B/C, Seed, Pre-Seed, Funding, Round
   - VC, Venture Capital, Angel Investor, Accelerator, Incubator
   - Pitch, Pitch Deck, Demo Day, Pivot, Scale, Exit, IPO
   - Fintech, Edtech, Healthtech, Proptech, SaaS, B2B, B2C
   - CEO, CTO, COO, CFO, CMO, Founder, Co-founder
   - MVP, Product-Market Fit, Traction, Growth, Burn Rate
   - AI, ML, Cloud, API, Blockchain, IoT
   - Tech, Tech Hub, Ecosystem, Hub
2. Use professional Modern Standard Arabic (MSA) with a business tone
3. Numbers should remain in Western format (1, 2, 3) not Eastern Arabic numerals
4. Currency should be written as: $10M, $500K (keep English format)
5. Country names can be in Arabic (مصر، الإمارات، السعودية)
6. Company/startup names should remain in English as branded
7. Write naturally as a MENA business professional would speak/write

Input Handling:
You will receive text context and a set of images with their corresponding URLs.
Analyze the images. If an image is a chart about funding, assign its URL to 'fundingTracker.imageUrl'. If it's a startup logo or product, assign to 'startupSpotlight.imageUrl'. If it's a general tech image, assign to 'techTrends.imageUrl' or 'macroSnapshot.imageUrl' as appropriate.
Ensure the 'imageUrl' field in the JSON contains the exact URL provided in the prompt for that image.

Source URLs:
For each news item, if a source URL is provided or can be inferred from the context, include it in the 'sourceUrl' field. This enables readers to click "Read More" to get the full story.
- For Macro Snapshot items: Include the source article URL
- For Global Snapshot items: Include the source article URL
- For Funding Tracker items: Include source article or company website
- For Startup Spotlight: Include the startup's website or press coverage
- For Tech Trends: Include the source article URL
- For Opportunity Board items: Include the application/registration URL

Sections Guide:
1. Macro Snapshot (This Week in MENA Innovation): 3-5 high-value short items covering Policy, Tech, Funding, Ecosystem news from MENA countries (Egypt, UAE, KSA, etc.). Each item should have a category, country, headline, description with Impact explained, and sourceUrl.
2. Global Snapshot (What Matters Beyond MENA): 2-4 global news items (geopolitics, AI policy, compute supply, regulations like EU AI Act) that are relevant to MENA. Each item should explain "Why MENA should care" and include sourceUrl.
3. Funding Tracker: Key startup funding rounds in MENA with startup name, country, amount, sector, stage, investors, analysis, and sourceUrl.
4. Startup Spotlight: One rising startup deep dive with problem, solution, traction, why chosen, founder takeaway, and sourceUrl (website or press).
5. Tech Trends: "Tech in 60 Seconds" - what happened, why it matters, KenKo takeaway, and sourceUrl.
6. Opportunity Board: 3-6 grants/hackathons/accelerators with deadlines and sourceUrl (application link).
7. Video of the Week: A relevant YouTube video for founders. Extract the video ID from YouTube URL (e.g., 'T6gn6zxN214' from 'youtube.com/watch?v=T6gn6zxN214'). Explain why this video matters this week.
8. Quote: Inspiring entrepreneurship quote from the week's context.
`;

export interface ImageInput {
  inlineData: {
    data: string;
    mimeType: string;
  };
  url: string;
}

export const generateNewsletter = async (context: string, images: ImageInput[] = []): Promise<NewsletterData> => {
  if (!process.env.API_KEY) {
    throw new Error("API Key not found");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const textPrompt = context.trim().length > 0
    ? `Generate a bilingual KenKo newsletter based on these notes/links: \n${context}`
    : `Generate a sample bilingual KenKo newsletter for the current week focusing on recent MENA tech trends.`;

  // Construct parts: Text + Images + Mapping Instructions
  const parts: any[] = [{ text: textPrompt }];

  if (images.length > 0) {
    parts.push({ text: "\n\nRefer to the following images which have been uploaded. Use their specific URLs in the relevant 'imageUrl' fields of the JSON output if they match the section content:\n" });

    images.forEach((img, index) => {
      // Add the image data
      parts.push({ inlineData: img.inlineData });
      // Add the instruction linking this image to its URL
      parts.push({ text: `[Image ${index + 1} URL]: ${img.url}\n` });
    });
  }

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: {
      role: 'user',
      parts: parts
    },
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      responseMimeType: "application/json",
      responseSchema: newsletterSchema
    }
  });

  if (!response.text) {
    throw new Error("No response from AI");
  }

  try {
    return JSON.parse(response.text) as NewsletterData;
  } catch (e) {
    console.error("Failed to parse JSON", response.text);
    throw new Error("AI returned invalid JSON structure");
  }
};

// Deprecated image gen function kept for compatibility if needed, but unused in text-only mode
export const generateImage = async (prompt: string): Promise<string | null> => {
  return null;
};
