'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Check, Link } from 'lucide-react';

export function CopyLinkButton() {
  const [isCopied, setIsCopied] = useState(false);

  const handleCopy = () => {
    if (typeof window !== 'undefined') {
      navigator.clipboard.writeText(window.location.href).then(() => {
        setIsCopied(true);
        setTimeout(() => setIsCopied(false), 2000);
      });
    }
  };

  return (
    <Button variant="ghost" size="icon" onClick={handleCopy} aria-label="Copy link">
      {isCopied ? <Check className="h-5 w-5 text-green-500" /> : <Link className="h-5 w-5" />}
    </Button>
  );
}
