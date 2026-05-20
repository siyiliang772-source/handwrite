import { render, screen } from '@testing-library/vue'
import HomeDemo from '../views/HomeDemo.vue'

// 模拟 i18n 插件
const mockI18n = {
  greetings: {
    hello: 'Hello World'
  },
  nav: {
    home: 'Home Page'
  }
}

// 模拟 $translate 方法
const mockTranslate = (key) => {
  const keys = key.split('.')
  let result = mockI18n
  for (const k of keys) {
    result = result?.[k]
  }
  return result || key
}

test('it should render translated heading', () => {
  render(HomeDemo, {
    global: {
      provide: {
        i18n: mockI18n
      },
      config: {
        globalProperties: {
          $translate: mockTranslate
        }
      }
    }
  })

  // 断言输出：检查是否渲染了翻译后的标题
  expect(screen.getByText('Hello World')).toBeInTheDocument()
})

test('it should render translated paragraph', () => {
  render(HomeDemo, {
    global: {
      provide: {
        i18n: mockI18n
      },
      config: {
        globalProperties: {
          $translate: mockTranslate
        }
      }
    }
  })

  // 断言输出：检查是否渲染了翻译后的段落
  expect(screen.getByText('Home Page')).toBeInTheDocument()
})

test('it should have a toggle button', () => {
  render(HomeDemo, {
    global: {
      provide: {
        i18n: mockI18n
      },
      config: {
        globalProperties: {
          $translate: mockTranslate
        }
      }
    }
  })

  // 断言输出：检查是否存在 Toggle 按钮
  expect(screen.getByRole('button', { name: 'Toggle' })).toBeInTheDocument()
})

test('it should show hello text when show is true', () => {
  render(HomeDemo, {
    global: {
      provide: {
        i18n: mockI18n
      },
      config: {
        globalProperties: {
          $translate: mockTranslate
        }
      }
    }
  })

  // 断言输出：检查是否显示 hello 文本
  expect(screen.getAllByText('hello')[0]).toBeInTheDocument()
})