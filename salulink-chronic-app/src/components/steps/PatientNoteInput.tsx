'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { analyzePatientNote } from '@/utils/dataLoader';

export default function PatientNoteInput() {
  const { state, dispatch } = useApp();
  const [note, setNote] = useState(state.patientNote?.content || '');
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleAnalyze = async () => {
    if (!note.trim()) return;

    setIsAnalyzing(true);
    
    // Create patient note
    const patientNote = {
      id: Date.now().toString(),
      content: note,
      timestamp: new Date(),
    };

    dispatch({ type: 'SET_PATIENT_NOTE', payload: patientNote });

    try {
      // Analyze the note
      const results = await analyzePatientNote(note);
      dispatch({ type: 'SET_ANALYSIS_RESULTS', payload: results });
      
      // Move to next step
      dispatch({ type: 'SET_CURRENT_STEP', payload: 2 });
    } catch (error) {
      console.error('Error analyzing note:', error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h2 className="text-2xl font-semibold text-gray-900 mb-6">Patient Note Input</h2>
        
        <div className="space-y-4">
          <div>
            <label htmlFor="patient-notes" className="block text-sm font-medium text-gray-700 mb-2">
              Patient Notes:
            </label>
            <textarea
              id="patient-notes"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Enter patient assessment notes, symptoms, findings, or preliminary diagnosis..."
              className="w-full h-48 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
              disabled={isAnalyzing}
            />
          </div>
          
          <div className="flex justify-end">
            <button
              onClick={handleAnalyze}
              disabled={!note.trim() || isAnalyzing}
              className="px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors flex items-center gap-2"
            >
              {isAnalyzing ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Analyzing...
                </>
              ) : (
                'Analyze Note'
              )}
            </button>
          </div>
        </div>
        
        {state.patientNote && (
          <div className="mt-6 p-4 bg-gray-50 rounded-lg">
            <h3 className="text-sm font-medium text-gray-700 mb-2">Current Note:</h3>
            <p className="text-sm text-gray-600">{state.patientNote.content}</p>
            <p className="text-xs text-gray-500 mt-2">
              Created: {state.patientNote.timestamp.toLocaleString()}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
