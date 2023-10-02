<template>
    <Header></Header>
    <LogIn @sign-up="postNewUser" @log-in="loginUser"></LogIn>
  </template>
  
<script setup>
import Header from '../components/Header.vue'
import LogIn from '../components/LogIn.vue'
import { Api } from '../Api.js';

async function postNewUser(newUser) {

  Api.post('/v1/users', newUser)
  .then((response) => {

    console.log(response)

  })
  .catch((error) => {

    console.error(error)

  })
} 

async function loginUser(oldUser) {

  Api.post('/v1/login', oldUser)
  .then((response) => {
    
    console.log(response)

  })
  .catch((error) => {

    console.error(error);

  })
}


</script>
  
<style scoped>
  
</style>
  