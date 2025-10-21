'use client';

import React from 'react';
import { useApp } from '@/context/AppContext';
import PatientNoteInput from '@/components/steps/PatientNoteInput';
import ClinicalBERTAnalysis from '@/components/steps/ClinicalBERTAnalysis';
import ICD10Mapping from '@/components/steps/ICD10Mapping';
import TreatmentBasketSelection from '@/components/steps/TreatmentBasketSelection';
import TestResults from '@/components/steps/TestResults';
import MedicineSelection from '@/components/steps/MedicineSelection';
import PrescriptionAndMotivation from '@/components/steps/PrescriptionAndMotivation';
import ClaimSummary from '@/components/steps/ClaimSummary';

export default function Workflow() {
  const { state } = useApp();

  const renderCurrentStep = () => {
    switch (state.currentStep) {
      case 1:
        return <PatientNoteInput />;
      case 2:
        return <ClinicalBERTAnalysis />;
      case 3:
        return <ICD10Mapping />;
      case 4:
        return <TreatmentBasketSelection />;
      case 5:
        return <TestResults />;
      case 6:
        return <MedicineSelection />;
      case 7:
        return <PrescriptionAndMotivation />;
      case 8:
        return <ClaimSummary />;
      default:
        return <PatientNoteInput />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {renderCurrentStep()}
    </div>
  );
}
