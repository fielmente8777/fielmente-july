import { NextResponse } from "next/server";
import { ISO2_TO_NAME } from "@/lib/countryIso";
import { countries } from "@/utils/countryCode";

/**
 * The visitor's country and phone code, e.g. { name: "DEU", code: "+49" }, so forms can preselect it.
 * Vercel works the country out from the connection and sends it in this header; nothing is stored.
 * Both are null when it is unknown (for example on localhost), and forms keep their own default.
 */
export function GET(request: Request) {
  const name = ISO2_TO_NAME[(request.headers.get("x-vercel-ip-country") || "").toUpperCase()];
  const country = countries.find((c) => c.name === name);
  return NextResponse.json(
    { name: country?.name ?? null, code: country?.code ?? null },
    { headers: { "Cache-Control": "private, no-store" } }
  );
}
