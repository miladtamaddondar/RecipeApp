<template>
    <Header></Header>
    <LogIn v-if="isLogin" @log-in="loginUser" @toggle-form="toggleForm"></LogIn>
    <SingUp v-else @sign-up="postNewUser" @toggle-form="toggleForm"></SingUp>
    <div class="container">
      <div class="row justify-content-center">

        <div v-if="invalidData" class="col-12 d-flex justify-content-center">
          <div class="warning"><i class="bi bi-dash-circle"></i><span class="ms-2">Invalid password or email format</span></div>
        </div>
        <div v-if="duplicatedEmail" class="col-12 d-flex justify-content-center">
          <div class="warning"><i class="bi bi-dash-circle"></i><span class="ms-2">User with given email already exists</span></div>
        </div>
      </div>
    </div>
  </template>
  
<script setup>
import Header from '../components/Header.vue'
import LogIn from '../components/LogIn.vue'
import SingUp from '../components/SingUp.vue'
import { Api } from '../Api.js'
import router from '../router'
import { ref } from 'vue'

let invalidData = ref(false)
let duplicatedEmail = ref(false)
let isLogin = ref(true)

async function postNewUser(newUser) {
  try {
    const response = await Api.post('/v1/users', newUser);

    if (response.status === 201) {

      localStorage.setItem('x-access-token', response.data.token)
      router.push({ name: 'Home' })

    } else if (response.status === 200) {

      duplicatedEmail.value = true;
      invalidData.value = false;
      
    }
  } catch (error) {
    console.error(error);

    if (error.response) {
      // Check if the error has a response object
      if (error.response.status === 400) {
        invalidData.value = true;
        duplicatedEmail.value = false;
      } else if (error.response.status === 500) {
        // Internal server error page
      }
    } else {
      // Handle other errors (e.g., network issues)
      console.error('Network error or request failed:', error.message);
    }
  }
}

async function loginUser(oldUser) {

  Api.post('/v1/login', oldUser)
  .then((response) => {
  
    localStorage.setItem('x-access-token', response.data.token)
    router.push({path: '/'})

  })
  .catch((error) => {
    console.error(error);
  })
}

function toggleForm() {
  isLogin.value = !isLogin.value
  invalidData.value = false
  duplicatedEmail.value = false
}

</script>
  
<style scoped>
  
.warning {
  background-color: #f1f1f1;
  color: #ff3232;
  padding: 6px 10px 6px 10px;
  border-radius: 10px;
  border: 2px solid #28282B;
}
</style>
  