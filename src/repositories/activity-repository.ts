import { ACTIVITIES } from "@/domains/activities/seed";
import type { ActivityRepository } from "@/domains/activities/repositories/activity.repository";
import type { Activity, CategoryId } from "@/lib/types";

export const activityRepository: ActivityRepository = {
  list(): Activity[] {
    return ACTIVITIES;
  },
  getById(id: string): Activity | undefined {
    return ACTIVITIES.find((activity) => activity.id === id);
  },
  listByCategory(categoryId: CategoryId): Activity[] {
    return ACTIVITIES.filter((activity) => activity.categoryId === categoryId);
  },
};
