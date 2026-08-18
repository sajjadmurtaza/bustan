import type { Activity, CategoryId } from "@/lib/types";

export interface ActivityRepository {
  list(): Activity[];
  getById(id: string): Activity | undefined;
  listByCategory(categoryId: CategoryId): Activity[];
}
