import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Code2, LogOut, Clipboard, Trash2, Play, Terminal } from 'lucide-react';
import { CodeEditor } from '../components/CodeEditor';
import { supabase } from '../lib/supabase';

// ─── Code Execution via Vite Dev Proxy → JDoodle (No CORS issues) ───────────

const JDOODLE_LANG_MAP: Record<string, string> = {
    python: 'python3',
    javascript: 'nodejs',
    java: 'java',
    cpp: 'cpp17',
    c: 'c',
};

async function runCode(code: string, lang: string): Promise<string> {
    const jdoodleLang = JDOODLE_LANG_MAP[lang];
    if (!jdoodleLang) return `[Run not supported for ${lang}]`;

    const clientId = import.meta.env.VITE_JDOODLE_CLIENT_ID || '736f9a4e0ef0cdecf8fd930e3a842d05';
    const clientSecret = import.meta.env.VITE_JDOODLE_CLIENT_SECRET || '3e999f5fbd73d156d4193ab77f8e405689bda76a5c3a07867cb1160a721e6993';

    if (!clientId || !clientSecret) {
        return '[Error]: Missing JDoodle credentials. Please add VITE_JDOODLE_CLIENT_ID and VITE_JDOODLE_CLIENT_SECRET to your .env file.';
    }

    try {
        const res = await fetch('/api/execute', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                clientId,
                clientSecret,
                script: code,
                language: jdoodleLang,
                versionIndex: '0',
            }),
        });

        if (!res.ok) {
            if (res.status === 403) {
                return '[API Error: 403 Forbidden] - Please check your JDoodle credentials or daily credit limit.';
            }
            return `[API Error: ${res.status} ${res.statusText}]`;
        }

        const data = await res.json();
        if (data.error) return `[Error]: ${data.error}`;
        return data.output?.trim() || '[Program ran successfully with no output]';

    } catch (e: any) {
        return `[Error]: ${e.message}`;
    }
}

// ─── Converter component ──────────────────────────────────────────────────────

