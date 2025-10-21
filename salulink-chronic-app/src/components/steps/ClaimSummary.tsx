'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { ClaimSummary } from '@/types';
import { Download, FileText, CheckCircle } from 'lucide-react';

export default function ClaimSummary() {
  const { state, dispatch } = useApp();
  const [isGenerating, setIsGenerating] = useState(false);

  const generateClaimSummary = (): ClaimSummary => {
    return {
      patientNote: state.patientNote!,
      selectedCondition: state.selectedCondition!,
      selectedIcdCode: state.selectedIcdCode || 'Not specified',
      selectedTreatments: state.selectedTreatments,
      testResults: state.testResults,
      selectedMedicines: state.selectedMedicines,
      medicalPlan: state.medicalPlan!,
      timestamp: new Date(),
    };
  };

  const handleExport = async () => {
    setIsGenerating(true);
    
    try {
      const claimSummary = generateClaimSummary();
      dispatch({ type: 'SET_CLAIM_SUMMARY', payload: claimSummary });
      
      // Generate PDF content (simplified for demo)
      const content = `
SALULINK CHRONIC TREATMENT CLAIM SUMMARY
========================================

Patient Note: ${claimSummary.patientNote.content}
Date: ${claimSummary.patientNote.timestamp.toLocaleString()}

CONDITION & ICD-10 MAPPING
--------------------------
Condition: ${claimSummary.selectedCondition}
ICD-10 Code: ${claimSummary.selectedIcdCode}

MEDICAL PLAN
------------
Plan: ${claimSummary.medicalPlan.name} (${claimSummary.medicalPlan.type})

SELECTED TREATMENTS
------------------
${claimSummary.selectedTreatments.map(treatment => 
  `• ${treatment.procedure} (Code: ${treatment.code}) - ${treatment.count} time(s)`
).join('\n')}

TEST RESULTS
------------
${claimSummary.testResults.map((result, index) => 
  `• ${claimSummary.selectedTreatments[index]?.procedure}: 
    - Files: ${result.uploadedFiles.length}
    - Text: ${result.textResult ? 'Yes' : 'No'}`
).join('\n')}

MEDICINES
---------
${claimSummary.selectedMedicines.map(medicine => 
  `• ${medicine.medicine.medicineNameStrength}
    Status: ${medicine.isCovered ? 'Covered' : 'Not Covered'}
    ${medicine.isCovered ? `Prescription: ${medicine.prescription}` : `Motivation: ${medicine.motivation}`}`
).join('\n')}

Generated: ${claimSummary.timestamp.toLocaleString()}
      `;
      
      // Create and download file
      const blob = new Blob([content], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `claim-summary-${Date.now()}.txt`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      
    } catch (error) {
      console.error('Error generating claim summary:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleBack = () => {
    dispatch({ type: 'SET_CURRENT_STEP', payload: 7 });
  };

  const handleNewCase = () => {
    dispatch({ type: 'RESET_STATE' });
  };

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h2 className="text-2xl font-semibold text-gray-900 mb-6">Claim Summary & Review</h2>
        
        <div className="space-y-6">
          <div className="p-4 bg-green-50 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle className="w-5 h-5 text-green-600" />
              <h3 className="text-sm font-medium text-green-900">Claim Complete</h3>
            </div>
            <p className="text-sm text-green-800">
              All information has been collected and structured for PMB compliance
            </p>
          </div>
          
          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 border border-gray-200 rounded-lg">
              <h4 className="text-sm font-medium text-gray-900 mb-2">Patient Information</h4>
              <p className="text-sm text-gray-600">Note: {state.patientNote?.content.substring(0, 100)}...</p>
              <p className="text-xs text-gray-500 mt-1">
                Date: {state.patientNote?.timestamp.toLocaleString()}
              </p>
            </div>
            
            <div className="p-4 border border-gray-200 rounded-lg">
              <h4 className="text-sm font-medium text-gray-900 mb-2">Condition & ICD-10</h4>
              <p className="text-sm text-gray-600">Condition: {state.selectedCondition}</p>
              <p className="text-sm text-gray-600">ICD-10: {state.selectedIcdCode || 'Not specified'}</p>
            </div>
            
            <div className="p-4 border border-gray-200 rounded-lg">
              <h4 className="text-sm font-medium text-gray-900 mb-2">Medical Plan</h4>
              <p className="text-sm text-gray-600">
                {state.medicalPlan?.name} ({state.medicalPlan?.type})
              </p>
            </div>
            
            <div className="p-4 border border-gray-200 rounded-lg">
              <h4 className="text-sm font-medium text-gray-900 mb-2">Treatments</h4>
              <p className="text-sm text-gray-600">
                {state.selectedTreatments.length} procedures selected
              </p>
            </div>
            
            <div className="p-4 border border-gray-200 rounded-lg">
              <h4 className="text-sm font-medium text-gray-900 mb-2">Medicines</h4>
              <p className="text-sm text-gray-600">
                {state.selectedMedicines.filter(m => m.isCovered).length} covered
              </p>
              <p className="text-sm text-gray-600">
                {state.selectedMedicines.filter(m => !m.isCovered).length} require motivation
              </p>
            </div>
            
            <div className="p-4 border border-gray-200 rounded-lg">
              <h4 className="text-sm font-medium text-gray-900 mb-2">Test Results</h4>
              <p className="text-sm text-gray-600">
                {state.testResults.filter(r => r.uploadedFiles.length > 0 || r.textResult.trim()).length} with results
              </p>
            </div>
          </div>
          
          {/* Action Buttons */}
          <div className="flex justify-between">
            <button
              onClick={handleBack}
              className="px-6 py-3 bg-gray-500 text-white font-medium rounded-lg hover:bg-gray-600 transition-colors"
            >
              Back to Prescriptions
            </button>
            
            <div className="flex gap-3">
              <button
                onClick={handleNewCase}
                className="px-6 py-3 bg-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-400 transition-colors"
              >
                New Case
              </button>
              
              <button
                onClick={handleExport}
                disabled={isGenerating}
                className="px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors flex items-center gap-2"
              >
                {isGenerating ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Download className="w-4 h-4" />
                    Export Claim
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
        
        {/* Detailed Summary */}
        <div className="mt-8 p-4 bg-gray-50 rounded-lg">
          <h3 className="text-sm font-medium text-gray-900 mb-4">Detailed Summary</h3>
          
          <div className="space-y-4 text-sm">
            <div>
              <h4 className="font-medium text-gray-700 mb-1">Selected Treatments:</h4>
              <ul className="list-disc list-inside text-gray-600 space-y-1">
                {state.selectedTreatments.map((treatment, index) => (
                  <li key={index}>
                    {treatment.procedure} - {treatment.count} time(s) (Code: {treatment.code})
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h4 className="font-medium text-gray-700 mb-1">Selected Medicines:</h4>
              <ul className="list-disc list-inside text-gray-600 space-y-1">
                {state.selectedMedicines.map((medicine, index) => (
                  <li key={index}>
                    {medicine.medicine.medicineNameStrength} - 
                    {medicine.isCovered ? ' Covered' : ' Not Covered'}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
