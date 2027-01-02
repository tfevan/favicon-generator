// @vitest-environment jsdom
import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import UploadDropzone from '@/components/UploadDropzone.vue'

const file = new File(['x'], 'logo.png', { type: 'image/png' })

describe('UploadDropzone', () => {
  it('emits the dropped file', async () => {
    const wrapper = mount(UploadDropzone, { props: { compact: false, fileName: '' } })

    await wrapper.trigger('drop', { dataTransfer: { files: [file] } })

    expect(wrapper.emitted('select')).toEqual([[file]])
  })

  it('emits the browsed file', async () => {
    const wrapper = mount(UploadDropzone, { props: { compact: false, fileName: '' } })
    const input = wrapper.find('input')
    Object.defineProperty(input.element, 'files', { value: [file] })

    await input.trigger('change')

    expect(wrapper.emitted('select')).toEqual([[file]])
  })

  it('shows the file name in compact mode', () => {
    const wrapper = mount(UploadDropzone, { props: { compact: true, fileName: 'logo.png' } })

    expect(wrapper.text()).toContain('logo.png')
  })
})
