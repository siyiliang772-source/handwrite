export default {
  install: (app, options) => {
    // 注入全局 $translate 方法
    app.config.globalProperties.$translate = (key) => {
      // 用 '.' 分割 key，逐层访问 options 对象
      return key.split('.').reduce((o, i) => {
        if (o) return o[i]
      }, options)
    }

    // 通过 provide 让所有组件都能 inject 到翻译字典
    app.provide('i18n', options)
  }
}