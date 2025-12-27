import { defineStore } from "pinia";
import { ref } from "vue";

export const useBunnyStore = defineStore("bunny", () => {
  const speed = ref(0.1);

  function increaseSpeed() {
    speed.value += 0.05;
  }

  return { speed, increaseSpeed };
});
