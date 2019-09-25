import { mount } from '@vue/test-utils'
import ItemLineItem from '~/components/ItemLineItem'

describe('ItemLineItem', () => {
  test('works', () => {
    const wrapper = mount(ItemLineItem, {
      propsData: { item: { id: 'item-id', desc: 'item-desc' } },
    })
    expect(wrapper.text()).toMatch(/item-id.*item-desc/ms)
  })
})
