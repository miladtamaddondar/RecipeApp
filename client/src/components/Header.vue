<template>
    <div class="container-fluid">
        <div class="row align-items-center justify-content-between" style="height: 90px; background-color: #28282B;">
            <div class="col d-flex" @click="openMenu()">
                <svg xmlns="http://www.w3.org/2000/svg" width="45" height="45" fill="#f1f1f1" class="bi bi-list" viewBox="0 0 16 16">
                    <path fill-rule="evenodd" d="M2.5 12a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5zm0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5zm0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5z"/>
                </svg>
            </div>
            <div class="col">
                <img class="img-fluid mt-3" src="../front-end-images/logo.png.png" alt="logo" style="width: 70px; height: 70px;">
            </div>
            <div class="col d-flex justify-content-end"><div class="me-2">
                <div v-if="user.isLoggedIn"> <img src="../front-end-images/blank-profile-picture.png" alt="user profile picture" style="height: 30px; width: 30px; border-radius: 50%;"></div>
                <div v-else> <router-link :to="{name: 'Login'}" class="btn" id="loginButton"><i class="bi bi-box-arrow-in-right" style="font-size: 25px; color: #f1f1f1;"></i></router-link></div>
            </div></div>
            <div class="overlay" id="menu">
                <a type="button" href="javascript:void(0)" @click="closeMenu()" class="closebtn" aria-label="Close">&times;</a>
                <div class="menu-items text-center">
                    <li> <router-link :to= "{ name: 'Home' }"> Home </router-link> </li>
                    <li><a href="#"> Profile </a></li>
                    <li><a href="#"> favorite recipes </a></li>
                    <li><a href="#"> Add new recipe </a></li>
                    <li v-if="!user.isLoggedIn"> <router-link :to= "{ name: 'Login' }"> Login </router-link></li>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue';
import { RouterLink } from 'vue-router';

const user = ref({ name: '', email: '', isLoggedIn: false });

function openMenu() {
    document.getElementById("menu").style.visibility = "visible"  
    document.getElementById("menu").style.width = "120%"
    document.getElementById("menu").style.translate = "0px 0px"
}

function closeMenu() {
    document.getElementById("menu").style.width = "0%"
    document.getElementById("menu").style.translate = "-30px 0px"
}

onMounted(() => {
    const token = localStorage.getItem('x-access-token')

    if(token){
        user.value = {name: 'user', email: 'user@gmail.com', isLoggedIn: true}
        console.log('token recieved.', token)
    }

})

let props = defineProps(['user']);


</script>

<style scoped>

#loginButton{
    padding: 0 8px 0px 2px; 
    margin: 0;
    background-color: #28282B;
    text-decoration: none;
    box-shadow: none;
}

.overlay {
    visibility: hidden;
    height: 100%;
    width: 0%;
    position: fixed;
    overflow-x: hidden;
    top: 0;
    left: 0;
    z-index: 1;
    background-color: rgba(0,0,0, 0.9);
    transition: 0.5s;
}

.menu-items{
    position: relative;
    top: 25%;
    width: 100%;
    margin-top: 30px;
    text-align: center;
}

.overlay .closebtn {
  position: absolute;
  top: 20px;
  right: 2%;
  font-size: 50px;
  color: #f1f1f1;
}

.menu-items li {
    list-style: none;
}

.overlay a {
    padding: 6px;
    text-decoration: none;
    text-align: center;
    color: #818181;
    display: block;
    font-size: 32px;
}

.overlay a:hover {
    color:  #f1f1f1;
}

</style>
