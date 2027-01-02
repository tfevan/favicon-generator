// @vitest-environment jsdom
import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import IconList from '@/components/IconList.vue'

const icons = [{ fileName: 'favicon.ico', size: 48, blob: new Blob(), url: 'blob:icon' }]

describe('IconList', () => {
  it('lists every icon', () => {
    const wrapper = mount(IconList, { props: { icons, busy: false } })

    expect(wrapper.findAll('li')).toHaveLength(1)
    expect(wrapper.text()).toContain('favicon.ico')
  })

  it('requests a ZIP download', async () => {
    const wrapper = mount(IconList, { props: { icons, busy: false } })

    await wrapper.find('button').trigger('click')

    expect(wrapper.emitted('downloadAll')).toHaveLength(1)
  })

  it('disables downloads while rendering', () => {
    const wrapper = mount(IconList, { props: { icons, busy: true } })

    expect(wrapper.findAll('button:disabled')).toHaveLength(2)
  })
})
