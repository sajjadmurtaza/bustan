import { createId } from "@/lib/ids";
import { familyRepository } from "@/repositories/family-repository";
import type { Child } from "@/lib/types";

export const familyService = {
  list(): Child[] {
    return familyRepository.get().children;
  },
  getActive(): Child | null {
    const family = familyRepository.get();
    return family.children.find((child) => child.id === family.activeChildId) ?? null;
  },
  addChild(input: Omit<Child, "id">): Child {
    const child: Child = { ...input, id: createId("child") };
    const family = familyRepository.get();
    familyRepository.save({
      children: [...family.children, child],
      activeChildId: child.id,
    });
    return child;
  },
  updateChild(id: string, patch: Partial<Child>): Child {
    const family = familyRepository.get();
    const children = family.children.map((child) =>
      child.id === id ? { ...child, ...patch, id: child.id } : child,
    );
    familyRepository.save({ ...family, children });
    const updated = children.find((child) => child.id === id);
    if (!updated) throw new Error("Child not found.");
    return updated;
  },
  setActive(id: string) {
    const family = familyRepository.get();
    if (!family.children.some((child) => child.id === id)) {
      throw new Error("Child not found.");
    }
    familyRepository.save({ ...family, activeChildId: id });
  },
};
