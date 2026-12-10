import { OptimizationStep } from '../types';
import { CheckCircle, Clock } from 'lucide-react';

interface OptimizationStepsProps {
  steps: OptimizationStep[];
  currentStep?: number;
}

export function OptimizationSteps({ steps, currentStep }: OptimizationStepsProps) {
  return (
    <div className="bg-white rounded-lg border-2 border-blue-200 p-6">
      <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
        <Clock className="w-5 h-5 text-blue-600" />
        Optimization Pipeline
      </h3>

      <div className="space-y-3">
        {steps.map((step, index) => {
          const isActive = currentStep !== undefined && index === currentStep;
          const isCompleted = currentStep === undefined || index < currentStep;

          return (
            <div
              key={index}
              className={`flex items-start gap-3 p-3 rounded-lg border-2 transition-all ${
                isActive
                  ? 'border-blue-500 bg-blue-50'
                  : isCompleted
                  ? 'border-green-300 bg-green-50'
                  : 'border-gray-200 bg-gray-50'
              }`}
            >
              <div className="flex-shrink-0">
                {isCompleted ? (
                  <CheckCircle className="w-5 h-5 text-green-600" />
                ) : (
                  <div
                    className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold ${
                      isActive
                        ? 'bg-blue-500 text-white'
                        : 'bg-gray-300 text-gray-600'
                    }`}
                  >
                    {step.stepNumber}
                  </div>
                )}
              </div>

              <div className="flex-1 min-w-0">
                <div className="font-semibold text-sm text-gray-900">
                  {step.stepName}
                </div>
                <div className="text-xs text-gray-600 mt-1">
                  {step.description}
                </div>
                {step.durationMs > 0 && (
                  <div className="text-xs text-gray-500 mt-1">
                    {step.durationMs}ms
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
