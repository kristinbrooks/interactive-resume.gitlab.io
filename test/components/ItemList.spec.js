import { mount } from '@vue/test-utils'
import ItemList from '~/components/ItemList'

describe('ItemList', () => {
  test('works', () => {
    const wrapper = mount(ItemList, {
      propsData: { skills: [{ desc: 'skill-desc' }] },
    })
    expect(wrapper.text()).toMatch('skill-desc')
  })
})
