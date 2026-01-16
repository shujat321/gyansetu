import { AttendanceChart } from '@/components/dashboard/attendance-chart';
import { CgpaChart } from '@/components/dashboard/cgpa-chart';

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
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <AttendanceChart />
        <CgpaChart />
      </div>
    </div>
  );
}
