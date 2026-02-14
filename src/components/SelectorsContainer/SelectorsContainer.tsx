import { SelectorCard } from "@/components/SelectorCard";
import conspiracyData from "@/data/conspiracy-data.json";
import "./selectorsContainer.scss";

export function SelectorsContainer() {
  return (
    <>
      <h2>Pick your birth month, favorite color, and first initial to reveal the truth they don&apos;t want you to know.</h2>
      <div className="selectors-container">
        {conspiracyData.selectorGroups.map((group) => (
          <SelectorCard key={group.id} group={group} />
        ))}
      </div>
    </>
  );
}
