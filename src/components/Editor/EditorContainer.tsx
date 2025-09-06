import React from 'react';
import { EditorPanel } from './EditorPanel';
import { LivePreview } from './LivePreview';
import { useEditorStore } from '../../store/useEditorStore';
import { cn } from '../../lib/utils';

export const EditorContainer: React.FC = () => {
  const {
    layout,
    isPreviewVisible,
    htmlCode,
    cssCode,
    jsCode,
    htmlPreprocessor,
    cssPreprocessor,
    jsPreprocessor,
    updateHtml,
    updateCss,
    updateJs,
    setHtmlPreprocessor,
    setCssPreprocessor,
    setJsPreprocessor
  } = useEditorStore();

  const htmlPreprocessorOptions = [
    { value: 'html', label: 'HTML' },
    { value: 'pug', label: 'Pug' },
    { value: 'haml', label: 'Haml' },
    { value: 'markdown', label: 'Markdown' }
  ];

  const cssPreprocessorOptions = [
    { value: 'css', label: 'CSS' },
    { value: 'scss', label: 'SCSS' },
    { value: 'sass', label: 'Sass' },
    { value: 'less', label: 'Less' },
    { value: 'stylus', label: 'Stylus' }
  ];

  const jsPreprocessorOptions = [
    { value: 'javascript', label: 'JavaScript' },
    { value: 'typescript', label: 'TypeScript' },
    { value: 'babel', label: 'Babel' },
    { value: 'coffeescript', label: 'CoffeeScript' }
  ];

  const getEditorLayout = () => {
    if (layout === 'top') {
      return {
        container: 'flex flex-col h-full',
        editorsContainer: 'flex flex-row flex-1 min-h-0',
        editorPanel: 'flex-1 min-w-0',
        previewContainer: isPreviewVisible ? 'h-1/2 border-t border-gray-700' : 'hidden'
      };
    } else if (layout === 'left') {
      return {
        container: 'flex flex-row h-full',
        editorsContainer: 'flex flex-col flex-1 min-h-0',
        editorPanel: 'flex-1 min-h-0',
        previewContainer: isPreviewVisible ? 'w-1/2 border-l border-gray-700' : 'hidden'
      };
    } else { // right
      return {
        container: 'flex flex-row h-full',
        editorsContainer: 'flex flex-col flex-1 min-h-0 order-2',
        editorPanel: 'flex-1 min-h-0',
        previewContainer: isPreviewVisible ? 'w-1/2 border-r border-gray-700 order-1' : 'hidden'
      };
    }
  };

  const layoutClasses = getEditorLayout();

  return (
    <div className={layoutClasses.container}>
      <div className={layoutClasses.editorsContainer}>
        <EditorPanel
          title="HTML"
          language="html"
          value={htmlCode}
          onChange={updateHtml}
          preprocessor={htmlPreprocessor}
          onPreprocessorChange={setHtmlPreprocessor}
          preprocessorOptions={htmlPreprocessorOptions}
          className={cn(layoutClasses.editorPanel, 'border-r border-gray-700')}
        />
        <EditorPanel
          title="CSS"
          language="css"
          value={cssCode}
          onChange={updateCss}
          preprocessor={cssPreprocessor}
          onPreprocessorChange={setCssPreprocessor}
          preprocessorOptions={cssPreprocessorOptions}
          className={cn(layoutClasses.editorPanel, 'border-r border-gray-700')}
        />
        <EditorPanel
          title="JS"
          language="javascript"
          value={jsCode}
          onChange={updateJs}
          preprocessor={jsPreprocessor}
          onPreprocessorChange={setJsPreprocessor}
          preprocessorOptions={jsPreprocessorOptions}
          className={layoutClasses.editorPanel}
        />
      </div>
      {isPreviewVisible && (
        <div className={layoutClasses.previewContainer}>
          <LivePreview />
        </div>
      )}
    </div>
  );
};
