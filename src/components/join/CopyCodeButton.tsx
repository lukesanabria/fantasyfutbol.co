'use client';

import { useState } from 'react';

export default function CopyCodeButton({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard can be blocked (permissions, older browsers); the code is
      // still on screen to type.
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      className="text-sm font-medium text-[#00FF87] hover:text-white transition-colors"
    >
      {copied ? 'Copied' : 'Copy code'}
    </button>
  );
}
