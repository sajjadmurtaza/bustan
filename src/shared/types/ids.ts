export type Brand<T, B extends string> = T & { readonly __brand: B };

export type ChildId = Brand<string, "ChildId">;
export type ActivityId = Brand<string, "ActivityId">;
export type FamilyId = Brand<string, "FamilyId">;
export type CompletionId = Brand<string, "CompletionId">;

export function asChildId(value: string): ChildId {
  return value as ChildId;
}

export function asActivityId(value: string): ActivityId {
  return value as ActivityId;
}
