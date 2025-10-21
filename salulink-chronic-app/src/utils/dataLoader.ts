import { parse } from 'csv-parse/sync';
import { ChronicCondition, Medicine, Treatment } from '@/types';

export async function loadChronicConditions(): Promise<ChronicCondition[]> {
  try {
    const response = await fetch('/data/Cardiovascular and Endocrine Conditions.csv');
    const csvText = await response.text();
    
    const records = parse(csvText, {
      columns: true,
      skip_empty_lines: true,
    });

    return records.map((record: any) => ({
      condition: record['CHRONIC CONDITIONS'],
      icdCode: record['ICD-CODE'],
      icdDescription: record['ICD-CODE DESCRIPTION'],
    }));
  } catch (error) {
    console.error('Error loading chronic conditions:', error);
    return [];
  }
}

export async function loadMedicines(): Promise<Medicine[]> {
  try {
    const response = await fetch('/data/Cardiovascular and Endocrine Medicine.csv');
    const csvText = await response.text();
    
    const records = parse(csvText, {
      columns: true,
      skip_empty_lines: true,
    });

    return records.map((record: any) => ({
      condition: record['CHRONIC DISEASE LIST CONDITION'],
      cdaCorePrioritySaver: record['CDA FOR CORE, PRIORITY AND SAVER PLANS'],
      cdaExecutiveComprehensive: record['CDA FOR EXECUTIVE AND COMPREHENSIVE PLANS'],
      medicineClass: record['MEDICINE CLASS'],
      activeIngredient: record['ACTIVE INGREDIENT'],
      medicineNameStrength: record['MEDICINE NAME AND STRENGTH'],
    }));
  } catch (error) {
    console.error('Error loading medicines:', error);
    return [];
  }
}

export async function loadTreatments(): Promise<Treatment[]> {
  try {
    const response = await fetch('/data/Cardiovascular and Endocrine Treatments.csv');
    const csvText = await response.text();
    
    const records = parse(csvText, {
      columns: true,
      skip_empty_lines: true,
    });

    return records.map((record: any) => ({
      condition: record['CONDITION'],
      diagnosticProcedure: record['PROCEDURE OR TEST DESCRIPTION'],
      diagnosticCode: record['PROCEDURE OR TEST CODE'],
      diagnosticCoverage: record['NUMBER OF PROCEDURES OR TESTS WE COVER'],
      ongoingProcedure: record['PROCEDURE OR TEST DESCRIPTION'],
      ongoingCode: record['PROCEDURE OR TEST CODE'],
      ongoingCoverage: record['NUMBER OF PROCEDURES OR TESTS WE COVER'],
      specialistsPerYear: record['NUMBER OF SPECIALISTS WE COVER EACH YEAR'],
    }));
  } catch (error) {
    console.error('Error loading treatments:', error);
    return [];
  }
}

// Mock ClinicalBERT analysis function
export function analyzePatientNote(note: string): Promise<{ condition: string; confidence: number; reasoning: string }[]> {
  return new Promise((resolve) => {
    // Simulate API call delay
    setTimeout(() => {
      const conditions = [
        'Cardiac Failure',
        'Hypertension', 
        'Diabetes Insipidus',
        'Diabetes Mellitus Type 1',
        'Diabetes Mellitus Type 2'
      ];

      // Simple keyword matching for demo purposes
      const results = conditions.map(condition => {
        let confidence = 0;
        let reasoning = '';

        switch (condition) {
          case 'Cardiac Failure':
            if (note.toLowerCase().includes('heart') || note.toLowerCase().includes('cardiac') || 
                note.toLowerCase().includes('failure') || note.toLowerCase().includes('swelling')) {
              confidence = 0.85;
              reasoning = 'Keywords suggest cardiac-related symptoms';
            }
            break;
          case 'Hypertension':
            if (note.toLowerCase().includes('pressure') || note.toLowerCase().includes('hypertension') ||
                note.toLowerCase().includes('high blood')) {
              confidence = 0.75;
              reasoning = 'Blood pressure related symptoms detected';
            }
            break;
          case 'Diabetes Mellitus Type 1':
            if (note.toLowerCase().includes('diabetes') || note.toLowerCase().includes('insulin') ||
                note.toLowerCase().includes('glucose') || note.toLowerCase().includes('type 1')) {
              confidence = 0.90;
              reasoning = 'Diabetes Type 1 indicators present';
            }
            break;
          case 'Diabetes Mellitus Type 2':
            if (note.toLowerCase().includes('diabetes') || note.toLowerCase().includes('type 2') ||
                note.toLowerCase().includes('metformin')) {
              confidence = 0.80;
              reasoning = 'Diabetes Type 2 indicators present';
            }
            break;
          case 'Diabetes Insipidus':
            if (note.toLowerCase().includes('insipidus') || note.toLowerCase().includes('vasopressin')) {
              confidence = 0.70;
              reasoning = 'Diabetes insipidus specific symptoms';
            }
            break;
        }

        return { condition, confidence, reasoning };
      }).filter(result => result.confidence > 0.5)
        .sort((a, b) => b.confidence - a.confidence);

      resolve(results);
    }, 1500);
  });
}
