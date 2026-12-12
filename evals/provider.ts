import type { ApiProvider, ProviderResponse } from 'promptfoo';
import { supportReply } from './app/supportReply';

// promptfoo calls this once per test case; the prompt is the rendered '{{question}}'.
// If supportReply throws (bad key, API down), promptfoo records the case as failed with the error message.
export default class SupportReplyProvider implements ApiProvider {
  id() {
    return 'northwind-support-reply';
  }

  async callApi(prompt: string): Promise<ProviderResponse> {
    return { output: await supportReply(prompt) };
  }
}
