<template>
    <div>
      <div class="container mt-4">
        <div class="row justify-content-center">
          <div class="col-lg-8 col-md-12">
            <div v-if="isSignup">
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
                <button class="btn btn-secondary mt-3" @click="togglePage">Already have an account? Log in</button>
              </div>
            </div>
            <div v-else>
              <!-- Login Page -->
              <div class="mb-3">
                <h2>Login</h2>
                <div class="form-group">
                  <label for="loginUsername">Email:</label>
                  <input type="email" class="form-control" id="loginEmail" v-model="loginEmail">
                </div>
                <div class="form-group">
                  <label for="loginPassword">Password:</label>
                  <input type="password" class="form-control" id="loginPassword" v-model="loginPassword">
                </div>
                <button class="btn btn-primary mt-3" @click="$emit('log-in', oldUser)">Log In</button>
                <button class="btn btn-secondary mt-3" @click="togglePage">Don't have an account? Sign up</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </template>
  
<script setup>
  import { computed, ref } from 'vue'
    
  const isSignup = ref(true)
  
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
  
  const loginEmail = ref('')
  const loginPassword = ref('')

  let oldUser = computed(() => {
    return {
      email: loginEmail.value,
      password: loginPassword.value
    }
  }) 
  
 
  const togglePage = () => {
    isSignup.value = !isSignup.value
  }
  
  const signup = () => {
  }
  
  const login = () => {
  }
  </script>
  
  <style scoped>
.btn {
  background-color: #007BFF; 
  color: #fff; 
  margin-right: 10px; 
  margin-bottom: 10px; 
}
</style>


  