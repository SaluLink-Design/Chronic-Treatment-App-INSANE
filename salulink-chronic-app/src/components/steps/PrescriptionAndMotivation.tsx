'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';

export default function PrescriptionAndMotivation() {
  const { state, dispatch } = useApp();
  const [prescriptions, setPrescriptions] = useState<Record<string, string>>({});
  const [motivations, setMotivations] = useState<Record<string, string>>({});

  const handlePrescriptionChange = (medicineId: string, prescription: string) => {
    setPrescriptions(prev => ({
      ...prev,
      [medicineId]: prescription,
    }));
  };

  const handleMotivationChange = (medicineId: string, motivation: string) => {
    setMotivations(prev => ({
      ...prev,
      [medicineId]: motivation,
    }));
  };

  const handleProceed = () => {
    // Update selected medicines with prescriptions and motivations
    const updatedMedicines = state.selectedMedicines.map(selection => ({
      ...selection,
      prescription: prescriptions[selection.medicine.medicineNameStrength] || '',
      motivation: motivations[selection.medicine.medicineNameStrength] || '',
    }));

    dispatch({ type: 'SET_SELECTED_MEDICINES', payload: updatedMedicines });
    dispatch({ type: 'SET_CURRENT_STEP', payload: 8 });
  };

  const handleBack = () => {
    dispatch({ type: 'SET_CURRENT_STEP', payload: 6 });
  };

  const coveredMedicines = state.selectedMedicines.filter(sm => sm.isCovered);
  const uncoveredMedicines = state.selectedMedicines.filter(sm => !sm.isCovered);

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h2 className="text-2xl font-semibold text-gray-900 mb-6">Prescription & Motivation</h2>
        
        <div className="space-y-6">
          <div className="p-4 bg-blue-50 rounded-lg">
            <h3 className="text-sm font-medium text-blue-900 mb-2">Selected Medicines</h3>
            <p className="text-sm text-blue-800">
              Write prescriptions for covered medicines and motivations for uncovered ones
            </p>
          </div>
          
          {/* Covered Medicines - Prescriptions */}
          {coveredMedicines.length > 0 && (
            <div className="space-y-4">
              <h3 className="text-lg font-medium text-gray-900">Covered Medicines - Prescriptions</h3>
              {coveredMedicines.map((selection, index) => (
                <div key={index} className="p-4 border border-green-200 rounded-lg bg-green-50">
                  <h4 className="text-sm font-medium text-green-900 mb-2">
                    {selection.medicine.medicineNameStrength}
                  </h4>
                  <p className="text-xs text-green-700 mb-3">
                    {selection.medicine.medicineClass} • {selection.medicine.activeIngredient}
                  </p>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Prescription
                    </label>
                    <textarea
                      value={prescriptions[selection.medicine.medicineNameStrength] || ''}
                      onChange={(e) => handlePrescriptionChange(selection.medicine.medicineNameStrength, e.target.value)}
                      placeholder="Enter prescription details, dosage, frequency, etc..."
                      className="w-full h-24 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 resize-none"
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
          
          {/* Uncovered Medicines - Motivations */}
          {uncoveredMedicines.length > 0 && (
            <div className="space-y-4">
              <h3 className="text-lg font-medium text-gray-900">Uncovered Medicines - Motivations</h3>
              {uncoveredMedicines.map((selection, index) => (
                <div key={index} className="p-4 border border-red-200 rounded-lg bg-red-50">
                  <h4 className="text-sm font-medium text-red-900 mb-2">
                    {selection.medicine.medicineNameStrength}
                  </h4>
                  <p className="text-xs text-red-700 mb-3">
                    {selection.medicine.medicineClass} • {selection.medicine.activeIngredient}
                  </p>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Clinical Justification / Motivation
                    </label>
                    <textarea
                      value={motivations[selection.medicine.medicineNameStrength] || ''}
                      onChange={(e) => handleMotivationChange(selection.medicine.medicineNameStrength, e.target.value)}
                      placeholder="Explain why this medicine is necessary despite not being covered by the plan..."
                      className="w-full h-24 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 resize-none"
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
          
          <div className="flex justify-between">
            <button
              onClick={handleBack}
              className="px-6 py-3 bg-gray-500 text-white font-medium rounded-lg hover:bg-gray-600 transition-colors"
            >
              Back to Medicine Selection
            </button>
            
            <button
              onClick={handleProceed}
              className="px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
            >
              Proceed to Claim Summary
            </button>
          </div>
        </div>
        
        {/* Summary */}
        <div className="mt-6 p-4 bg-gray-50 rounded-lg">
          <h3 className="text-sm font-medium text-gray-900 mb-2">Summary:</h3>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-gray-600">Covered Medicines:</p>
              <p className="font-medium text-green-700">{coveredMedicines.length} prescriptions</p>
            </div>
            <div>
              <p className="text-gray-600">Uncovered Medicines:</p>
              <p className="font-medium text-red-700">{uncoveredMedicines.length} motivations</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
