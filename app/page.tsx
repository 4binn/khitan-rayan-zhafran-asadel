import { Suspense } from "react";
import InvitationContent from "./components/InvitationContent";

export default function Page() {
  return (
    <Suspense>
      <InvitationContent />
    </Suspense>
  );
}
