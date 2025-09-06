import { create } from 'zustand';
import { Pen, EditorLayout } from '../types';

interface EditorState {
  currentPen: Pen | null;
  layout: EditorLayout;
  isPreviewVisible: boolean;
  htmlCode: string;
  cssCode: string;
  jsCode: string;
  htmlPreprocessor: string;
  cssPreprocessor: string;
  jsPreprocessor: string;
  
  // Actions
  setCurrentPen: (pen: Pen | null) => void;
  setLayout: (layout: EditorLayout) => void;
  togglePreview: () => void;
  updateHtml: (code: string) => void;
  updateCss: (code: string) => void;
  updateJs: (code: string) => void;
  setHtmlPreprocessor: (preprocessor: string) => void;
  setCssPreprocessor: (preprocessor: string) => void;
  setJsPreprocessor: (preprocessor: string) => void;
  createNewPen: () => void;
}

export const useEditorStore = create<EditorState>((set, get) => ({
  currentPen: null,
  layout: 'top',
  isPreviewVisible: true,
  htmlCode: '<!-- Write your HTML here -->\n<div class="container">\n  <h1>Hello CodePen!</h1>\n  <p>Start coding and see the magic happen!</p>\n</div>',
  cssCode: '/* Write your CSS here */\nbody {\n  font-family: "Arial", sans-serif;\n  margin: 0;\n  padding: 20px;\n  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);\n  min-height: 100vh;\n}\n\n.container {\n  max-width: 800px;\n  margin: 0 auto;\n  background: white;\n  padding: 2rem;\n  border-radius: 10px;\n  box-shadow: 0 10px 30px rgba(0,0,0,0.1);\n}\n\nh1 {\n  color: #333;\n  text-align: center;\n  margin-bottom: 1rem;\n}\n\np {\n  color: #666;\n  text-align: center;\n  font-size: 1.1rem;\n}',
  jsCode: '// Write your JavaScript here\nconsole.log("Welcome to CodePen Clone!");\n\n// Add some interactivity\ndocument.addEventListener("DOMContentLoaded", function() {\n  const container = document.querySelector(".container");\n  if (container) {\n    container.addEventListener("click", function() {\n      this.style.transform = this.style.transform === "scale(1.05)" ? "scale(1)" : "scale(1.05)";\n      this.style.transition = "transform 0.3s ease";\n    });\n  }\n});',
  htmlPreprocessor: 'html',
  cssPreprocessor: 'css',
  jsPreprocessor: 'javascript',

  setCurrentPen: (pen) => set({ currentPen: pen }),
  setLayout: (layout) => set({ layout }),
  togglePreview: () => set((state) => ({ isPreviewVisible: !state.isPreviewVisible })),
  updateHtml: (code) => set({ htmlCode: code }),
  updateCss: (code) => set({ cssCode: code }),
  updateJs: (code) => set({ jsCode: code }),
  setHtmlPreprocessor: (preprocessor) => set({ htmlPreprocessor: preprocessor }),
  setCssPreprocessor: (preprocessor) => set({ cssPreprocessor: preprocessor }),
  setJsPreprocessor: (preprocessor) => set({ jsPreprocessor: preprocessor }),
  createNewPen: () => set({
    htmlCode: '<!-- Write your HTML here -->\n<div class="container">\n  <h1>Hello CodePen!</h1>\n  <p>Start coding and see the magic happen!</p>\n</div>',
    cssCode: '/* Write your CSS here */\nbody {\n  font-family: "Arial", sans-serif;\n  margin: 0;\n  padding: 20px;\n  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);\n  min-height: 100vh;\n}\n\n.container {\n  max-width: 800px;\n  margin: 0 auto;\n  background: white;\n  padding: 2rem;\n  border-radius: 10px;\n  box-shadow: 0 10px 30px rgba(0,0,0,0.1);\n}\n\nh1 {\n  color: #333;\n  text-align: center;\n  margin-bottom: 1rem;\n}\n\np {\n  color: #666;\n  text-align: center;\n  font-size: 1.1rem;\n}',
    jsCode: '// Write your JavaScript here\nconsole.log("Welcome to CodePen Clone!");\n\n// Add some interactivity\ndocument.addEventListener("DOMContentLoaded", function() {\n  const container = document.querySelector(".container");\n  if (container) {\n    container.addEventListener("click", function() {\n      this.style.transform = this.style.transform === "scale(1.05)" ? "scale(1)" : "scale(1.05)";\n      this.style.transition = "transform 0.3s ease";\n    });\n  }\n});',
    currentPen: null
  })
}));
