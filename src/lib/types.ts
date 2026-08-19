export type CategoryId = "think" | "build" | "nature" | "move" | "create" | "deen";

export type Location = "indoor" | "outdoor" | "either";
export type Difficulty = "easy" | "good" | "challenge";
export type SafetyLevel = "low" | "medium" | "high";
export type SupervisionRequired = "none" | "nearby" | "hands-on";
export type ContentReviewStatus = "draft" | "under_review" | "approved" | "rejected";
export type Involvement = "child-try" | "better-together" | "supervision" | "family";
export type Preparation = "none" | "under-5" | "5-15" | "15-plus";
export type Energy = "calm" | "active";
export type MissionStatus =
  "not_started" | "digital_demo" | "away" | "ready_to_reflect" | "completed";
export type CharacterId = "noor" | "samir" | "lina" | "hana" | "zayd" | "amina" | "misk";
export type CharacterState =
  | "idle"
  | "wave"
  | "point"
  | "think"
  | "encourage"
  | "happy"
  | "celebrate"
  | "build"
  | "plant"
  | "draw"
  | "move";

export type DigitalDemoKind =
  | "plant-bean"
  | "sort-sizes"
  | "stack-bridge"
  | "match-pairs"
  | "stretch-path"
  | "steps-only"
  | "life-choice";

export type DigitalDemo = {
  kind: DigitalDemoKind;
  prompt: string;
  pairs?: { id: string; picture: "leaf" | "moon" | "seed" | "sun" }[];
};

export type IslamicConnection = {
  characterTheme: string;
  explanation: string;
  quran?: {
    surah: number;
    ayah: number;
    arabic: string;
    translation: string;
    translationSource: string;
  };
  hadith?: {
    collection: string;
    reference: string;
    text: string;
    authenticationInformation: string;
  };
  contentReviewStatus: ContentReviewStatus;
  reviewedBy?: string;
};

export type Activity = {
  id: string;
  title: string;
  /** Short action language for Child Mode. Parent Mode uses `title`. */
  childTitle: string;
  description: string;
  categoryId: CategoryId;
  ageMin: number;
  ageMax: number;
  durationMinutes: number;
  difficulty: Difficulty;
  location: Location;
  materials: string[];
  materialsWarnings: string[];
  allergyConsiderations: string[];
  outdoorSafetyNotes: string[];
  toolRestrictions: string[];
  safetyLevel: SafetyLevel;
  supervisionRequired: SupervisionRequired;
  involvement: Involvement;
  preparation: Preparation;
  safety: string;
  parentSupport: string;
  instructions: string[];
  thinkAboutIt: string[];
  skills: string[];
  reflectionQuestions: string[];
  digitalDemo: DigitalDemo;
  islamicConnection: IslamicConnection | null;
};

export type Child = {
  id: string;
  nickname: string;
  age: number;
  avatar: { skin: string; hair: string; hijab: boolean };
  interests: CategoryId[];
  goals: CategoryId[];
  locationPreference: Location;
  typicalMinutes: number;
  availableMaterials: string[];
  parentAvailable: boolean;
};

export type FamilyState = {
  children: Child[];
  activeChildId: string | null;
};

export type ParentAccount = {
  id: string;
  email: string;
  passwordHash: string;
};

export type AuthState = {
  parent: ParentAccount | null;
  sessionParentId: string | null;
};

export type Completion = {
  id: string;
  childId: string;
  activityId: string;
  completedAt: string;
  outcome: "completed" | "not_completed";
  enjoyment?: "loved" | "okay" | "did_not_enjoy";
  difficultyFeedback?: "too_easy" | "good" | "too_difficult";
  independence?: "lots_of_help" | "independent";
  parentEffort?: "easy" | "okay" | "heavy";
  wouldRepeat?: boolean;
  notes?: string;
  reflectionText?: string;
  reflectionEmoji?: string;
  drawingDataUrl?: string;
};

export type ActiveMission = {
  lastActiveMissionId: string | null;
  missionStatus: MissionStatus | null;
  missionStartedAt: string | null;
  /** Picture play finished; do not restart it on resume. */
  demoReady?: boolean;
  /** The child left the device and began the real-world activity. */
  awayStartedAt?: string;
};

export type ReflectionDraft = {
  childId: string;
  activityId: string;
  enjoyment: NonNullable<Completion["enjoyment"]>;
  drawingDataUrl?: string;
};

export type ProgressState = {
  completions: Completion[];
  missions: Record<string, ActiveMission>;
  welcomedChildIds: string[];
  reflectionDrafts?: Record<string, ReflectionDraft>;
};

export type AccessibilitySettings = {
  reducedMotion: boolean;
  sound: boolean;
  voice: boolean;
  ambientSound: boolean;
  highContrast: boolean;
  textScale: "normal" | "large";
};

export type SpeechRate = "normal" | "slower";

export type SettingsState = {
  parentPin: string | null;
  preferredLocale: import("@/i18n/config").SupportedLocale | null;
  accessibility: AccessibilitySettings;
  screenTimeReminderMinutes: number | null;
  speechRate: SpeechRate;
};

export type LocalStore = {
  schemaVersion: number;
  auth: AuthState;
  family: FamilyState;
  progress: ProgressState;
  settings: SettingsState;
};

export type StoreAdapter = {
  get: () => string | null;
  set: (value: string) => void;
  clear: () => void;
};

export const CATEGORY_META: Record<
  CategoryId,
  {
    label: string;
    short: string;
    place: string;
    character: CharacterId;
    growth: string;
  }
> = {
  think: {
    label: "Think & Solve",
    short: "Think",
    place: "Thinking Treehouse",
    character: "noor",
    growth: "The treehouse grows sturdier.",
  },
  build: {
    label: "Build & Make",
    short: "Build",
    place: "Inventor Workshop",
    character: "samir",
    growth: "New tools appear in the workshop.",
  },
  nature: {
    label: "Explore Creation",
    short: "Nature",
    place: "Creation Garden",
    character: "lina",
    growth: "Birds and plants visit the garden.",
  },
  move: {
    label: "Move & Grow",
    short: "Move",
    place: "Adventure Playground",
    character: "zayd",
    growth: "The trail and river grow fuller.",
  },
  create: {
    label: "Create & Imagine",
    short: "Create",
    place: "Imagination Studio",
    character: "hana",
    growth: "The studio fills with color.",
  },
  deen: {
    label: "Deen & Character",
    short: "Deen",
    place: "Deen Garden",
    character: "amina",
    growth: "Lanterns light the peaceful garden.",
  },
};

export const CHARACTER_META: Record<
  CharacterId,
  { name: string; role: string; voice: string }
> = {
  noor: {
    name: "Noor",
    role: "explorer and thinking guide",
    voice: "curious, warm, asks before answering",
  },
  samir: {
    name: "Samir",
    role: "builder and fixer",
    voice: "patient experimenter",
  },
  lina: {
    name: "Lina",
    role: "nature explorer",
    voice: "gentle observer of creation",
  },
  hana: {
    name: "Hana",
    role: "artist and storyteller",
    voice: "imaginative and kind",
  },
  zayd: {
    name: "Zayd",
    role: "movement friend",
    voice: "energetic without pressure",
  },
  amina: {
    name: "Amina",
    role: "character companion",
    voice: "calm manners and gratitude",
  },
  misk: {
    name: "Misk",
    role: "little bird friend",
    voice: "curious companion, never a prize",
  },
};

export const INVOLVEMENT_LABEL: Record<Involvement, string> = {
  "child-try": "Child can try",
  "better-together": "Better together",
  supervision: "Parent supervision",
  family: "Family mission",
};
