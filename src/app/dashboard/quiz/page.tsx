import { QuizComponent } from '@/components/dashboard/quiz-component';

export default function QuizPage() {
  return (
    <div>
      <div className="mb-6">
        <h1 className="font-headline text-lg font-semibold md:text-2xl">
          Daily Quiz
        </h1>
        <p className="mt-1 text-muted-foreground">
          Test your knowledge and reinforce what you&apos;ve learned.
        </p>
      </div>
      <QuizComponent />
    </div>
  );
}
