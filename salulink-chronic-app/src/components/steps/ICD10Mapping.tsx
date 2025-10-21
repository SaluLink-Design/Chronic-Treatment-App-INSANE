'use client';

import React, { useState, useEffect } from 'react';
import { useApp } from '@/context/AppContext';
import { loadChronicConditions } from '@/utils/dataLoader';
import { ChronicCondition } from '@/types';

export default function ICD10Mapping() {
  const { state, dispatch } = useApp();
  const [conditions, setConditions] = useState<ChronicCondition[]>([]);
  const [filteredConditions, setFilteredConditions] = useState<ChronicCondition[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const data = await loadChronicConditions();
        setConditions(data);
        
        // Filter conditions based on selected condition
        if (state.selectedCondition) {
          const filtered = data.filter(condition => 
            condition.condition === state.selectedCondition
          );
          setFilteredConditions(filtered);
        }
      } catch (error) {
        console.error('Error loading conditions:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadData();
  }, [state.selectedCondition]);

  const handleICDSelect = (icdCode: string) => {
    dispatch({ type: 'SET_SELECTED_ICD_CODE', payload: icdCode });
    dispatch({ type: 'SET_CURRENT_STEP', payload: 4 });
  };

  const handleBack = () => {
    dispatch({ type: 'SET_CURRENT_STEP', payload: 2 });
  };

  const handleSkip = () => {
    dispatch({ type: 'SET_CURRENT_STEP', payload: 4 });
  };

  if (isLoading) {
    return (
      <div className="p-8 max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-center py-12">
            <div className="w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
            <span className="ml-3 text-gray-600">Loading ICD-10 codes...</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h2 className="text-2xl font-semibold text-gray-900 mb-6">ICD-10 Code Mapping</h2>
        
        <div className="space-y-4">
          <div className="p-4 bg-blue-50 rounded-lg">
            <h3 className="text-sm font-medium text-blue-900 mb-2">Selected Condition</h3>
            <p className="text-sm text-blue-800 font-medium">{state.selectedCondition}</p>
          </div>
          
          <div className="p-4 bg-gray-50 rounded-lg">
            <h3 className="text-sm font-medium text-gray-700 mb-3">Available ICD-10 Codes</h3>
            <p className="text-sm text-gray-600 mb-4">
              Select the most appropriate ICD-10 code for the confirmed condition:
            </p>
            
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {filteredConditions.map((condition, index) => (
                <div
                  key={index}
                  className="p-3 border border-gray-200 rounded-lg hover:border-blue-300 hover:shadow-sm transition-all cursor-pointer"
                  onClick={() => handleICDSelect(condition.icdCode)}
                >
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 border border-gray-300 rounded flex items-center justify-center mt-0.5">
                      <div className="w-3 h-3 bg-blue-500 rounded-full opacity-0 group-hover:opacity-100" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-sm font-medium text-gray-900">{condition.icdCode}</span>
                        <span className="text-xs text-gray-500">•</span>
                        <span className="text-xs text-gray-500">{condition.condition}</span>
                      </div>
                      <p className="text-sm text-gray-600">{condition.icdDescription}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="flex justify-between">
            <button
              onClick={handleBack}
              className="px-6 py-3 bg-gray-500 text-white font-medium rounded-lg hover:bg-gray-600 transition-colors"
            >
              Back to Analysis
            </button>
            
            <div className="flex gap-3">
              <button
                onClick={handleSkip}
                className="px-6 py-3 bg-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-400 transition-colors"
              >
                Skip for Now
              </button>
              <div className="text-sm text-gray-500 flex items-center">
                Select an ICD-10 code to proceed
              </div>
            </div>
          </div>
        </div>
        
        {state.selectedIcdCode && (
          <div className="mt-6 p-4 bg-green-50 rounded-lg">
            <h3 className="text-sm font-medium text-green-900 mb-2">Selected ICD-10 Code:</h3>
            <p className="text-sm text-green-800 font-medium">{state.selectedIcdCode}</p>
            <p className="text-xs text-green-700 mt-1">
              {filteredConditions.find(c => c.icdCode === state.selectedIcdCode)?.icdDescription}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
