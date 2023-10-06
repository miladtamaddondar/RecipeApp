<template>
    <Header></Header>
    <HomeRecipes :recipes="user_favorite_recipes"></HomeRecipes>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import Header from '../components/Header.vue'
import HomeRecipes from '../components/HomeRecipes.vue'
import router from '../router';
import { Api } from '../Api';

let user_favorite_recipes = ref([])

onMounted(() => {
    let token = localStorage.getItem('x-access-token')
    if(!token) {
        router.push({name: 'Home'});
    } 
    else {
        Api.get('/v1/users/:id/favorite_recipes', {
            headers: {
                'x-access-token': token
            }
        })
        .then((response) => {
            if (response.status === 200) {
                user_favorite_recipes.value = response.data
            }
        })
        .catch((error) => {
            if (error.response.status === 403 || error.response.status === 404) {
                localStorage.removeItem('x-access-token')
                router.push({name: 'Home'})
            }
        })
    }
})

</script>

<style scoped>

</style>