<template>
    <div class="container mt-4">
        <div class="row justify-content-center">
            <div class="col-lg-8 col-md-12">
                <div class="mb-3" v-for="recipe in shown_recieps" :key="recipe._id">
                    <div class="recipesBox">
                        <div class="photoBox"><img src="../front-end-images/food.jpg" alt="food"></div>
                        <div class="titleBox"><h5> {{ recipe.name }}</h5></div>
                    </div>
                </div>
            </div>
        </div>
        <div class="row justify-content-center mb-5" v-show="props.recipes.length > 1">
            <div class="col">
                <button class="btn me-3" @click="goPreviousPage" :disabled="currentPage === 1">Previous page</button>
                <button class="btn" @click="goNextPage" :disabled="lastIndex >= props.recipes.length">Next page</button>
            </div>
        </div>
    </div>
</template>

<script setup> 
import { computed, defineProps, ref } from 'vue'

let props = defineProps(['recipes'])
//TODO: Paginatioin to be added.
const recipes_per_page = 10;
let currentPage = ref(1);

let startIndex = computed(() => { return ((currentPage.value - 1) * recipes_per_page)})
let lastIndex = computed(() => { return (startIndex.value + recipes_per_page)})

let shown_recieps = computed(() => {
    return props.recipes.slice(startIndex.value, lastIndex.value)
})

function goNextPage() {
    currentPage.value++
}

function goPreviousPage(){
    if(currentPage.value > 1){
        currentPage.value--
    }
}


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