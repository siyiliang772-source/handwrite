<!--
通过内建的 <TransitionGroup> 实现“FLIP”列表过渡效果。
https://aerotwist.com/blog/flip-your-animations/
-->

<script setup>
import { shuffle as _shuffle } from 'lodash-es'
import { ref } from 'vue'

const getInitialItems = () => [1, 2, 3, 4, 5]
const items = ref(getInitialItems())
let id = items.value.length + 1

function insert() {
  const i = Math.round(Math.random() * items.value.length)
  items.value.splice(i, 0, id++)
}

function reset() {
  items.value = getInitialItems()
  id = items.value.length + 1
}

function shuffle() {
  items.value = _shuffle(items.value)
}

function remove(item) {
  const i = items.value.indexOf(item)
  if (i > -1) {
    items.value.splice(i, 1)
  }
}
</script>

<template>
  <div class="wrapper">
    <div class="buttons">
      <button @click="insert">Insert at random index</button>
      <button @click="reset">Reset</button>
      <button @click="shuffle">Shuffle</button>
    </div>

    <TransitionGroup tag="ul" name="fade" class="container">
      <li v-for="item in items" class="item" :key="item">
        <span class="number">{{ item }}</span>
        <button @click="remove(item)" class="remove-btn">x</button>
      </li>
    </TransitionGroup>
  </div>
</template>

<style>
.wrapper {
  width: 100%;
  max-width: 600px;
  margin: 20px auto;
}

.buttons {
  display: flex;
  gap: 8px;
  margin-bottom: 10px;
  padding-bottom: 10px;
  border-bottom: 2px solid #007bff;
}

.buttons button {
  padding: 6px 12px;
  background-color: #fff;
  border: 1px solid #ccc;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
}

.buttons button:hover {
  background-color: #f8f9fa;
}

.container {
  position: relative;
  padding: 0;
  margin: 0;
  list-style-type: none;
  border: 1px solid #ddd;
  border-radius: 4px;
  overflow: hidden;
}

.item {
  display: flex;
  align-items: center;
  width: 100%;
  height: 38px;
  background-color: #f8f9fa;
  border-bottom: 1px solid #ddd;
  box-sizing: border-box;
  padding: 0 12px;
}

.item:last-child {
  border-bottom: none;
}

.item:nth-child(even) {
  background-color: #fff;
}

.number {
  flex: 1;
  font-size: 14px;
  color: #333;
}

.remove-btn {
  width: 24px;
  height: 24px;
  background-color: #dc3545;
  color: white;
  border: none;
  border-radius: 50%;
  cursor: pointer;
  font-size: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.remove-btn:hover {
  background-color: #c82333;
}

/* 1. 声明过渡效果 */
.fade-move,
.fade-enter-active,
.fade-leave-active {
  transition: all 0.5s cubic-bezier(0.55, 0, 0.1, 1);
}

/* 2. 声明进入和离开的状态 */
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: scaleY(0.01) translate(30px, 0);
}

/* 3. 确保离开的项目被移除出了布局流
      以便正确地计算移动时的动画效果。 */
.fade-leave-active {
  position: absolute;
}
</style>