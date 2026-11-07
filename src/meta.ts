/** 组件元信息，供文档生成器读取。 */
export const meta = {
  name: 'UCard',
  category: 'layout',
  since: '0.1.0',
  i18n: {
    'zh-CN': { title: '卡片', description: '内容分组容器，支持头部、操作、主体与底部插槽。' },
    'en-US': {
      title: 'Card',
      description: 'Content container with header, actions, body and footer slots.',
    },
  },
} as const;
