// This is just a test componet to check the integration of vue 3 and bootstrap 5.
<template>
    <div class="container-fluid">
        <div class="row">
            <div class="col-6 border" @click="count++"> col 1 {{ count }}</div>
            <div class="col"> col 2 </div>
            <div class="col"> col 3 </div>
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue'

const count = ref(0)

</script>

<style scoped>

</style>
