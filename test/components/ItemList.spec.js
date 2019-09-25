import { mount } from '@vue/test-utils'
import ItemList from '~/components/ItemList'

describe('ItemList', () => {
  test('works', () => {
    const wrapper = mount(ItemList, {
      propsData: {
        listName: 'my list',
        itemList: [{ id: 'item id', desc: 'item desc' }],
      },
    })
    expect(wrapper.text()).toMatch(/my list.*item id.*item desc/ms)
  })
})
