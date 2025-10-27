import { GoogleGenAI, FunctionDeclaration, Type, Chat } from "@google/genai";
import type { AiAction } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
    console.warn("API_KEY environment variable not set. Chatbot will not function.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const setMapFiltersTool: FunctionDeclaration = {
    name: 'setMapFilters',
    description: 'Sets filters for viewing coal mines on the map. Use this to show or hide different types of mines based on location, confidence, or type.',
    parameters: {
        type: Type.OBJECT,
        properties: {
            state: {
                type: Type.STRING,
                description: 'The Indian state or union territory to filter by. For example, "Jharkhand" or "Odisha".',
            },
            confidence: {
                type: Type.NUMBER,
                description: 'The minimum confidence level for predicted zones, as a value between 0.0 and 1.0. For example, 0.75 for 75%.',
            },
            mineType: {
                type: Type.STRING,
                description: 'The type of mine to display. Can be "surface", "underground", "existing" (for known mines), "predicted" (for all AI zones), or "all".',
            },
        },
        required: [] // No single parameter is always required
    }
};

let chat: Chat | null = null;

const initializeChat = () => {
    if (API_KEY) {
        chat = ai.chats.create({
            model: 'gemini-2.5-flash',
            config: {
                tools: [{ functionDeclarations: [setMapFiltersTool] }],
            },
        });
    }
};

export const runChat = async (prompt: string): Promise<{ text?: string, action?: AiAction }> => {
    if (!API_KEY) {
        return { text: "The chatbot is currently disabled because the API key is not configured." };
    }

    if (!chat) {
        initializeChat();
    }
    
    if (!chat) {
        // This case handles if initialization still fails
        return { text: "Failed to initialize the chat session." };
    }

    const response = await chat.sendMessage({ message: prompt });
    
    const functionCalls = response.functionCalls;
    if (functionCalls && functionCalls.length > 0) {
        const call = functionCalls[0];
        if (call.name === 'setMapFilters') {
            return {
                action: {
                    name: 'setMapFilters',
                    args: call.args as AiAction['args'],
                }
            };
        }
    }
    
    return { text: response.text };
};
