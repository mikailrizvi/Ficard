import React, { useState, useEffect, useRef } from 'react';
import Editor from '@monaco-editor/react';
import { Play, Loader2, Code2 } from 'lucide-react';

export default function MiniSandbox({ defaultCode }) {
  const [code, setCode] = useState(defaultCode || '# Try editing and running this code!\nprint("Hello from Python")');
  const [output, setOutput] = useState('');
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
    // If Pyodide is already loaded globally, just grab it
    if (window.pyodideReadyPromise) {
      window.pyodideReadyPromise.then(pyodide => {
        pyodideRef.current = pyodide;
        // Need to override stdout per sandbox, or just let them all share.
        // We'll set the stdout handler right before running to capture specific output.
        setIsPyodideReady(true);
      });
      return;
    }

    // Otherwise, start loading it
    const loadPyodideEnvironment = async () => {
      const script = document.createElement('script');
      script.src = 'https://cdn.jsdelivr.net/pyodide/v0.25.0/full/pyodide.js';
      script.async = true;
      document.body.appendChild(script);

      window.pyodideReadyPromise = new Promise((resolve, reject) => {
        script.onload = async () => {
          try {
            const pyodide = await window.loadPyodide({
              indexURL: "https://cdn.jsdelivr.net/pyodide/v0.25.0/full/"
            });
            resolve(pyodide);
          } catch (err) {
            reject(err);
          }
        };
      });

      window.pyodideReadyPromise.then(pyodide => {
        pyodideRef.current = pyodide;
        setIsPyodideReady(true);
      }).catch(err => {
        setOutput(`Error loading Pyodide: ${err.message}`);
      });
    };

    loadPyodideEnvironment();
  }, []);

  const runCode = async () => {
    if (!pyodideRef.current) return;
    setIsRunning(true);
    setOutput('> Running...\n');
    
    // Assign stdout purely for this run block
    let temporaryOutput = '';
    pyodideRef.current.setStdout({ batched: (msg) => {
      temporaryOutput += msg + '\n';
    }});

    try {
      await pyodideRef.current.runPythonAsync(code);
      setOutput(temporaryOutput || '> (Script finished with no output)');
    } catch (err) {
      setOutput(temporaryOutput + `\nError:\n${err.message}`);
    } finally {
      setIsRunning(false);
    }
  };

  return (
    <div style={{
      border: '1px solid var(--color-border)', 
      borderRadius: 'var(--radius-default)',
      overflow: 'hidden',
      marginTop: '1.5rem',
      marginBottom: '1.5rem',
      background: '#1e1e1e'
    }}>
      <div style={{
        padding: '0.75rem 1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        background: '#252526', borderBottom: '1px solid #333'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#ccc', fontSize: '0.85rem' }}>
          <Code2 size={16} /> Python Sandbox (Editable)
        </div>
        <button 
          onClick={runCode}
          disabled={!isPyodideReady || isRunning}
          style={{
            background: 'var(--color-accent)', color: '#fff', border: 'none', borderRadius: '4px',
            padding: '0.3rem 0.75rem', fontSize: '0.75rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.35rem',
            cursor: (!isPyodideReady || isRunning) ? 'not-allowed' : 'pointer',
            opacity: (!isPyodideReady || isRunning) ? 0.6 : 1
          }}
        >
          {isRunning ? <Loader2 size={12} className="animate-spin" /> : <Play size={12} />}
          {isPyodideReady ? 'Run' : 'Loading...'}
        </button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <div style={{ height: '220px' }}>
          <Editor
            height="100%"
            defaultLanguage="python"
            theme={theme === 'light' ? 'light' : 'vs-dark'}
            value={code}
            onChange={(val) => setCode(val)}
            options={{
              minimap: { enabled: false },
              fontSize: 13,
              fontFamily: 'var(--font-mono)',
              padding: { top: 12 },
              lineNumbers: 'off',
              scrollBeyondLastLine: false,
            }}
          />
        </div>
        
        {output && (
          <div style={{ 
            background: '#0d0d0d', padding: '1rem', borderTop: '1px solid #333',
            color: '#A2BFFC', fontFamily: 'var(--font-mono)', fontSize: '0.8rem', whiteSpace: 'pre-wrap', maxHeight: '150px', overflowY: 'auto'
          }}>
            {output}
          </div>
        )}
      </div>
    </div>
  );
}
