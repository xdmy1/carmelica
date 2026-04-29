import { notFound } from "next/navigation";
import { getTest } from "@/data/tests";
import { TestRunner } from "./_runner";

export default async function TakeTestPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const test = getTest(id);
  if (!test) return notFound();
  return <TestRunner test={test} />;
}
