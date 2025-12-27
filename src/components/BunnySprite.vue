<script setup lang="ts">
import { ref, onMounted } from "vue";
import { onTick, useApplication } from "vue3-pixi";
import { Texture, Assets, Sprite as PixiSprite } from "pixi.js";
import { useBunnyStore } from "../stores/bunny";

const app = useApplication();
const spriteRef = ref<PixiSprite | null>(null);
const texture = ref(Texture.EMPTY);
const bunnyStore = useBunnyStore();

onMounted(async () => {
  texture.value = await Assets.load("/assets/bunny.png");
});

onTick((ticker) => {
  if (!spriteRef.value) return;

  // Use speed from store
  spriteRef.value.rotation += bunnyStore.speed * ticker.deltaTime;
});
</script>

<template>
  <sprite
    ref="spriteRef"
    :texture="texture"
    :anchor="0.5"
    :x="app.screen.width / 2"
    :y="app.screen.height / 2"
    :interactive="true"
    :cursor="'pointer'"
    @pointerdown="bunnyStore.increaseSpeed"
  />
</template>
