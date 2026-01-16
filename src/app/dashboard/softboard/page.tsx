import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { ClipboardCheck } from 'lucide-react';

export default function SoftboardPage() {
  return (
    <div>
      <div className="mb-6">
        <h1 className="font-headline text-lg font-semibold md:text-2xl">
          Virtual Softboard
        </h1>
        <p className="mt-1 text-muted-foreground">
          Manage your assignments, deadlines, and reminders in one place.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ClipboardCheck className="size-5" /> Task Board
          </CardTitle>
          <CardDescription>
            A Kanban-style board for your academic tasks.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="mt-8 text-center font-semibold">
            Coming Soon: An interactive board to organize your academic life.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
