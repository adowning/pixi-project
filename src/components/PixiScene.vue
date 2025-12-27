<script setup lang="ts">
import { onMounted, onUnmounted, ref, type Ref } from "vue";
import { Application, Assets, Sprite, Ticker } from "pixi.js";
import { useBunnyStore } from "../stores/bunny";

const pixiContainer: Ref<HTMLDivElement | null> = ref(null);
const bunnyStore = useBunnyStore();
let app: Application | null = null;

onMounted(async () => {
  if (!pixiContainer.value) return;

  app = new Application();

  // Initialize the application
  await app.init({
    background: "#1099bb",
    resizeTo: window,
  });

  // Append the application canvas to the container
  pixiContainer.value.appendChild(app.canvas);

  // Load texture
  const texture = await Assets.load("/assets/bunny.png");

  // Create sprite
  const bunny = new Sprite(texture);
  bunny.anchor.set(0.5);
  bunny.x = app.screen.width / 2;
  bunny.y = app.screen.height / 2;

  app.stage.addChild(bunny);

  // Animate
  app.ticker.add((ticker: Ticker) => {
    bunny.rotation += bunnyStore.rotationSpeed * ticker.deltaTime;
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
