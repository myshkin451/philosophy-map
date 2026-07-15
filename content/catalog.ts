import { mapLayout } from "./layout";
import { philosophers } from "./philosophers";
import { questions } from "./questions";
import { relations } from "./relations";
import { sources } from "./sources";

export const rawCatalog = {
  sources,
  questions,
  philosophers,
  relations,
  layout: mapLayout,
};
