import { atom } from "recoil";

export const counterAtom = atom({
  key: "counterAtom", // MUST be unique
  default: 0,
});
