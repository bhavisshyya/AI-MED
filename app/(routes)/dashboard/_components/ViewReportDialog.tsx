'use client'

import React from 'react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from '@/components/ui/button'
import moment from 'moment'
import { SessionDetail } from "../medical-agent/[sessionId]/page"

type Props = {
  record: SessionDetail
}

function Section({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <div className="mt-6">
      <h3 className="font-semibold text-blue-600 text-lg">{title}</h3>
      <hr className="border-blue-200 mt-2" />
      <div className="mt-3 text-sm leading-6 text-gray-800">
        {children}
      </div>
    </div>
  )
}

function ViewReportDialog({ record }: Props) {
  // Normalize report fields safely
  const report = (record?.report ?? {}) as Record<string, any>
  const chiefComplaint: string | undefined = report.chiefComplaint ?? report["chief_complaint"]
  const summary: string | undefined = report.summary
  const symptoms: string[] | string | undefined = report.symptoms
  const duration: string | undefined = report.duration
  const severity: string | undefined = report.severity
  const medication: string[] | string | undefined = report.medicationsMentioned
  const recommendations: string[] | string | undefined = report.recommendations


  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="link" size="sm">View Report</Button>
      </DialogTrigger>

      <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle asChild>
            <h2 className="text-center text-2xl">Medical AI Voice Agent Report</h2>
          </DialogTitle>

          <DialogDescription asChild>
            <div className="mt-6">
              {/* Session Info */}
              <Section title="Session Info">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-2">
                  <p>
                    <span className="font-semibold">Doctor:</span>{" "}
                    {record?.selectedDoctor?.specialist ?? "—"}
                  </p>
                  <p>
                    <span className="font-semibold">User:</span>{" "}
                    {"Anonymous"}
                  </p>
                  <p>
                    <span className="font-semibold">Consulted On:</span>{" "}
                    {record?.createdOn
                      ? moment(new Date(record?.createdOn)).fromNow()
                      : "—"}
                  </p>
                  <p>
                    <span className="font-semibold">Agent:</span>{" "}
                    {record?.selectedDoctor?.specialist
                      ? `${record.selectedDoctor.specialist} AI`
                      : "—"}
                  </p>
                </div>
              </Section>

              {/* Chief Complaint */}
              {(chiefComplaint || record?.notes) && (
                <Section title="Chief Complaint">
                  <p>{chiefComplaint ?? record?.notes}</p>
                </Section>
              )}

              {/* Summary */}
              {summary && (
                <Section title="Summary">
                  <p>{summary}</p>
                </Section>
              )}

              {/* Symptoms */}
              {symptoms && (
                <Section title="Symptoms">
                  {Array.isArray(symptoms) ? (
                    <ul className="list-disc pl-5 space-y-1">
                      {symptoms.map((s, i) => (
                        <li key={`${s}-${i}`}>{s}</li>
                      ))}
                    </ul>
                  ) : (
                    <p>{symptoms}</p>
                  )}
                </Section>
              )}

              {/* Duration & Severity */}
              {(duration || severity) && (
                <Section title="Duration & Severity">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-2">
                    <p>
                      <span className="font-semibold">Duration:</span>{" "}
                      {duration ?? "Not specified"}
                    </p>
                    <p>
                      <span className="font-semibold">Severity:</span>{" "}
                      {severity ?? "Not specified"}
                    </p>
                  </div>
                </Section>
              )}

              {medication && (
                <Section title="Medication">
                  {Array.isArray(medication) ? (
                    <ul className="list-disc pl-5 space-y-1">
                      {medication.map((r, i) => (
                        <li key={`${r}-${i}`}>{r}</li>
                      ))}
                    </ul>
                  ) : (
                    <p>{medication}</p>
                  )}
                </Section>
              )}


              {/* Recommendations / Next Steps */}
              {recommendations && (
                <Section title="Recommendations">
                  {Array.isArray(recommendations) ? (
                    <ul className="list-disc pl-5 space-y-1">
                      {recommendations.map((r, i) => (
                        <li key={`${r}-${i}`}>{r}</li>
                      ))}
                    </ul>
                  ) : (
                    <p>{recommendations}</p>
                  )}
                </Section>
              )}

              {/* Fallback if no report content */}
              {!chiefComplaint && !summary && !symptoms && !duration && !severity && !recommendations && (
                <div className="mt-6 text-sm text-muted-foreground">
                  No structured report found for this session.
                </div>
              )}
            </div>
          </DialogDescription>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  )
}

export default ViewReportDialog
