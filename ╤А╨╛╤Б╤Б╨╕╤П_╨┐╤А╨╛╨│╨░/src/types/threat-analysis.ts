export interface FormData {
  httpHeaders: string;
  browserExtensions: string;
  userBehavior: string[];
}

export interface AnalysisResult {
  threatDetected: boolean;
  status: string;
  riskLevel: number;
  aiLog: string[];
}
