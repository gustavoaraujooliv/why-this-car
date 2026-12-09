import { setDefaultOpenAIClient, setTracingDisabled } from '@openai/agents';
import { bootstrapApplication } from '@angular/platform-browser';
import OpenAI from 'openai';
import { appConfig } from './app/app.config';
import { App } from './app/app';
import { environment } from './environments/environment';

setTracingDisabled(true);

if (!environment.openAiApiKey) {
  console.error('OPENAI_API_KEY ausente. Coloque a chave no .env e rode npm start de novo.');
} else {
  setDefaultOpenAIClient(
    new OpenAI({
      apiKey: environment.openAiApiKey,
      dangerouslyAllowBrowser: true,
    }),
  );
}

bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));
