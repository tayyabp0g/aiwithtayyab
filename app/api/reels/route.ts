import { NextResponse } from "next/server";

const REELS_REFRESH_SECONDS = 15 * 60;
const SHORTS_PAGE_URL = "https://www.youtube.com/@LinusTechTips/shorts";
const MAX_REELS = 14;

type TechReel = {
  id: string;
  title: string;
  creator: string;
  category: string;
};

type JsonRecord = Record<string, unknown>;

export const revalidate = 900;

function isRecord(value: unknown): value is JsonRecord {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function getRecord(value: unknown): JsonRecord | undefined {
  return isRecord(value) ? value : undefined;
}

function getCategory(title: string) {
  if (/\b(ai|artificial intelligence|machine learning)\b/i.test(title)) return "AI · Tech";
  if (/\b(gpu|graphics|nvidia|amd)\b/i.test(title)) return "Graphics · Hardware";
  if (/\b(linux|windows|macos)\b/i.test(title)) return "Operating systems";
  if (/\b(laptop|notebook)\b/i.test(title)) return "Laptops";
  if (/\b(phone|samsung|iphone|fold)\b/i.test(title)) return "Mobile tech";
  if (/\b(usb|port|cable)\b/i.test(title)) return "PC hardware";
  if (/\b(pc|computer|desktop|build)\b/i.test(title)) return "PC builds";
  return "Tech · Short";
}

function collectShorts(value: unknown, result: TechReel[], seen: Set<string>) {
  if (Array.isArray(value)) {
    value.forEach((child) => collectShorts(child, result, seen));
    return;
  }
  if (!isRecord(value)) return;

  const lockup = getRecord(value.shortsLockupViewModel);
  if (lockup) {
    const onTap = getRecord(lockup.onTap);
    const command = getRecord(onTap?.innertubeCommand);
    const endpoint = getRecord(command?.reelWatchEndpoint);
    const overlay = getRecord(lockup.overlayMetadata);
    const primaryText = getRecord(overlay?.primaryText);
    const id = endpoint?.videoId;
    const title = primaryText?.content;

    if (
      typeof id === "string" &&
      /^[\w-]{11}$/.test(id) &&
      typeof title === "string" &&
      title.trim() &&
      !seen.has(id)
    ) {
      seen.add(id);
      result.push({
        id,
        title: title.trim(),
        creator: "Linus Tech Tips",
        category: getCategory(title),
      });
    }
  }

  Object.values(value).forEach((child) => collectShorts(child, result, seen));
}

function extractJsonObject(source: string, start: number) {
  let depth = 0;
  let inString = false;
  let escaped = false;

  for (let index = start; index < source.length; index += 1) {
    const character = source[index];

    if (inString) {
      if (escaped) {
        escaped = false;
      } else if (character === "\\") {
        escaped = true;
      } else if (character === '"') {
        inString = false;
      }
      continue;
    }

    if (character === '"') {
      inString = true;
    } else if (character === "{") {
      depth += 1;
    } else if (character === "}") {
      depth -= 1;
      if (depth === 0) return source.slice(start, index + 1);
    }
  }

  throw new Error("YouTube Shorts page contains incomplete feed data.");
}

export async function GET() {
  try {
    const response = await fetch(SHORTS_PAGE_URL, {
      headers: { "Accept-Language": "en-US,en;q=0.9" },
      next: { revalidate: REELS_REFRESH_SECONDS },
      signal: AbortSignal.timeout(10_000),
    });

    if (!response.ok) {
      throw new Error(`YouTube returned HTTP ${response.status}.`);
    }

    const html = await response.text();
    const assignment = /ytInitialData\s*=\s*/.exec(html);
    if (!assignment) {
      throw new Error("YouTube Shorts page did not include its feed data.");
    }

    const jsonStart = assignment.index + assignment[0].length;
    const objectStart = html.indexOf("{", jsonStart);
    if (objectStart === -1) {
      throw new Error("YouTube Shorts page included invalid feed data.");
    }

    const initialData: unknown = JSON.parse(extractJsonObject(html, objectStart));
    const reels: TechReel[] = [];
    collectShorts(initialData, reels, new Set());

    if (reels.length === 0) {
      throw new Error("No Shorts were found in the YouTube channel feed.");
    }

    return NextResponse.json(
      { data: reels.slice(0, MAX_REELS) },
      {
        headers: {
          "Cache-Control": `s-maxage=${REELS_REFRESH_SECONDS}, stale-while-revalidate=${REELS_REFRESH_SECONDS}`,
        },
      },
    );
  } catch (error) {
    console.error("Failed to refresh the YouTube Shorts feed:", error);
    return NextResponse.json(
      { error: "Unable to refresh the YouTube Shorts feed." },
      { status: 502 },
    );
  }
}
