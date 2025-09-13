import React, { useState } from 'react';
import { Editor, EditorState, ContentState, convertToRaw, convertFromRaw } from 'draft-js';
import 'draft-js/dist/Draft.css';

// Custom style names
const STYLE_BOLD = 'BOLD';
const STYLE_ITALIC = 'ITALIC';

function MyEditor() {
  const [editorState, setEditorState] = useState(() => {
    const savedContent = localStorage.getItem('myEditorContent');
    if (savedContent) {
      const rawContent = JSON.parse(savedContent);
      return EditorState.createWithContent(convertFromRaw(rawContent));
    }
    return EditorState.createEmpty();
  });

  const handleChange = (newEditorState) => {
    setEditorState(newEditorState);
    const contentState = newEditorState.getCurrentContent();
    localStorage.setItem('myEditorContent', JSON.stringify(convertToRaw(contentState)));
  };

  const applyStyle = (style) => {
    setEditorState(EditorState.toggleInlineStyle(editorState, style));
  };

  return (
    <div>
      <div>
        <button onClick={() => applyStyle(STYLE_BOLD)}>
          <b>B</b>
        </button>
        <button onClick={() => applyStyle(STYLE_ITALIC)}>
          <i>I</i>
        </button>
      </div>
      <Editor
        editorState={editorState}
        onChange={handleChange}
        placeholder="Start typing your article here..."
      />
    </div>
  );
}

export default MyEditor;