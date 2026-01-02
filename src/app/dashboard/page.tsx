'use client';

import { useUser, useFirestore, useDoc, useMemoFirebase } from '@/firebase';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { doc } from 'firebase/firestore';

export default function DashboardPage() {
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();

  const userProfileRef = useMemoFirebase(() => {
    if (!user) return null;
    return doc(firestore, 'userProfiles', user.uid);
  }, [firestore, user]);

  const { data: userProfile, isLoading: isProfileLoading } = useDoc(userProfileRef);

  if (isUserLoading || isProfileLoading) {
    return <div>Loading...</div>;
  }

  if (!user) {
    return null; // or a message encouraging login/signup
  }

  return (
    <div className="p-4 md:p-8">
      <h1 className="mb-6 font-headline text-3xl font-bold tracking-tight">
        Welcome back, {userProfile?.name || user.email}!
      </h1>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>My Rides</CardTitle>
            <CardDescription>View your upcoming and past rides.</CardDescription>
          </CardHeader>
          <CardContent>
            <p>You have no upcoming rides.</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Credits</CardTitle>
            <CardDescription>Your contribution to a greener planet.</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-chart-2">{userProfile?.greenCredits || 0}</p>
            <p className="text-sm text-muted-foreground">Keep it up!</p>
          </CardContent>
        </Card>
        {userProfile?.role === 'driver' && (
          <Card>
            <CardHeader>
              <CardTitle>Driver Dashboard</CardTitle>
              <CardDescription>Manage your routes and earnings.</CardDescription>
            </CardHeader>
            <CardContent>
              <p>You are a driver.</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
