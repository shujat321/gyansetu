import { FlashcardGenerator } from '@/components/dashboard/flashcard-generator';
import { SampleNotes } from '@/components/dashboard/sample-notes';

export default function NotesPage() {
  return (
    <div>
      <div className="mb-6">
        <h1 className="font-headline text-lg font-semibold md:text-2xl">
          AI Notes &amp; Flashcards
        </h1>
        <p className="mt-1 text-muted-foreground">
          Upload your lecture slides (PPTs) to generate notes and flashcards
          automatically. You can also review sample notes for first-year courses.
        </p>
      </div>
      <FlashcardGenerator />
      <SampleNotes />
    </div>
  );
}
