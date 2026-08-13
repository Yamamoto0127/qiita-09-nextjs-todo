// types/task.ts

export type Task = {
  id: number;        // 一意のID
  title: string;     // タスク内容
  completed: boolean; // 完了状態（true: 完了、false: 未完了）
};
