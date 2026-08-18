import { ACTIVITIES } from "../src/domains/activities/seed";
import { CATEGORY_IDS } from "../src/domains/garden/model/garden";

const ids = new Set<string>();
const errors: string[] = [];
const SKILL_MIN = 1;
const DURATION_MIN = 5;
const DURATION_MAX = 60;

for (const activity of ACTIVITIES) {
  if (ids.has(activity.id)) errors.push(`Duplicate id: ${activity.id}`);
  ids.add(activity.id);

  if (!activity.id || /\s/.test(activity.id)) {
    errors.push(`${activity.id || "(missing)"} has an unstable id`);
  }
  if (!activity.title.trim()) errors.push(`${activity.id} is missing a title`);
  if (!activity.childTitle.trim()) {
    errors.push(`${activity.id} is missing a child title`);
  }
  if (!CATEGORY_IDS.includes(activity.categoryId)) {
    errors.push(`${activity.id} has invalid garden category`);
  }
  if (activity.ageMin > activity.ageMax) {
    errors.push(`${activity.id} has inverted age range`);
  }
  if (
    activity.durationMinutes < DURATION_MIN ||
    activity.durationMinutes > DURATION_MAX
  ) {
    errors.push(`${activity.id} has invalid duration`);
  }
  if (!["indoor", "outdoor", "either"].includes(activity.location)) {
    errors.push(`${activity.id} has invalid location`);
  }
  if (!["easy", "good", "challenge"].includes(activity.difficulty)) {
    errors.push(`${activity.id} has invalid difficulty`);
  }
  if (!Array.isArray(activity.materials)) {
    errors.push(`${activity.id} has invalid materials`);
  }
  if (!activity.skills?.length || activity.skills.some((skill) => !skill.trim())) {
    errors.push(`${activity.id} is missing skills (need at least ${SKILL_MIN})`);
  }
  if (
    activity.instructions.length === 0 ||
    activity.instructions.some((step) => !step.trim())
  ) {
    errors.push(`${activity.id} has empty instructions`);
  }
  if (!activity.parentSupport.trim()) {
    errors.push(`${activity.id} is missing parent support`);
  }
  if (!activity.safety.trim() || !activity.safetyLevel || !activity.supervisionRequired) {
    errors.push(`${activity.id} is missing structural safety`);
  }
  if (!activity.reflectionQuestions?.length) {
    errors.push(`${activity.id} is missing reflection prompts`);
  }
  if (!activity.preparation) {
    errors.push(`${activity.id} is missing preparation time`);
  }
  if (!Array.isArray(activity.materialsWarnings)) {
    errors.push(`${activity.id} is missing materials warnings array`);
  }
}

if (ACTIVITIES.length !== 36) {
  errors.push(`Expected 36 activities, found ${ACTIVITIES.length}`);
}

for (const category of CATEGORY_IDS) {
  const count = ACTIVITIES.filter((activity) => activity.categoryId === category).length;
  if (count !== 6) {
    errors.push(`Category ${category} has ${count} activities; expected 6`);
  }
}

if (errors.length > 0) {
  console.error(errors.join("\n"));
  process.exit(1);
}

console.log(`Validated ${ACTIVITIES.length} seeded activities.`);
