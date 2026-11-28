"use client";

import { useSearchParams } from "next/navigation";
import InvitationApp from "./InvitationApp";

export default function InvitationContent() {
  const searchParams = useSearchParams();
  const toParam = searchParams.get("to");
  const guestName =
    toParam && toParam.trim() ? decodeURIComponent(toParam.trim()) : "Tamu Undangan";

  return <InvitationApp guestName={guestName} />;
}
