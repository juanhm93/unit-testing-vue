import MessageDisplay from '@/components/MessageDisplay.vue'
import { mount } from '@vue/test-utils'
import { getMessage } from '@/services/axios'
import flushPromises from 'flush-promises'

// Factory mock prevents Jest from loading the real module (and thus the axios package)
jest.mock('@/services/axios', () => ({
  getMessage: jest.fn(),
}))

beforeEach(() => {
  jest.clearAllMocks()
})

describe('MessageDisplay.vue', () => {
  test('Call getMessage and display the message', async () => {
    const mockGetMessage = 'Hello fron the db.json file'
    getMessage.mockResolvedValueOnce({ text: mockGetMessage })
    const wrapper = mount(MessageDisplay)

    await flushPromises()
    expect(getMessage).toHaveBeenCalledTimes(1)
    const message = wrapper.find('[data-testid="message"]').element.textContent
    expect(message).toEqual(mockGetMessage)
    // expect(getMessage).toHaveBeenCalled()
    // expect(wrapper.find('[data-testid="message"]').text()).toContain(mockGetMessage)
  })
  test('Display an error where getMessage call fails', async () => {
    const mockError = 'Oops! Something went wrong.'
    getMessage.mockRejectedValueOnce(mockError)
    const wrapper = mount(MessageDisplay)

    await flushPromises()
    expect(getMessage).toHaveBeenCalledTimes(1)
    const error = wrapper.find('[data-testid="message-error"]').element
      .textContent
    expect(error).toEqual(mockError)
    // expect(wrapper.find('[data-testid="message-error"]').text()).toContain(
    //   'Oops! Something went wrong.'
    // )
  })
})
