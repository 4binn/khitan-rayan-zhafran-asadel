import { NextResponse } from "next/server";
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";

const DATA_DIR = path.join(process.cwd(), "data");
const RSVP_FILE = path.join(DATA_DIR, "rsvps.json");

interface RSVP {
  name: string;
  attendance: string;
  guests: number;
  message: string;
  createdAt: string;
}

async function getRsvps(): Promise<RSVP[]> {
  try {
    if (!existsSync(RSVP_FILE)) return [];
    const raw = await readFile(RSVP_FILE, "utf-8");
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

async function saveRsvps(rsvps: RSVP[]) {
  if (!existsSync(DATA_DIR)) {
    await mkdir(DATA_DIR, { recursive: true });
  }
  await writeFile(RSVP_FILE, JSON.stringify(rsvps, null, 2), "utf-8");
}

export async function GET() {
  const rsvps = await getRsvps();
  return NextResponse.json(rsvps);
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, attendance, guests, message } = body;

    if (!name || !message) {
      return NextResponse.json(
        { error: "Nama dan ucapan wajib diisi" },
        { status: 400 }
      );
    }

    const rsvps = await getRsvps();

    const newRsvp: RSVP = {
      name: String(name).trim(),
      attendance: String(attendance || "hadir"),
      guests: Number(guests) || 1,
      message: String(message).trim(),
      createdAt: new Date().toISOString(),
    };

    rsvps.push(newRsvp);
    await saveRsvps(rsvps);

    return NextResponse.json(newRsvp, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Gagal menyimpan data" },
      { status: 500 }
    );
  }
}
