
import { GoogleGenAI } from "@google/genai";
import { Assignment, Task } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable is not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateAssignmentHelp = async (
  assignment: Assignment,
  task: Task,
  userQuery: string
): Promise<string> => {
  const prompt = `
    You are an expert AI and Programming tutor, acting as a helpful assistant for a university student.
    The student is working on an assignment titled "${assignment.title}".
    They are currently focused on a specific task:
    ---
    Task Title: ${task.title}
    Task Description: ${task.description}
    ---

    The student has the following question: "${userQuery}"

    Please provide a comprehensive and clear response that helps the student understand and complete the task. Your response should:
    1.  Start with a direct answer to the student's question.
    2.  Explain the key concepts related to the task in a simple, easy-to-understand way.
    3.  If the task involves coding, provide a well-commented, illustrative code snippet in Python. The code should be simple enough for a beginner but effectively demonstrate the concept.
    4.  Offer a brief step-by-step guide on how to approach the task.
    5.  Maintain a supportive and encouraging tone.

    Format your entire response using Markdown. Use triple backticks for code blocks, specifying the language (e.g., \`\`\`python). Use bold for headings and bullet points for lists.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-pro',
      contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Error generating content:", error);
    return "Sorry, I encountered an error while trying to help. This could be due to a configuration issue or a network problem. Please check the developer console for more details.";
  }
};
