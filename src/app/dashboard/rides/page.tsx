'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  useFirestore,
  useCollection,
  useUser,
  useDoc,
  useMemoFirebase,
  updateDocumentNonBlocking,
} from '@/firebase';
import { collection, doc, arrayUnion, query, where, arrayRemove } from 'firebase/firestore';
import type { Ride } from '@/lib/types';
import { CreateRideDialog } from '@/components/CreateRideDialog';
import { useState, useMemo } from 'react';
import { Clock, MapPin, Users, IndianRupee, Play, CheckCircle, XCircle, User, Calendar, Search, Car } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Badge } from '@/components/ui/badge';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { DriverInfo } from '@/components/DriverInfo';
import { Separator } from '@/components/ui/separator';
import { Input } from '@/components/ui/input';

function PassengerInfo({ passengerId }: { passengerId: string }) {
  const firestore = useFirestore();
  const passengerRef = useMemoFirebase(() => doc(firestore, 'userProfiles', passengerId), [firestore, passengerId]);
  const { data: passenger, isLoading } = useDoc(passengerRef);

  if (isLoading) return <p>Loading passenger...</p>

  return (
    <div className="flex items-center justify-between p-2 rounded-md hover:bg-muted/50">
      <div className="flex items-center gap-3">
        <User className="h-4 w-4 text-muted-foreground" />
        <div className="flex flex-col">
          <span className="text-sm font-medium">{passenger?.name || 'N/A'}</span>
          <span className="text-xs text-muted-foreground">{passenger?.email || 'No contact'}</span>
        </div>
      </div>
      <div className="flex items-center gap-2 text-xs text-muted-foreground">
        <Calendar className="h-4 w-4" />
        <span>Age: {passenger?.age || '25'}</span>
      </div>
    </div>
  )
}


