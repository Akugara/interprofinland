import { BookOpen, Download } from "lucide-react";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { Button } from "@/components/ui/Button";

export function HandbookCTA() {
  return (
    <section className="border-y border-gray-100 bg-primary/[0.03] py-10">
      <div className="container-page">
        <RevealOnScroll className="flex flex-col items-center gap-5 text-center sm:flex-row sm:text-left">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
            <BookOpen className="h-7 w-7" strokeWidth={1.75} />
          </div>
          <div className="flex-1">
            <h2 className="text-h3-lg font-semibold text-ink">
              Free: The Qualifications Recognition in Finland Handbook
            </h2>
            <p className="mt-1 text-body text-gray-600">
              Our step-by-step guide to getting your qualifications
              recognized in Finland — free for every international
              professional, no membership required.
            </p>
          </div>
          <Button
            href="/documents/qualifications-recognition-handbook.pdf"
            external
            size="lg"
            className="shrink-0"
          >
            <Download className="h-4 w-4" />
            Download Free
          </Button>
        </RevealOnScroll>
      </div>
    </section>
  );
}
