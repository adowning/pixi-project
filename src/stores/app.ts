import { defineStore } from "pinia";
import { ref } from "vue";

export const useAppStore = defineStore("app", () => {
  const rotationSpeed = ref(0.1);

  return { rotationSpeed };
});
