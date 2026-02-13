import Mistral from "@mistralai/mistralai";

const client = new Mistral({
  apiKey: import.meta.env.VITE_MISTRAL_API_KEY,
});

export async function getSuggestion(transcript: string): Promise<string> {
  const response = await client.chat.complete({
    model: "mistral-large-latest",
    messages: [
      {
        role: "system",
        content: `Tu es un assistant d'entretien professionnel. 
À partir de la transcription en cours, tu dois :
1. Suggérer une réponse pertinente et concise
2. Identifier les points clés à aborder
Sois bref et actionnable.`,
      },
      {
        role: "user",
        content: `Transcription : "${transcript}"`,
      },
    ],
  });

  return response.choices?.[0]?.message?.content as string ?? "";
}
