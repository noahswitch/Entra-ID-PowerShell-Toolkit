import { commands, getCategorySummaries } from "@/lib/commands";
import CommandBrowser from "@/components/CommandBrowser";

export default function Home() {
  const categories = getCategorySummaries();
  return <CommandBrowser commands={commands} categories={categories} />;
}
