import { forward } from "@/lib/relay.mjs";

export const runtime = "nodejs";
export const maxDuration = 55;

export function POST(request: Request) {
  return forward(request, process.env);
}