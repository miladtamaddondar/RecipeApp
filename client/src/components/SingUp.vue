<template>
<div class="container mt-4">
    <div class="row justify-content-center">
      <div class="col-lg-8 col-md-12">
        <div>
          <!-- Signup Page -->
          <div class="mb-3">
            <h2>Sign Up</h2>
            <div class="form-group">
              <label for="username">Username:</label>
              <input type="text" class="form-control" id="username" v-model="signupUsername">
            </div>
            <div class="form-group">
              <label for="password">Password:</label>
              <input type="password" class="form-control" id="password" v-model="signupPassword">
            </div>
            <div class="form-group">
              <label for="email">Email Address:</label>
              <input type="email" class="form-control" id="email" v-model="signupEmail">
            </div>
            <button class="btn btn-primary mt-3" @click="$emit('sign-up', newUser)">Sign Up</button>
            <button class="btn btn-secondary mt-3" @click="$emit('toggle-form')">Already have an account? Log in</button>
          </div>
        </div>
      </div>
    </div>
</div>
</template>

<script setup>
import { ref, computed } from 'vue'

const signupUsername = ref('')
const signupPassword = ref('')
const signupEmail = ref('')

let newUser = computed(() => {
  return {
    username: signupUsername.value,
    email: signupEmail.value,
    password: signupPassword.value 
  }
}) 
</script>

<style scoped>
.btn {
background-color: #007BFF; 
color: #fff; 
margin-right: 10px; 
margin-bottom: 10px; 
}
</style>