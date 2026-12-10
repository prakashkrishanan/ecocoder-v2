export interface OptimizationStep {
  stepNumber: number;
  stepName: string;
  description: string;
  durationMs: number;
}

export interface CodeMetrics {
  precision: number;
  recall: number;
  f1Score: number;
  executionComplexity: string;
  memoryUsage: number;
  codeSmells: string[];
  greenScore: number;
}

export interface VerificationResult {
  isEquivalent: boolean;
  confidence: number;
  issues: string[];
  testCases?: string[];
}

export interface ExecutionTestResult {
  success: boolean;
  output?: string;
  error?: string;
}

export interface OptimizationResult {
  originalCode: string;
  optimizedCode: string;
  language: string;
  originalLines: number;
  optimizedLines: number;
  lineReductionPercent: number;
  optimizationTechniques: string[];
  beforeMetrics: CodeMetrics;
  afterMetrics: CodeMetrics;
  steps: OptimizationStep[];
  optimizationId: string;
  aiAssisted?: boolean;
  suggestions?: string[];
  verification?: VerificationResult;
  executionTest?: ExecutionTestResult;
}

export type OptimizationStatus = 'idle' | 'processing' | 'completed' | 'error';
