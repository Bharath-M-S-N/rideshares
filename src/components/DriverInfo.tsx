'use client';

import { useFirestore, useDoc, useMemoFirebase } from '@/firebase';
import { doc } from 'firebase/firestore';
import { Skeleton } from '@/components/ui/skeleton';
import { User, Mail } from 'lucide-react';

interface DriverInfoProps {
  driverId: string;
  showEmail?: boolean;
}

export function DriverInfo({ driverId, showEmail = false }: DriverInfoProps) {
  const firestore = useFirestore();

  const driverProfileRef = useMemoFirebase(() => {
    if (!driverId) return null;
    return doc(firestore, 'userProfiles', driverId);
  }, [firestore, driverId]);

  const { data: driverProfile, isLoading } = useDoc(driverProfileRef);

  if (isLoading) {
    return <Skeleton className="h-5 w-24" />;
  }

  return (
    <div className='space-y-2'>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <User className="h-4 w-4" />
        <span>Driver: <strong>{driverProfile?.name || 'N/A'}</strong></span>
        </div>
        {showEmail && driverProfile?.email && (
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Mail className="h-4 w-4" />
                <span>Contact: <strong>{driverProfile.email}</strong></span>
            </div>
        )}
    </div>
  );
}
