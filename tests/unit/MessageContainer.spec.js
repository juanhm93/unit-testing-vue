import MessageContainer from '@/components/MessageContainer.vue'
import { mount } from '@vue/test-utils'

jest.mock('@/services/axios', () => ({
  getMessage: jest.fn(),
}))

describe('MessageContainer.vue', () => {
  it('wraps  MessageDisplay component', () => {
    const wrapper = mount(MessageContainer, {
      stubs: {
        MessageDisplay: {
          template: '<p data-testid="message">Hello fron the db.json file</p>',
        },
      },
    })

    const message = wrapper.find('[data-testid="message"]').element.textContent
    expect(message).toEqual('Hello fron the db.json file')

    // expect(wrapper.findComponent({ name: 'MessageDisplay' }).exists()).toBe(true)
  })
})
