import React from 'react';
import { Code, Coffee, Heart } from 'lucide-react';

export function AboutWindow() {
  return (
    <div className="p-4 font-mono">
      <div className="border-2 border-gray-400 p-3 mb-4" style={{ borderStyle: 'inset' }}>
        <h2 className="text-lg font-bold mb-3 text-gray-800">About Me</h2>
        <div className="flex items-start space-x-4">
          <div className="w-24 h-24 bg-gray-300 border-2 border-gray-400 flex items-center justify-center">
            <Code size={32} className="text-gray-600" />
          </div>
          <div className="flex-1">
            <p className="text-sm mb-2 text-gray-800">
              Hello! I'm a passionate freelance developer specializing in creating modern web applications 
              with a touch of nostalgia. I love bringing creative ideas to life through clean, efficient code.
            </p>
            <p className="text-sm mb-2 text-gray-800">
              When I'm not coding, you'll find me exploring new technologies, contributing to open source 
              projects, or enjoying a good cup of coffee while planning my next digital adventure.
            </p>
          </div>
        </div>
      </div>
      
      <div className="border-2 border-gray-400 p-3" style={{ borderStyle: 'inset' }}>
        <h3 className="font-bold mb-2 text-gray-800">Fun Facts</h3>
        <div className="space-y-2 text-sm text-gray-800">
          <div className="flex items-center">
            <Coffee size={16} className="mr-2" />
            <span>Coffee consumed: ∞ cups</span>
          </div>
          <div className="flex items-center">
            <Code size={16} className="mr-2" />
            <span>Lines of code written: Too many to count</span>
          </div>
          <div className="flex items-center">
            <Heart size={16} className="mr-2" />
            <span>Favorite era: The golden age of computing</span>
          </div>
        </div>
      </div>
    </div>
  );
}