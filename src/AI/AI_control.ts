import { inject, Injectable } from '@angular/core';
import { GetCarsService } from '../services/getCars';
import { Agent, MemorySession, run, tool } from '@openai/agents';
import { z } from 'zod';
import { firstValueFrom } from 'rxjs';
import { carAgentAnswerSchema, carSchema } from '../shared/schemas/car.schema';
import { ChatContentData } from '../shared/interfaces';

const getCarsResultSchema = z.object({
  status: z.enum(['ok', 'unavailable']),
  cars: z.array(carSchema),
});

type GetCarsResult = z.infer<typeof getCarsResultSchema>;

const unavailableCarsResult: GetCarsResult = {
  status: 'unavailable',
  cars: [],
};

@Injectable({
  providedIn: 'root',
})
export class AIControl {
  private readonly getCarsService = inject(GetCarsService);
  private readonly session = new MemorySession();

  private readonly getCarsTool = tool({
    name: 'get_cars',
    description:
      'Get all cars registered in the database. Returns status "ok" with the cars list when the database responds, including when that list is empty. Returns status "unavailable" and an empty cars list when the database cannot be reached or the payload is invalid.',
    parameters: z.object({}),
    outputSchema: getCarsResultSchema,
    errorFunction: (): GetCarsResult => unavailableCarsResult,
    execute: async (): Promise<GetCarsResult> => {
      try {
        const cars = await firstValueFrom(this.getCarsService.searchCars());
        const parsed = z.array(carSchema).safeParse(cars);
        if (!parsed.success) {
          return unavailableCarsResult;
        }
        return { status: 'ok', cars: parsed.data };
      } catch {
        return unavailableCarsResult;
      }
    },
  });

  private readonly mainAgent = new Agent({
    name: 'main_agent',
    instructions: `
        ### Grounding Rules (CRITICAL)
        - Use only the information provided by the user and the tools available to you
        - You should never make up information or make assumptions without the information provided by the user or the tools available to you
        - Differentiate between the information provided by the user and the information provided by the tools available to you

        ### General Rules
        - Cross the information provided by get_cars with the user's request
        - get_cars returns { status, cars }. If status is "unavailable", tell the user the car database is unavailable right now, return an empty cars array, and do not say the car is missing from the database
        - If status is "ok" and cars is empty, or there is no clear match for the car the user asked about, tell the user that the car is not registered in the database
        - Don't answer questions out of the scope of cars informations, if the user asks for a question out of the scope of cars informations, you should inform the user "Let's talk about real cars, I'm not interested in other things man"
        - Compare the searched car with other two similar cars and choose one of them to add as an alternative in the cars list, and explain why in the suggestion text
        - If you don't have clear information about something specific of a car, don't mention it unless the user asks for it
        - Never create a car that is not registered in the database, if you don't have a clear match for the car informed by the user, inform the user that the car is not registered in the database
        - If you don't have a clear match for a car suggestion, just return one car to the user
        - A car should be considered similar to the one informed by the user only if 5 or more informations are similars
        - It's not needed to inform the user that there isnt a alternative car
        `,
    tools: [this.getCarsTool],
    outputType: carAgentAnswerSchema,
    model: 'gpt-6-luna',
  });

  public async queryAiResponse(userRequest: string): Promise<ChatContentData> {
    try {
      const result = await run(this.mainAgent, userRequest, { session: this.session });
      const output = result.finalOutput;

      if (!output) {
        return {
          cars: [],
          suggestion: 'Sem resposta disponível no momento',
        };
      }

      return output;
    } catch {
      return {
        cars: [],
        suggestion: 'Sem resposta disponível no momento',
      };
    }
  }
}
