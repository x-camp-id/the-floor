import type { CategoryId } from "../data";
import {
  categoryTypeLabel,
  type CommunityCategory,
} from "../categories/registry";

const TYPES = ["Audio", "Image", "Text", "Community"] as const;

/** <option>s for a category <select>, grouped by type. */
export default function CategoryOptions({
  categories,
  stored,
}: {
  categories: Array<{ id: CategoryId; name: string }>;
  stored: Readonly<Record<string, CommunityCategory>>;
}) {
  return TYPES.map((type) => {
    const group = categories.filter(
      ({ id }) => categoryTypeLabel(id, stored) === type
    );
    if (group.length === 0) return null;
    return (
      <optgroup key={type} label={type}>
        {group.map(({ id, name }) => (
          <option key={id} value={id}>
            {name}
          </option>
        ))}
      </optgroup>
    );
  });
}
