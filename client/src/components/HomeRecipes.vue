<template>
    <div class="container mt-4">
        <div class="row justify-content-center">
            <div class="col-lg-8 col-md-12">
                <div class="mb-3" v-for="recipe in recipes">
                    <div class="recipesBox">
                        <div class="photoBox"><img src="../front-end-images/food.jpg" alt="food"></div>
                        <div class="titleBox"><h5> {{ recipe.name }}</h5></div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup> 
import { defineProps, ref } from 'vue'

defineProps(['recipes'])
//TODO: Paginatioin to be added.
let pageNumber = ref(0);
const recipes_per_page = 10;

</script>

<style scoped>



.recipesBox {
    display: flex;
    flex-direction: row;
    flex-wrap: nowrap;
    justify-content: start;
    border-bottom: 1px solid #d1d1d1;
    border-top: 1px solid #d1d1d1;
    border-right: 1px solid #d1d1d1;
    border-radius: 5px;
}

.photoBox img {
    width: 70px;
    height: 70px;
    border-left: 1px solid;
    border-top-left-radius: 5px;
    border-bottom-left-radius: 5px;
}

.titleBox {
    display: flex;
    align-items: center;
    margin-left: 8px;
    font-family: 'Dancing Script', cursive;
}

</style>