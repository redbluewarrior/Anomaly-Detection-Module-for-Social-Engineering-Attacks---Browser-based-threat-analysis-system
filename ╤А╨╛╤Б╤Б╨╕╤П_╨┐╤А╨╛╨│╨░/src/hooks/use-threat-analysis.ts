import React from "react";
import { FormData, AnalysisResult } from "../types/threat-analysis";
import axios from "axios";

// Initial form data
const initialFormData: FormData = {
  httpHeaders: "",
  browserExtensions: "",
  userBehavior: []
};

// Mock API response for demonstration
const mockApiResponse = (data: FormData): Promise<AnalysisResult> => {
  return new Promise((resolve) => {
    // Simulate API delay
    setTimeout(() => {
      // Check if there's any suspicious data to simulate threat detection
      const hasSuspiciousExtension = data.browserExtensions.toLowerCase().includes("dangerous") || 
                                    data.browserExtensions.toLowerCase().includes("spoof") ||
                                    Math.random() > 0.7;
      
      const riskLevel = hasSuspiciousExtension ? 
        Math.floor(70 + Math.random() * 30) : 
        Math.floor(5 + Math.random() * 25);
      
      const suspiciousExtension = hasSuspiciousExtension ? 
        data.browserExtensions.split(",")[0].trim() || "spoofX" : 
        "";
      
      resolve({
        threatDetected: hasSuspiciousExtension,
        status: hasSuspiciousExtension 
          ? `Обнаружена угроза: расширение ${suspiciousExtension}` 
          : "Фишинг не обнаружен",
        riskLevel,
        aiLog: [
          `Модель: XGBoost | Вероятность фишинга: ${riskLevel.toFixed(1)}%`,
          hasSuspiciousExtension 
            ? `Рекомендация: удалить расширение '${suspiciousExtension}'` 
            : "Рекомендация: продолжайте следить за безопасностью"
        ]
      });
    }, 1500);
  });
};

export const useThreatAnalysis = () => {
  const [formData, setFormData] = React.useState<FormData>(initialFormData);
  const [analysisResult, setAnalysisResult] = React.useState<AnalysisResult | null>(null);
  const [isLoading, setIsLoading] = React.useState<boolean>(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      // In a real application, this would be an API call to your Python backend
      // const response = await axios.post('/api/predict', formData);
      // const result = response.data;
      
      // Using mock API for demonstration
      const result = await mockApiResponse(formData);
      setAnalysisResult(result);
    } catch (error) {
      console.error("Error analyzing threats:", error);
      // Handle error state
    } finally {
      setIsLoading(false);
    }
  };

  const resetForm = () => {
    setFormData(initialFormData);
    setAnalysisResult(null);
  };

  return {
    formData,
    setFormData,
    analysisResult,
    isLoading,
    handleSubmit,
    resetForm
  };
};
