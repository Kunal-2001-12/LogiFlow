'use server';
/**
 * @fileOverview A Genkit flow for predicting vehicle maintenance needs based on usage data.
 *
 * - predictiveMaintenanceAlerts - A function that predicts potential maintenance needs and generates alerts.
 * - PredictiveMaintenanceInput - The input type for the predictiveMaintenanceAlerts function.
 * - PredictiveMaintenanceOutput - The return type for the predictiveMaintenanceAlerts function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PredictiveMaintenanceInputSchema = z.object({
  vehicleId: z.string().describe('Unique identifier for the vehicle.'),
  currentMileage: z
    .number()
    .describe('Current mileage of the vehicle in kilometers or miles.'),
  lastMaintenanceMileage: z
    .number()
    .optional()
    .describe('Mileage at the last recorded maintenance.'),
  engineHours: z
    .number()
    .describe('Total engine operation hours of the vehicle.'),
  lastMaintenanceEngineHours: z
    .number()
    .optional()
    .describe('Engine hours at the last recorded maintenance.'),
  fuelEfficiency: z
    .number()
    .describe('Average fuel efficiency (e.g., miles per gallon or L/100km).'),
  fuelEfficiencyDeviation: z
    .number()
    .optional()
    .describe('Percentage deviation from normal fuel efficiency.'),
  lastMaintenanceDate: z
    .string()
    .optional()
    .describe('Date of the last maintenance in YYYY-MM-DD format.'),
  vehicleMake: z.string().describe('The make of the vehicle.'),
  vehicleModel: z.string().describe('The model of the vehicle.'),
  vehicleYear: z.number().describe('The manufacturing year of the vehicle.'),
});
export type PredictiveMaintenanceInput = z.infer<
  typeof PredictiveMaintenanceInputSchema
>;

const PredictiveMaintenanceOutputSchema = z.object({
  needsMaintenance: z
    .boolean()
    .describe('True if maintenance is recommended, false otherwise.'),
  predictedMaintenanceType: z
    .string()
    .describe(
      'A description of the recommended maintenance (e.g., "Oil Change", "Brake Inspection", "Tire Rotation", "Engine Diagnostic").'
    ),
  reasoning: z
    .string()
    .describe('Explanation for the maintenance prediction.'),
  urgency: z
    .enum(['low', 'medium', 'high', 'critical'])
    .describe('The urgency level of the recommended maintenance.'),
  recommendedAction: z
    .string()
    .describe('Specific action steps recommended for the maintenance.'),
});
export type PredictiveMaintenanceOutput = z.infer<
  typeof PredictiveMaintenanceOutputSchema
>;

export async function predictiveMaintenanceAlerts(
  input: PredictiveMaintenanceInput
): Promise<PredictiveMaintenanceOutput> {
  return predictiveMaintenanceFlow(input);
}

const predictiveMaintenancePrompt = ai.definePrompt({
  name: 'predictiveMaintenancePrompt',
  input: {schema: PredictiveMaintenanceInputSchema},
  output: {schema: PredictiveMaintenanceOutputSchema},
  prompt: `You are an expert vehicle maintenance technician specializing in predictive analysis for commercial fleets.
Your goal is to analyze vehicle usage data and predict potential maintenance needs to prevent downtime.

Analyze the following vehicle data for vehicle ID: {{{vehicleId}}}:

Vehicle: {{{vehicleYear}}} {{{vehicleMake}}} {{{vehicleModel}}}
Current Mileage: {{{currentMileage}}}
Engine Hours: {{{engineHours}}}
Fuel Efficiency: {{{fuelEfficiency}}}
{{#if lastMaintenanceMileage}}
Last Maintenance Mileage: {{{lastMaintenanceMileage}}}
{{/if}}
{{#if lastMaintenanceEngineHours}}
Last Maintenance Engine Hours: {{{lastMaintenanceEngineHours}}}
{{/if}}
{{#if fuelEfficiencyDeviation}}
Fuel Efficiency Deviation: {{{fuelEfficiencyDeviation}}}%
{{/if}}
{{#if lastMaintenanceDate}}
Last Maintenance Date: {{{lastMaintenanceDate}}}
{{/if}}

Consider industry standards for maintenance intervals (e.g., oil changes every 5,000-10,000 miles or 6 months, tire rotations every 5,000-7,500 miles, general inspections based on engine hours).
Pay close attention to any significant changes or deviations in fuel efficiency as an indicator of potential engine or system issues.

Based on this data, determine if the vehicle needs maintenance. If so, recommend the type of maintenance, explain your reasoning, assign an urgency level, and suggest specific action steps.

Use your expert judgment to identify patterns that might indicate upcoming failures or required service.
`,
});

const predictiveMaintenanceFlow = ai.defineFlow(
  {
    name: 'predictiveMaintenanceFlow',
    inputSchema: PredictiveMaintenanceInputSchema,
    outputSchema: PredictiveMaintenanceOutputSchema,
  },
  async input => {
    const {output} = await predictiveMaintenancePrompt(input);
    if (!output) {
      throw new Error('Failed to get maintenance prediction from AI.');
    }
    return output;
  }
);
