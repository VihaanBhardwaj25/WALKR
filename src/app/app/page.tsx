import { DemoShell } from "@/components/demo/DemoShell";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "WALKR demo — Book and track a walk",
};

export default async function DemoPage({ searchParams }: { searchParams: Promise<{ live?: string }> }) {
  const { live } = await searchParams;
  return <DemoShell initialLive={live === "1"} />;
}
