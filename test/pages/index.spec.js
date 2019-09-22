import { readFileSync } from 'fs'
import { mount } from '@vue/test-utils'
import axios from 'axios'
import MockAdapter from 'axios-mock-adapter'
import flushPromises from 'flush-promises'
import index from '~/pages/index'

const mockAxios = new MockAdapter(axios)
const yamlData = readFileSync(
  'static/interactive-resume-data-dev-and-test-fixture.yml',
  'utf8'
)

describe('index', () => {
  test('happy path', async () => {
    mockAxios.onGet().reply(200, yamlData)

    // display everything by default
    const wrapper = mount(index, {})
    await flushPromises()
    expect(wrapper.text()).toMatch('Nunchuck')

    // test search filtering
    const skillsSearchTextInput = wrapper.find('#skillsSearchText')
    skillsSearchTextInput.setValue('bow')
    expect(wrapper.text()).toMatch('Bow hunting')
    expect(wrapper.text()).not.toMatch('Nunchuck')

    // test display everything again if filter is cleared
    skillsSearchTextInput.setValue('')
    expect(wrapper.text()).toMatch('Nunchuck')
  })

  test('error path', async () => {
    mockAxios.onGet().reply(500, { error: 'errortext' })

    const wrapper = mount(index, {})
    await flushPromises()
    expect(wrapper.text()).toMatch(/error.*errortext/)
  })
})
