import React, { useEffect, useRef } from 'react';
import { useEditorStore } from '../../store/useEditorStore';

export const LivePreview: React.FC = () => {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const { htmlCode, cssCode, jsCode } = useEditorStore();

  useEffect(() => {
    if (iframeRef.current) {
      const iframe = iframeRef.current;
      const document = iframe.contentDocument;
      
      if (document) {
        const html = `
          <!DOCTYPE html>
          <html>
            <head>
              <meta charset="UTF-8">
              <meta name="viewport" content="width=device-width, initial-scale=1.0">
              <style>
                ${cssCode}
              </style>
            </head>
            <body>
              ${htmlCode}
              <script>
                try {
                  ${jsCode}
                } catch (error) {
                  console.error('JavaScript Error:', error);
                }
              </script>
            </body>
          </html>
        `;
        
        document.open();
        document.write(html);
        document.close();
      }
    }
  }, [htmlCode, cssCode, jsCode]);

  return (
    <div className="h-full bg-white">
      <div className="flex items-center justify-between p-3 bg-gray-100 border-b">
        <h3 className="font-medium text-sm text-gray-700">Preview</h3>
        <div className="flex items-center space-x-2">
          <span className="text-xs text-gray-500">Live</span>
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
        </div>
      </div>
      <iframe
        ref={iframeRef}
        className="w-full h-full border-0"
        title="Live Preview"
        sandbox="allow-scripts allow-same-origin"
      />
    </div>
  );
};
