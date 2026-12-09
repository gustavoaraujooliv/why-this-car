import { SentBy } from "../enums";
import { CarData } from "./car-data.interface";

export interface ChatHistory {
    messages: ChatMessage[];
}

export type ChatMessage =
    | { sentBy: SentBy.USER; dateTime: string; content: string }
    | { sentBy: SentBy.CHAT; dateTime: string; content: ChatContentData };

export interface ChatContentData {
    cars: Array<CarData>;
    suggestion: string;
}
