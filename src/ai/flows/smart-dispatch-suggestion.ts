
'use server';
/**
 * @fileOverview A Genkit flow for recommending the best Driver and Vehicle for a new order.
 *
 * - smartDispatchSuggestion - A function that analyzes fleet data to suggest optimal dispatch pairs.
 * - SmartDispatchInput - The input type for the smartDispatchSuggestion function.
 * - SmartDispatchOutput - The return type for the smartDispatchSuggestion function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const SmartDispatchInputSchema = z.object({
  pickupLocation: z.string().describe('The location where the cargo is picked up.'),
  dropLocation: z.string().describe('The delivery destination.'),
  cargoType: z.string().describe('The material or item being transported.'),
  weightTons: z.number().describe('Total weight of the cargo in metric tons.'),
  availableVehicles: z.array(z.object({
    id: z.string(),
    regNo: z.string(),
    type: z.string(),
    location: z.string(),
    status: z.string(),
    odometerKm: z.number(),
  })).describe('List of current active and idle vehicles.'),
  availableDrivers: z.array(z.object({
    id: z.string(),
    name: z.string(),
    rating: z.string(),
    status: z.string(),
  })).describe('List of current available drivers.'),
});
export type SmartDispatchInput = z.infer<typeof SmartDispatchInputSchema>;

const SmartDispatchOutputSchema = z.object({
  recommendedVehicleId: z.string().describe('ID of the suggested vehicle.'),
  recommendedDriverId: z.string().describe('ID of the suggested driver.'),
  reasoning: z.string().describe('AI logic explaining why this pair was chosen (e.g., location proximity, vehicle capacity, driver rating).'),
  estimatedEfficiencyScore: z.number().describe('A score from 0-100 indicating dispatch quality.'),
  riskAssessment: z.string().optional().describe('Any potential risks noted (e.g., high odometer, tight turnaround).'),
});
export type SmartDispatchOutput = z.infer<typeof SmartDispatchOutputSchema>;

const smartDispatchPrompt = ai.definePrompt({
  name: 'smartDispatchPrompt',
  input: { schema: SmartDispatchInputSchema },
  output: { schema: SmartDispatchOutputSchema },
  prompt: `You are an expert logistics dispatcher. Your goal is to optimize the supply chain by matching the best vehicle and driver for a specific delivery.

Route: {{{pickupLocation}}} to {{{dropLocation}}}
Cargo: {{{weightTons}}} tons of {{{cargoType}}}

Available Resources:
Drivers:
{{#each availableDrivers}}
- {{{name}}} (Rating: {{{rating}}}, Status: {{{status}}})
{{/each}}

Vehicles:
{{#each availableVehicles}}
- {{{regNo}}} (Type: {{{type}}}, Location: {{{location}}}, Status: {{{status}}}, Odo: {{{odometerKm}}}km)
{{/each}}

Criteria for Matching:
1. Vehicle Capacity: Ensure the vehicle type matches the weight and cargo requirements (e.g., Tipper for sand/gravel, Container for electronics).
2. Location Proximity: Prioritize vehicles and drivers closest to the pickup location ({{{pickupLocation}}}).
3. Performance: Use high-rated drivers for complex routes or high-value cargo.
4. Maintenance: Avoid using vehicles with extremely high odometer readings for long-haul routes if lower-usage options are available.

Return the optimal IDs and detailed reasoning for your choice.`,
});

export async function smartDispatchSuggestion(
  input: SmartDispatchInput
): Promise<SmartDispatchOutput> {
  return smartDispatchFlow(input);
}

const smartDispatchFlow = ai.defineFlow(
  {
    name: 'smartDispatchFlow',
    inputSchema: SmartDispatchInputSchema,
    outputSchema: SmartDispatchOutputSchema,
  },
  async (input) => {
    const { output } = await smartDispatchPrompt(input);
    if (!output) {
      throw new Error('Failed to generate dispatch suggestion.');
    }
    return output;
  }
);
