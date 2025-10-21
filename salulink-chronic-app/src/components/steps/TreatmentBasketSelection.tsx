'use client';

import React, { useState, useEffect } from 'react';
import { useApp } from '@/context/AppContext';
import { loadTreatments } from '@/utils/dataLoader';
import { Treatment, SelectedTreatment } from '@/types';
import { Plus, Minus } from 'lucide-react';

export default function TreatmentBasketSelection() {
  const { state, dispatch } = useApp();
  const [treatments, setTreatments] = useState<Treatment[]>([]);
  const [selectedTreatments, setSelectedTreatments] = useState<SelectedTreatment[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const data = await loadTreatments();
        setTreatments(data);
        
        // Filter treatments based on selected condition
        if (state.selectedCondition) {
          const filtered = data.filter(treatment => 
            treatment.condition === state.selectedCondition
          );
          
          // Initialize selected treatments
          const initialSelected: SelectedTreatment[] = filtered.map(treatment => ({
            procedure: treatment.diagnosticProcedure,
            code: treatment.diagnosticCode,
            count: 0,
            maxCount: parseInt(treatment.diagnosticCoverage) || 1,
            type: 'diagnostic' as const,
          }));
          
          setSelectedTreatments(initialSelected);
        }
      } catch (error) {
        console.error('Error loading treatments:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadData();
  }, [state.selectedCondition]);

  const updateTreatmentCount = (index: number, newCount: number) => {
    const updated = [...selectedTreatments];
    updated[index].count = Math.max(0, Math.min(newCount, updated[index].maxCount));
    setSelectedTreatments(updated);
  };

  const handleProceed = () => {
    const activeTreatments = selectedTreatments.filter(t => t.count > 0);
    dispatch({ type: 'SET_SELECTED_TREATMENTS', payload: activeTreatments });
    dispatch({ type: 'SET_CURRENT_STEP', payload: 5 });
  };

  const handleBack = () => {
    dispatch({ type: 'SET_CURRENT_STEP', payload: 3 });
  };

  if (isLoading) {
    return (
      <div className="p-8 max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-center py-12">
            <div className="w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
            <span className="ml-3 text-gray-600">Loading treatment options...</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h2 className="text-2xl font-semibold text-gray-900 mb-6">Treatment Basket Selection</h2>
        
        <div className="space-y-6">
          <div className="p-4 bg-blue-50 rounded-lg">
            <h3 className="text-sm font-medium text-blue-900 mb-2">Selected Condition</h3>
            <p className="text-sm text-blue-800 font-medium">{state.selectedCondition}</p>
          </div>
          
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-gray-900">Diagnostic Procedures</h3>
            <div className="space-y-3">
              {selectedTreatments.map((treatment, index) => (
                <div key={index} className="p-4 border border-gray-200 rounded-lg">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <h4 className="text-sm font-medium text-gray-900">{treatment.procedure}</h4>
                      <p className="text-xs text-gray-500 mt-1">Code: {treatment.code}</p>
                      <p className="text-xs text-gray-500">
                        Max covered: {treatment.maxCount} per year
                      </p>
                    </div>
                    
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => updateTreatmentCount(index, treatment.count - 1)}
                        disabled={treatment.count <= 0}
                        title="Decrease count"
                        className="w-8 h-8 border border-gray-300 rounded-full flex items-center justify-center hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      
                      <span className="w-8 text-center font-medium">{treatment.count}</span>
                      
                      <button
                        onClick={() => updateTreatmentCount(index, treatment.count + 1)}
                        disabled={treatment.count >= treatment.maxCount}
                        title="Increase count"
                        className="w-8 h-8 border border-gray-300 rounded-full flex items-center justify-center hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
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
              Back to ICD-10
            </button>
            
            <button
              onClick={handleProceed}
              className="px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
            >
              Proceed to Test Results
            </button>
          </div>
        </div>
        
        {selectedTreatments.some(t => t.count > 0) && (
          <div className="mt-6 p-4 bg-green-50 rounded-lg">
            <h3 className="text-sm font-medium text-green-900 mb-2">Selected Treatments:</h3>
            <div className="space-y-1">
              {selectedTreatments
                .filter(t => t.count > 0)
                .map((treatment, index) => (
                  <p key={index} className="text-sm text-green-800">
                    {treatment.procedure} - {treatment.count} time(s)
                  </p>
                ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
