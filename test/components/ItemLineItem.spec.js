import { mount } from '@vue/test-utils'
import ItemLineItem from '~/components/ItemLineItem'

describe('ItemLineItem', () => {
  test('works', () => {
    const wrapper = mount(ItemLineItem, {
      propsData: { skill: { desc: 'skill-desc' } },
    })
    expect(wrapper.text()).toMatch('skill-desc')
  })
})
