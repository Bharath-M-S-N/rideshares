'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

export default function HelpPage() {
  return (
    <div className="p-4 md:p-8">
      <Card>
        <CardHeader>
          <CardTitle>Help & FAQ</CardTitle>
          <CardDescription>
            Find answers to frequently asked questions.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1">
              <AccordionTrigger>How do I book a ride?</AccordionTrigger>
              <AccordionContent>
                To book a ride, go to the rides page and click on the 'Book a
                New Ride' button. You will be asked to enter your pickup and
                drop-off locations, and a desired time window.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger>How is the fare calculated?</AccordionTrigger>
              <AccordionContent>
                The fare is calculated based on the distance of the ride and is
                split among the passengers. The driver receives a 28% share of
                the total fare.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3">
              <AccordionTrigger>What are Credits?</AccordionTrigger>
              <AccordionContent>
                Credits are our way of rewarding you for choosing to
                carpool. You earn credits for every ride you complete, which
                contributes to a greener environment.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </CardContent>
      </Card>
    </div>
  );
}
