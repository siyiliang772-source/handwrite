<template>
    <div id="nav">
        <router-link to="/">Home</router-link>
        <router-link to="/WatchDemo">WatchDemo</router-link>
        <router-link to="/FatherDemo">FatherDemo</router-link>
        <router-link to="/AlertBox">AlertBox</router-link>
        <router-link to="/ChildDemo">ChildDemo</router-link>
        <router-link to="/ComputedDemo">ComputedDemo</router-link>
        <router-link to="/InputBind">InputBind</router-link>
        <router-link to="/DynamicComponent">DynamicComponent</router-link>
        <router-link to="/TransitionGroup">TransitionGroup</router-link>
    </div>
    <div class="container">       
        <router-view></router-view>
    </div>

</template>

<script setup>
</script>

<style scoped>

</style>
