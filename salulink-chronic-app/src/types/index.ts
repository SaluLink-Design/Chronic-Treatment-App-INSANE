// Data models for SaluLink Chronic Treatment App

export interface ChronicCondition {
  condition: string;
  icdCode: string;
  icdDescription: string;
}

export interface Medicine {
  condition: string;
  cdaCorePrioritySaver: string;
  cdaExecutiveComprehensive: string;
  medicineClass: string;
  activeIngredient: string;
  medicineNameStrength: string;
}

export interface Treatment {
  condition: string;
  diagnosticProcedure: string;
  diagnosticCode: string;
  diagnosticCoverage: string;
  ongoingProcedure: string;
  ongoingCode: string;
  ongoingCoverage: string;
  specialistsPerYear: string;
}

export interface PatientNote {
  id: string;
  content: string;
  timestamp: Date;
}

export interface AnalysisResult {
  condition: string;
  confidence: number;
  reasoning: string;
}

export interface SelectedTreatment {
  procedure: string;
  code: string;
  count: number;
  maxCount: number;
  type: 'diagnostic' | 'ongoing';
}

export interface TestResult {
  treatmentId: string;
  uploadedFiles: File[];
  textResult: string;
}

export interface SelectedMedicine {
  medicine: Medicine;
  isCovered: boolean;
  motivation?: string;
  prescription?: string;
}

export interface MedicalPlan {
  id: string;
  name: string;
  type: 'Core' | 'Priority' | 'Saver' | 'Executive' | 'Comprehensive';
}

export interface ClaimSummary {
  patientNote: PatientNote;
  selectedCondition: string;
  selectedIcdCode: string;
  selectedTreatments: SelectedTreatment[];
  testResults: TestResult[];
  selectedMedicines: SelectedMedicine[];
  medicalPlan: MedicalPlan;
  timestamp: Date;
}

export interface WorkflowStep {
  id: number;
  title: string;
  description: string;
  completed: boolean;
  current: boolean;
}

export interface AppState {
  currentStep: number;
  patientNote: PatientNote | null;
  analysisResults: AnalysisResult[];
  selectedCondition: string | null;
  selectedIcdCode: string | null;
  selectedTreatments: SelectedTreatment[];
  testResults: TestResult[];
  selectedMedicines: SelectedMedicine[];
  medicalPlan: MedicalPlan | null;
  claimSummary: ClaimSummary | null;
}
