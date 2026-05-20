<template>
  <div class="tab">
    <div v-bind:id="dynamicId">动态绑定的ID是可以修改的:{{ dynamicId }} </div>
    <div>对象的嵌套对象属性可以修改:{{ obj.nested.count }}</div>
    <div>对象的数组属性可以修改:{{ obj.arr }}</div>
    <div>reactive定义的可修改属性:{{ state.count }}</div>
    <button @click="changeId">修改ID</button>
    <button @click="changeObj">修改对象</button>
    <button @click="state.count++">修改状态</button>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import{reactive}from'vue'
const dynamicId = ref('dynamic-id')
const state = reactive({count:0})
const raw={}
const proxy=reactive(raw)

console.log(proxy===raw)
console.log(reactive(raw)===proxy)
console.log(dynamicId)
const obj = ref({
    nested:{count:0},
    arr:['foo','bar']
})
// const changeId=()=>{
//     dynamicId.value='new-id'
//     console.log(dynamicId)
// }
function changeId() {
    dynamicId.value = 'new-id'
    console.log(dynamicId)
}
function changeObj(){
    obj.value.nested.count++;
    obj.value.arr.push('baz')
}
</script>

<style scoped></style>