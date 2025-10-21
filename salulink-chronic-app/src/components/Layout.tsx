'use client';

import React from 'react';
import Sidebar from '@/components/Sidebar';
import { useApp } from '@/context/AppContext';

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const { workflowSteps, state } = useApp();

  return (
    <div className="min-h-screen bg-white flex">
      {/* Sidebar */}
      <Sidebar />
      
      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-blue-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">SL</span>
              </div>
              <div>
                <h1 className="text-xl font-semibold text-gray-900">SaluLink Chronic Treatment App</h1>
                <p className="text-sm text-gray-500">Specialist Aid Documentation</p>
              </div>
            </div>
            
            {/* Authi 1.0 Badge */}
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">A</span>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900">Authi 1.0</p>
                <p className="text-xs text-gray-500">AI Assistant</p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Progress Steps */}
        <div className="bg-gray-50 px-6 py-3 border-b border-gray-200">
          <div className="flex items-center gap-4 overflow-x-auto">
            {workflowSteps.map((step, index) => (
              <div key={step.id} className="flex items-center gap-2 min-w-fit">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  step.completed 
                    ? 'bg-green-500 text-white' 
                    : step.current 
                    ? 'bg-blue-500 text-white' 
                    : 'bg-gray-200 text-gray-600'
                }`}>
                  {step.completed ? '✓' : step.id}
                </div>
                <div className="hidden sm:block">
                  <p className={`text-sm font-medium ${
                    step.completed || step.current ? 'text-gray-900' : 'text-gray-500'
                  }`}>
                    {step.title}
                  </p>
                  <p className="text-xs text-gray-500">{step.description}</p>
                </div>
                {index < workflowSteps.length - 1 && (
                  <div className="w-8 h-0.5 bg-gray-300 mx-2 hidden sm:block" />
                )}
              </div>
            ))}
          </div>
        </div>
        
        {/* Main Content Area */}
        <div className="flex-1 overflow-auto">
          {children}
        </div>
      </div>
    </div>
  );
}
