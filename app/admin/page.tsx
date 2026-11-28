"use client";

import { useState, useMemo, useCallback } from "react";
import {
  Users,
  Plus,
  Trash2,
  Copy,
  Check,
  Link,
  MessageSquare,
  Download,
  ClipboardList,
  ExternalLink,
} from "lucide-react";

interface Guest {
  id: string;
  name: string;
}

export default function AdminPage() {
  const [guests, setGuests] = useState<Guest[]>([]);
  const [newName, setNewName] = useState("");
  const [bulkInput, setBulkInput] = useState("");
  const [showBulk, setShowBulk] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [baseUrl, setBaseUrl] = useState("");
  const [copiedAll, setCopiedAll] = useState(false);

  // Detect base URL on mount
  useState(() => {
    if (typeof window !== "undefined") {
      setBaseUrl(window.location.origin);
    }
  });

  const addGuest = useCallback(() => {
    const name = newName.trim();
    if (!name) return;
    setGuests((prev) => [
      ...prev,
      { id: crypto.randomUUID(), name },
    ]);
    setNewName("");
  }, [newName]);

  const addBulkGuests = useCallback(() => {
    const names = bulkInput
      .split("\n")
      .map((n) => n.trim())
      .filter((n) => n.length > 0);

    if (names.length === 0) return;

    const newGuests = names.map((name) => ({
      id: crypto.randomUUID(),
      name,
    }));

    setGuests((prev) => [...prev, ...newGuests]);
    setBulkInput("");
    setShowBulk(false);
  }, [bulkInput]);

  const removeGuest = useCallback((id: string) => {
    setGuests((prev) => prev.filter((g) => g.id !== id));
  }, []);

  const getInvitationUrl = useCallback(
    (name: string) => {
      const url = baseUrl || "https://your-domain.com";
      return `${url}/?to=${encodeURIComponent(name)}`;
    },
    [baseUrl]
  );

  const getWhatsAppMessage = useCallback(
    (name: string) => {
      const url = getInvitationUrl(name);
      return `Assalamu'alaikum Wr. Wb.\n\nKepada Yth.\nBapak/Ibu/Saudara/i *${name}*\n\nDengan memohon rahmat dan ridho Allah SWT, kami bermaksud mengundang Bapak/Ibu/Saudara/i untuk menghadiri acara Walimatul Khitan putra kami:\n\n✨ *Rayan Zhafran Asadel* ✨\n\n📅 Sabtu, 05 Desember 2026\n\nUntuk info lengkap, silakan buka undangan digital kami:\n${url}\n\nMerupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir.\n\nWassalamu'alaikum Wr. Wb. 🙏`;
    },
    [getInvitationUrl]
  );

  const copyToClipboard = useCallback(
    (text: string, id: string) => {
      navigator.clipboard.writeText(text).then(() => {
        setCopiedId(id);
        setTimeout(() => setCopiedId(null), 2000);
      });
    },
    []
  );

  const copyAllLinks = useCallback(() => {
    const allLinks = guests
      .map((g) => `${g.name}: ${getInvitationUrl(g.name)}`)
      .join("\n");

    navigator.clipboard.writeText(allLinks).then(() => {
      setCopiedAll(true);
      setTimeout(() => setCopiedAll(false), 2000);
    });
  }, [guests, getInvitationUrl]);

  const exportCSV = useCallback(() => {
    const header = "Nama,Link Undangan,Link WhatsApp\n";
    const rows = guests
      .map((g) => {
        const url = getInvitationUrl(g.name);
        const waLink = `https://wa.me/?text=${encodeURIComponent(getWhatsAppMessage(g.name))}`;
        return `"${g.name}","${url}","${waLink}"`;
      })
      .join("\n");

    const blob = new Blob([header + rows], {
      type: "text/csv;charset=utf-8;",
    });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "daftar-tamu-undangan.csv";
    link.click();
    URL.revokeObjectURL(link.href);
  }, [guests, getInvitationUrl, getWhatsAppMessage]);

  return (
    <div className="min-h-screen bg-cream">
      {/* Header */}
      <header className="bg-primary text-accent-light py-6 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-3 mb-2">
            <Users className="w-6 h-6 text-accent" />
            <h1 className="font-serif text-2xl">Kelola Tamu Undangan</h1>
          </div>
          <p className="text-accent-light/60 text-sm">
            Tambahkan nama tamu, lalu salin link personal atau kirim via
            WhatsApp.
          </p>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-8">
        {/* Base URL config */}
        <div className="mb-6">
          <label className="text-primary/60 text-xs uppercase tracking-wider block mb-1.5">
            Base URL Website (opsional)
          </label>
          <input
            type="url"
            value={baseUrl}
            onChange={(e) => setBaseUrl(e.target.value)}
            placeholder="https://undangan-anda.vercel.app"
            className="w-full px-4 py-2.5 border border-accent/20 rounded-xl text-sm focus:outline-none focus:border-accent/50 transition-colors bg-white"
          />
        </div>

        {/* Add guest */}
        <div className="glass-card p-6 mb-6">
          <div className="flex gap-3 mb-4">
            <input
              type="text"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addGuest()}
              placeholder="Ketik nama tamu, lalu Enter..."
              className="flex-1 px-4 py-2.5 border border-accent/20 rounded-xl text-sm focus:outline-none focus:border-accent/50 transition-colors"
            />
            <button
              onClick={addGuest}
              className="flex items-center gap-2 px-5 py-2.5 bg-primary hover:bg-primary-light text-accent-light rounded-xl text-sm font-medium transition-all cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              Tambah
            </button>
          </div>

          {/* Bulk input toggle */}
          <button
            onClick={() => setShowBulk(!showBulk)}
            className="text-primary/50 hover:text-primary text-xs underline cursor-pointer"
          >
            {showBulk ? "Tutup" : "Tambah banyak sekaligus (bulk)"}
          </button>

          {showBulk && (
            <div className="mt-3">
              <textarea
                value={bulkInput}
                onChange={(e) => setBulkInput(e.target.value)}
                rows={8}
                placeholder={`Masukkan satu nama per baris:\nBapak Ahmad\nIbu Siti\nKeluarga Besar Fauzi\nPak RT 03\n...`}
                className="w-full px-4 py-3 border border-accent/20 rounded-xl text-sm focus:outline-none focus:border-accent/50 transition-colors resize-none font-mono"
              />
              <button
                onClick={addBulkGuests}
                className="mt-2 flex items-center gap-2 px-5 py-2.5 bg-accent hover:bg-accent-light text-primary-dark rounded-xl text-sm font-medium transition-all cursor-pointer"
              >
                <ClipboardList className="w-4 h-4" />
                Tambah Semua ({bulkInput.split("\n").filter((n) => n.trim()).length} nama)
              </button>
            </div>
          )}
        </div>

        {/* Guest count & actions */}
        {guests.length > 0 && (
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <p className="text-primary/60 text-sm">
              <strong className="text-primary">{guests.length}</strong> tamu
              undangan
            </p>
            <div className="flex gap-2">
              <button
                onClick={copyAllLinks}
                className="flex items-center gap-1.5 px-4 py-2 bg-primary/5 hover:bg-primary/10 rounded-lg text-primary text-xs font-medium transition-all cursor-pointer"
              >
                {copiedAll ? (
                  <Check className="w-3.5 h-3.5 text-green-600" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
                {copiedAll ? "Tersalin!" : "Salin Semua Link"}
              </button>
              <button
                onClick={exportCSV}
                className="flex items-center gap-1.5 px-4 py-2 bg-primary/5 hover:bg-primary/10 rounded-lg text-primary text-xs font-medium transition-all cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                Export CSV
              </button>
            </div>
          </div>
        )}

        {/* Guest list table */}
        {guests.length > 0 ? (
          <div className="glass-card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full admin-table text-sm">
                <thead>
                  <tr>
                    <th className="rounded-tl-2xl">No</th>
                    <th>Nama Tamu</th>
                    <th className="rounded-tr-2xl">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {guests.map((guest, index) => (
                    <tr key={guest.id}>
                      <td className="text-primary/40 w-12">{index + 1}</td>
                      <td className="font-medium text-primary">
                        {guest.name}
                      </td>
                      <td>
                        <div className="flex flex-wrap gap-1.5">
                          {/* Copy Link */}
                          <button
                            onClick={() =>
                              copyToClipboard(
                                getInvitationUrl(guest.name),
                                `link-${guest.id}`
                              )
                            }
                            className="flex items-center gap-1 px-2.5 py-1.5 bg-primary/5 hover:bg-primary/10 rounded-lg text-primary text-[11px] transition-all cursor-pointer"
                            title="Salin link undangan"
                          >
                            {copiedId === `link-${guest.id}` ? (
                              <Check className="w-3 h-3 text-green-600" />
                            ) : (
                              <Link className="w-3 h-3" />
                            )}
                            Link
                          </button>

                          {/* Copy WA Message */}
                          <button
                            onClick={() =>
                              copyToClipboard(
                                getWhatsAppMessage(guest.name),
                                `wa-${guest.id}`
                              )
                            }
                            className="flex items-center gap-1 px-2.5 py-1.5 bg-green-50 hover:bg-green-100 rounded-lg text-green-700 text-[11px] transition-all cursor-pointer"
                            title="Salin pesan WhatsApp"
                          >
                            {copiedId === `wa-${guest.id}` ? (
                              <Check className="w-3 h-3 text-green-600" />
                            ) : (
                              <MessageSquare className="w-3 h-3" />
                            )}
                            WA
                          </button>

                          {/* Open WA */}
                          <a
                            href={`https://wa.me/?text=${encodeURIComponent(
                              getWhatsAppMessage(guest.name)
                            )}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1 px-2.5 py-1.5 bg-green-600 hover:bg-green-700 rounded-lg text-white text-[11px] transition-all"
                            title="Kirim via WhatsApp"
                          >
                            <ExternalLink className="w-3 h-3" />
                            Kirim
                          </a>

                          {/* Delete */}
                          <button
                            onClick={() => removeGuest(guest.id)}
                            className="flex items-center gap-1 px-2.5 py-1.5 bg-red-50 hover:bg-red-100 rounded-lg text-red-500 text-[11px] transition-all cursor-pointer"
                            title="Hapus tamu"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="text-center py-16 text-primary/30">
            <Users className="w-16 h-16 mx-auto mb-4 opacity-30" />
            <p className="text-lg font-serif mb-2">Belum ada tamu</p>
            <p className="text-sm">
              Tambahkan nama tamu di atas untuk memulai.
            </p>
          </div>
        )}

        {/* Instructions */}
        <div className="mt-8 glass-card p-6">
          <h3 className="font-serif text-lg text-primary mb-3">
            📋 Cara Penggunaan
          </h3>
          <ol className="text-sm text-primary/70 space-y-2 list-decimal list-inside">
            <li>
              Tambahkan nama tamu satu-persatu atau gunakan fitur{" "}
              <strong>bulk</strong> untuk menambah banyak nama sekaligus.
            </li>
            <li>
              Setiap tamu akan mendapat <strong>link personal</strong> dengan
              namanya (contoh:{" "}
              <code className="bg-primary/5 px-1 py-0.5 rounded text-xs">
                /?to=Bapak+Ahmad
              </code>
              ).
            </li>
            <li>
              Klik tombol <strong>WA</strong> untuk menyalin pesan undangan yang
              siap dikirim via WhatsApp, atau klik <strong>Kirim</strong> untuk
              langsung membuka WhatsApp.
            </li>
            <li>
              Gunakan <strong>Export CSV</strong> untuk mengunduh seluruh daftar
              tamu beserta link-nya.
            </li>
          </ol>
        </div>
      </main>
    </div>
  );
}
