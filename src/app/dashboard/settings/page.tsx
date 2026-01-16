import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Settings } from 'lucide-react';

export default function SettingsPage() {
  return (
    <div>
      <div className="mb-6">
        <h1 className="font-headline text-lg font-semibold md:text-2xl">
          Settings
        </h1>
        <p className="mt-1 text-muted-foreground">
          Manage your account and preferences.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Settings className="size-5" /> Account Settings
          </CardTitle>
          <CardDescription>
            Update your personal information and settings.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="mt-8 text-center font-semibold">
            Coming Soon: Manage your account settings here.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
