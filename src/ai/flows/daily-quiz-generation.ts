'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating daily quizzes based on lecture material.
 *
 * It includes the `generateDailyQuiz` function, which takes lecture content as input and returns a quiz.
 * The flow uses a prompt to instruct the AI to create relevant and challenging questions.
 *
 * @interface DailyQuizInput - Input type for the daily quiz generation flow.
 * @interface DailyQuizOutput - Output type for the daily quiz generation flow.
 * @function generateDailyQuiz - The main function to generate a daily quiz.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';


const DailyQuizInputSchema = z.object({
  lectureContent: z.string().describe('The content of the lecture material for which the quiz should be generated.'),
});
export type DailyQuizInput = z.infer<typeof DailyQuizInputSchema>;

const DailyQuizOutputSchema = z.object({
  quizQuestions: z.array(
    z.object({
      question: z.string().describe('The quiz question.'),
      options: z.array(z.string()).describe('The possible answer options for the question.'),
      correctAnswer: z.string().describe('The correct answer to the question.'),
    })
  ).describe('An array of quiz questions, each with options and the correct answer.'),
});
export type DailyQuizOutput = z.infer<typeof DailyQuizOutputSchema>;


export async function generateDailyQuiz(input: DailyQuizInput): Promise<DailyQuizOutput> {
  return generateDailyQuizFlow(input);
}

const dailyQuizPrompt = ai.definePrompt({
  name: 'dailyQuizPrompt',
  input: {schema: DailyQuizInputSchema},
  output: {schema: DailyQuizOutputSchema},
  prompt: `You are an experienced educator creating a daily quiz for students based on the provided lecture material.

  The quiz should consist of multiple-choice questions designed to reinforce learning and identify areas where students may need more focus.
  Each question should have several plausible options, with only one correct answer.

  Lecture Material: {{{lectureContent}}}

  Create a quiz with 5 questions based on the lecture material. Ensure that the questions are relevant and challenging, covering the key concepts discussed in the lecture.  The output should be formatted as a JSON object with an array of quizQuestions. Each quiz question should contain the question, options, and correctAnswer.

  Output the result as a JSON object:
  {
    "quizQuestions": [
      {
        "question": "Question 1",
        "options": ["Option A", "Option B", "Option C", "Option D"],
        "correctAnswer": "Option A"
      },
      {
        "question": "Question 2",
        "options": ["Option A", "Option B", "Option C", "Option D"],
        "correctAnswer": "Option C"
      },
      {
        "question": "Question 3",
        "options": ["Option A", "Option B", "Option C", "Option D"],
        "correctAnswer": "Option B"
      },
      {
        "question": "Question 4",
        "options": ["Option A", "Option B", "Option C", "Option D"],
        "correctAnswer": "Option D"
      },
      {
        "question": "Question 5",
        "options": ["Option A", "Option B", "Option C", "Option D"],
        "correctAnswer": "Option A"
      }
    ]
  }
  `,
});

const generateDailyQuizFlow = ai.defineFlow(
  {
    name: 'generateDailyQuizFlow',
    inputSchema: DailyQuizInputSchema,
    outputSchema: DailyQuizOutputSchema,
  },
  async input => {
    const {output} = await dailyQuizPrompt(input);
    return output!;
  }
);
