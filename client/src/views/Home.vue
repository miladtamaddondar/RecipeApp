<template>
  <div>
    <Header></Header>
    <SearchBar :ingredients="array"/>
    
  </div> 
</template>

<script setup>
// @ is an alias to /src
import { ref } from 'vue' // Import ref from Vue 3
import { Api } from '@/Api'
import SearchBar from '../components/SearchBar.vue'
//import Header from '../components/Header.vue';

const array = [  
  {_id: '111', name: 'salt'},
  {_id: '112', name: 'pepper'},
  {_id: '113', name: 'tomato'},
  {_id: '114', name: 'tuna'},
  {_id: '115', name: 'tuna'},
  {_id: '116', name: 'suna'},
  {_id: '117', name: 'luna'},
  {_id: '118', name: 'ouna'},
  {_id: '119', name: 'runa'},
  {_id: '120', name: 'kuna'},
  {_id: '121', name: 'nuna'},
]

const message = ref('none') // Define message as a ref
const getMessage = () => {
Api.get('/').then(response => {
  message.value = response.data.message // Update message using .value
})
.catch(error => {
  message.value = error
})
}

</script>

<style>
.btn_message {
  margin-bottom: 1em
}
</style>
