import { NextRequest } from "next/server";
import { z } from "zod";
import { checkRateLimit } from "@/lib/rate-limit";
import { generateConciergeReply } from "@/lib/concierge-engine";
import { LocaleCode } from "@/lib/i18n";

const chatSchema = z.object({
  messages: z
    .array(
      z.object({
        role: z.enum(["user", "assistant"]),
        content: z.string().min(1).max(2000),
      })
    )
    .min(1)
    .max(40),
  extracted: z.record(z.string(), z.string().optional()).optional().default({}),
  locale: z.enum(["en", "fr", "es", "hi", "ar"]).optional().default("en"),
});

export async function POST(req: NextRequest) {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "local";

  const limit = checkRateLimit(`chat:${ip}`);
  if (!limit.allowed) {
    return new Response(
      JSON.stringify({
        error: "You are sending messages a little quickly. Please pause a moment and try again.",
      }),
      { status: 429, headers: { "Content-Type": "application/json" } }
    );
  }

  let body: z.infer<typeof chatSchema>;
  try {
    const raw = await req.json();
    body = chatSchema.parse(raw);
  } catch {
    return new Response(JSON.stringify({ error: "Invalid chat request payload." }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }

  const result = await generateConciergeReply({
    messages: body.messages,
    extracted: body.extracted,
    preferredLocale: body.locale as LocaleCode,
  });

  // Stream word chunks over NDJSON for graceful concierge typing feel
  const encoder = new TextEncoder();
  const words = result.reply.split(/(\s+)/);

  const stream = new ReadableStream({
    async start(controller) {
      try {
        for (let i = 0; i < words.length; i += 2) {
          const token = words.slice(i, i + 2).join("");
          controller.enqueue(
            encoder.encode(JSON.stringify({ type: "delta", text: token }) + "\n")
          );
          await new Promise((r) => setTimeout(r, 18));
        }

        controller.enqueue(
          encoder.encode(
            JSON.stringify({
              type: "meta",
              extracted: result.extracted,
              quickReplies: result.quickReplies,
              mode: result.mode,
              language: result.language,
              readyToConfirm: result.readyToConfirm,
            }) + "\n"
          )
        );
        controller.close();
      } catch (err) {
        controller.error(err);
      }
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "application/x-ndjson; charset=utf-8",
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive",
    },
  });
}
