'use client';

import React, { useState, useEffect } from 'react';
import { useApp } from '@/context/AppContext';
import { loadMedicines } from '@/utils/dataLoader';
import { Medicine, SelectedMedicine, MedicalPlan } from '@/types';

const medicalPlans: MedicalPlan[] = [
  { id: 'core', name: 'Core', type: 'Core' },
  { id: 'priority', name: 'Priority', type: 'Priority' },
  { id: 'saver', name: 'Saver', type: 'Saver' },
  { id: 'executive', name: 'Executive', type: 'Executive' },
  { id: 'comprehensive', name: 'Comprehensive', type: 'Comprehensive' },
];

export default function MedicineSelection() {
  const { state, dispatch } = useApp();
  const [medicines, setMedicines] = useState<Medicine[]>([]);
  const [filteredMedicines, setFilteredMedicines] = useState<Medicine[]>([]);
  const [selectedMedicines, setSelectedMedicines] = useState<SelectedMedicine[]>([]);
  const [selectedPlan, setSelectedPlan] = useState<MedicalPlan | null>(state.medicalPlan);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const data = await loadMedicines();
        setMedicines(data);
        
        // Filter medicines based on selected condition
        if (state.selectedCondition) {
          const filtered = data.filter(medicine => 
            medicine.condition === state.selectedCondition
          );
          setFilteredMedicines(filtered);
        }
      } catch (error) {
        console.error('Error loading medicines:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadData();
  }, [state.selectedCondition]);

  const handlePlanSelect = (plan: MedicalPlan) => {
    setSelectedPlan(plan);
    dispatch({ type: 'SET_MEDICAL_PLAN', payload: plan });
  };

  const handleMedicineSelect = (medicine: Medicine) => {
    const isCovered = isMedicineCovered(medicine, selectedPlan);
    const existingIndex = selectedMedicines.findIndex(sm => sm.medicine === medicine);
    
    if (existingIndex >= 0) {
      // Remove if already selected
      const updated = selectedMedicines.filter((_, index) => index !== existingIndex);
      setSelectedMedicines(updated);
    } else {
      // Add new selection
      const newSelection: SelectedMedicine = {
        medicine,
        isCovered,
        motivation: isCovered ? undefined : '',
        prescription: isCovered ? '' : undefined,
      };
      setSelectedMedicines([...selectedMedicines, newSelection]);
    }
  };

  const isMedicineCovered = (medicine: Medicine, plan: MedicalPlan | null): boolean => {
    if (!plan) return false;
    
    const medicineName = medicine.medicineNameStrength.toLowerCase();
    
    // Check for plan-specific exclusions
    if (medicineName.includes('not available on keycare plans') && 
        ['Core', 'Priority', 'Saver'].includes(plan.type)) {
      return false;
    }
    
    if (medicineName.includes('only executive and comprehensive plans') && 
        !['Executive', 'Comprehensive'].includes(plan.type)) {
      return false;
    }
    
    return true;
  };

  const handleProceed = () => {
    dispatch({ type: 'SET_SELECTED_MEDICINES', payload: selectedMedicines });
    dispatch({ type: 'SET_CURRENT_STEP', payload: 7 });
  };

  const handleBack = () => {
    dispatch({ type: 'SET_CURRENT_STEP', payload: 5 });
  };

  if (isLoading) {
    return (
      <div className="p-8 max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-center py-12">
            <div className="w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
            <span className="ml-3 text-gray-600">Loading medicine options...</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h2 className="text-2xl font-semibold text-gray-900 mb-6">Medicine Selection</h2>
        
        <div className="space-y-6">
          <div className="p-4 bg-blue-50 rounded-lg">
            <h3 className="text-sm font-medium text-blue-900 mb-2">Selected Condition</h3>
            <p className="text-sm text-blue-800 font-medium">{state.selectedCondition}</p>
          </div>
          
          {/* Medical Plan Selection */}
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-3">Select Medical Plan</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {medicalPlans.map((plan) => (
                <button
                  key={plan.id}
                  onClick={() => handlePlanSelect(plan)}
                  className={`p-3 border rounded-lg text-sm font-medium transition-colors ${
                    selectedPlan?.id === plan.id
                      ? 'border-blue-500 bg-blue-50 text-blue-700'
                      : 'border-gray-300 hover:border-gray-400 text-gray-700'
                  }`}
                >
                  {plan.name}
                </button>
              ))}
            </div>
          </div>
          
          {selectedPlan && (
            <div className="space-y-4">
              <h3 className="text-lg font-medium text-gray-900">Available Medicines</h3>
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {filteredMedicines.map((medicine, index) => {
                  const isCovered = isMedicineCovered(medicine, selectedPlan);
                  const isSelected = selectedMedicines.some(sm => sm.medicine === medicine);
                  
                  return (
                    <div
                      key={index}
                      className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                        isSelected
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                      onClick={() => handleMedicineSelect(medicine)}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="text-sm font-medium text-gray-900">
                              {medicine.medicineNameStrength}
                            </h4>
                            <span className={`px-2 py-1 text-xs rounded-full ${
                              isCovered
                                ? 'bg-green-100 text-green-700'
                                : 'bg-red-100 text-red-700'
                            }`}>
                              {isCovered ? 'Covered' : 'Not Covered'}
                            </span>
                          </div>
                          <p className="text-xs text-gray-600 mb-1">
                            {medicine.medicineClass} • {medicine.activeIngredient}
                          </p>
                          <div className="flex gap-4 text-xs text-gray-500">
                            <span>CDA Core/Priority/Saver: {medicine.cdaCorePrioritySaver}</span>
                            <span>CDA Executive/Comprehensive: {medicine.cdaExecutiveComprehensive}</span>
                          </div>
                        </div>
                        <div className={`w-5 h-5 border-2 rounded ${
                          isSelected
                            ? 'border-blue-500 bg-blue-500'
                            : 'border-gray-300'
                        }`}>
                          {isSelected && (
                            <div className="w-full h-full flex items-center justify-center">
                              <div className="w-2 h-2 bg-white rounded-full" />
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
          
          <div className="flex justify-between">
            <button
              onClick={handleBack}
              className="px-6 py-3 bg-gray-500 text-white font-medium rounded-lg hover:bg-gray-600 transition-colors"
            >
              Back to Test Results
            </button>
            
            <button
              onClick={handleProceed}
              disabled={!selectedPlan || selectedMedicines.length === 0}
              className="px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
            >
              Proceed to Prescriptions
            </button>
          </div>
        </div>
        
        {selectedMedicines.length > 0 && (
          <div className="mt-6 p-4 bg-green-50 rounded-lg">
            <h3 className="text-sm font-medium text-green-900 mb-2">Selected Medicines:</h3>
            <div className="space-y-1">
              {selectedMedicines.map((selection, index) => (
                <p key={index} className="text-sm text-green-800">
                  {selection.medicine.medicineNameStrength} - 
                  {selection.isCovered ? ' Covered' : ' Not Covered (Motivation Required)'}
                </p>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
