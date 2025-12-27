import { defineStore } from "pinia";
import { ref } from "vue";

export const useBunnyStore = defineStore("bunny", () => {
  const rotationSpeed = ref(0.1);

  return { rotationSpeed };
});
