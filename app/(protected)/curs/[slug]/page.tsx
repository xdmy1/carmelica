import { notFound } from "next/navigation";
import { getLesson, neighbours } from "@/data/course";
import { LessonView } from "./_view";

export default async function LessonPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const lesson = getLesson(slug);
  if (!lesson) return notFound();
  const { prev, next } = neighbours(slug);
  return (
    <LessonView
      lesson={lesson}
      prev={prev ? { id: prev.id, title: `${prev.number} ${prev.title}` } : null}
      next={next ? { id: next.id, title: `${next.number} ${next.title}` } : null}
    />
  );
}
