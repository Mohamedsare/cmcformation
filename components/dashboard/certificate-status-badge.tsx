import { cn } from "@/lib/utils";
import type { CertificateStatus } from "@/data/admin/mock-data";
import { CERTIFICATE_STATUS_LABELS } from "@/lib/certificate";

const styles: Record<CertificateStatus, string> = {
  eligible: "bg-blue-100 text-blue-800",
  pending_review: "bg-amber-100 text-amber-800",
  issued: "bg-emerald-100 text-emerald-800",
  revoked: "bg-red-100 text-red-800",
};

export function CertificateStatusBadge({ status }: { status: CertificateStatus }) {
  return (
    <span
      className={cn(
        "inline-flex rounded-full px-2.5 py-0.5 text-xs font-bold",
        styles[status]
      )}
    >
      {CERTIFICATE_STATUS_LABELS[status]}
    </span>
  );
}
