import { readFileSync } from 'fs'
import { createLocalVue, mount } from '@vue/test-utils'
import MockAdapter from 'axios-mock-adapter'
import axios from 'axios'
// eslint-disable-next-line
import BootstrapVue from 'bootstrap-vue'
import flushPromises from 'flush-promises'
import index from '~/pages/index'

const mockAxios = new MockAdapter(axios)

const localVue = createLocalVue()
localVue.use(BootstrapVue)

const yamlData = readFileSync(
  'static/interactive-resume-data-dev-and-test-fixture.yml',
  'utf8'
)

describe('index', () => {
  test('happy path', async () => {
    mockAxios.onGet().reply(200, yamlData)
    const wrapper = mount(index, { localVue })
    await flushPromises()

    // test header rendering
    expect(wrapper.text()).toMatch('Napoleon')

    // display everything by default
    expect(wrapper.text()).toMatch('Nunchuck')

    // test markdown
    expect(wrapper.html()).toMatch(
      '<strong>Nunchuck</strong> sk<strong>illz</strong>'
    )

    // test search filtering
    const searchTextInput = wrapper.find('#searchText')
    searchTextInput.setValue('bow')
    expect(wrapper.text()).toMatch('Bow hunting')
    expect(wrapper.text()).not.toMatch('Nunchuck')

    // test that searching excludes markdown and html tags
    searchTextInput.setValue('skillz')
    expect(wrapper.html()).toMatch('sk<strong>illz</strong>')

    // test display everything again if filter is cleared
    searchTextInput.setValue('')
    expect(wrapper.text()).toMatch('Nunchuck')
  })

  test('error path with response', async () => {
    mockAxios.onGet().reply(500, { error: 'errortext' })

    const wrapper = mount(index, { localVue })
    await flushPromises()
    expect(wrapper.text()).toMatch(/error.*errortext/)
  })

  test('error path without response', async () => {
    mockAxios.onGet().reply(200, null)

    const wrapper = mount(index, { localVue })
    await flushPromises()
    expect(wrapper.text()).toMatch(/TypeError.*null/)
  })
})
