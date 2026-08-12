import { useState } from 'react';

export function CodeExample({ language, code }) {
  const [copied, setCopied] = useState(false);
  async function copy() {
    await navigator.clipboard?.writeText(code);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1500);
  }
  return <section className="editor-shell code-example-shell"><div className="editor-toolbar"><span>{language}</span><button className="copy-button" onClick={copy}>{copied ? 'Copied' : 'Copy'}</button></div><pre className="code-example"><code>{code}</code></pre></section>;
}
