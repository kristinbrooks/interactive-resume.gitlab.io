import { mount } from '@vue/test-utils'
import ItemsList from '~/components/ItemsList'

describe('ItemsList', () => {
  test('works', () => {
    const wrapper = mount(ItemsList, {
      propsData: { skills: [{ desc: 'skill-desc' }] },
    })
    expect(wrapper.text()).toMatch('skill-desc')
  })
})
