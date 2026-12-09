import { Component, input } from "@angular/core";
import { ChatHistory } from "../../shared/interfaces/chat-history.interface";
import { SentBy } from "../../shared/enums/sent-by.enum";
import { CurrencyPipe, DatePipe } from "@angular/common";

@Component({
    selector: 'app-chat-talk-flow',
    templateUrl: './chat-talk-flow.html',
    imports: [CurrencyPipe, DatePipe]
})
export class ChatTalkFlowComponent {
    readonly isLoading = input.required<boolean>();
    readonly chatHistory = input.required<ChatHistory>();
    readonly eSentBy = SentBy;
}