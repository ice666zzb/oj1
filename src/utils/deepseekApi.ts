import type { BreakdownResult } from '../types';

const API_URL = 'https://api.deepseek.com/v1/chat/completions';
const MODEL = 'deepseek-chat';

function getApiKey(): string {
  return import.meta.env.VITE_DEEPSEEK_API_KEY || '';
}

const SYSTEM_PROMPT = `你是一个高效的任务拆解助手。用户会给你一个任务描述，请将任务拆解为 3-6 个具体的子任务。

要求：
1. 每个子任务标题简洁明确（10字以内）
2. 为每个子任务生成一句话备注（可空）
3. 标注优先级：high（紧急重要）、medium（日常）、low（可稍缓）
4. 子任务按执行顺序排列

请只返回 JSON，不要加任何其他文字：
{
  "mainTask": "用户原话",
  "subtasks": [
    { "title": "子任务标题", "note": "备注", "priority": "high|medium|low" }
  ]
}`;

export async function breakdownTask(description: string): Promise<BreakdownResult> {
  const apiKey = getApiKey();

  if (!apiKey) {
    throw new Error('API_KEY_MISSING');
  }

  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: MODEL,
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        { role: 'user', content: description },
      ],
      temperature: 0.7,
      max_tokens: 1024,
    }),
  });

  if (!response.ok) {
    const err = await response.text();
    throw new Error(`API 请求失败 (${response.status}): ${err}`);
  }

  const data = await response.json();
  const content = data.choices?.[0]?.message?.content || '';

  // 从回复中提取 JSON（可能包裹在 ```json ``` 中）
  const jsonMatch = content.match(/\{[\s\S]*\}/);
  if (!jsonMatch) {
    throw new Error('解析失败：API 未返回有效 JSON');
  }

  try {
    const parsed = JSON.parse(jsonMatch[0]);
    return {
      mainTask: parsed.mainTask || description,
      subtasks: parsed.subtasks || [],
    };
  } catch {
    throw new Error('解析失败：JSON 格式异常');
  }
}
