<script setup lang="ts">
import { Application } from "vue3-pixi";
import BunnySprite from "./components/BunnySprite.vue";

const background = "#1099bb";
</script>

<template>
  <div class="h-screen w-screen bg-gray-900 flex items-center justify-center">
    <div class="border-4 border-white rounded-lg overflow-hidden shadow-xl">
      <Application :background="background" :width="800" :height="600">
        <BunnySprite />
      </Application>
    </div>
  </div>
</template>
