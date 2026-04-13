import React, { useState, useEffect, useRef } from 'react';
import Editor from '@monaco-editor/react';
import { Play, Terminal, Loader2 } from 'lucide-react';

export default function Sandbox() {
  const [code, setCode] = useState('# Write Python here!\n# We support standard libraries.\n\ndef calculate_expected_value(prob, win, loss):\n    return (prob * win) + ((1 - prob) * loss)\n\nprint("EV =", calculate_expected_value(0.6, 100, -50))\n');
  const [output, setOutput] = useState('Initializing Python Sandbox...\nThis might take a few seconds on first load.\n');
  const [isPyodideReady, setIsPyodideReady] = useState(false);
  const [isRunning, setIsRunning] = useState(false);
  const [theme, setTheme] = useState(document.documentElement.getAttribute('data-theme') || 'dark');
  
  const pyodideRef = useRef(null);

  useEffect(() => {
    const handleThemeChange = () => setTheme(document.documentElement.getAttribute('data-theme') || 'dark');
    window.addEventListener('themechange', handleThemeChange);
    return () => window.removeEventListener('themechange', handleThemeChange);
  }, []);

  useEffect(() => {
    // Dynamically load Pyodide
    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/pyodide/v0.25.0/full/pyodide.js';
    script.async = true;
    script.onload = async () => {
      try {
        const pyodide = await window.loadPyodide({
          indexURL: "https://cdn.jsdelivr.net/pyodide/v0.25.0/full/"
        });
        
        // Define a custom stdout function to capture print statements
        pyodide.setStdout({ batched: (msg) => {
          setOutput(prev => prev + msg + '\n');
        }});
        
        pyodideRef.current = pyodide;
        setIsPyodideReady(true);
        setOutput('Python Sandbox Ready 🚀\n\n');
      } catch (err) {
        setOutput(`Error initializing Pyodide: ${err.message}`);
      }
    };
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  const runCode = async () => {
    if (!pyodideRef.current) return;
    setIsRunning(true);
    // Clear previous execution output but keep history with a separator
    setOutput(prev => prev + '>> Running...\n');
    
    try {
      await pyodideRef.current.runPythonAsync(code);
    } catch (err) {
      setOutput(prev => prev + `\nTraceback Error:\n${err.message}\n`);
    } finally {
      setIsRunning(false);
    }
  };

  return (
    <div style={{ height: '100vh', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      
      {/* Header */}
      <div style={{ 
        padding: '1rem 1.5rem', borderBottom: '1px solid var(--color-border)',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        background: 'var(--color-bg-primary)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Terminal size={20} color="var(--color-accent)" />
          <h1 style={{ fontSize: '1.25rem', fontFamily: 'var(--font-display)', color: 'var(--color-text-primary)' }}>
            In-Browser Sandbox
          </h1>
          {!isPyodideReady && (
            <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', display: 'flex', alignItems: 'center', gap: '0.35rem', marginLeft: '0.5rem' }}>
              <Loader2 size={12} className="animate-spin" /> Loading environment (10MB)...
            </span>
          )}
        </div>
        <button 
          className="btn btn-primary" 
          onClick={runCode} 
          disabled={!isPyodideReady || isRunning}
          style={{ padding: '0.5rem 1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', opacity: (!isPyodideReady || isRunning) ? 0.6 : 1 }}
        >
          {isRunning ? <Loader2 size={16} className="animate-spin" /> : <Play size={16} />} 
          {isRunning ? 'Running...' : 'Run Code'}
        </button>
      </div>

      {/* Workspace */}
      <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
        
        {/* Editor */}
        <div style={{ flex: 1, borderRight: '1px solid var(--color-border)', background: 'var(--color-bg-secondary)' }}>
          <Editor
            height="100%"
            defaultLanguage="python"
            theme={theme === 'light' ? 'light' : 'vs-dark'}
            value={code}
            onChange={(val) => setCode(val)}
            options={{
              minimap: { enabled: false },
              fontSize: 14,
              fontFamily: 'var(--font-mono)',
              padding: { top: 16 },
            }}
          />
        </div>

        {/* Console Output */}
        <div style={{ 
          width: '35%', background: '#0d0d0d', padding: '1rem', 
          overflowY: 'auto', fontFamily: 'var(--font-mono)', fontSize: '0.85rem'
        }}>
          <div style={{ 
            color: 'var(--color-text-muted)', marginBottom: '1rem', 
            textTransform: 'uppercase', letterSpacing: '1px', fontSize: '0.7rem' 
          }}>
            Terminal Output
          </div>
          <pre style={{ color: '#A2BFFC', whiteSpace: 'pre-wrap', wordBreak: 'break-all', lineHeight: 1.5 }}>
            {output}
          </pre>
        </div>

      </div>
    </div>
  );
}
