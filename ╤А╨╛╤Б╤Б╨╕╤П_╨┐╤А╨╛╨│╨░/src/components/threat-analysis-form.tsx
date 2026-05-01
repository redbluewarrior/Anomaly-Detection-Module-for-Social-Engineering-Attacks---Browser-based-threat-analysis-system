import React from "react";
import { Card, CardBody, Textarea, Input, Select, SelectItem, Button } from "@heroui/react";
import { Icon } from "@iconify/react";
import { FormData } from "../types/threat-analysis";

interface ThreatAnalysisFormProps {
  formData: FormData;
  setFormData: React.Dispatch<React.SetStateAction<FormData>>;
  isLoading: boolean;
  onSubmit: (e: React.FormEvent) => void;
}

export const ThreatAnalysisForm: React.FC<ThreatAnalysisFormProps> = ({
  formData,
  setFormData,
  isLoading,
  onSubmit
}) => {
  const handleChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleBehaviorChange = (keys: Set<React.Key>) => {
    const selectedBehaviors = Array.from(keys) as string[];
    setFormData(prev => ({ ...prev, userBehavior: selectedBehaviors }));
  };

  return (
    <Card className="gradient-border">
      <CardBody className="p-6">
        <form onSubmit={onSubmit}>
          <div className="space-y-6">
            <div>
              <Textarea
                label="Заголовки HTTP"
                placeholder="Вставьте заголовки HTTP запроса..."
                value={formData.httpHeaders}
                onValueChange={(value) => handleChange('httpHeaders', value)}
                variant="bordered"
                size="lg"
                minRows={4}
                className="w-full"
              />
            </div>
            
            <div>
              <Input
                label="Расширения браузера"
                placeholder="Введите названия расширений через запятую..."
                value={formData.browserExtensions}
                onValueChange={(value) => handleChange('browserExtensions', value)}
                variant="bordered"
                size="lg"
                startContent={
                  <Icon icon="lucide:puzzle" className="text-foreground-500" />
                }
              />
            </div>
            
            <div>
              <Select
                label="Поведение пользователя"
                placeholder="Выберите типы поведения"
                selectionMode="multiple"
                selectedKeys={new Set(formData.userBehavior)}
                onSelectionChange={handleBehaviorChange}
                variant="bordered"
                size="lg"
              >
                <SelectItem key="clicks" value="clicks">Клики</SelectItem>
                <SelectItem key="movements" value="movements">Перемещения</SelectItem>
                <SelectItem key="focus" value="focus">Фокус окна</SelectItem>
              </Select>
            </div>
            
            <Button
              type="submit"
              color="primary"
              size="lg"
              className="w-full"
              startContent={<Icon icon="lucide:shield-alert" />}
              isLoading={isLoading}
            >
              Анализировать
            </Button>
          </div>
        </form>
      </CardBody>
    </Card>
  );
};