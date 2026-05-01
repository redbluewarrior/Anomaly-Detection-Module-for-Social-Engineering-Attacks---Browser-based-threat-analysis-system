import React from "react";
import { Card, CardBody, Chip, Progress, Button, Spinner } from "@heroui/react";
import { Icon } from "@iconify/react";
import { AnalysisResult } from "../types/threat-analysis";

interface ThreatAnalysisResultProps {
  result: AnalysisResult | null;
  isLoading: boolean;
  onReset: () => void;
}

export const ThreatAnalysisResult: React.FC<ThreatAnalysisResultProps> = ({
  result,
  isLoading,
  onReset
}) => {
  if (isLoading) {
    return (
      <Card className="gradient-border h-full">
        <CardBody className="flex flex-col items-center justify-center p-6 h-full">
          <Spinner color="primary" size="lg" />
          <p className="mt-4 text-foreground-500">Анализ выполняется...</p>
        </CardBody>
      </Card>
    );
  }

  if (!result) {
    return (
      <Card className="gradient-border h-full">
        <CardBody className="flex flex-col items-center justify-center p-6 h-full">
          <Icon icon="lucide:shield" className="text-foreground-500 w-16 h-16 mb-4" />
          <p className="text-foreground-500">Заполните форму и нажмите "Анализировать" для получения результатов</p>
        </CardBody>
      </Card>
    );
  }

  const getRiskColor = (level: number) => {
    if (level < 30) return "success";
    if (level < 70) return "warning";
    return "danger";
  };

  return (
    <Card className="gradient-border h-full">
      <CardBody className="p-6">
        <div className="flex flex-col h-full">
          <div className="mb-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-xl font-semibold">Результат анализа</h3>
              <Chip 
                color={result.threatDetected ? "danger" : "success"}
                variant="flat"
                size="sm"
              >
                {result.threatDetected ? "Угроза" : "Безопасно"}
              </Chip>
            </div>
            
            <p className="text-foreground-500 mb-4">
              {result.status}
            </p>
            
            <div className="mb-4">
              <div className="flex justify-between mb-1">
                <span className="text-sm">Уровень риска</span>
                <span className="text-sm font-semibold">{result.riskLevel}%</span>
              </div>
              <Progress 
                value={result.riskLevel} 
                color={getRiskColor(result.riskLevel)}
                className="h-2"
                aria-label="Уровень риска"
              />
            </div>
          </div>
          
          <div className="bg-content2 p-4 rounded-md mb-4 flex-grow">
            <h4 className="text-sm font-semibold mb-2 text-foreground-500">AI-лог</h4>
            <div className="space-y-2 text-sm">
              {result.aiLog.map((log, index) => (
                <p key={index} className="font-mono">{log}</p>
              ))}
            </div>
          </div>
          
          <Button
            color="default"
            variant="flat"
            onPress={onReset}
            startContent={<Icon icon="lucide:refresh-cw" />}
            className="mt-auto"
          >
            Сбросить
          </Button>
        </div>
      </CardBody>
    </Card>
  );
};