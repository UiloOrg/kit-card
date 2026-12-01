import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';

import UCard from '../src/UCard.vue';

describe('UCard', () => {
  it('渲染标题、副标题与头/脚插槽', () => {
    const wrapper = mount(UCard, {
      props: { title: '应用', subtitle: '已安装' },
      slots: { extra: '更多', default: '内容', footer: '操作' },
    });
    expect(wrapper.text()).toContain('应用');
    expect(wrapper.text()).toContain('已安装');
    expect(wrapper.text()).toContain('更多');
    expect(wrapper.text()).toContain('内容');
    expect(wrapper.find('.u-card__footer').text()).toBe('操作');
  });

  it('应用变体与内边距类名', () => {
    const wrapper = mount(UCard, { props: { variant: 'raised', padding: 'lg' } });
    expect(wrapper.classes()).toEqual(
      expect.arrayContaining(['u-card--raised', 'u-card--padding-lg']),
    );
  });

  it('渲染封面并支持悬停抬升', () => {
    const wrapper = mount(UCard, {
      props: { hoverable: true },
      slots: { cover: '<img class="cover" alt="" />' },
    });
    expect(wrapper.classes()).toContain('is-hoverable');
    expect(wrapper.find('.u-card__cover .cover').exists()).toBe(true);
  });
});
