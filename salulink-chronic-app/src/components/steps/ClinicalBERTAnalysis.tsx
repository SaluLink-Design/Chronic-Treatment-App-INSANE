'use client';

import React from 'react';
import { useApp } from '@/context/AppContext';

export default function ClinicalBERTAnalysis() {
  const { state, dispatch } = useApp();

  const handleConditionSelect = (condition: string) => {
    dispatch({ type: 'SET_SELECTED_CONDITION', payload: condition });
    dispatch({ type: 'SET_CURRENT_STEP', payload: 3 });
  };

  const handleBack = () => {
    dispatch({ type: 'SET_CURRENT_STEP', payload: 1 });
  };

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h2 className="text-2xl font-semibold text-gray-900 mb-6">ClinicalBERT Analysis Results</h2>
        
        <div className="space-y-4">
          <div className="p-4 bg-blue-50 rounded-lg">
            <h3 className="text-sm font-medium text-blue-900 mb-2">Analysis Complete</h3>
            <p className="text-sm text-blue-800">
              ClinicalBERT has analyzed the patient note and identified the following potential chronic conditions:
            </p>
          </div>
          
          <div className="space-y-3">
            {state.analysisResults.map((result, index) => (
              <div
                key={index}
                className="p-4 border border-gray-200 rounded-lg hover:border-blue-300 hover:shadow-sm transition-all cursor-pointer"
                onClick={() => handleConditionSelect(result.condition)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <h4 className="text-lg font-medium text-gray-900">{result.condition}</h4>
                    <p className="text-sm text-gray-600 mt-1">{result.reasoning}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="text-right">
                      <div className="text-sm font-medium text-gray-900">
                        {(result.confidence * 100).toFixed(1)}%
                      </div>
                      <div className="text-xs text-gray-500">Confidence</div>
                    </div>
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                      <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                        <span className="text-white text-sm font-medium">
                          {Math.round(result.confidence * 100)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="flex justify-between">
            <button
              onClick={handleBack}
              className="px-6 py-3 bg-gray-500 text-white font-medium rounded-lg hover:bg-gray-600 transition-colors"
            >
              Back to Notes
            </button>
            
            <div className="text-sm text-gray-500">
              Select a condition to proceed to ICD-10 mapping
            </div>
          </div>
        </div>
        
        {state.selectedCondition && (
          <div className="mt-6 p-4 bg-green-50 rounded-lg">
            <h3 className="text-sm font-medium text-green-900 mb-2">Selected Condition:</h3>
            <p className="text-sm text-green-800 font-medium">{state.selectedCondition}</p>
          </div>
        )}
      </div>
    </div>
  );
}