function RideCard({ ride, user, onBookRide, onUpdateRideStatus, onCancelRide, onLeaveRide }: { ride: Ride, user: any, onBookRide: (rideId: string) => void, onUpdateRideStatus: (rideId: string, status: string) => void, onCancelRide: (rideId: string) => void, onLeaveRide: (rideId: string) => void }) {
  
  const formatDate = (dateString: string | undefined) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };
  
  const isDriver = user?.uid === ride.driverId;
  const isPassenger = ride.passengerIds?.includes(user?.uid || '');
  const canBook = !isDriver && !isPassenger && (ride.passengerIds?.length || 0) < 4 && ride.rideStatus === 'Pooling';
  const canLeave = isPassenger && ride.rideStatus === 'Pooling';

  const getStatusBadgeVariant = (status: string | undefined) => {
    switch (status) {
      case 'In Progress':
        return 'default';
      case 'Completed':
        return 'secondary';
      case 'Canceled':
        return 'destructive';
      case 'Pooling':
      default:
        return 'outline';
    }
  }

  const formatCurrency = (amount: number | undefined) => {
    return (amount || 0).toFixed(2);
  }
  
  const driverShare = ride.driverShare ?? ride.totalFare * 0.28;
  const passengerShare = ride.passengerShare ?? ride.totalFare * 0.68;
  const platformFee = ride.platformFee ?? ride.totalFare * 0.04;

  return (
    <Card key={ride.id} className="flex flex-col">
      <CardHeader>
        <div className="flex items-start justify-between gap-2">
            <div className="flex-grow">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock className="h-4 w-4" />
                  <span>{formatDate(ride.timeWindowStart)} - {formatDate(ride.timeWindowEnd)}</span>
              </div>
              <CardTitle className="pt-2">{ride.pickupLocation} to {ride.dropLocation}</CardTitle>
            </div>
            <Badge variant={getStatusBadgeVariant(ride.rideStatus)} className="whitespace-nowrap flex items-center gap-1">
              {ride.rideStatus === 'In Progress' && <Play className="h-3 w-3" />}
              {ride.rideStatus === 'Completed' && <CheckCircle className="h-3 w-3" />}
              <span>{ride.rideStatus || 'Pooling'}</span>
            </Badge>
        </div>
      </CardHeader>
      <CardContent className="flex-grow space-y-4">
          <div className="flex items-center gap-2 text-sm">
              <MapPin className="h-4 w-4 text-secondary" />
              <span>From: <strong>{ride.pickupLocation}</strong></span>
          </div>
          <div className="flex items-center gap-2 text-sm">
              <MapPin className="h-4 w-4 text-secondary" />
              <span>To: <strong>{ride.dropLocation}</strong></span>
          </div>
           {ride.driverId && <DriverInfo driverId={ride.driverId} showEmail={isPassenger} />}
           {isPassenger && ride.securityCode && (
              <div className="flex items-center gap-2 rounded-lg border bg-muted p-3">
                  <span className="text-sm text-muted-foreground">Security Code:</span>
                  <strong className="font-mono text-base tracking-widest text-foreground">{ride.securityCode}</strong>
              </div>
          )}
          {isDriver && ride.securityCode && (
              <div className="flex items-center gap-2 rounded-lg border bg-muted p-3">
                  <span className="text-sm text-muted-foreground">Security Code:</span>
                  <strong className="font-mono text-base tracking-widest text-foreground">{ride.securityCode}</strong>
              </div>
          )}
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Users className="h-4 w-4" />
            <span>{ride.passengerIds?.length || 0} / 4 passengers</span>
          </div>

          {isDriver && ride.passengerIds && ride.passengerIds.length > 0 && (
            <div>
              <Separator className="my-4" />
              <h4 className="mb-2 text-sm font-medium text-muted-foreground">Booked Riders</h4>
              <div className="space-y-2">
                {ride.passengerIds.map(pid => <PassengerInfo key={pid} passengerId={pid} />)}
              </div>
            </div>
          )}
      </CardContent>
      <CardFooter className="flex flex-col items-stretch gap-4">
        <div className="flex items-center justify-between text-lg font-bold">
            <span className="text-chart-2"><IndianRupee className="inline h-5 w-5" />{formatCurrency(ride.totalFare)}</span>
            <span className="text-xs text-muted-foreground font-medium">Total Fare</span>
        </div>
        <Separator />
        <div className="space-y-2 text-sm">
            <div className="flex justify-between">
                <span className="flex items-center gap-2 text-muted-foreground"><User className="h-4 w-4"/> Owner's Cut (28%)</span>
                <span><IndianRupee className="inline h-4 w-4" />{formatCurrency(driverShare)}</span>
            </div>
             <div className="flex justify-between">
                <span className="flex items-center gap-2 text-muted-foreground"><Users className="h-4 w-4"/> Riders' Share (68%)</span>
                <span><IndianRupee className="inline h-4 w-4" />{formatCurrency(passengerShare)}</span>
            </div>
             <div className="flex justify-between">
                <span className="flex items-center gap-2 text-muted-foreground"><Car className="h-4 w-4"/> Platform Fee (4%)</span>
                <span><IndianRupee className="inline h-4 w-4" />{formatCurrency(platformFee)}</span>
            </div>
        </div>
        
        {isDriver && (
           <div className="mt-2 flex w-full flex-col gap-2 sm:flex-row">
            {ride.rideStatus === 'Pooling' && (
              <Button onClick={() => onUpdateRideStatus(ride.id, 'In Progress')} className="flex-1">
                <Play className="mr-2 h-4 w-4" /> Start Ride
              </Button>
            )}
            {ride.rideStatus === 'In Progress' && (
              <Button onClick={() => onUpdateRideStatus(ride.id, 'Completed')} className="flex-1">
                <CheckCircle className="mr-2 h-4 w-4" /> Complete Ride
              </Button>
            )}
            {(ride.rideStatus === 'Pooling' || ride.rideStatus === 'In Progress') && (
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button variant="destructive" className="flex-1">
                      <XCircle className="mr-2 h-4 w-4" /> Cancel Ride
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                      <AlertDialogDescription>
                        This action cannot be undone. This will permanently cancel the ride for you and all passengers.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Back</AlertDialogCancel>
                      <AlertDialogAction onClick={() => onCancelRide(ride.id)}>Confirm Cancellation</AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
            )}
          </div>
        )}

        {!isDriver && (
          <div className="mt-2">
            {canBook && <Button onClick={() => onBookRide(ride.id)} className="w-full">Book Ride</Button>}
            {isPassenger && <Button variant="secondary" disabled className="w-full">Booked</Button>}
            {canLeave && <Button variant="outline" onClick={() => onLeaveRide(ride.id)} className="w-full">Leave Ride</Button>}
          </div>
        )}

      </CardFooter>
    </Card>
  )
}

