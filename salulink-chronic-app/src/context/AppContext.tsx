'use client';

import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { AppState, WorkflowStep, PatientNote, AnalysisResult, SelectedTreatment, TestResult, SelectedMedicine, MedicalPlan, ClaimSummary } from '@/types';

interface AppContextType {
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
  workflowSteps: WorkflowStep[];
}

type AppAction =
  | { type: 'SET_CURRENT_STEP'; payload: number }
  | { type: 'SET_PATIENT_NOTE'; payload: PatientNote }
  | { type: 'SET_ANALYSIS_RESULTS'; payload: AnalysisResult[] }
  | { type: 'SET_SELECTED_CONDITION'; payload: string }
  | { type: 'SET_SELECTED_ICD_CODE'; payload: string }
  | { type: 'SET_SELECTED_TREATMENTS'; payload: SelectedTreatment[] }
  | { type: 'SET_TEST_RESULTS'; payload: TestResult[] }
  | { type: 'SET_SELECTED_MEDICINES'; payload: SelectedMedicine[] }
  | { type: 'SET_MEDICAL_PLAN'; payload: MedicalPlan }
  | { type: 'SET_CLAIM_SUMMARY'; payload: ClaimSummary }
  | { type: 'RESET_STATE' };

const initialState: AppState = {
  currentStep: 1,
  patientNote: null,
  analysisResults: [],
  selectedCondition: null,
  selectedIcdCode: null,
  selectedTreatments: [],
  testResults: [],
  selectedMedicines: [],
  medicalPlan: null,
  claimSummary: null,
};

const workflowSteps: WorkflowStep[] = [
  {
    id: 1,
    title: 'Patient Note Input',
    description: 'Enter patient assessment notes',
    completed: false,
    current: true,
  },
  {
    id: 2,
    title: 'ClinicalBERT Analysis',
    description: 'AI analysis of patient notes',
    completed: false,
    current: false,
  },
  {
    id: 3,
    title: 'ICD-10 Mapping',
    description: 'Select appropriate ICD-10 code',
    completed: false,
    current: false,
  },
  {
    id: 4,
    title: 'Treatment Basket',
    description: 'Select diagnostic and management procedures',
    completed: false,
    current: false,
  },
  {
    id: 5,
    title: 'Test Results',
    description: 'Upload or input test results',
    completed: false,
    current: false,
  },
  {
    id: 6,
    title: 'Medicine Selection',
    description: 'Select medicines based on plan coverage',
    completed: false,
    current: false,
  },
  {
    id: 7,
    title: 'Prescription & Motivation',
    description: 'Write prescriptions or motivations',
    completed: false,
    current: false,
  },
  {
    id: 8,
    title: 'Claim Summary',
    description: 'Review and export claim',
    completed: false,
    current: false,
  },
];

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'SET_CURRENT_STEP':
      return {
        ...state,
        currentStep: action.payload,
      };
    case 'SET_PATIENT_NOTE':
      return {
        ...state,
        patientNote: action.payload,
      };
    case 'SET_ANALYSIS_RESULTS':
      return {
        ...state,
        analysisResults: action.payload,
      };
    case 'SET_SELECTED_CONDITION':
      return {
        ...state,
        selectedCondition: action.payload,
      };
    case 'SET_SELECTED_ICD_CODE':
      return {
        ...state,
        selectedIcdCode: action.payload,
      };
    case 'SET_SELECTED_TREATMENTS':
      return {
        ...state,
        selectedTreatments: action.payload,
      };
    case 'SET_TEST_RESULTS':
      return {
        ...state,
        testResults: action.payload,
      };
    case 'SET_SELECTED_MEDICINES':
      return {
        ...state,
        selectedMedicines: action.payload,
      };
    case 'SET_MEDICAL_PLAN':
      return {
        ...state,
        medicalPlan: action.payload,
      };
    case 'SET_CLAIM_SUMMARY':
      return {
        ...state,
        claimSummary: action.payload,
      };
    case 'RESET_STATE':
      return initialState;
    default:
      return state;
  }
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  return (
    <AppContext.Provider value={{ state, dispatch, workflowSteps }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
