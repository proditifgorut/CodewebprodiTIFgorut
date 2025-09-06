import React from 'react';
import { CodeEditor } from './CodeEditor';
import { Select } from '../ui/Select';
import { cn } from '../../lib/utils';

interface EditorPanelProps {
  title: string;
  language: string;
  value: string;
  onChange: (value: string) => void;
  preprocessor: string;
  onPreprocessorChange: (preprocessor: string) => void;
  preprocessorOptions: { value: string; label: string }[];
  className?: string;
}

export const EditorPanel: React.FC<EditorPanelProps> = ({
  title,
  language,
  value,
  onChange,
  preprocessor,
  onPreprocessorChange,
  preprocessorOptions,
  className
}) => {
  return (
    <div className={cn('flex flex-col h-full bg-gray-900', className)}>
      <div className="flex items-center justify-between p-3 bg-gray-800 border-b border-gray-700">
        <h3 className="text-white font-medium text-sm">{title}</h3>
        <Select
          value={preprocessor}
          onValueChange={onPreprocessorChange}
          options={preprocessorOptions}
          className="w-24"
        />
      </div>
      <div className="flex-1">
        <CodeEditor
          value={value}
          language={language}
          onChange={onChange}
        />
      </div>
    </div>
  );
};
