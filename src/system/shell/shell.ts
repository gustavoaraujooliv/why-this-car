import { Component, inject, signal, WritableSignal } from '@angular/core';
import { PresentationComponent } from '../presentation/presentation';
import { ChatInputComponent } from '../../chat/chat-input/chat-input';
import { ChatContentData, ChatHistory } from '../../shared/interfaces/chat-history.interface';
import { ChatTalkFlowComponent } from '../../chat/chat-talk-flow/chat-talk-flow';
import { AIControl } from '../../AI/AI_control';
import { SentBy } from '../../shared/enums';

@Component({
  selector: 'app-shell',
  templateUrl: './shell.html',
  imports: [PresentationComponent, ChatInputComponent, ChatTalkFlowComponent],
})
export class ShellComponent {
  readonly chatHistory: WritableSignal<ChatHistory> = signal({
    messages: [{
      sentBy: SentBy.CHAT,
      dateTime: new Date().toISOString(),
      content: {
        cars: [],
        suggestion: "Hello, how can I help you today?",
      },
    }],
  });
  readonly isLoading: WritableSignal<boolean> = signal(false);
  private readonly aiControl = inject(AIControl);
  handleQuery(value: string): void {
    this.saveUserMessage(value);
    this.isLoading.set(true);
    this.aiControl.queryAiResponse(value).then((response) => {
      this.isLoading.set(false);
      this.saveChatMessage(response);
    });
  }

  private saveUserMessage(message: string): void {
    this.chatHistory.update((history) => ({
      messages: [
        ...history.messages,
        {
          sentBy: SentBy.USER,
          dateTime: new Date().toISOString(),
          content: message,
        },
      ],
    }));
  }

  private saveChatMessage(message: ChatContentData): void {
    this.chatHistory.update((history) => ({
      messages: [
        ...history.messages,
        {
          sentBy: SentBy.CHAT,
          dateTime: new Date().toISOString(),
          content: message,
        },
      ],
    }));
  }
}
