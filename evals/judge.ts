import Anthropic from '@anthropic-ai/sdk';
import type { ApiProvider, ProviderResponse } from 'promptfoo';

// The LLM-as-judge behind every llm-rubric assert (the grading provider in promptfooconfig.yaml).
// promptfoo fills rubricPrompt with one reply and one criterion and sends it here; the answer must
// contain {"reason", "pass", "score"} JSON. It's our own wrapper because promptfoo's built-in Anthropic
// provider only accepts ANTHROPIC_API_KEY, while CI signs in with a short-lived ANTHROPIC_AUTH_TOKEN
// (workload identity federation). new Anthropic() reads either, like the bot does.
const MODEL = 'claude-sonnet-5-5';

export default class Judge implements ApiProvider {
  id() {
    return `judge:${MODEL}`;
  }

  async callApi(prompt: string): Promise<ProviderResponse> {
    const client = new Anthropic();
    const msg = await client.messages.create({
      model: MODEL,
      max_tokens: 16000,
      messages: [{ role: 'user', content: prompt }],
    });
    // A cut-off or refused answer is not a verdict: report it instead of grading on it.
    if (msg.stop_reason !== 'end_turn') {
      return { error: `Judge stopped early: ${msg.stop_reason}` };
    }
    return {
      // The model also returns thinking blocks; only the text blocks hold the verdict.
      output: msg.content.map((b) => (b.type === 'text' ? b.text : '')).join(''),
      tokenUsage: {
        prompt: msg.usage.input_tokens,
        completion: msg.usage.output_tokens,
        total: msg.usage.input_tokens + msg.usage.output_tokens,
      },
    };
  }
}
