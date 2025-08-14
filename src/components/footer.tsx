import { Instagram } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { CopyLinkButton } from './copy-link-button';
import { WhatsAppIcon } from './icons';

export function AppFooter() {
  return (
    <footer className="bg-card py-6 px-4">
      <div className="container mx-auto flex flex-col items-center justify-between sm:flex-row gap-4">
        <p className="text-center text-muted-foreground font-semibold">
          Made with love for Sakhii ❤️
        </p>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" asChild>
            <a href="https://wa.me/919977676213" target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
              <WhatsAppIcon className="h-5 w-5" />
            </a>
          </Button>
          <Button variant="ghost" size="icon" asChild>
            <a href="https://www.instagram.com/dear_comrade_pk_1125?igsh=ZWJoZ3B0NzF6Ynll" target="_blank" rel="noopener noreferrer" aria-label="Visit Instagram profile">
              <Instagram className="h-5 w-5" />
            </a>
          </Button>
          <CopyLinkButton />
        </div>
      </div>
    </footer>
  );
}
