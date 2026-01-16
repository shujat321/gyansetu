import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { LifeBuoy } from 'lucide-react';

export default function SupportPage() {
  return (
    <div>
      <div className="mb-6">
        <h1 className="font-headline text-lg font-semibold md:text-2xl">
          Support
        </h1>
        <p className="mt-1 text-muted-foreground">
          Get help and find answers to your questions.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <LifeBuoy className="size-5" /> Help Center
          </CardTitle>
          <CardDescription>
            Find solutions and get in touch with our support team.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="mt-8 text-center font-semibold">
            Coming Soon: A comprehensive help center and support contact options.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
