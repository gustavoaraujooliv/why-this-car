import { CarTransmission, FuelType } from "../enums";

export interface CarData {
    id: number;
    model: string;
    year: string;
    motorCil: number;
    toHundred: number;
    topSpeed: number;
    avgPrice: number;
    weight: number;
    fuelEfficiency: number;
    transmission: CarTransmission;
    fuelType: FuelType;
    doors: number;
    seats: number;
}