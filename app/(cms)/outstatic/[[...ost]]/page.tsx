import "outstatic/outstatic.css";
import { Outstatic } from "outstatic";
import { OstClient } from "outstatic/client";
import { Suspense } from "react";

type PageProps = {
  params: Promise<{ ost?: string[] }>;
};

async function OutstaticLoader({ params }: PageProps) {
  const resolvedParams = await params;
  const ostData = await Outstatic();

  return (
    <OstClient ostData={ostData} params={{ ost: resolvedParams.ost ?? [] }} />
  );
}

export default function Page({ params }: PageProps) {
  return (
    <Suspense
      fallback={<div className="p-6 text-sm">Loading Outstatic...</div>}
    >
      <OutstaticLoader params={params} />
    </Suspense>
  );
}
