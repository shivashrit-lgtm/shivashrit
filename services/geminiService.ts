
import { GoogleGenAI, Type } from "@google/genai";
import { Question, AssessmentResult, Subject } from "../types";

export const getRequiredSkills = async (subject: Subject): Promise<{ category: string; skills: string[] }[]> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  const model = 'gemini-3-flash-preview';
  
  const prompt = `List the core technical skills and competencies required for a professional in ${subject} today. 
  Group them into 3-4 logical categories (e.g., Core Fundamentals, Advanced Tools, Soft Skills).
  Return the response as a JSON array of category objects.`;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              category: { type: Type.STRING },
              skills: { type: Type.ARRAY, items: { type: Type.STRING } }
            },
            required: ["category", "skills"]
          }
        }
      }
    });

    const text = response.text;
    return text ? JSON.parse(text) : [];
  } catch (e) {
    console.error("Failed to fetch required skills", e);
    return [];
  }
};

export const generateMockTest = async (subject: Subject): Promise<Question[]> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  const model = 'gemini-3-flash-preview';
  
  const focusAreas = {
    'CSE': 'OS, DBMS, Data Structures, Algorithms, Networking',
    'ML': 'Statistics, Supervised/Unsupervised Learning, Neural Networks',
    'IoT': 'Sensors, Actuators, Communication Protocols (MQTT/CoAP), Edge Computing, Embedded Systems',
    'Data Science': 'Data Wrangling, Exploratory Data Analysis, Visualization, Predictive Modeling, SQL',
    'Web Development': 'Frontend (React/Vue), Backend (Node/Python), Databases, Security, Responsive Design'
  };

  const prompt = `Generate a 5-question mock test for the subject: ${subject}. 
  Focus on these areas: ${focusAreas[subject] || 'Core concepts'}.
  Return the response as a JSON array of 5 questions.`;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              text: { type: Type.STRING },
              options: { type: Type.ARRAY, items: { type: Type.STRING } },
              correctAnswer: { type: Type.INTEGER, description: "Index of the correct answer (0-3)" },
              category: { type: Type.STRING }
            },
            required: ["id", "text", "options", "correctAnswer", "category"]
          }
        }
      }
    });

    const text = response.text;
    if (!text) return [];
    return JSON.parse(text).slice(0, 5); // Ensure exactly 5
  } catch (e) {
    console.error("Failed to generate questions", e);
    return [];
  }
};

export const analyzeSkillGap = async (subject: Subject, answers: { category: string; isCorrect: boolean }[]): Promise<AssessmentResult> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  const model = 'gemini-3-flash-preview';
  
  const categories = Array.from(new Set(answers.map(a => a.category)));
  const performanceData = categories.map(cat => ({
    category: cat,
    score: answers.filter(a => a.category === cat && a.isCorrect).length,
    total: answers.filter(a => a.category === cat).length
  }));

  const prompt = `Perform a QUICK skill gap analysis for a ${subject} student. 
  Performance data: ${JSON.stringify(performanceData)}.
  Provide:
  1. Score out of 100 for each category (Industry target is 90%).
  2. A brief summary.
  3. 5 roadmap steps with a 'timeline' property (e.g., 'Week 1-2', 'Month 1').
  Return JSON.`;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            scores: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  category: { type: Type.STRING },
                  current: { type: Type.NUMBER },
                  required: { type: Type.NUMBER }
                }
              }
            },
            summary: { type: Type.STRING },
            roadmap: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  title: { type: Type.STRING },
                  description: { type: Type.STRING },
                  timeline: { type: Type.STRING },
                  resources: { type: Type.ARRAY, items: { type: Type.STRING } }
                }
              }
            }
          }
        }
      }
    });

    const text = response.text;
    const rawData = text ? JSON.parse(text) : {};
    
    return {
      subject,
      scores: rawData.scores || [],
      summary: rawData.summary || "Ready to start your path.",
      roadmap: (rawData.roadmap || []).map((step: any) => ({
        id: step.id || Math.random().toString(36).substr(2, 9),
        title: step.title || "Next Step",
        description: step.description || "Continue learning.",
        timeline: step.timeline || "TBD",
        resources: step.resources || [],
        status: 'pending'
      }))
    };
  } catch (e) {
    console.error("Failed analysis", e);
    return {
      subject,
      scores: [],
      summary: "Error during analysis.",
      roadmap: []
    };
  }
};
