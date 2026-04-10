import { NextResponse } from "next/server";
import { encryptCaptcha, generateCaptchaSVG } from "@/lib/captcha";
const ALLOWED_ORIGIN = "https://s3cloud.online";
export const GET = async (req) => {
  const origin = req.headers.get("origin") || req.headers.get("referer") || "";
  if (!origin.startsWith(ALLOWED_ORIGIN)) {
    return new NextResponse(
      JSON.stringify({ error: "Forbidden: Unauthorized domain" }),
      { status: 403, headers: { "Content-Type": "application/json" } }
    );
  }
  const svg = generateCaptchaSVG();
  const encryptedText = encryptCaptcha(svg.text);
  return NextResponse.json({ image: svg.svg, text: encryptedText });
};
