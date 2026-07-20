"use client";

import { useState, useCallback, useRef } from "react";

export interface AiMessage {
  role: "user" | "assistant";
  content: string;
  id?: string;
}

export interface UseAiStreamOptions {
  type: "chat" | "marketing" | "content" | "blog" | "seo" | "quote" | "analyzer";
  systemPrompt?: string;
  model?: string;
  maxTokens?: number;
  onComplete?: (text: string) => void;
  onError?: (error: string) => void;
}

export function useAiStream(options: UseAiStreamOptions) {
  const [messages, setMessages] = useState<AiMessage[]>([]);
  const [streaming, setStreaming] = useState(false);
  const [streamingText, setStreamingText] = useState("");
  const [error, setError] = useState<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  const send = useCallback(
    async (userContent: string) => {
      if (streaming) return;

      const userMessage: AiMessage = { role: "user", content: userContent, id: crypto.randomUUID() };
      const newMessages = [...messages, userMessage];
      setMessages(newMessages);
      setStreamingText("");
      setError(null);
      setStreaming(true);

      abortRef.current = new AbortController();

      try {
        const res = await fetch("/api/ai/stream", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            type: options.type,
            messages: newMessages.map(({ role, content }) => ({ role, content })),
            model: options.model,
            maxTokens: options.maxTokens,
            systemPrompt: options.systemPrompt,
          }),
          signal: abortRef.current.signal,
        });

        if (!res.ok) {
          const err = await res.json().catch(() => ({ error: "Request failed" }));
          throw new Error(err.error ?? "AI request failed");
        }

        const reader = res.body?.getReader();
        if (!reader) throw new Error("No response stream");

        const decoder = new TextDecoder();
        let fullText = "";

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          const chunk = decoder.decode(value, { stream: true });
          for (const line of chunk.split("\n")) {
            if (!line.startsWith("data: ")) continue;
            try {
              const data = JSON.parse(line.slice(6));
              if (data.type === "text") {
                fullText += data.text;
                setStreamingText(fullText);
              }
              if (data.type === "error") {
                throw new Error(data.error);
              }
            } catch (parseErr) {
              if (parseErr instanceof SyntaxError) continue;
              throw parseErr;
            }
          }
        }

        const assistantMessage: AiMessage = {
          role: "assistant",
          content: fullText,
          id: crypto.randomUUID(),
        };

        setMessages((prev) => [...prev, assistantMessage]);
        setStreamingText("");
        options.onComplete?.(fullText);
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") return;
        const msg = err instanceof Error ? err.message : "Unknown error";
        setError(msg);
        options.onError?.(msg);
        // Remove the user message we already added if the request failed
        setMessages((prev) => prev.slice(0, -1));
        setStreamingText("");
      } finally {
        setStreaming(false);
        abortRef.current = null;
      }
    },
    [messages, streaming, options]
  );

  const stop = useCallback(() => {
    abortRef.current?.abort();
    setStreaming(false);
  }, []);

  const reset = useCallback(() => {
    stop();
    setMessages([]);
    setStreamingText("");
    setError(null);
  }, [stop]);

  const clearError = useCallback(() => setError(null), []);

  return { messages, streaming, streamingText, error, send, stop, reset, clearError, setMessages };
}
