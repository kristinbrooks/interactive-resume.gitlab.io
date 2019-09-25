import { mount } from '@vue/test-utils'
import ItemList from '~/components/ItemList'

describe('ItemList', () => {
  test('works', () => {
    const wrapper = mount(ItemList, {
      propsData: { items: [{ id: 'item-id', desc: 'item-desc' }] },
    })
    expect(wrapper.text()).toMatch(/item-id.*item-desc/ms)
  })
})
