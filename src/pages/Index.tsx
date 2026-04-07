import { Link } from "react-router-dom";
import { BookOpen, GraduationCap, Sparkles, ArrowRight, Library } from "lucide-react";
import { useTextLibrary } from "@/lib/text-store";
import LibraryCard from "@/components/LibraryCard";

export default function Index() {
  const { texts } = useTextLibrary();

  return (
    <div className="min-h-screen pb-24 md:pt-16">
      {/* Hero */}
      <section className="relative overflow-hidden px-4 pt-16 pb-12 md:pt-24 md:pb-20">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-xs font-medium text-primary">
            <Sparkles className="h-3.5 w-3.5" />
            Learn through immersive reading
          </div>
          <h1 className="font-reading text-4xl font-bold leading-tight text-foreground md:text-5xl">
            Read naturally.{" "}
            <span className="text-primary">Learn effortlessly.</span>
          </h1>
          <p className="mx-auto mt-4 max-w-lg text-base text-muted-foreground">
            Tap any word for instant translations. Build vocabulary as you read
            real books and articles in your target language.
          </p>

          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <Link
              to="/library"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-card transition-all hover:opacity-90"
            >
              <Library className="h-4 w-4" />
              Start Reading
            </Link>
            <Link
              to="/vocabulary"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm font-medium text-foreground shadow-card transition-all hover:bg-muted"
            >
              <GraduationCap className="h-4 w-4" />
              My Vocabulary
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-4xl px-4 py-8">
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            {
              icon: BookOpen,
              title: "Tap to Translate",
              desc: "Tap any word for instant meaning, pronunciation, and context.",
            },
            {
              icon: GraduationCap,
              title: "Smart Vocabulary",
              desc: "Words you interact with are tracked and organized automatically.",
            },
            {
              icon: Sparkles,
              title: "Adaptive Learning",
              desc: "Known words fade away so you can focus on what's new.",
            },
          ].map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="rounded-xl border border-border bg-card p-5 shadow-card"
            >
              <div className="mb-3 inline-flex rounded-lg bg-primary/10 p-2.5">
                <Icon className="h-5 w-5 text-primary" />
              </div>
              <h3 className="text-sm font-semibold text-foreground">{title}</h3>
              <p className="mt-1 text-xs text-muted-foreground leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Recent texts */}
      <section className="mx-auto max-w-4xl px-4 py-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-reading text-lg font-semibold text-foreground">
            Sample Library
          </h2>
          <Link
            to="/library"
            className="flex items-center gap-1 text-xs font-medium text-primary hover:underline"
          >
            View all <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {texts.slice(0, 6).map((text) => (
            <LibraryCard key={text.id} item={text} />
          ))}
        </div>
      </section>
    </div>
  );
}
