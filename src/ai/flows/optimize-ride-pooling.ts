'use server';

/**
 * @fileOverview A ride pooling optimization AI agent.
 *
 * - optimizeRidePooling - A function that optimizes ride pooling.
 * - OptimizeRidePoolingInput - The input type for the optimizeRidePooling function.
 * - OptimizeRidePoolingOutput - The return type for the optimizeRidePooling function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const OptimizeRidePoolingInputSchema = z.object({
  pickupLocations: z
    .array(z.string())
    .describe('An array of pickup locations for the riders.'),
  dropoffLocations: z
    .array(z.string())
    .describe('An array of dropoff locations for the riders.'),
  timeWindows: z
    .array(z.string())
    .describe(
      'An array of time windows for the riders, example: 8:30-9:00 AM.'
    ),
});
export type OptimizeRidePoolingInput = z.infer<typeof OptimizeRidePoolingInputSchema>;

const OptimizeRidePoolingOutputSchema = z.object({
  ridePools: z
    .array(z.array(z.number()))
    .describe(
      'An array of ride pools, where each ride pool is an array of rider indices.'
    ),
});
export type OptimizeRidePoolingOutput = z.infer<typeof OptimizeRidePoolingOutputSchema>;

export async function optimizeRidePooling(
  input: OptimizeRidePoolingInput
): Promise<OptimizeRidePoolingOutput> {
  return optimizeRidePoolingFlow(input);
}

const getTrafficData = ai.defineTool(
  {
    name: 'getTrafficData',
    description:
      'Retrieves current traffic data between two locations at a given time.',
    inputSchema: z.object({
      origin: z.string().describe('The origin location.'),
      destination: z.string().describe('The destination location.'),
      time: z.string().describe('The time for which to retrieve traffic data.'),
    }),
    outputSchema: z.number().describe('The traffic density on a scale of 1-10.'),
  },
  async input => {
    // TODO: Implement the actual traffic data retrieval logic here.
    // For now, return a dummy value.
    return Math.floor(Math.random() * 10) + 1; // Returns a random number between 1 and 10
  }
);

const prompt = ai.definePrompt({
  name: 'optimizeRidePoolingPrompt',
  input: {schema: OptimizeRidePoolingInputSchema},
  output: {schema: OptimizeRidePoolingOutputSchema},
  tools: [getTrafficData],
  prompt: `You are a ride pooling optimizer. You are given a list of pickup locations, dropoff locations, and time windows for a set of riders. Your task is to group the riders into ride pools such that riders with similar routes and time windows are grouped together. Each ride pool should have between 2 and 4 passengers.

For each potential route, you can call the getTrafficData tool to get the current traffic density on a scale of 1-10.

Here is the information about the riders:

Pickup Locations: {{{pickupLocations}}}
Dropoff Locations: {{{dropoffLocations}}}
Time Windows: {{{timeWindows}}}

Return the ride pools as an array of arrays, where each inner array contains the indices of the riders in that pool.

Example:

Input:
Pickup Locations: ["A", "B", "C", "D"]
Dropoff Locations: ["X", "Y", "Z", "W"]
Time Windows: ["8:00-8:30", "8:15-8:45", "8:00-8:30", "8:15-8:45"]

Output:
{
  "ridePools": [[0, 2], [1, 3]]
}

In this example, riders 0 and 2 have similar pickup locations, dropoff locations and time windows, so they are grouped into a ride pool. Similarly, riders 1 and 3 are grouped into a ride pool.
`, 
});

const optimizeRidePoolingFlow = ai.defineFlow(
  {
    name: 'optimizeRidePoolingFlow',
    inputSchema: OptimizeRidePoolingInputSchema,
    outputSchema: OptimizeRidePoolingOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
