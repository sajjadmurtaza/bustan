import type { Activity, CategoryId } from "@/lib/types";
import { activityRepository } from "@/repositories/activity-repository";
import { ActivityNotFoundError } from "@/shared/errors/domain-error";

export { visibleIslamicConnection } from "@/domains/islamic-content/visible-islamic-content";

export const activityService = {
  list(): Activity[] {
    return activityRepository.list();
  },
  get(id: string): Activity | undefined {
    return activityRepository.getById(id);
  },
  require(id: string): Activity {
    const activity = activityRepository.getById(id);
    if (!activity) throw new ActivityNotFoundError(id);
    return activity;
  },
  byCategory(categoryId: CategoryId): Activity[] {
    return activityRepository.listByCategory(categoryId);
  },
  filter(
    params: {
      categoryId?: CategoryId | "all";
      location?: "all" | Activity["location"];
      maxMinutes?: number;
      age?: number;
      query?: string;
    },
    catalog: Activity[] = activityRepository.list(),
  ): Activity[] {
    return catalog.filter((activity) => {
      if (params.categoryId && params.categoryId !== "all") {
        if (activity.categoryId !== params.categoryId) return false;
      }
      if (params.location && params.location !== "all") {
        if (activity.location !== "either" && activity.location !== params.location) {
          return false;
        }
      }
      if (params.maxMinutes && activity.durationMinutes > params.maxMinutes) {
        return false;
      }
      if (params.age && (activity.ageMin > params.age || activity.ageMax < params.age)) {
        return false;
      }
      if (params.query) {
        const q = params.query.toLowerCase();
        const hay =
          `${activity.title} ${activity.description} ${activity.skills.join(" ")}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  },
};
