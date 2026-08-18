import type { Activity, Child, Completion } from "@/lib/types";

export function createChild(overrides: Partial<Child> = {}): Child {
  return {
    id: "child_test",
    nickname: "Lina",
    age: 7,
    avatar: { skin: "warm", hair: "dark", hijab: true },
    interests: ["build"],
    goals: ["build"],
    locationPreference: "indoor",
    typicalMinutes: 20,
    availableMaterials: ["cardboard", "tape", "coins"],
    parentAvailable: true,
    ...overrides,
  };
}

export function createActivity(overrides: Partial<Activity> = {}): Activity {
  return {
    id: "activity-test-001",
    title: "Test mission",
    childTitle: "Try it!",
    description: "A safe indoor test.",
    categoryId: "think",
    ageMin: 5,
    ageMax: 8,
    durationMinutes: 15,
    difficulty: "easy",
    location: "indoor",
    materials: [],
    materialsWarnings: [],
    allergyConsiderations: [],
    outdoorSafetyNotes: [],
    toolRestrictions: [],
    safetyLevel: "low",
    supervisionRequired: "none",
    involvement: "child-try",
    preparation: "none",
    safety: "None.",
    parentSupport: "Nearby is enough.",
    instructions: ["Try it."],
    thinkAboutIt: ["What changed?"],
    skills: ["observation"],
    reflectionQuestions: ["What did you discover?"],
    digitalDemo: { kind: "steps-only", prompt: "Notice one thing." },
    islamicConnection: null,
    ...overrides,
  };
}

export function createFamily(
  children: Child[] = [createChild()],
  activeChildId = children[0]?.id ?? null,
) {
  return { children, activeChildId };
}

export function createCompletion(overrides: Partial<Completion> = {}): Completion {
  return {
    id: "done_test",
    childId: "child_test",
    activityId: "activity-test-001",
    completedAt: "2026-08-18T10:00:00.000Z",
    outcome: "completed",
    ...overrides,
  };
}
