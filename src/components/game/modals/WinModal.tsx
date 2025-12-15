'use client';
import { useActionState, useEffect } from 'react';
import { useFormStatus } from 'react-dom';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { submitScore } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';

type WinModalProps = {
  isOpen: boolean;
  onRestart: () => void;
  time: number;
  lootCollected: number;
};

function SubmitButton() {
    const { pending } = useFormStatus();
    return (
        <Button type="submit" disabled={pending} className="w-full bg-accent hover:bg-accent/80">
            {pending ? 'Submitting...' : 'Submit to Leaderboard'}
        </Button>
    )
}

export function WinModal({ isOpen, onRestart, time, lootCollected }: WinModalProps) {
  const [state, formAction] = useActionState(submitScore, { message: '', error: false });
  const { toast } = useToast();

  useEffect(() => {
    if (state.message) {
        toast({
            title: state.error ? 'Error' : 'Success',
            description: state.message,
            variant: state.error ? 'destructive' : 'default',
        })
    }
  }, [state, toast]);

  const formattedTime = `${String(Math.floor(time / 60)).padStart(2, '0')}:${String(Math.floor(time % 60)).padStart(2, '0')}`;
  const hasSubmitted = !state.error && state.message !== '';

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onRestart()}>
      <DialogContent className="bg-card/50 backdrop-blur-lg border-success">
        <DialogHeader>
          <DialogTitle className="font-headline text-2xl text-success">Mission Accomplished!</DialogTitle>
          <DialogDescription className="text-foreground/80 pt-2">
            You escaped with the loot in {formattedTime}.
          </DialogDescription>
        </DialogHeader>

        {!hasSubmitted ? (
            <form action={formAction} className="space-y-4">
                <div>
                    <Label htmlFor="teamName">Enter Your Team Name</Label>
                    <Input id="teamName" name="teamName" required minLength={2} maxLength={20} className="mt-2" />
                    <input type="hidden" name="durationSeconds" value={Math.floor(time)} />
                    <input type="hidden" name="lootCollected" value={lootCollected} />
                </div>
                <DialogFooter className="flex-col gap-2 sm:flex-col sm:space-x-0">
                    <SubmitButton />
                    <Button variant="outline" onClick={onRestart}>Play Again</Button>
                </DialogFooter>
            </form>
        ) : (
            <DialogFooter>
                <Button variant="outline" onClick={onRestart} className="w-full">Play Again</Button>
            </DialogFooter>
        )}

      </DialogContent>
    </Dialog>
  );
}
