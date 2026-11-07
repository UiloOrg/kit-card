/** 卡片属性。 */
export interface Props {
  /** 标题。 */
  title?: string;
  /** 副标题。 */
  subtitle?: string;
  /**
   * 视觉变体。
   * @default 'outlined'
   */
  variant?: 'outlined' | 'plain' | 'raised';
  /**
   * 内边距。
   * @default 'md'
   */
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

/** 卡片插槽。 */
export interface Slots {
  /** 头部自定义内容。 */
  header: () => unknown;
  /** 头部右侧操作。 */
  extra: () => unknown;
  /** 主体内容。 */
  default: () => unknown;
  /** 底部操作。 */
  footer: () => unknown;
}
