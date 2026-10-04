import { sourceLabels, statusLabels, type Application } from "@/lib/application-types";
import { LeadRowActions } from "@/components/admin/LeadRowActions";
import { getCourse } from "@/data/courses";

function sourceText(row: Application) {
  const label = sourceLabels[row.source] ?? row.source;
  if (row.source === "referral" && row.referrer) return `${label} · ${row.referrer}`;
  return label;
}

export function ApplicationsBoard({ rows }: { rows: Application[] }) {
  if (!rows.length) {
    return <p className="mt-8 text-muted">No applications yet.</p>;
  }

  return (
    <div className="mt-8 overflow-x-auto rounded-2xl border border-line bg-elevated">
      <table className="w-full min-w-[48rem] text-left text-sm">
        <thead className="border-b border-line bg-ink">
          <tr>
            <th className="px-4 py-3 font-semibold text-muted">Name</th>
            <th className="px-4 py-3 font-semibold text-muted">Phone</th>
            <th className="px-4 py-3 font-semibold text-muted">Course</th>
            <th className="px-4 py-3 font-semibold text-muted">Status</th>
            <th className="px-4 py-3 font-semibold text-muted">Source</th>
            <th className="px-4 py-3 font-semibold text-muted">Date</th>
            <th className="px-4 py-3 font-semibold text-muted"> </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id} className="border-b border-line last:border-0">
              <td className="px-4 py-3">
                <p className="font-medium">{row.name || "—"}</p>
                <p className="text-muted">{row.email || "—"}</p>
              </td>
              <td className="whitespace-nowrap px-4 py-3">{row.whatsapp || "—"}</td>
              <td className="px-4 py-3">{(getCourse(row.course)?.shortName ?? row.course) || "—"}</td>
              <td className="px-4 py-3">{statusLabels[row.status]}</td>
              <td className="px-4 py-3">{sourceText(row)}</td>
              <td className="whitespace-nowrap px-4 py-3 text-muted">
                {new Date(row.createdAt).toLocaleDateString("en-IN")}
              </td>
              <td className="px-4 py-3">
                <LeadRowActions row={row} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
