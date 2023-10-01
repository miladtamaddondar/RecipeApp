<template>
    <div class="container">
      <div class="row align-items-center justify-content-center my-3">
        <div class="col-lg-8 col-md-12"> 
          <div class="d-flex">
            <input class="form-control me-2" type="text" placeholder="Search" aria-label="Search">
            <button class="btn btn-outline-primary" @click="$emit('find-recipes', checkedIngredients)">Search</button>
          </div>
        </div>
      </div>
    <div class="row justify-content-center">
      <div class="col-lg-8 col-md-12">
        <button type="button" class="btn btn-primary w-100 mb-2" data-bs-toggle="collapse" data-bs-target="#ingredientList" aria-expanded="false">Ingredients</button> 
        <div class="collapse bg-primary mx-auto w-100 row border rounded justify-content-start" id="ingredientList">             
          <div v-for="ingredient in ingredients" :key="ingredient._id" class="col-lg-3 col-md-4 col-6 text-white g-0">
            <div class="d-flex align-items-center"> <!-- Wrap checkbox and label in a flex container -->
              <input type="checkbox" :id="ingredient.name" class="ms-2" :value="ingredient.name" v-model="checkedIngredients">
              <label :for="ingredient.name" class="ms-1"> {{ ingredient.name }} </label> <!-- Add margin to label -->
            </div>
          </div>
        </div>    
      </div>
    </div>
  </div>
</template>

<script setup>
import { defineProps, ref } from 'vue'

defineProps(['ingredients'])
defineEmits(['find-recipes'])

const checkedIngredients = ref([])
let keyword = ref('')

</script>

<style scoped>

#ingredientList {
  max-height: 350px;
  overflow-y: auto;
}


#ingredientList::-webkit-scrollbar {
    width: 12px;
}
                    
#ingredientList::-webkit-scrollbar-track {
    -webkit-box-shadow: inset 0 0 6px rgba(0,0,0,0.3); 
    border-radius: 10px;
}
                    
#ingredientList::-webkit-scrollbar-thumb {
    border-radius: 10px;
    background-color: #28282B; 
}
</style>
