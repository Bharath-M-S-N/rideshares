
'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { useUser, useFirestore, useDoc, useMemoFirebase } from '@/firebase';
import { doc, updateDoc, collection, query, where, getDocs, limit } from 'firebase/firestore';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from '@/components/ui/skeleton';
import { useState } from 'react';
import type { Ride } from '@/lib/types';

export default function SettingsPage() {
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();
  const { toast } = useToast();
  const [isUpdating, setIsUpdating] = useState(false);

  const userProfileRef = useMemoFirebase(() => {
    if (!user) return null;
    return doc(firestore, 'userProfiles', user.uid);
  }, [firestore, user]);

  const {
    data: userProfile,
    isLoading: isProfileLoading,
    error,
  } = useDoc(userProfileRef);

  const handleRoleChange = async (isDriver: boolean) => {
    if (!userProfileRef || !user) return;
    setIsUpdating(true);
    const newRole = isDriver ? 'driver' : 'passenger';

    // If switching from driver to passenger, check for active rides
    if (userProfile?.role === 'driver' && newRole === 'passenger') {
      const ridesRef = collection(firestore, 'rides');
      const activeRidesQuery = query(
        ridesRef,
        where('driverId', '==', user.uid),
        where('rideStatus', 'in', ['Pooling', 'In Progress']),
        limit(1)
      );

      try {
        const activeRidesSnapshot = await getDocs(activeRidesQuery);
        if (!activeRidesSnapshot.empty) {
          toast({
            title: 'Role Change Blocked',
            description:
              'You cannot switch to a Rider role while you have active or pooling rides. Please complete or cancel your rides first.',
            variant: 'destructive',
          });
          setIsUpdating(false);
          return; // Block the role change
        }
      } catch (e) {
        console.error('Error checking for active rides:', e);
        toast({
          title: 'Error',
          description: 'Could not verify active rides. Please try again.',
          variant: 'destructive',
        });
        setIsUpdating(false);
        return;
      }
    }


    try {
      await updateDoc(userProfileRef, { role: newRole });
      toast({
        title: 'Role Updated!',
        description: `You are now a ${
          newRole === 'driver' ? 'Vehicle Owner' : 'Rider'
        }.`,
      });
    } catch (e) {
      console.error(e);
      toast({
        title: 'Error updating role',
        description: 'There was an error updating your role. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsUpdating(false);
    }
  };

  const isLoading = isUserLoading || isProfileLoading;

  return (
    <div className="p-4 md:p-8">
      <Card>
        <CardHeader>
          <CardTitle>Settings</CardTitle>
          <CardDescription>
            Manage your account and app preferences.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="space-y-4">
              <Skeleton className="h-8 w-48" />
              <div className="flex items-center space-x-4 rounded-md border p-4">
                <Skeleton className="h-6 w-24" />
                <Skeleton className="h-6 w-12" />
                <Skeleton className="h-6 w-24" />
              </div>
            </div>
          ) : error || !userProfile ? (
            <p>Could not load your settings. Please try again later.</p>
          ) : (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-medium">Account Role</h3>
                <div className="mt-2 flex items-center space-x-4 rounded-md border p-4">
                  <Label htmlFor="role-switch" className="text-muted-foreground">
                    Rider
                  </Label>
                  <Switch
                    id="role-switch"
                    checked={userProfile.role === 'driver'}
                    onCheckedChange={handleRoleChange}
                    disabled={isUpdating}
                    aria-label="Role switch"
                  />
                  <Label htmlFor="role-switch" className="font-medium">
                    Vehicle Owner
                  </Label>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">
                  Switch between being a Rider and a Vehicle Owner. As a Vehicle Owner, you can create and manage rides.
                </p>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
