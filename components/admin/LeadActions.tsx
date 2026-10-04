import { setApplicationStatus } from "@/app/admin/actions";
import { applicationStatuses, statusLabels, type Application } from "@/lib/application-types";
import { Button } from "@/components/ui/Button";

export function LeadActions({ row }: { row: Application }) {
  return (
    <form action={setApplicationStatus} className="space-y-4 rounded-2xl border border-line bg-elevated p-5">
      <h2 className="text-lg font-semibold tracking-tight">Update</h2>
      <input type="hidden" name="id" value={row.id} />
      <div>
        <label htmlFor="status" className="text-sm font-medium">
          Status
        </label>
        <select id="status" name="status" defaultValue={row.status} className="field">
          {applicationStatuses.map((status) => (
            <option key={status} value={status}>
              {statusLabels[status]}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="notes" className="text-sm font-medium">
          Notes
        </label>
        <textarea id="notes" name="notes" defaultValue={row.notes} rows={4} className="field min-h-24" />
      </div>
      <Button type="submit" size="sm">
        Save
      </Button>
    </form>
  );
}
