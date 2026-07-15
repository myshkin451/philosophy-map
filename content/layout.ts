import type { MapLayout } from "@/lib/domain/schema";

export const mapLayout = [
  { entityId: "philosopher:plato", x: 0, y: 120, importance: 5 },
  { entityId: "philosopher:aristotle", x: 260, y: 330, importance: 5 },
  { entityId: "philosopher:epictetus", x: 520, y: 80, importance: 4 },
  { entityId: "philosopher:augustine", x: 760, y: 260, importance: 5 },
  { entityId: "philosopher:descartes", x: 1040, y: 70, importance: 5 },
  { entityId: "philosopher:spinoza", x: 1260, y: 340, importance: 5 },
  { entityId: "philosopher:hume", x: 1490, y: 90, importance: 5 },
  { entityId: "philosopher:kant", x: 1740, y: 270, importance: 5 },
  { entityId: "philosopher:hegel", x: 1990, y: 60, importance: 5 },
  { entityId: "philosopher:nietzsche", x: 2240, y: 330, importance: 5 },
  { entityId: "philosopher:sartre", x: 2510, y: 100, importance: 5 },
  { entityId: "philosopher:arendt", x: 2740, y: 300, importance: 5 },
] satisfies MapLayout[];
