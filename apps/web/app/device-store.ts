import { get, set } from "idb-keyval";
export const learnerStore = {
  getItem: async (key: string) => (await get<string>(key)) ?? null,
  setItem: (key: string, value: string) => set(key, value),
};
