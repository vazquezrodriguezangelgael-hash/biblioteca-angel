import { ReadingApp } from "@/components/library/app/ReadingApp";
import { LibraryShell } from "@/components/library/LibraryShell";

export default function Home() {
  return (
    <LibraryShell>
      <ReadingApp />
    </LibraryShell>
  );
}
