import { RouteGuard } from '@/components/auth/route-guard';

export default function ProtectedStudentLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <RouteGuard>{children}</RouteGuard>;
}
