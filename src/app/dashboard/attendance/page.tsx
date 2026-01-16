import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { BarChart, Target } from 'lucide-react';

export default function AttendancePage() {
  return (
    <div>
      <div className="mb-6">
        <h1 className="font-headline text-lg font-semibold md:text-2xl">
          Attendance &amp; CGPA
        </h1>
        <p className="mt-1 text-muted-foreground">
          Track your progress and set goals for success.
        </p>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart className="size-5" /> Attendance Tracker
            </CardTitle>
            <CardDescription>
              Your attendance status across all courses.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="mt-8 text-center font-semibold">
              Coming Soon: Interactive attendance charts.
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="size-5" /> CGPA Projection
            </CardTitle>
            <CardDescription>
              Project your future CGPA and set academic goals.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="mt-8 text-center font-semibold">
              Coming Soon: CGPA projection and goal setting tools.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
