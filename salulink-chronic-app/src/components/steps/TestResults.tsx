'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { TestResult } from '@/types';
import { Upload, FileText } from 'lucide-react';

export default function TestResults() {
  const { state, dispatch } = useApp();
  const [testResults, setTestResults] = useState<TestResult[]>([]);

  React.useEffect(() => {
    // Initialize test results for each selected treatment
    const initialResults: TestResult[] = state.selectedTreatments.map((treatment, index) => ({
      treatmentId: `${treatment.procedure}-${index}`,
      uploadedFiles: [],
      textResult: '',
    }));
    setTestResults(initialResults);
  }, [state.selectedTreatments]);

  const handleFileUpload = (treatmentIndex: number, files: FileList | null) => {
    if (!files) return;
    
    const updatedResults = [...testResults];
    updatedResults[treatmentIndex].uploadedFiles = Array.from(files);
    setTestResults(updatedResults);
  };

  const handleTextResultChange = (treatmentIndex: number, text: string) => {
    const updatedResults = [...testResults];
    updatedResults[treatmentIndex].textResult = text;
    setTestResults(updatedResults);
  };

  const handleProceed = () => {
    dispatch({ type: 'SET_TEST_RESULTS', payload: testResults });
    dispatch({ type: 'SET_CURRENT_STEP', payload: 6 });
  };

  const handleBack = () => {
    dispatch({ type: 'SET_CURRENT_STEP', payload: 4 });
  };

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h2 className="text-2xl font-semibold text-gray-900 mb-6">Test Results</h2>
        
        <div className="space-y-6">
          <div className="p-4 bg-blue-50 rounded-lg">
            <h3 className="text-sm font-medium text-blue-900 mb-2">Selected Treatments</h3>
            <p className="text-sm text-blue-800">
              Provide supporting evidence for each selected diagnostic procedure
            </p>
          </div>
          
          <div className="space-y-6">
            {state.selectedTreatments.map((treatment, index) => (
              <div key={index} className="p-4 border border-gray-200 rounded-lg">
                <h4 className="text-lg font-medium text-gray-900 mb-3">{treatment.procedure}</h4>
                <p className="text-sm text-gray-600 mb-4">Code: {treatment.code}</p>
                
                <div className="space-y-4">
                  {/* File Upload Section */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Upload Test Results
                    </label>
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-gray-400 transition-colors">
                      <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                      <p className="text-sm text-gray-600 mb-2">
                        Click to upload or drag and drop
                      </p>
                      <p className="text-xs text-gray-500">
                        PNG, JPG, PDF up to 10MB
                      </p>
                      <input
                        type="file"
                        multiple
                        accept=".png,.jpg,.jpeg,.pdf"
                        onChange={(e) => handleFileUpload(index, e.target.files)}
                        className="hidden"
                        id={`file-upload-${index}`}
                      />
                      <label
                        htmlFor={`file-upload-${index}`}
                        className="mt-2 inline-block px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 cursor-pointer"
                      >
                        Choose Files
                      </label>
                    </div>
                    
                    {testResults[index]?.uploadedFiles.length > 0 && (
                      <div className="mt-3">
                        <p className="text-sm font-medium text-gray-700 mb-2">Uploaded Files:</p>
                        <div className="space-y-1">
                          {testResults[index].uploadedFiles.map((file, fileIndex) => (
                            <div key={fileIndex} className="flex items-center gap-2 text-sm text-gray-600">
                              <FileText className="w-4 h-4" />
                              <span>{file.name}</span>
                              <span className="text-gray-400">({(file.size / 1024 / 1024).toFixed(2)} MB)</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                  
                  {/* Text Input Section */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Or Type Test Results
                    </label>
                    <textarea
                      value={testResults[index]?.textResult || ''}
                      onChange={(e) => handleTextResultChange(index, e.target.value)}
                      placeholder="Enter test results, findings, or interpretation..."
                      className="w-full h-32 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="flex justify-between">
            <button
              onClick={handleBack}
              className="px-6 py-3 bg-gray-500 text-white font-medium rounded-lg hover:bg-gray-600 transition-colors"
            >
              Back to Treatments
            </button>
            
            <button
              onClick={handleProceed}
              className="px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
            >
              Proceed to Medicine Selection
            </button>
          </div>
        </div>
        
        {testResults.some(result => result.uploadedFiles.length > 0 || result.textResult.trim()) && (
          <div className="mt-6 p-4 bg-green-50 rounded-lg">
            <h3 className="text-sm font-medium text-green-900 mb-2">Test Results Summary:</h3>
            <div className="space-y-1">
              {testResults.map((result, index) => {
                if (result.uploadedFiles.length > 0 || result.textResult.trim()) {
                  return (
                    <p key={index} className="text-sm text-green-800">
                      {state.selectedTreatments[index]?.procedure}: 
                      {result.uploadedFiles.length > 0 && ` ${result.uploadedFiles.length} file(s)`}
                      {result.textResult.trim() && ` + text result`}
                    </p>
                  );
                }
                return null;
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
