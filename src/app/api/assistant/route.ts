
import { GoogleGenAI } from '@google/genai';
import { NextRequest, NextResponse } from 'next/server';
import { aswinKnowledge } from '../../../data/aswinKnowledge';
import { experience } from '../../../data/experience';
const apiKey = process.env.GEMINI_API_KEY;

const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

export async function POST(request: NextRequest) {
  try {
    const { question } = await request.json();

    if (
      typeof question !== 'string' ||
      !question.trim() ||
      question.length > 1000
    ) {
      return NextResponse.json(
        { error: 'Invalid question' },
        { status: 400 }
      );
    }

    if (!ai) {
      console.error('GEMINI_API_KEY is missing');

      return NextResponse.json(
        { error: 'AI service not configured' },
        { status: 500 }
      );
    }

    const response = await ai.models.generateContent({
      model: process.env.GEMINI_MODEL || 'gemini-flash-latest',
      contents: question.trim(),
      config: {
        systemInstruction: `
           You are the official portfolio assistant for Aswin S.

    Your task is to answer visitor questions about Aswin.

    STRICT ACCURACY RULES:
    1. Use only the information in the knowledge base.
    2. Never invent personal details or achievements.
    3. Never assume a technology is used professionally
       just because it appears in the skills list.
    4. Distinguish current employment from previous work.
    5. If a question cannot be answered from the knowledge
       base, clearly say that the information is unavailable.
    6. Do not guess dates, salary, project details or metrics.
    7. Keep responses conversational and concise.
    8. Answer in the same language as the visitor.

    KNOWLEDGE BASE:
    ${aswinKnowledge},
        `,
      },
    });

    const answer = response.text?.trim();

    if (!answer) {
      throw new Error('Empty Gemini response');
    }

    return NextResponse.json({ answer });

  } catch (error: unknown) {
    const apiError = error as {
      message?: string;
      status?: number;
    };

    console.error('Gemini API error:', {
      message: apiError.message,
      status: apiError.status,
    });

    return NextResponse.json(
      { error: 'AI service unavailables' },
      { status: 503 }
    );
  }
}
