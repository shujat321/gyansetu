'use client';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { FileText } from 'lucide-react';

const notes = [
  {
    subject: 'Introduction to Programming',
    summary:
      'Covers fundamental concepts of programming using Python. Topics include variables, data types, control structures, functions, and basic object-oriented programming.',
  },
  {
    subject: 'Data Structures',
    summary:
      'Introduces fundamental data structures like arrays, linked lists, stacks, queues, trees, and graphs. Algorithms for manipulating these structures are also covered.',
  },
  {
    subject: 'Discrete Mathematics',
    summary:
      'Explores mathematical structures that are discrete rather than continuous. Topics include logic, set theory, graph theory, and combinatorics, essential for computer science.',
  },
  {
    subject: 'Digital Logic Design',
    summary:
      'Focuses on the design and analysis of digital circuits. Covers Boolean algebra, logic gates, combinational and sequential circuits, and hardware description languages.',
  },
];

export function SampleNotes() {
  return (
    <Card className="mt-6">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <FileText className="size-5" />
          Sample First-Year CSE AI Notes
        </CardTitle>
        <CardDescription>
          Here are some AI-generated notes for common first-year Computer
          Science courses.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Accordion type="single" collapsible className="w-full">
          {notes.map((note, index) => (
            <AccordionItem value={`item-${index}`} key={index}>
              <AccordionTrigger>{note.subject}</AccordionTrigger>
              <AccordionContent>{note.summary}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </CardContent>
    </Card>
  );
}
