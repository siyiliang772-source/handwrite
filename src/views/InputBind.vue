<template>
  <p>Text is {{ text }}</p>
  <input v-model="text" />
  <p>Message is {{ message }}</p>
  <input v-model="message" placeholder="edit me" />
  <!-- <pre>Multi-line Message is {{ multiMessage }}</pre>
  <textarea v-model="multiMessage" placeholder="add multi lines"></textarea> -->
  <br>
  <span>Multiline message is:</span>
  <p style="white-space: pre-line;">{{ message }}</p>
  <textarea v-model="message" placeholder="add multiple lines"></textarea>

  <br>
  <input type="checkbox" id="checkbox" v-model="checked" />
  <label for="checkbox">{{ checked }}</label>

  <br>
  <p>checked names:{{ checkedNames }}</p>
  <input type="checkbox" id="jack" value="jack" v-model="checkedNames" />
  <label for="jack">jack</label>
  <input type="checkbox" id="jenny" value="jenny" v-model="checkedNames" />
  <label for="jenny">jenny</label>

  <br>
  <p>picked:{{ picked }}</p>
  <input type="radio" id="one" value="one" v-model="picked" />
  <label for="one">one</label>
  <input type="radio" id="two" value="two" v-model="picked" />
  <label for="two">two</label>

  <br>
  <p>numbers:{{ numbers }}</p>
  <select v-model="numbers">
    <option disabled value="">please select one</option>
    <option>one</option>
    <option>two</option>
    <option>three</option>
    <option>four</option>
  </select>

  <br>
  <p>multiNumbers:{{ multiNumbers }}</p>
  <select v-model="multiNumbers" multiple>
    <option value="one">one</option>
    <option value="two">two</option>
    <option value="three">three</option>
    <option value="four">four</option>
  </select>

  <br>
  <div>Selected:{{ selected }}</div>
  <select v-model="selected">
    <option v-for="option in options" :key="option.value" :value="option.value">{{ option.text }}</option>
  </select>

  <br>
  <p>toogled:{{ toggle }}</p>
  <input type="checkbox" v-model="toggle" true-value="yes" false-value="no"/>

  <br>
  <input v-model.trim="msg"/>
</template>

<script setup>
import { ref } from 'vue'
const text = ref()
const message = ref()
const multiMessage = ref('')
const checked = ref(false)
const checkedNames = ref([])
const picked = ref('')
const numbers = ref('')
const multiNumbers = ref([])
const selected = ref('a')
const options=ref([
  {text:'one',value:'a'},
  {text:'two',value:'b'},
  {text:'three',value:'c'}
  ])
const toggle=ref()
const msg=ref('')
</script>

<style></style>