export function Convert() {
    const navigate = useNavigate();
    const [sourceCode, setSourceCode] = useState('');
    const [targetCode, setTargetCode] = useState('');
    const [conversionMode, setConversionMode] = useState<'py2java' | 'java2py'>('py2java');

    const [sourceOutput, setSourceOutput] = useState<string | null>(null);
    const [targetOutput, setTargetOutput] = useState<string | null>(null);
    const [sourceRunning, setSourceRunning] = useState(false);
    const [targetRunning, setTargetRunning] = useState(false);

    const handleLogout = async () => {
        await supabase.auth.signOut();
        navigate('/login');
    };

    const handleConvert = () => {
        const lines = sourceCode.split('\n');
        let result: string[] = [];

        if (conversionMode === 'py2java') {
            result.push('public class Converted {');
            result.push('    public static void main(String[] args) {');
            lines.forEach(line => {
                const trimmed = line.trim();
                const indent = line.search(/\S|$/);
                const prefix = '        ' + ' '.repeat(indent);
                if (!trimmed) { result.push(''); return; }
                if (trimmed.startsWith('print(')) {
                    result.push(prefix + trimmed.replace('print(', 'System.out.println(').replace(/\)$/, ');'));
                } else if (trimmed.startsWith('def ')) {
                    result.push(prefix + 'public static void ' + trimmed.substring(4).replace(':', ' {'));
                } else if (trimmed.startsWith('if ')) {
                    result.push(prefix + trimmed.replace('if ', 'if (').replace(':', ') {'));
                } else if (trimmed.startsWith('else:')) {
                    result.push(prefix + '} else {');
                } else if (trimmed.startsWith('elif ')) {
                    result.push(prefix + '} else ' + trimmed.replace('elif ', 'if (').replace(':', ') {'));
                } else if (trimmed.startsWith('for ')) {
                    const match = trimmed.match(/for\s+(\w+)\s+in\s+range\((\w+)\):/);
                    if (match) { result.push(prefix + `for (int ${match[1]} = 0; ${match[1]} < ${match[2]}; ${match[1]}++) {`); }
                    else { result.push(prefix + '// TODO: Complex loop: ' + trimmed); }
                } else if (trimmed.startsWith('#')) {
                    result.push(prefix + trimmed.replace('#', '//'));
                } else {
                    if (!trimmed.endsWith(':')) result.push(prefix + trimmed + ';');
                    else result.push(prefix + trimmed);
                }
            });
            result.push('    }');
            result.push('}');
        } else if (conversionMode === 'java2py') {
            // Track indentation level based on Java brace nesting
            let pyIndent = 0;
            // Skip boilerplate lines
            const skipPatterns = [
                /^\s*public\s+class\s+/,
                /^\s*public\s+static\s+void\s+main/,
                /^\s*import\s+/,
                /^\s*package\s+/,
            ];

            lines.forEach(line => {
                const trimmed = line.trim();
                if (!trimmed) { result.push(''); return; }

                // Skip Java boilerplate
                if (skipPatterns.some(p => p.test(trimmed))) return;

                // Closing brace — decrease indent, don't output
                if (trimmed === '}' || trimmed === '};') {
                    pyIndent = Math.max(0, pyIndent - 1);
                    return;
                }

                const prefix = '    '.repeat(pyIndent);

                // } else if (...) {
                if (trimmed.startsWith('} else if')) {
                    pyIndent = Math.max(0, pyIndent - 1);
                    const cond = trimmed.match(/}\s*else\s+if\s*\((.*)\)\s*\{/)?.[1] || '';
                    result.push('    '.repeat(pyIndent) + `elif ${cond}:`);
                    pyIndent++;
                    return;
                }
                // } else {
                if (trimmed.startsWith('} else')) {
                    pyIndent = Math.max(0, pyIndent - 1);
                    result.push('    '.repeat(pyIndent) + 'else:');
                    pyIndent++;
                    return;
                }

                // System.out.println → print
                if (trimmed.startsWith('System.out.println')) {
                    const content = trimmed.match(/System\.out\.println\((.*)\)/)?.[1] || '';
                    result.push(prefix + `print(${content})`);
                }
                // System.out.print → print with end=''
                else if (trimmed.startsWith('System.out.print(')) {
                    const content = trimmed.match(/System\.out\.print\((.*)\)/)?.[1] || '';
                    result.push(prefix + `print(${content}, end='')`);
                }
                // Comments
                else if (trimmed.startsWith('//')) {
                    result.push(prefix + '#' + trimmed.substring(2));
                }
                // for (int i = 0; i < n; i++)
                else if (trimmed.match(/^for\s*\(/)) {
                    const forMatch = trimmed.match(/for\s*\(\s*int\s+(\w+)\s*=\s*(\w+)\s*;\s*\w+\s*<\s*(\w+)\s*;/);
                    if (forMatch) {
                        const [, varName, start, end] = forMatch;
                        if (start === '0') {
                            result.push(prefix + `for ${varName} in range(${end}):`);
                        } else {
                            result.push(prefix + `for ${varName} in range(${start}, ${end}):`);
                        }
                    } else {
                        result.push(prefix + `# TODO: convert loop: ${trimmed}`);
                    }
                    pyIndent++;
                }
                // while (...)
                else if (trimmed.match(/^while\s*\(/)) {
                    const cond = trimmed.match(/while\s*\((.*)\)\s*\{?/)?.[1] || '';
                    result.push(prefix + `while ${cond}:`);
                    pyIndent++;
                }
                // if (...)
                else if (trimmed.match(/^if\s*\(/)) {
                    const cond = trimmed.match(/if\s*\((.*)\)\s*\{?/)?.[1] || '';
                    result.push(prefix + `if ${cond}:`);
                    pyIndent++;
                }
                // Variable declarations: int x = 5;
                else if (trimmed.match(/^(int|String|double|boolean|float|long|char|var|final)\s+/)) {
                    let converted = trimmed.replace(/^(int|String|double|boolean|float|long|char|var|final)\s+/, '').replace(';', '');
                    result.push(prefix + converted);
                }
                // return statement
                else if (trimmed.startsWith('return ')) {
                    result.push(prefix + trimmed.replace(';', ''));
                }
                // Method definitions (non-main)
                else if (trimmed.match(/^(public|private|protected|static).*\(.*\)\s*\{?/)) {
                    const methodMatch = trimmed.match(/(\w+)\s*\(([^)]*)\)/);
                    if (methodMatch) {
                        const params = methodMatch[2].replace(/\w+\s+(\w+)/g, '$1');
                        result.push(prefix + `def ${methodMatch[1]}(${params}):`);
                        pyIndent++;
                    }
                }
                // Generic line
                else {
                    let converted = trimmed.replace(';', '');
                    if (converted.endsWith('{')) {
                        converted = converted.replace(/\s*\{$/, ':');
                        result.push(prefix + converted);
                        pyIndent++;
                    } else {
                        result.push(prefix + converted);
                    }
                }
            });
        }

        setTargetCode(result.join('\n'));
        setSourceOutput(null);
        setTargetOutput(null);
    };

    const handlePaste = async () => {
        try {
            const text = await navigator.clipboard.readText();
            setSourceCode(text);
        } catch (err) {
            console.error('Failed to read clipboard', err);
        }
    };

    const handleRunSource = async () => {
        setSourceRunning(true);
        setSourceOutput(null);
        const out = await runCode(sourceCode, sourceLang);
        setSourceOutput(out);
        setSourceRunning(false);
    };

    const handleRunTarget = async () => {
        setTargetRunning(true);
        setTargetOutput(null);
        const out = await runCode(targetCode, targetLang);
        setTargetOutput(out);
        setTargetRunning(false);
    };

    const sourceLabel = conversionMode === 'py2java' ? 'Python' : 'Java';
    const targetLabel = conversionMode === 'py2java' ? 'Java' : 'Python';
    const sourceLang = conversionMode === 'py2java' ? 'python' : 'java';
    const targetLang = conversionMode === 'py2java' ? 'java' : 'python';

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50">
            <div className="max-w-7xl mx-auto px-4 py-8">
                <nav className="flex flex-wrap justify-between items-center mb-8 bg-white/80 backdrop-blur-md p-4 rounded-2xl border border-white/50 shadow-sm">
                    <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/app')}>
                        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center"><Code2 className="w-5 h-5 text-white" /></div>
                        <span className="text-xl font-bold text-gray-900">EcoCoder</span>
                    </div>
                    <div className="flex items-center gap-8">
                        <button onClick={() => navigate('/app')} className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">Optimization</button>
                        <button onClick={() => navigate('/convert')} className="text-sm font-medium text-blue-600 bg-blue-50 px-3 py-1 rounded-full transition-colors">Convert</button>
                        <button onClick={() => navigate('/resources')} className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">Resources</button>
                        <button onClick={() => navigate('/impact')} className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">Impact</button>
                        <button onClick={() => navigate('/about')} className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">About</button>
                    </div>
                    <div className="flex items-center gap-4">
                        <button onClick={handleLogout} className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-red-600 bg-red-50 rounded-lg border border-red-100 hover:bg-red-100 transition-all">
                            <LogOut className="w-4 h-4" /> Sign Out
                        </button>
                    </div>
                </nav>

                <header className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 mb-4">Code Converter</h1>
                    <div className="flex justify-center items-center gap-4">
                        <select
                            value={conversionMode}
                            onChange={(e) => setConversionMode(e.target.value as any)}
                            className="px-4 py-2 rounded-lg border border-gray-200 bg-white text-gray-700 font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
                        >
                            <option value="py2java">Python to Java</option>
                            <option value="java2py">Java to Python</option>
                        </select>
                    </div>
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                    {/* Source Panel */}
                    <div className="flex flex-col gap-2">
                        <div className="flex justify-end gap-2">
                            <button onClick={handlePaste} className="text-xs flex items-center gap-1 text-gray-600 hover:text-blue-600 transition-colors" title="Paste from clipboard">
                                <Clipboard className="w-3 h-3" /> Paste
                            </button>
                            <button onClick={() => { setSourceCode(''); setSourceOutput(null); }} className="text-xs flex items-center gap-1 text-gray-600 hover:text-red-600 transition-colors" title="Clear code">
                                <Trash2 className="w-3 h-3" /> Clear
                            </button>
                        </div>
                        <div className="h-72">
                            <CodeEditor code={sourceCode} onChange={setSourceCode} label={`${sourceLabel} Source`} language={sourceLang} />
                        </div>
                        <button
                            onClick={handleRunSource}
                            disabled={sourceRunning || !sourceCode.trim()}
                            className="flex items-center justify-center gap-2 w-full py-2 rounded-lg text-sm font-semibold text-white bg-green-600 hover:bg-green-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors shadow-sm"
                        >
                            <Play className="w-4 h-4" />
                            {sourceRunning ? 'Loading & Running…' : `▶ Run ${sourceLabel}`}
                        </button>
                        {sourceOutput !== null && (
                            <div className="bg-gray-900 rounded-lg p-3 text-sm font-mono text-green-400 min-h-12 max-h-40 overflow-auto border border-gray-700">
                                <div className="flex items-center gap-2 mb-1 text-gray-400 text-xs">
                                    <Terminal className="w-3 h-3" /> Output
                                </div>
                                <pre className="whitespace-pre-wrap">{sourceOutput}</pre>
                            </div>
                        )}
                    </div>

                    {/* Target Panel */}
                    <div className="flex flex-col gap-2">
                        <div className="flex justify-end gap-2">
                            <button onClick={async () => { try { const text = await navigator.clipboard.readText(); setTargetCode(text); } catch (err) { console.error('Failed to read clipboard', err); } }} className="text-xs flex items-center gap-1 text-gray-600 hover:text-blue-600 transition-colors" title="Paste from clipboard">
                                <Clipboard className="w-3 h-3" /> Paste
                            </button>
                            <button onClick={() => { setTargetCode(''); setTargetOutput(null); }} className="text-xs flex items-center gap-1 text-gray-600 hover:text-red-600 transition-colors" title="Clear code">
                                <Trash2 className="w-3 h-3" /> Clear
                            </button>
                        </div>
                        <div className="h-72">
                            <CodeEditor code={targetCode} onChange={setTargetCode} label={`${targetLabel} Output`} language={targetLang} />
                        </div>
                        <button
                            onClick={handleRunTarget}
                            disabled={targetRunning || !targetCode.trim()}
                            className="flex items-center justify-center gap-2 w-full py-2 rounded-lg text-sm font-semibold text-white bg-green-600 hover:bg-green-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors shadow-sm"
                        >
                            <Play className="w-4 h-4" />
                            {targetRunning ? 'Loading & Running…' : `▶ Run ${targetLabel}`}
                        </button>
                        {targetOutput !== null && (
                            <div className="bg-gray-900 rounded-lg p-3 text-sm font-mono text-green-400 min-h-12 max-h-40 overflow-auto border border-gray-700">
                                <div className="flex items-center gap-2 mb-1 text-gray-400 text-xs">
                                    <Terminal className="w-3 h-3" /> Output
                                </div>
                                <pre className="whitespace-pre-wrap">{targetOutput}</pre>
                            </div>
                        )}
                    </div>
                </div>

                <div className="flex justify-center">
                    <button onClick={handleConvert} className="px-8 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors shadow-lg">
                        Convert Code
                    </button>
                </div>
            </div>
        </div>
    );
}

export default Convert;