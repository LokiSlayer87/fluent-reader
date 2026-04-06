import { WordStatus } from "@/lib/types";

type InteractiveWordProps = {
  word: string;
  status?: WordStatus;
  onClick: (e: React.MouseEvent) => void;
};

export default function InteractiveWord({ word, status, onClick }: InteractiveWordProps) {
  const getClasses = () => {
    const base = "cursor-pointer rounded-sm px-0.5 transition-all duration-200 hover:opacity-80";
    switch (status) {
      case "new":
        return `${base} bg-word-new-bg border-b-2 border-accent`;
      case "learning":
        return `${base} bg-word-learning-bg border-b-2 border-primary`;
      case "known":
        return `${base} text-muted-foreground`;
      default:
        return `${base} hover:bg-muted`;
    }
  };

  return (
    <span className={getClasses()} onClick={onClick}>
      {word}
    </span>
  );
}
