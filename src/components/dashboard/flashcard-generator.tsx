'use client';

import { useState } from 'react';
import {
  generateFlashcardsFromPPT,
  type GenerateFlashcardsFromPPTOutput,
} from '@/ai/flows/generate-flashcards-from-ppt';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Lightbulb, Loader2 } from 'lucide-react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';

function Flashcard({ front, back }: { front: string; back: string }) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div className="perspective-1000 h-full w-full">
      <div
        className={`transform-style-3d relative h-full w-full transition-transform duration-700 ${
          isFlipped ? 'rotate-y-180' : ''
        }`}
        onClick={() => setIsFlipped(!isFlipped)}
      >
        {/* Front */}
        <div className="backface-hidden absolute flex h-full w-full items-center justify-center rounded-lg border bg-card p-6 shadow-md">
          <p className="text-center text-lg font-medium">{front}</p>
        </div>
        {/* Back */}
        <div className="backface-hidden rotate-y-180 absolute flex h-full w-full items-center justify-center rounded-lg border bg-accent p-6 text-accent-foreground shadow-md">
          <p className="text-center text-lg">{back}</p>
        </div>
      </div>
    </div>
  );
}

export function FlashcardGenerator() {
  const [file, setFile] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [flashcards, setFlashcards] = useState<
    GenerateFlashcardsFromPPTOutput['flashcards']
  >([]);
  const { toast } = useToast();

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      setFile(event.target.files[0]);
    }
  };

  const toDataURL = (file: File): Promise<string> =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!file) {
      toast({
        variant: 'destructive',
        title: 'No file selected',
        description: 'Please select a PPT file to generate flashcards.',
      });
      return;
    }

    setIsLoading(true);
    setFlashcards([]);

    try {
      const pptDataUri = await toDataURL(file);
      const result = await generateFlashcardsFromPPT({ pptDataUri });
      if (result.flashcards && result.flashcards.length > 0) {
        setFlashcards(result.flashcards);
        toast({
          title: 'Success!',
          description: `${result.flashcards.length} flashcards have been generated.`,
        });
      } else {
        toast({
          variant: 'default',
          title: 'No Flashcards Generated',
          description:
            'The AI could not generate flashcards from the provided file. Try a different one.',
        });
      }
    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'An error occurred',
        description: 'Failed to generate flashcards. Please try again later.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <Card>
        <form onSubmit={handleSubmit}>
          <CardHeader>
            <CardTitle>Generate Flashcards</CardTitle>
            <CardDescription>
              Upload a .ppt or .pptx file and let AI create study cards for you.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid w-full max-w-sm items-center gap-1.5">
              <Label htmlFor="ppt-file">PowerPoint File</Label>
              <Input
                id="ppt-file"
                type="file"
                accept=".ppt,.pptx,application/vnd.ms-powerpoint,application/vnd.openxmlformats-officedocument.presentationml.presentation"
                onChange={handleFileChange}
              />
            </div>
          </CardContent>
          <CardFooter>
            <Button type="submit" disabled={isLoading || !file}>
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Lightbulb className="mr-2 h-4 w-4" />
                  Generate
                </>
              )}
            </Button>
          </CardFooter>
        </form>
      </Card>

      {flashcards.length > 0 && (
        <Card className="mt-6">
          <CardHeader>
            <CardTitle>Your Flashcards</CardTitle>
            <CardDescription>
              Click on a card to flip it. Use the arrows to navigate.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Carousel
              className="mx-auto w-full max-w-md"
              opts={{ loop: true }}
            >
              <CarouselContent>
                {flashcards.map((card, index) => (
                  <CarouselItem key={index}>
                    <div className="p-1">
                      <div className="aspect-video">
                        <Flashcard front={card.front} back={card.back} />
                      </div>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious />
              <CarouselNext />
            </Carousel>
          </CardContent>
        </Card>
      )}
    </>
  );
}
