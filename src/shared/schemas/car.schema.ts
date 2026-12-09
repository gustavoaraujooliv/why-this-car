import { z } from "zod";
import { CarTransmission, FuelType } from "../enums";

export const carSchema = z.object({
    id: z.number(),
    model: z.string(),
    year: z.string(),
    motorCil: z.number(),
    toHundred: z.number(),
    topSpeed: z.number(),
    avgPrice: z.number(),
    weight: z.number(),
    fuelEfficiency: z.number(),
    transmission: z.enum(CarTransmission),
    fuelType: z.enum(FuelType),
    doors: z.number(),
    seats: z.number(),
});

export const carAgentAnswerSchema = z.object({
    cars: z.array(carSchema),
    suggestion: z.string().describe("A suggestion of a car based on the cars list")
});

