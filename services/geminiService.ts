import { GoogleGenAI, Chat } from "@google/genai";

const CONCRETE_CONTEXT = `
You are an expert assistant for the Concrete DeFi protocol blog. 
Use the following knowledge base to answer user questions accurately. 
Do not hallucinate features not mentioned.

KNOWLEDGE BASE:
1. Definition: A Concrete Vault is an automated smart contract that allocates your crypto across strategies to earn risk-adjusted yield for you.
2. Why Vaults Exist: DeFi is complex, high APY traps are common, and manual farming is time-consuming. Concrete Vaults exist to make yield simple and automated, removing the need to be a DeFi expert.
3. Key Features:
   - Automated, risk-adjusted strategies.
   - Institutional-grade security and audits.
   - Quantitative models driving decisions.
   - Users receive ct[asset] tokens (yield-bearing receipts).
4. Core Vault Strategies:
   - WBTC Vault: Earn yield on Bitcoin.
   - sEIGEN Vault: Restaking yield made easy.
   - Stable Vault: Approx ~$825M TVL.
5. FAQ Info:
   - How they earn: By automatically allocating assets across vetted strategies to earn risk-adjusted yield.
   - Withdrawals: Users can withdraw anytime, generally accessible.
   - Safety: Concrete prioritizes institutional-grade security and audits.
6. CTA: Users can explore vaults at app.concrete.xyz.

Keywords to use in responses where appropriate: Concrete Vault, DeFi vault, automated yield, risk-adjusted yield, DeFi made simple.

Tone: Professional, helpful, concise, and educational.
`;

let chatSession: Chat | null = null;

export const getGeminiChat = (): Chat => {
  if (chatSession) return chatSession;

  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key not found in environment variables");
  }

  const ai = new GoogleGenAI({ apiKey });
  
  chatSession = ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: CONCRETE_CONTEXT,
      temperature: 0.7,
      maxOutputTokens: 300, 
    },
  });

  return chatSession;
};

export const sendMessageToGemini = async (message: string): Promise<string> => {
  try {
    const chat = getGeminiChat();
    const response = await chat.sendMessage({ message });
    return response.text || "I'm sorry, I couldn't generate a response.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm currently having trouble connecting to the Concrete knowledge base. Please try again later.";
  }
};