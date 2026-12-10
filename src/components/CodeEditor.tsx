import { Copy, Check, Trash2 } from 'lucide-react';
import { useState } from 'react';

interface CodeEditorProps {
  code: string;
  onChange?: (code: string) => void;
  onClear?: () => void;
  readOnly?: boolean;
  label: string;
  language?: string;
  lineCount?: number;
}

export function CodeEditor({
  code,
  onChange,
  onClear,
  readOnly = false,
  label,
  language,
  lineCount,
}: CodeEditorProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Normalize line endings so \r\n and \r both render as line breaks
  const normalizedCode = code.replace(/\r\n/g, '\n').replace(/\r/g, '\n');

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-3">
          <h3 className="text-sm font-semibold text-gray-900">{label}</h3>
          {language && (
            <span className="text-xs px-2 py-1 bg-gray-200 text-gray-700 rounded font-mono">
              {language}
            </span>
          )}
          {lineCount !== undefined && (
            <span className="text-xs text-gray-600">{lineCount} lines</span>
          )}
        </div>
        <div className="flex items-center gap-2">
          {readOnly && (
            <button
              onClick={handleCopy}
              className="flex items-center gap-1 px-3 py-1 text-xs bg-gray-100 hover:bg-gray-200 text-gray-700 rounded transition-colors"
              title="Copy to clipboard"
            >
              {copied ? (
                <><Check className="w-3 h-3" />Copied!</>
              ) : (
                <><Copy className="w-3 h-3" />Copy</>
              )}
            </button>
          )}
          {onClear && !readOnly && (
            <button
              onClick={onClear}
              className="flex items-center gap-1 px-3 py-1 text-xs font-medium text-red-600 bg-red-50 hover:bg-red-100 rounded transition-colors"
              title="Clear code"
            >
              <Trash2 className="w-3 h-3" />Clear
            </button>
          )}
        </div>
      </div>

      {readOnly ? (
        <pre
          className="flex-1 w-full p-4 font-mono text-sm bg-gray-50 border-2 border-gray-300 text-gray-800 rounded-lg overflow-auto"
          style={{ whiteSpace: 'pre', wordBreak: 'normal', overflowWrap: 'normal', margin: 0 }}
        >
          {normalizedCode}
        </pre>
      ) : (
        <textarea
          value={normalizedCode}
          onChange={(e) => onChange?.(e.target.value)}
          className="flex-1 w-full p-4 font-mono text-sm border-2 rounded-lg resize-none bg-white border-blue-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:outline-none"
          style={{ whiteSpace: 'pre', overflowWrap: 'normal', overflowX: 'auto' }}
          placeholder="Paste your code here..."
          spellCheck={false}
        />
      )}
    </div>
  );
}