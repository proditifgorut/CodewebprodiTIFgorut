import React, { useRef, useEffect } from 'react';
import Editor from '@monaco-editor/react';
import { debounce } from '../../lib/utils';

interface CodeEditorProps {
  value: string;
  language: string;
  onChange: (value: string) => void;
  onMount?: (editor: any) => void;
  options?: any;
}

export const CodeEditor: React.FC<CodeEditorProps> = ({
  value,
  language,
  onChange,
  onMount,
  options = {}
}) => {
  const debouncedOnChange = useRef(
    debounce((value: string) => {
      onChange(value);
    }, 300)
  ).current;

  const handleEditorChange = (value: string | undefined) => {
    if (value !== undefined) {
      debouncedOnChange(value);
    }
  };

  const editorOptions = {
    minimap: { enabled: false },
    fontSize: 14,
    lineNumbers: 'on',
    wordWrap: 'on',
    automaticLayout: true,
    scrollBeyondLastLine: false,
    theme: 'vs-dark',
    tabSize: 2,
    insertSpaces: true,
    ...options
  };

  return (
    <div className="h-full">
      <Editor
        height="100%"
        language={language}
        value={value}
        onChange={handleEditorChange}
        onMount={onMount}
        options={editorOptions}
      />
    </div>
  );
};
