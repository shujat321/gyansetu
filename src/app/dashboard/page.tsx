import {
  ArrowUpRight,
  BarChart,
  BookOpen,
  CheckCircle,
  Users,
} from 'lucide-react';
import Link from 'next/link';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Dashboard() {
  const leaderboardImages = {
    user1: PlaceHolderImages.find(p => p.id === "leaderboard-1"),
    user2: PlaceHolderImages.find(p => p.id === "leaderboard-2"),
    user3: PlaceHolderImages.find(p => p.id === "leaderboard-3"),
  }

  return (
    <>
      <div className="flex items-center">
        <h1 className="font-headline text-lg font-semibold md:text-2xl">
          Dashboard
        </h1>
      </div>
      <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Current CGPA</CardTitle>
            <BarChart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">8.75</div>
            <p className="text-xs text-muted-foreground">
              Up from 8.62 last semester
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Attendance</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">82%</div>
            <p className="text-xs text-muted-foreground">
              Minimum required: 75%
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Pending Assignments
            </CardTitle>
            <BookOpen className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3</div>
            <p className="text-xs text-muted-foreground">1 overdue</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Quizzes Completed
            </CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12 / 15</div>
            <p className="text-xs text-muted-foreground">80% completion rate</p>
          </CardContent>
        </Card>
      </div>
      <div className="grid gap-4 md:gap-8 lg:grid-cols-2 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader className="flex flex-row items-center">
            <div className="grid gap-2">
              <CardTitle>Upcoming Deadlines</CardTitle>
              <CardDescription>
                Assignments and quizzes due soon.
              </CardDescription>
            </div>
            <Button asChild size="sm" className="ml-auto gap-1">
              <Link href="/dashboard/softboard">
                View All
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Task</TableHead>
                  <TableHead className="hidden xl:table-column">Type</TableHead>
                  <TableHead className="hidden xl:table-column">
                    Status
                  </TableHead>
                  <TableHead className="hidden md:table-cell">
                    Due Date
                  </TableHead>
                  <TableHead className="text-right">Course</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell>
                    <div className="font-medium">Data Structures Lab 5</div>
                    <div className="hidden text-sm text-muted-foreground md:inline">
                      Implementation of AVL Tree
                    </div>
                  </TableCell>
                  <TableCell className="hidden xl:table-column">
                    Assignment
                  </TableCell>
                  <TableCell className="hidden xl:table-column">
                    <Badge className="text-xs" variant="outline">
                      Pending
                    </Badge>
                  </TableCell>
                  <TableCell className="hidden md:table-cell">
                    2024-08-15
                  </TableCell>
                  <TableCell className="text-right">CS-201</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>
                    <div className="font-medium">OS Quiz 3</div>
                    <div className="hidden text-sm text-muted-foreground md:inline">
                      Process Synchronization
                    </div>
                  </TableCell>
                  <TableCell className="hidden xl:table-column">Quiz</TableCell>
                  <TableCell className="hidden xl:table-column">
                    <Badge className="text-xs" variant="destructive">
                      Overdue
                    </Badge>
                  </TableCell>
                  <TableCell className="hidden md:table-cell">
                    2024-07-30
                  </TableCell>
                  <TableCell className="text-right">CS-301</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>
                    <div className="font-medium">DBMS Project Phase 1</div>
                    <div className="hidden text-sm text-muted-foreground md:inline">
                      ER Diagram Submission
                    </div>
                  </TableCell>
                  <TableCell className="hidden xl:table-column">
                    Project
                  </TableCell>
                  <TableCell className="hidden xl:table-column">
                    <Badge className="text-xs" variant="outline">
                      Pending
                    </Badge>
                  </TableCell>
                  <TableCell className="hidden md:table-cell">
                    2024-08-20
                  </TableCell>
                  <TableCell className="text-right">CS-202</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Leaderboard</CardTitle>
            <CardDescription>Top performers this week.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-8">
            <div className="flex items-center gap-4">
              <Avatar className="hidden h-9 w-9 sm:flex">
                <AvatarImage src={leaderboardImages.user1?.imageUrl} alt="Avatar" />
                <AvatarFallback>RS</AvatarFallback>
              </Avatar>
              <div className="grid gap-1">
                <p className="text-sm font-medium leading-none">Rohan Sharma</p>
                <p className="text-sm text-muted-foreground">
                  rohan.sharma@example.com
                </p>
              </div>
              <div className="ml-auto font-medium">+1,999 Kudos</div>
            </div>
            <div className="flex items-center gap-4">
              <Avatar className="hidden h-9 w-9 sm:flex">
                <AvatarImage src={leaderboardImages.user2?.imageUrl} alt="Avatar" />
                <AvatarFallback>PS</AvatarFallback>
              </Avatar>
              <div className="grid gap-1">
                <p className="text-sm font-medium leading-none">Priya Singh</p>
                <p className="text-sm text-muted-foreground">
                  priya.singh@example.com
                </p>
              </div>
              <div className="ml-auto font-medium">+1,850 Kudos</div>
            </div>
            <div className="flex items-center gap-4">
              <Avatar className="hidden h-9 w-9 sm:flex">
                <AvatarImage src={leaderboardImages.user3?.imageUrl} alt="Avatar" />
                <AvatarFallback>AM</AvatarFallback>
              </Avatar>
              <div className="grid gap-1">
                <p className="text-sm font-medium leading-none">Anjali Mehta</p>
                <p className="text-sm text-muted-foreground">
                  anjali.mehta@example.com
                </p>
              </div>
              <div className="ml-auto font-medium">+1,520 Kudos</div>
            </div>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
