'use client';

import { useState } from 'react';
import {
  generateDailyQuiz,
  type DailyQuizOutput,
} from '@/ai/flows/daily-quiz-generation';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Lightbulb, Loader2, PartyPopper } from 'lucide-react';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';

// Mock lecture content for demonstration
const mockLectureContent = `
Topic: Introduction to Operating Systems
- An operating system (OS) is system software that manages computer hardware and software resources and provides common services for computer programs.
- Core functions: Process management, memory management, file system management, and I/O device management.
- Process states: New, Ready, Running, Waiting, Terminated.
- Memory management techniques: Paging and Segmentation.
- Paging divides memory into fixed-size blocks called pages.
- Segmentation divides memory into logical units like functions or data structures.
`;

export function QuizComponent() {
  const [isLoading, setIsLoading] = useState(false);
  const [quizData, setQuizData] = useState<DailyQuizOutput | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<string[]>([]);
  const [isQuizFinished, setIsQuizFinished] = useState(false);
  const [score, setScore] = useState(0);

  const { toast } = useToast();

  const handleGenerateQuiz = async () => {
    setIsLoading(true);
    setQuizData(null);
    setIsQuizFinished(false);
    setSelectedAnswers([]);
    setCurrentQuestionIndex(0);
    setScore(0);

    try {
      const result = await generateDailyQuiz({
        lectureContent: mockLectureContent,
      });
      if (result.quizQuestions && result.quizQuestions.length > 0) {
        setQuizData(result);
        setSelectedAnswers(new Array(result.quizQuestions.length).fill(''));
      } else {
        toast({
          title: 'Quiz Generation Failed',
          description: 'Could not generate a quiz. Please try again.',
        });
      }
    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'An error occurred',
        description: 'Failed to generate the daily quiz.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleAnswerSelect = (answer: string) => {
    const newAnswers = [...selectedAnswers];
    newAnswers[currentQuestionIndex] = answer;
    setSelectedAnswers(newAnswers);
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < quizData!.quizQuestions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      // Finish quiz
      let currentScore = 0;
      quizData!.quizQuestions.forEach((q, index) => {
        if (selectedAnswers[index] === q.correctAnswer) {
          currentScore++;
        }
      });
      setScore(currentScore);
      setIsQuizFinished(true);
    }
  };

  if (isQuizFinished && quizData) {
    return (
      <Card>
        <CardHeader className="items-center">
          <PartyPopper className="h-12 w-12 text-yellow-500" />
          <CardTitle className="font-headline text-2xl">
            Quiz Complete!
          </CardTitle>
          <CardDescription>Here&apos;s how you did.</CardDescription>
        </CardHeader>
        <CardContent className="text-center">
          <p className="text-4xl font-bold">
            {score} / {quizData.quizQuestions.length}
          </p>
          <p className="mt-2 text-lg text-muted-foreground">
            That&apos;s a score of{' '}
            {((score / quizData.quizQuestions.length) * 100).toFixed(0)}%
          </p>
          <Button onClick={handleGenerateQuiz} className="mt-6">
            Take Another Quiz
          </Button>
        </CardContent>
      </Card>
    );
  }

  if (isLoading) {
    return (
      <Card className="flex flex-col items-center justify-center p-12">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
        <p className="mt-4 text-muted-foreground">
          Generating your daily quiz...
        </p>
      </Card>
    );
  }

  if (!quizData) {
    return (
      <Card className="flex flex-col items-center justify-center p-12 text-center">
        <Lightbulb className="h-12 w-12 text-primary" />
        <CardTitle className="font-headline mt-4 text-2xl">
          Ready for your Daily Quiz?
        </CardTitle>
        <CardDescription className="mt-2 max-w-sm">
          Reinforce your learning with a quick quiz based on recent lecture
          topics.
        </CardDescription>
        <Button onClick={handleGenerateQuiz} className="mt-6">
          Start Quiz
        </Button>
      </Card>
    );
  }

  const currentQuestion = quizData.quizQuestions[currentQuestionIndex];

  return (
    <Card>
      <CardHeader>
        <Progress
          value={
            ((currentQuestionIndex + 1) / quizData.quizQuestions.length) * 100
          }
          className="w-full"
        />
        <CardTitle className="pt-4 font-headline text-xl">
          Question {currentQuestionIndex + 1}
        </CardTitle>
        <CardDescription className="text-lg">
          {currentQuestion.question}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <RadioGroup
          value={selectedAnswers[currentQuestionIndex]}
          onValueChange={handleAnswerSelect}
          className="grid gap-4"
        >
          {currentQuestion.options.map((option, index) => (
            <div key={index} className="flex items-center space-x-2">
              <RadioGroupItem value={option} id={`option-${index}`} />
              <Label
                htmlFor={`option-${index}`}
                className="cursor-pointer text-base"
              >
                {option}
              </Label>
            </div>
          ))}
        </RadioGroup>
      </CardContent>
      <CardContent>
        <Button
          onClick={handleNextQuestion}
          disabled={!selectedAnswers[currentQuestionIndex]}
          className="w-full"
        >
          {currentQuestionIndex === quizData.quizQuestions.length - 1
            ? 'Finish Quiz'
            : 'Next Question'}
        </Button>
      </CardContent>
    </Card>
  );
}
