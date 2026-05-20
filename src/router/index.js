import { createRouter, createWebHistory } from 'vue-router'
//导入页面挂件
import HomeDemo from '@/views/HomeDemo.vue'
import AttrDemo from '@/views/AttrDemo.vue'
import AlertBox from '@/views/AlertBox.vue'
import TextDemo from '@/views/TextDemo.vue'
import WatchDemo from '@/views/WatchDemo.vue'
import FatherDemo from '@/views/FatherDemo.vue'
import ChildDemo from '@/views/ChildDemo.vue'
import ComputedDemo from '@/views/ComputedDemo.vue'
import InputBind from '@/views/InputBind.vue'
import DynamicComponent from '@/views/DynamicComponent.vue'
import TransitionGroup from '@/views/TransitionGroup.vue'
//路由规则
const routes = [
    { path: "/", name: "home", component: HomeDemo },
    { path: "/text", name: "text", component: TextDemo },
    { path: "/attr", name: "attr", component: AttrDemo },
    { path: "/WatchDemo", name: "WatchDemo", component: WatchDemo },
    { path: "/FatherDemo", name: "FatherDemo", component: FatherDemo },
    { path: "/AlertBox", name: "AlertBox", component: AlertBox },
    { path: "/ChildDemo", name: "ChildDemo", component: ChildDemo },
    { path: "/ComputedDemo", name: "ComputedDemo", component:ComputedDemo },
    {path:"/InputBind",name:"InputBind",component:InputBind},
    {path:"/DynamicComponent",name:"DynamicComponent",component:DynamicComponent},
    {path:"/TransitionGroup",name:"TransitionGroup",component:TransitionGroup},
]
//创建路由实例
const router = createRouter({
    history: createWebHistory(),
    routes
})
//导出路由实例
export default router