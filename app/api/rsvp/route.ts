import { NextResponse } from "next/server";
import { supabase } from "@/app/lib/supabase";
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";

const DATA_DIR = path.join(process.cwd(), "data");
const RSVP_FILE = path.join(DATA_DIR, "rsvps.json");

interface RSVP {
  id?: number | string;
  name: string;
  attendance: string;
  guests: number;
  message: string;
  createdAt?: string;
  created_at?: string;
}

// Fallback jika env supabase belum diisi (untuk local testing)
async function getLocalRsvps(): Promise<RSVP[]> {
  try {
    if (!existsSync(RSVP_FILE)) return [];
    const raw = await readFile(RSVP_FILE, "utf-8");
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

async function saveLocalRsvps(rsvps: RSVP[]) {
  if (!existsSync(DATA_DIR)) {
    await mkdir(DATA_DIR, { recursive: true });
  }
  await writeFile(RSVP_FILE, JSON.stringify(rsvps, null, 2), "utf-8");
}

export async function GET() {
  try {
    if (supabase) {
      const { data, error } = await supabase
        .from("rsvps")
        .select("*")
        .order("created_at", { ascending: false });

      if (!error && data) {
        // Map kolom created_at ke createdAt agar konsisten di frontend
        const mapped = data.map((item) => ({
          ...item,
          createdAt: item.created_at,
        }));
        return NextResponse.json(mapped);
      }
    }

    // Fallback ke file lokal jika Supabase belum aktif
    const local = await getLocalRsvps();
    return NextResponse.json(local);
  } catch {
    return NextResponse.json([]);
  }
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

    const payload = {
      name: String(name).trim(),
      attendance: String(attendance || "hadir"),
      guests: Number(guests) || 1,
      message: String(message).trim(),
    };

    if (supabase) {
      const { data, error } = await supabase
        .from("rsvps")
        .insert([payload])
        .select()
        .single();

      if (error) {
        console.error("Supabase insert error:", error);
        return NextResponse.json(
          { error: error.message },
          { status: 500 }
        );
      }

      return NextResponse.json(
        { ...data, createdAt: data.created_at },
        { status: 201 }
      );
    }

    // Fallback simpan ke lokal jika tanpa Supabase
    const rsvps = await getLocalRsvps();
    const newRsvp = {
      ...payload,
      createdAt: new Date().toISOString(),
    };
    rsvps.push(newRsvp);
    await saveLocalRsvps(rsvps);

    return NextResponse.json(newRsvp, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Gagal menyimpan data" },
      { status: 500 }
    );
  }
}
