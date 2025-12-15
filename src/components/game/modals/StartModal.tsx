'use client';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';

type StartModalProps = {
  isOpen: boolean;
  onStart: () => void;
};

export function StartModal({ isOpen, onStart }: StartModalProps) {
  return (
    <Dialog open={isOpen}>
      <DialogContent className="bg-card/50 backdrop-blur-lg border-primary/20">
        <DialogHeader>
          <DialogTitle className="font-headline text-2xl text-accent">Pixel Heist Co-op</DialogTitle>
          <DialogDescription className="text-foreground/80 pt-2">
            Work together to grab the loot and escape. Avoid the guards - if one of you gets caught, it's over!
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button onClick={onStart} className="w-full bg-accent hover:bg-accent/80 text-lg py-6">Start Heist</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
