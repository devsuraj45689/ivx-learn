"use client";

import { useActionState } from "react";
import { addLead, type LeadFormState } from "@/app/admin/actions";
import { Button, ButtonLink } from "@/components/ui/Button";
import { courses } from "@/data/courses";

const initial: LeadFormState = { error: null, fieldErrors: {} };

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1.5 text-sm text-[#c43131]" role="alert">
      {message}
    </p>
  );
}

export function AddLeadForm() {
  const [state, action, pending] = useActionState(addLead, initial);

  return (
    <form action={action} className="space-y-6" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="name" className="text-sm font-medium">
            Name
          </label>
          <input id="name" name="name" className="field" required />
          <FieldError message={state.fieldErrors.name} />
        </div>
        <div>
          <label htmlFor="email" className="text-sm font-medium">
            Email
          </label>
          <input id="email" name="email" type="email" className="field" />
          <FieldError message={state.fieldErrors.email} />
        </div>
        <div>
          <label htmlFor="whatsapp" className="text-sm font-medium">
            WhatsApp
          </label>
          <input id="whatsapp" name="whatsapp" type="tel" className="field" placeholder="91…" />
          <FieldError message={state.fieldErrors.whatsapp} />
        </div>
        <div>
          <label htmlFor="source" className="text-sm font-medium">
            How they came in
          </label>
          <select id="source" name="source" className="field" defaultValue="referral">
            <option value="referral">Referral</option>
            <option value="whatsapp">WhatsApp</option>
            <option value="website_apply">Apply form</option>
            <option value="admin">Added manually</option>
          </select>
          <FieldError message={state.fieldErrors.source} />
        </div>
        <div>
          <label htmlFor="referrer" className="text-sm font-medium">
            Referred by
          </label>
          <input id="referrer" name="referrer" className="field" placeholder="Name of the person who referred them" />
          <FieldError message={state.fieldErrors.referrer} />
        </div>
        <div>
          <label htmlFor="course" className="text-sm font-medium">
            Course
          </label>
          <select id="course" name="course" className="field" defaultValue="unsure">
            <option value="unsure">Not sure yet</option>
            {courses.map((course) => (
              <option key={course.slug} value={course.slug}>
                {course.shortName}
              </option>
            ))}
          </select>
          <FieldError message={state.fieldErrors.course} />
        </div>
        <div>
          <label htmlFor="preferredBatch" className="text-sm font-medium">
            Preferred batch
          </label>
          <select id="preferredBatch" name="preferredBatch" className="field" defaultValue="next">
            <option value="next">Next available</option>
            <option value="30">30-Day AI SaaS</option>
            <option value="90">90-Day AI Product Engineer</option>
          </select>
        </div>
        <div>
          <label htmlFor="experienceLevel" className="text-sm font-medium">
            Experience
          </label>
          <select id="experienceLevel" name="experienceLevel" className="field" defaultValue="">
            <option value="">Unknown</option>
            <option value="student">Student developer</option>
            <option value="react">Frontend developer</option>
            <option value="working">Working developer</option>
            <option value="other">Other</option>
          </select>
        </div>
        <div>
          <label htmlFor="currentRole" className="text-sm font-medium">
            Current role
          </label>
          <input id="currentRole" name="currentRole" className="field" />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="notes" className="text-sm font-medium">
            Notes
          </label>
          <textarea id="notes" name="notes" rows={4} className="field min-h-24" />
        </div>
      </div>

      {state.error ? (
        <p className="rounded-xl border border-[#c43131]/40 bg-[#c43131]/10 px-4 py-3 text-sm text-[#c43131]" role="alert">
          {state.error}
        </p>
      ) : null}

      <div className="flex flex-wrap gap-2">
        <Button type="submit" disabled={pending}>
          {pending ? "Saving…" : "Save lead"}
        </Button>
        <ButtonLink href="/admin/applications" variant="secondary">
          Cancel
        </ButtonLink>
      </div>
    </form>
  );
}
