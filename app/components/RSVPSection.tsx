"use client";

import { useState, useEffect, useCallback } from "react";
import AnimatedSection from "./AnimatedSection";
import { SectionIconDivider, CornerDamask } from "./Ornament";
import {
  Check,
  CheckCircle,
  UserCheck,
  UserX,
  MessageCircle,
  Loader2,
} from "lucide-react";

interface Wish {
  name: string;
  attendance: string;
  guests: number;
  message: string;
  createdAt: string;
}

export default function RSVPSection({ guestName }: { guestName: string }) {
  const [name, setName] = useState(guestName);
  const [attendance, setAttendance] = useState<"hadir" | "tidak_hadir">(
    "hadir"
  );
  const [guests, setGuests] = useState(1);
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [wishes, setWishes] = useState<Wish[]>([]);

  const fetchWishes = useCallback(async () => {
    try {
      const res = await fetch("/api/rsvp");
      if (res.ok) {
        const data = await res.json();
        setWishes(data);
      }
    } catch {
      // silently fail
    }
  }, []);

  useEffect(() => {
    fetchWishes();
  }, [fetchWishes]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;

    setIsSubmitting(true);
    try {
      const res = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          attendance,
          guests,
          message: message.trim(),
        }),
      });

      if (res.ok) {
        setIsSubmitted(true);
        setMessage("");
        fetchWishes();
      } else {
        const errData = await res.json().catch(() => null);
        alert(errData?.error || "Gagal mengirim ucapan. Periksa koneksi atau izin database.");
      }
    } catch (err: unknown) {
      alert("Terjadi kesalahan jaringan: " + (err instanceof Error ? err.message : String(err)));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="relative py-16 md:py-20 px-6 bg-parchment overflow-hidden">
      <CornerDamask position="top-left" />
      <CornerDamask position="top-right" />
      <CornerDamask position="bottom-left" />
      <CornerDamask position="bottom-right" />

      <div className="relative z-10 max-w-lg mx-auto text-center">
        <AnimatedSection animation="fade-up">
          <SectionIconDivider icon="mail" className="mb-3" />
          <h2 className="font-script text-3xl md:text-4xl text-primary mb-2">
            Konfirmasi Kehadiran
          </h2>
          <p className="text-primary/70 text-xs mb-8">
            Mohon konfirmasi kehadiran Anda melalui formulir di bawah ini
          </p>
        </AnimatedSection>

        {/* Form */}
        <AnimatedSection animation="fade-up" delay={150}>
          {isSubmitted ? (
            <div className="glass-card p-8 mb-8">
              <CheckCircle className="w-12 h-12 text-primary mx-auto mb-3" />
              <p className="text-primary text-lg font-serif mb-1">
                Terima Kasih!
              </p>
              <p className="text-primary/65 text-sm">
                Konfirmasi dan ucapan Anda telah kami terima.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 mb-10 text-left">
              <div>
                <label className="text-primary/75 text-xs uppercase tracking-wider block mb-1.5">
                  Nama
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-2.5 bg-white/80 border border-accent/40 rounded-xl text-primary text-sm placeholder:text-primary/35 focus:outline-none focus:border-primary/60 transition-colors"
                  placeholder="Nama lengkap"
                  required
                />
              </div>

              <div>
                <label className="text-primary/75 text-xs uppercase tracking-wider block mb-1.5">
                  Kehadiran
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setAttendance("hadir")}
                    className={`flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border text-sm transition-all cursor-pointer ${
                      attendance === "hadir"
                        ? "bg-primary text-accent-light border-primary shadow-sm"
                        : "bg-white/70 border-accent/35 text-primary/70 hover:border-primary/45"
                    }`}
                  >
                    <UserCheck className="w-4 h-4" />
                    Hadir
                  </button>
                  <button
                    type="button"
                    onClick={() => setAttendance("tidak_hadir")}
                    className={`flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border text-sm transition-all cursor-pointer ${
                      attendance === "tidak_hadir"
                        ? "bg-red-800/15 border-red-700/50 text-red-900 font-medium"
                        : "bg-white/70 border-accent/35 text-primary/70 hover:border-primary/45"
                    }`}
                  >
                    <UserX className="w-4 h-4" />
                    Tidak Hadir
                  </button>
                </div>
              </div>

              {attendance === "hadir" && (
                <div>
                  <label className="text-primary/75 text-xs uppercase tracking-wider block mb-1.5">
                    Jumlah Tamu
                  </label>
                  <select
                    value={guests}
                    onChange={(e) => setGuests(Number(e.target.value))}
                    className="w-full px-4 py-2.5 bg-white/80 border border-accent/40 rounded-xl text-primary text-sm focus:outline-none focus:border-primary/60 transition-colors"
                  >
                    {[1, 2, 3, 4, 5].map((n) => (
                      <option key={n} value={n} className="bg-cream text-primary">
                        {n} Orang
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div>
                <label className="text-primary/75 text-xs uppercase tracking-wider block mb-1.5">
                  Ucapan &amp; Doa
                </label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={3}
                  className="w-full px-4 py-2.5 bg-white/80 border border-accent/40 rounded-xl text-primary text-sm placeholder:text-primary/35 focus:outline-none focus:border-primary/60 transition-colors resize-none"
                  placeholder="Tulis ucapan dan doa untuk si kecil..."
                  required
                />
              </div>

              <div className="pt-2 text-center">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center justify-center gap-2 px-10 py-3 bg-primary hover:bg-primary-light text-accent-light font-medium rounded-full border border-accent/45 transition-all duration-300 hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer shadow-md"
                >
                  {isSubmitting ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Check className="w-4 h-4" />
                  )}
                  <span className="text-sm">
                    {isSubmitting ? "Mengirim..." : "Kirim Ucapan"}
                  </span>
                </button>
              </div>
            </form>
          )}
        </AnimatedSection>

        {/* Wishes list */}
        {wishes.length > 0 && (
          <AnimatedSection animation="fade-up" delay={300}>
            <div className="text-left">
              <div className="flex items-center gap-2 mb-3">
                <MessageCircle className="w-4 h-4 text-primary" />
                <p className="text-primary/75 text-sm font-medium">
                  {wishes.length} Ucapan &amp; Doa
                </p>
              </div>

              <div className="wishes-scroll space-y-3 pr-2">
                {wishes
                  .slice()
                  .reverse()
                  .map((wish, i) => (
                    <div key={i} className="glass-card p-4">
                      <div className="flex items-center gap-2 mb-1.5">
                        <div className="w-7 h-7 rounded-full bg-primary text-accent-light flex items-center justify-center">
                          <span className="text-xs font-medium">
                            {wish.name.charAt(0).toUpperCase()}
                          </span>
                        </div>
                        <div>
                          <p className="text-primary text-sm font-medium">
                            {wish.name}
                          </p>
                          <p className="text-primary/50 text-[10px]">
                            {wish.attendance === "hadir"
                              ? "✓ Hadir"
                              : "✗ Tidak Hadir"}
                          </p>
                        </div>
                      </div>
                      <p className="text-primary/80 text-xs md:text-sm leading-relaxed">
                        {wish.message}
                      </p>
                    </div>
                  ))}
              </div>
            </div>
          </AnimatedSection>
        )}
      </div>
    </section>
  );
}
