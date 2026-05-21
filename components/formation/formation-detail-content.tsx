"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { Tabs } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Formation } from "@/data/formations";

interface FormationDetailContentProps {
  formation: Formation;
}

export function FormationDetailContent({ formation }: FormationDetailContentProps) {
  const [tab, setTab] = useState("programme");

  const tabs = [
    { id: "programme", label: "Programme" },
    { id: "debouches", label: "Débouchés" },
    { id: "inscription", label: "Inscription" },
  ];

  return (
    <div className="space-y-6">
      <Tabs tabs={tabs} active={tab} onChange={setTab} />

      {tab === "programme" && (
        <Card className="rounded-2xl border-gray-200/80 shadow-sm">
          <CardHeader>
            <CardTitle>Ce que vous allez apprendre</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="grid gap-3 sm:grid-cols-2">
              {formation.learnings.map((item) => (
                <li key={item} className="flex items-start gap-2 rounded-xl bg-[#F9FAFB] p-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#16A34A]" />
                  <span className="text-sm">{item}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}

      {tab === "debouches" && (
        <Card className="rounded-2xl border-gray-200/80 shadow-sm">
          <CardHeader>
            <CardTitle>Débouchés professionnels</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {formation.careers.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 rounded-xl border border-gray-100 px-4 py-3"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F97316]/15 text-sm font-bold text-[#F97316]">
                    →
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}

      {tab === "inscription" && (
        <Card className="rounded-2xl border-gray-200/80 shadow-sm">
          <CardHeader>
            <CardTitle>Conditions d&apos;inscription</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {formation.conditions.map((item) => (
                <li key={item} className="flex items-start gap-2 text-[#6B7280]">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1E3A5F]" />
                  {item}
                </li>
              ))}
            </ul>
            {formation.level && (
              <p className="mt-4 rounded-xl bg-[#1E3A5F]/5 px-4 py-3 text-sm font-medium text-[#1E3A5F]">
                Niveau requis : {formation.level}
              </p>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
