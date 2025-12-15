'use client';

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';

type GameOverModalProps = {
  isOpen: boolean;
  onRestart: () => void;
};

export function GameOverModal({ isOpen, onRestart }: GameOverModalProps) {
  return (
    <AlertDialog open={isOpen}>
      <AlertDialogContent className="bg-destructive/80 backdrop-blur-lg border-destructive/50 text-destructive-foreground">
        <AlertDialogHeader>
          <AlertDialogTitle className="font-headline text-4xl">Caught!</AlertDialogTitle>
          <AlertDialogDescription className="text-destructive-foreground/80">
            The guards have caught you. Better luck next time.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogAction onClick={onRestart} className="bg-background text-foreground hover:bg-background/80 w-full text-lg py-6">Try Again</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
