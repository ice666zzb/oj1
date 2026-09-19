import type { CategoryColor, CategoryConfig, Mood, Priority } from '../types';

/** 古风六色分类配置 */
export const CATEGORY_CONFIG: Record<CategoryColor, CategoryConfig> = {
  vermillion:  { stripe: '#c23a2b', bg: '#1f1412', label: '朱砂' },
  indigo:      { stripe: '#4a6a8a', bg: '#12181f', label: '藏蓝' },
  celadon:     { stripe: '#5a8a7a', bg: '#121a16', label: '青瓷' },
  gold:        { stripe: '#c4a45a', bg: '#1a1812', label: '鎏金' },
  sandalwood:  { stripe: '#6a4a7a', bg: '#16121a', label: '紫檀' },
  sienna:      { stripe: '#a0523c', bg: '#1a1412', label: '赭石' },
};

/** 颜色选项列表（用于选择器渲染） */
export const COLOR_OPTIONS: { key: CategoryColor; label: string; hex: string }[] = [
  { key: 'vermillion', label: '朱砂', hex: '#c23a2b' },
  { key: 'indigo',     label: '藏蓝', hex: '#4a6a8a' },
  { key: 'celadon',    label: '青瓷', hex: '#5a8a7a' },
  { key: 'gold',       label: '鎏金', hex: '#c4a45a' },
  { key: 'sandalwood', label: '紫檀', hex: '#6a4a7a' },
  { key: 'sienna',     label: '赭石', hex: '#a0523c' },
];

/** 意境心情列表（渲染顺序与文案的唯一数据源） */
export const MOOD_OPTIONS: { key: Mood; desc: string }[] = [
  { key: '晴', desc: '心朗如晴' },
  { key: '雨', desc: '静听风雨' },
  { key: '风', desc: '清风徐来' },
  { key: '雪', desc: '白雪皑皑' },
  { key: '雾', desc: '雾里看花' },
  { key: '雷', desc: '雷霆万钧' },
];

/** 古诗词名言库 */
export const QUOTES: string[] = [
  '莫愁前路无知己，天下谁人不识君。',
  '长风破浪会有时，直挂云帆济沧海。',
  '山重水复疑无路，柳暗花明又一村。',
  '宝剑锋从磨砺出，梅花香自苦寒来。',
  '纸上得来终觉浅，绝知此事要躬行。',
  '博观而约取，厚积而薄发。',
  '不以物喜，不以己悲。',
  '千磨万击还坚劲，任尔东西南北风。',
  '海纳百川，有容乃大。',
  '路漫漫其修远兮，吾将上下而求索。',
  '非淡泊无以明志，非宁静无以致远。',
  '会当凌绝顶，一览众山小。',
];

/** 优先级标签 */
export const PRIORITY_LABELS: Record<Priority, string> = {
  high: '紧急',
  medium: '日常',
  low: '闲暇',
};

/** localStorage 键名 */
export const STORAGE_KEY = 'moyun_tasks';
export const MOOD_KEY = 'moyun_mood';
