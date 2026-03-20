import RandomNumber from '@/components/RandomNumber.vue'
import { mount } from '@vue/test-utils'

describe('RandomNumber.vue', () => {
  test('By default, randomNumber data value should be 0', () => {
    const wrapper = mount(RandomNumber)
    // expect(wrapper.vm.randomNumber).toBe(0)
    expect(wrapper.html()).toContain('<span>0</span>')
  })
  test('If button is clicked, the randomNumber is between 1 and 10', async () => {
    const wrapper = mount(RandomNumber)
    wrapper.find('button').trigger('click')

    await wrapper.vm.$nextTick()
    const randomNumber = parseInt(wrapper.find('span').element.textContent)
    expect(randomNumber).toBeGreaterThanOrEqual(1)
    expect(randomNumber).toBeLessThanOrEqual(10)
    // expect(wrapper.vm.randomNumber).toBeGreaterThanOrEqual(1)
    // expect(wrapper.vm.randomNumber).toBeLessThanOrEqual(10)
  })
  test('If button is clicked, the randomNumber is between 200 and 300', async () => {
    const wrapper = mount(RandomNumber, {
      propsData: {
        min: 200,
        max: 300,
      },
    })
    wrapper.find('button').trigger('click')

    await wrapper.vm.$nextTick()
    const randomNumber = parseInt(wrapper.find('span').element.textContent)
    expect(randomNumber).toBeGreaterThanOrEqual(200)
    expect(randomNumber).toBeLessThanOrEqual(300)

    // expect(wrapper.vm.randomNumber).toBeGreaterThanOrEqual(200)
    // expect(wrapper.vm.randomNumber).toBeLessThanOrEqual(300)
  })
})
