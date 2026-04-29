import { notFound } from "next/navigation";
import { getTest } from "@/data/tests";
import { ResultsView } from "./_view";

export default async function ResultsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const test = getTest(id);
  if (!test) return notFound();
  return <ResultsView test={test} />;
}
