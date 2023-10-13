<template>
  <div>
    <Header></Header>
    <SearchBar :ingredients="ingredients" @find-recipes="findRecipes"/>
    <HomeRecipes :recipes="filteredRecipes"/>
  </div> 
</template>

<script setup>
// @ is an alias to /src
import { ref, onMounted } from 'vue' // Import ref from Vue 3
import { Api } from '@/Api'
import Header from '../components/Header.vue'
import SearchBar from '../components/SearchBar.vue'
import HomeRecipes from '../components/HomeRecipes.vue'



let ingredients = ref([])
let recipes = ref([])

let filteredRecipes = ref([]);

onMounted(async () => {
  try {
    const ingredientResponse  = await Api.get('/v1/ingredients')
  ingredients.value = ingredientResponse.data

  const recipeResponse = await Api.get('/v1/recipes')
  recipes.value = recipeResponse.data
    
  } catch (error) {
      console.log(error);
      alert("server is unreachable");
  }
  
}); 

async function findRecipes(ingredients) {

  let foundRecipes = recipes.value.filter((recipe) => {

    let count = 0
    //console.log('hello')
    for(let i = 0 ; i < recipe.list_of_ingredients.length ; i++){

      let currentRecipeIngredient = recipe.list_of_ingredients[i]

      for(let j = 0 ; j < ingredients.length ; j++){

        let currentUserIngredient = ingredients[j]

        if(currentRecipeIngredient.ingredient.name === currentUserIngredient){
          count++;
          break;
        }
      }
    }
    return count === recipe.list_of_ingredients.length
  })

  filteredRecipes.value = foundRecipes;
}

</script>

<style>
.btn_message {
  margin-bottom: 1em
}
</style>
