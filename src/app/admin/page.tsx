import type { Metadata } from 'next';
import Link from 'next/link';
import { ShieldAlert } from 'lucide-react';
import {
  Alert,
  AlertDescription,
  AlertTitle,
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui';

export const metadata: Metadata = {
  title: 'Admin Access · IELTS Path',
  description: 'Protected administration gateway for IELTS Path.',
};

export default function AdminPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-2xl items-center px-4 py-12">
      <Card className="w-full">
        <CardHeader>
          <CardTitle className="type-page-title">Administration Access</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Alert variant="warning">
            <ShieldAlert className="h-4 w-4" aria-hidden="true" />
            <AlertTitle>Server-side admin infrastructure pending</AlertTitle>
            <AlertDescription>
              Admin workspaces are not yet enabled. Authoritative admin verification and role
              assignment require trusted Firebase Admin SDK or protected Cloud Function claims
              in an upcoming backend stage.
            </AlertDescription>
          </Alert>
          <div className="flex flex-wrap gap-3">
            <Button asChild>
              <Link href="/profile">Back to profile</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/">Return home</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </main>
  );
}
