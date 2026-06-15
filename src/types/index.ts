/** 古风六色分类 */
export type CategoryColor =
  | 'vermillion'  // 朱砂
  | 'indigo'      // 藏蓝
  | 'celadon'     // 青瓷
  | 'gold'        // 鎏金
  | 'sandalwood'  // 紫檀
  | 'sienna';     // 赭石

/** 优先级 */
export type Priority = 'high' | 'medium' | 'low';

/** 筛选模式 */
export type FilterMode = 'all' | 'active' | 'done';

/** 意境心情 */
export type Mood = '晴' | '雨' | '风' | '雪' | '雾' | '雷';

/** 单条待办 */
export interface Task {
  id: number;
  title: string;
  note: string;
  color: CategoryColor;
  due: string;
  priority: Priority;
  starred: boolean;
  done: boolean;
  createdAt: string;
}

/** 分类配色配置 */
export interface CategoryConfig {
  stripe: string;
  bg: string;
  label: string;
}

/** 创建/更新待办时的表单数据 */
export interface TaskFormData {
  title: string;
  note: string;
  color: CategoryColor;
  due: string;
  priority: Priority;
}

/** 统计信息 */
export interface TaskStats {
  total: number;
  done: number;
  important: number;
  percent: number;
}

/** DeepSeek 拆解的子任务项 */
export interface SubtaskItem {
  title: string;
  note: string;
  priority: Priority;
}

/** DeepSeek 拆解结果 */
export interface BreakdownResult {
  mainTask: string;
  subtasks: SubtaskItem[];
}

/** 金箔碎片 */
export interface ConfettiPiece {
  id: number;
  symbol: string;
  left: string;
  top: string;
  fontSize: string;
  animationDuration: string;
  animationDelay: string;
  color: string;
}