export default function RidesPage() {
  const firestore = useFirestore();
  const { user } = useUser();
  const { toast } = useToast();
  const [isCreateDialogOpen, setCreateDialogOpen] = useState(false);
  const [startPointQuery, setStartPointQuery] = useState('');
  const [endPointQuery, setEndPointQuery] = useState('');


  const userProfileRef = useMemoFirebase(
    () => (user ? doc(firestore, 'userProfiles', user.uid) : null),
    [firestore, user]
  );
  const { data: userProfile, isLoading: isLoadingProfile } = useDoc(userProfileRef);

  // Query for all available rides for passengers
  const availableRidesQuery = useMemoFirebase(
    () => query(collection(firestore, 'rides'), where('rideStatus', '==', 'Pooling')),
    [firestore]
  );
  const { data: availableRides, isLoading: isLoadingAvailable } = useCollection<Ride>(availableRidesQuery);
  
  const filteredAvailableRides = useMemo(() => {
    if (!availableRides) return [];
    return availableRides.filter(ride => {
      const startMatch = startPointQuery.trim() === '' || ride.pickupLocation.toLowerCase().includes(startPointQuery.toLowerCase());
      const endMatch = endPointQuery.trim() === '' || ride.dropLocation.toLowerCase().includes(endPointQuery.toLowerCase());
      return startMatch && endMatch;
    });
  }, [availableRides, startPointQuery, endPointQuery]);

  // Query for rides created by the current user (if they are a driver)
  const myRidesQuery = useMemoFirebase(
    () => userProfile?.role === 'driver' && user ? query(collection(firestore, 'rides'), where('driverId', '==', user.uid)) : null,
    [firestore, user, userProfile]
  );
  const { data: myRides, isLoading: isLoadingMyRides } = useCollection<Ride>(myRidesQuery);

  // Query for rides booked by the current user (if they are a passenger)
  const bookedRidesQuery = useMemoFirebase(
    () => userProfile?.role !== 'driver' && user ? query(collection(firestore, 'rides'), where('passengerIds', 'array-contains', user.uid)) : null,
    [firestore, user, userProfile]
  );
  const { data: bookedRides, isLoading: isLoadingBookedRides } = useCollection<Ride>(bookedRidesQuery);
  
  const handleBookRide = (rideId: string) => {
    if (!user) {
      toast({
        title: 'Authentication Error',
        description: 'You must be logged in to book a ride.',
        variant: 'destructive',
      });
      return;
    }
    const rideRef = doc(firestore, 'rides', rideId);
    updateDocumentNonBlocking(rideRef, {
      passengerIds: arrayUnion(user.uid),
    });
    toast({
      title: 'Ride Booked!',
      description: 'You have been added to the ride.',
    });
  };
  
  const handleLeaveRide = (rideId: string) => {
    if (!user) return;
    const rideRef = doc(firestore, 'rides', rideId);
    updateDocumentNonBlocking(rideRef, {
      passengerIds: arrayRemove(user.uid),
    });
    toast({
      title: 'Left Ride',
      description: 'You have been removed from the ride.',
    });
  };

  const handleUpdateRideStatus = (rideId: string, status: string) => {
    const rideRef = doc(firestore, 'rides', rideId);
    updateDocumentNonBlocking(rideRef, { rideStatus: status });
    toast({
      title: `Ride ${status}`,
      description: `The ride has been marked as ${status.toLowerCase()}.`,
    });
  };
  
  const handleCancelRide = (rideId: string) => {
    const rideRef = doc(firestore, 'rides', rideId);
    // Instead of deleting, we update the status to Canceled
    updateDocumentNonBlocking(rideRef, { rideStatus: 'Canceled' });
    toast({
      title: 'Ride Canceled',
      description: 'The ride has been canceled.',
    });
  };

  const isLoading = isLoadingProfile || isLoadingAvailable || isLoadingMyRides || isLoadingBookedRides;
  
  const renderRides = (rides: Ride[] | null, emptyMessage: string) => {
    if (isLoading) return <p>Loading rides...</p>;
    if (!rides || rides.length === 0) {
      return (
        <div className="flex h-48 items-center justify-center rounded-md border border-dashed">
          <p className="text-muted-foreground">{emptyMessage}</p>
        </div>
      );
    }
    return (
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {rides.map((ride) => (
          <RideCard 
            key={ride.id} 
            ride={ride} 
            user={user}
            onBookRide={handleBookRide} 
            onUpdateRideStatus={handleUpdateRideStatus}
            onCancelRide={handleCancelRide}
            onLeaveRide={handleLeaveRide}
          />
        ))}
      </div>
    );
  };


  return (
    <div className="p-4 md:p-8 space-y-8">
      {userProfile?.role === 'driver' && (
          <Card>
              <CardHeader className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                  <div className="flex-grow">
                      <CardTitle>My Created Rides</CardTitle>
                      <CardDescription>
                          Manage the rides you have created. You can start, complete, or cancel them here.
                      </CardDescription>
                  </div>
                  <Button onClick={() => setCreateDialogOpen(true)} className="w-full sm:w-auto">
                      Create New Ride
                  </Button>
              </CardHeader>
              <CardContent>
                {renderRides(myRides, "You have not created any rides yet.")}
              </CardContent>
          </Card>
      )}

      {userProfile?.role !== 'driver' && (
          <>
            <Card>
                <CardHeader>
                    <CardTitle>My Booked Rides</CardTitle>
                    <CardDescription>
                        Rides you have joined.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                  {renderRides(bookedRides, "You have not booked any rides yet.")}
                </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div>
                  <CardTitle>Available Rides</CardTitle>
                  <CardDescription>
                    Here is a list of rides available for pooling. Use the search below to filter by location.
                  </CardDescription>
                </div>
                 <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search starting point..."
                      value={startPointQuery}
                      onChange={(e) => setStartPointQuery(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search ending point..."
                      value={endPointQuery}
                      onChange={(e) => setEndPointQuery(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                {renderRides(filteredAvailableRides, "No rides available for this route.")}
              </CardContent>
            </Card>
          </>
      )}

      {userProfile?.role === 'driver' && (
        <CreateRideDialog
          isOpen={isCreateDialogOpen}
          onOpenChange={setCreateDialogOpen}
        />
      )}
    </div>
  );
}
