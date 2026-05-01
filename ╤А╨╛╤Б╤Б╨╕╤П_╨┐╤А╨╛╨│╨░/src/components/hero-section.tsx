import React from "react";
import { Card, CardBody, Textarea, Input, Select, SelectItem, Button, Progress } from "@heroui/react";
import { Icon } from "@iconify/react";
import { ThreatAnalysisForm } from "./threat-analysis-form";
import { ThreatAnalysisResult } from "./threat-analysis-result";
import { WeeklyThreatChart } from "./weekly-threat-chart";
import { useThreatAnalysis } from "../hooks/use-threat-analysis";

export const HeroSection: React.FC = () => {
  const {
    formData,
    setFormData,
    analysisResult,
    isLoading,
    handleSubmit,
    resetForm
  } = useThreatAnalysis();

  return (
    <div className="container mx-auto px-4 py-12 max-w-6xl">
      <div className="flex flex-col items-center text-center mb-8">
        <div className="relative">
          <div className="glow"></div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">
            AI-анализ угроз в браузере
          </h1>
        </div>
        <p className="text-lg text-foreground-500 max-w-2xl">
          Обнаружение фишинга, вредоносных расширений и подозрительной активности через ИИ-модель
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <ThreatAnalysisForm 
            formData={formData}
            setFormData={setFormData}
            isLoading={isLoading}
            onSubmit={handleSubmit}
          />
        </div>
        
        <div className="lg:col-span-1">
          <ThreatAnalysisResult 
            result={analysisResult}
            isLoading={isLoading}
            onReset={resetForm}
          />
        </div>
      </div>

      <div className="mt-10">
        <Card className="gradient-border">
          <CardBody>
            <h2 className="text-xl font-semibold mb-4">Количество угроз за неделю</h2>
            <WeeklyThreatChart />
          </CardBody>
        </Card>
      </div>
    </div>
  );
};