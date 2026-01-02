'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useFirestore, useUser, addDocumentNonBlocking } from '@/firebase';
import { collection } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';

const rideFormSchema = z.object({
  pickupLocation: z.string().min(1, 'Pickup location is required'),
  dropLocation: z.string().min(1, 'Drop-off location is required'),
  timeWindowStart: z.string().min(1, 'Start time is required'),
  timeWindowEnd: z.string().min(1, 'End time is required'),
  totalFare: z.coerce.number().min(1, 'Fare must be greater than 0'),
});

type RideFormValues = z.infer<typeof rideFormSchema>;

interface CreateRideDialogProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}

// Function to generate a random alphanumeric string of a given length
function generateAlphanumericCode(length: number) {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

export function CreateRideDialog({
  isOpen,
  onOpenChange,
}: CreateRideDialogProps) {
  const firestore = useFirestore();
  const { user } = useUser();
  const { toast } = useToast();

  const form = useForm<RideFormValues>({
    resolver: zodResolver(rideFormSchema),
    defaultValues: {
      pickupLocation: '',
      dropLocation: '',
      timeWindowStart: '',
      timeWindowEnd: '',
      totalFare: 0,
    },
  });

  const onSubmit = async (data: RideFormValues) => {
    if (!user) {
      toast({
        title: 'Error',
        description: 'You must be logged in to create a ride.',
        variant: 'destructive',
      });
      return;
    }

    const ridesCollection = collection(firestore, 'rides');
    
    // Convert time strings to full date-time strings for today
    const today = new Date().toISOString().split('T')[0];
    const timeWindowStartISO = new Date(`${today}T${data.timeWindowStart}`).toISOString();
    const timeWindowEndISO = new Date(`${today}T${data.timeWindowEnd}`).toISOString();

    const driverShare = data.totalFare * 0.28;
    const passengerShare = data.totalFare * 0.68;
    const platformFee = data.totalFare * 0.04;
    const securityCode = generateAlphanumericCode(6);

    // Use non-blocking add
    addDocumentNonBlocking(ridesCollection, {
      ...data,
      timeWindowStart: timeWindowStartISO,
      timeWindowEnd: timeWindowEndISO,
      driverId: user.uid,
      passengerIds: [],
      rideStatus: 'Pooling',
      driverShare,
      passengerShare,
      platformFee,
      securityCode,
    });

    toast({
      title: 'Ride Created',
      description: 'Your new ride has been listed.',
    });
    form.reset();
    onOpenChange(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Create a New Ride</DialogTitle>
          <DialogDescription>
            Enter the details for your ride. It will be available for others to join.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="pickupLocation"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Pickup Location</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Downtown Station" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="dropLocation"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Drop-off Location</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., North Mall" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="timeWindowStart"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Start Time</FormLabel>
                    <FormControl>
                      <Input type="time" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="timeWindowEnd"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>End Time</FormLabel>
                    <FormControl>
                      <Input type="time" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
             <FormField
                control={form.control}
                name="totalFare"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Total Fare (INR)</FormLabel>
                    <FormControl>
                      <Input type="number" placeholder="100" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            <DialogFooter>
              <Button type="button" variant="ghost" onClick={() => onOpenChange(false)}>Cancel</Button>
              <Button type="submit" disabled={form.formState.isSubmitting}>
                {form.formState.isSubmitting ? 'Creating...' : 'Create Ride'}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
