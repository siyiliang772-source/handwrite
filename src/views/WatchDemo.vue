<template>
  <p>
    Ask a yes/no question:
    <input v-model="question" :disabled="loading" />
  </p>
  <p>{{ answer }}</p>

  <br>
  <p>x and y:{{ x }} and {{ y }}</p>
  <input v-model.number="x"/>
  <input v-model.number="y"/>
  <p>sum changed to:{{ sum }}</p>


  <br>
</template>


<script setup>
import { ref, watch ,computed} from 'vue'

const question = ref('')
const answer = ref('Questions usually contain a question mark. ;-)')
const loading = ref(false)
const x=ref(0)
const y=ref(0)
const sum=computed(()=>x.value+y.value)
// 可以直接侦听一个 ref
watch(question, async (newQuestion, oldQuestion) => {
  if (newQuestion.includes('?')) {
    loading.value = true
    answer.value = 'Thinking...'
    try {
      const res = await fetch('https://yesno.wtf/api')
      answer.value = (await res.json()).answer
    } catch (error) {
      answer.value = 'Error! Could not reach the API. ' + error
    } finally {
      loading.value = false
    }
  }
})


//侦听其他内容
watch(x,(newx)=>{
  console.log('x changed to'+newx)
})
watch(()=>x.value+y.value,
(newsum)=>{
  sum.value=newsum
  console.log('x+y changed to'+newsum)
}
)
watch([x,()=>y.value],([newx,newy])=>{
  console.log(`x is ${newx} and y is ${newy}`)
})



</script>

