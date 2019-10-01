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
  describe('happy path', () => {
    let wrapper

    beforeEach(async () => {
      mockAxios.onGet().reply(200, yamlData)
      wrapper = mount(index, { localVue })
      await flushPromises()
    })

    test('data loading and rendering', () => {
      // test header rendering
      expect(wrapper.text()).toMatch('Napoleon')

      // test list name
      expect(wrapper.text()).toMatch('jobs')

      // test item name
      expect(wrapper.text()).toMatch("friggin' crossbow")

      // test item description
      expect(wrapper.text()).toMatch('hunting skills')
    })

    test('date formatting', () => {
      // test date formatting
      expect(wrapper.html()).toMatch('7.2001&nbsp;-') // nonbreaking space
      expect(wrapper.text()).toMatch(/7.2001\s-\s8.2001/) // start and end
      expect(wrapper.text()).toMatch(/12.2002\s-\scurrent/) // start, no end
      expect(wrapper.text()).toMatch(/until\s11.2004/) // end, no start
      expect(wrapper.text()).toMatch(/hunter\s+current\s+Hunted/) // no start or end
    })

    test('markdown', () => {
      // test markdown
      expect(wrapper.html()).toMatch(
        '<strong>Nunchuck</strong> sk<strong>illz</strong>'
      )
    })

    test('searching', () => {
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
  })

  describe('error path', () => {
    test('with response', async () => {
      mockAxios.onGet().reply(500, { error: 'errortext' })

      const wrapper = mount(index, { localVue })
      await flushPromises()
      expect(wrapper.text()).toMatch(/error.*errortext/)
    })

    test('without response', async () => {
      mockAxios.onGet().reply(200, null)

      const wrapper = mount(index, { localVue })
      await flushPromises()
      expect(wrapper.text()).toMatch(/TypeError.*null/)
    })
  })
})
