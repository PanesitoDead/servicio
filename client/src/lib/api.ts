import { apiRequest } from "./queryClient";

export const api = {
  generateQuiz: async (topic: string, questionCount: number) => {
    const response = await apiRequest("POST", "/api/quiz", { topic, questionCount });
    return response.json();
  },

  generateSummary: async (text: string, type: string) => {
    const response = await apiRequest("POST", "/api/summary", { text, type });
    return response.json();
  },

  generateReport: async (topic: string, type: string, description: string, data?: string) => {
    const response = await apiRequest("POST", "/api/report", { topic, type, description, data });
    return response.json();
  },

  generateFeedback: async (question: string, response: string) => {
    const response_data = await apiRequest("POST", "/api/feedback", { question, response });
    return response_data.json();
  },

  generateRecommendations: async (level: string, difficulties: string) => {
    const response = await apiRequest("POST", "/api/recommendations", { level, difficulties });
    return response.json();
  },

  evaluateQuiz: async (answers: Record<string, string>) => {
    const response = await apiRequest("POST", "/api/evaluate-quiz", { answers });
    return response.json();
  },
};
