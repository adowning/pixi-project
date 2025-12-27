<script setup lang="ts">
import { onMounted, onUnmounted, ref } from "vue";
import { Application, Assets, Sprite } from "pixi.js";
import { useAppStore } from "./stores/app";

const appStore = useAppStore();
const pixiContainer = ref<HTMLDivElement | null>(null);
let app: Application | null = null;

onMounted(async () => {
  if (!pixiContainer.value) return;

  app = new Application();

  // Initialize the application
  await app.init({
    background: "#1099bb",
    resizeTo: window,
  });

  // Append the canvas to the container
  pixiContainer.value.appendChild(app.canvas);

  // Load the bunny texture
  const texture = await Assets.load("/assets/bunny.png");

  // Create the bunny sprite
  const bunny = new Sprite(texture);

  // Center the bunny
  bunny.anchor.set(0.5);
  bunny.x = app.screen.width / 2;
  bunny.y = app.screen.height / 2;

  app.stage.addChild(bunny);

  // Add a ticker callback to rotate the bunny
  app.ticker.add((ticker) => {
    bunny.rotation += appStore.rotationSpeed * ticker.deltaTime;
  });
});

onUnmounted(() => {
  if (app) {
    app.destroy(true, { children: true, texture: true });
    app = null;
  }
});
</script>

<template>
  <div ref="pixiContainer" class="w-full h-full"></div>
</template>

<style>
/* Ensure the container takes up space */
body,
html {
  margin: 0;
  padding: 0;
  width: 100%;
  height: 100%;
  overflow: hidden;
}
</style>
