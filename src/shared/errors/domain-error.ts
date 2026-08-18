export class DomainError extends Error {
  readonly code: string;
  constructor(code: string, message: string) {
    super(message);
    this.name = "DomainError";
    this.code = code;
  }
}

export class ActivityNotFoundError extends DomainError {
  constructor(id: string) {
    super("activity_not_found", `Activity ${id} was not found.`);
    this.name = "ActivityNotFoundError";
  }
}

export class InvalidMissionTransitionError extends DomainError {
  constructor(from: string, to: string) {
    super("invalid_mission_transition", `Cannot move a mission from ${from} to ${to}.`);
    this.name = "InvalidMissionTransitionError";
  }
}

export class UnapprovedIslamicContentError extends DomainError {
  constructor() {
    super(
      "unapproved_islamic_content",
      "Child Mode may only show approved Islamic content.",
    );
    this.name = "UnapprovedIslamicContentError";
  }
}

export class InvalidPersistedStateError extends DomainError {
  constructor(reason: string) {
    super("invalid_persisted_state", reason);
    this.name = "InvalidPersistedStateError";
  }
}

export class NoSafeActivityError extends DomainError {
  constructor() {
    super(
      "no_safe_activity",
      "No safe activity matches this child's age and safety settings.",
    );
    this.name = "NoSafeActivityError";
  }
}
