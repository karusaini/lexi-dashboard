import CaseCard from "./CaseCard";
import { CaseData } from "../types";

export default function ResultsList({ results }: { results: CaseData[] }) {
  if (!results.length) {
    return (
      <div className="text-center text-gray-500 text-sm md:text-base">
        No results found.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {results.map((c) => (
        <CaseCard key={c.case_number} data={c} />
      ))}
    </div>
  );
}
