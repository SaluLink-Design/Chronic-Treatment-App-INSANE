'use client';

import React from 'react';
import { Trash2, Sun, User, ArrowSquareOut, SignOut } from 'lucide-react';

export default function Sidebar() {
  return (
    <div className="w-72 h-screen bg-gradient-to-b from-gray-100 to-gray-100 border-r border-gray-200 flex flex-col justify-between">
      {/* Top Section */}
      <div className="p-5">
        <div className="space-y-1">
          <button className="w-full flex items-center gap-3 px-3 py-3 rounded-lg hover:bg-gray-200 transition-colors">
            <Trash2 className="w-6 h-6 text-gray-600" />
            <span className="text-sm font-medium text-gray-900">Clear conversations</span>
          </button>
          
          <button className="w-full flex items-center gap-3 px-3 py-3 rounded-lg hover:bg-gray-200 transition-colors">
            <Sun className="w-6 h-6 text-gray-600" />
            <span className="text-sm font-medium text-gray-900">Light mode</span>
          </button>
          
          <button className="w-full flex items-center gap-3 px-3 py-3 rounded-lg hover:bg-gray-200 transition-colors">
            <User className="w-6 h-6 text-gray-600" />
            <span className="text-sm font-medium text-gray-900">My account</span>
          </button>
          
          <button className="w-full flex items-center gap-3 px-3 py-3 rounded-lg hover:bg-gray-200 transition-colors">
            <ArrowSquareOut className="w-6 h-6 text-gray-600" />
            <span className="text-sm font-medium text-gray-900">Updates & FAQ</span>
          </button>
          
          <button className="w-full flex items-center gap-3 px-3 py-3 rounded-lg hover:bg-gray-200 transition-colors">
            <SignOut className="w-6 h-6 text-gray-600" />
            <span className="text-sm font-medium text-gray-900">Log out</span>
          </button>
        </div>
      </div>
      
      {/* Bottom Section */}
      <div className="p-5">
        <div className="text-xs text-gray-500 text-center">
          <p>Does not submit requests to medical aids</p>
        </div>
      </div>
    </div>
  );
}
