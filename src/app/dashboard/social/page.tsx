import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Users } from 'lucide-react';

export default function SocialPage() {
  return (
    <div>
      <div className="mb-6">
        <h1 className="font-headline text-lg font-semibold md:text-2xl">
          Social Hub
        </h1>
        <p className="mt-1 text-muted-foreground">
          Connect with friends, give kudos, and see who&apos;s on top of the
          leaderboard.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="size-5" /> Community
          </CardTitle>
          <CardDescription>
            Leaderboards, friends, and collaborative features.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="mt-8 text-center font-semibold">
            Coming Soon: Connect and learn with your peers.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
