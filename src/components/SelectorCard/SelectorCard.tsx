import "./selectorCard.scss";

export type SelectorGroup = {
  id: string;
  label: string;
  emoji: string;
  placeholder: string;
  options: { value: string; text: string }[];
};

type SelectorCardProps = {
  group: SelectorGroup;
};

export function SelectorCard({ group }: SelectorCardProps) {
  return (
    <div className="selector-group" key={group.id}>
      <label htmlFor={group.id}>
        <span className="emoji" aria-hidden="true">
          {group.emoji}
        </span>{" "}
        {group.label}
      </label>
      <select id={group.id} defaultValue="">
        <option value="">{group.placeholder}</option>
        {group.options.map((opt) => (
          <option key={`${group.id}-${opt.text}`} value={opt.value}>
            {opt.text}
          </option>
        ))}
      </select>
    </div>
  );
}
