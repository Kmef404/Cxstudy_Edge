# Cxstudy_Edge

超星/学习通页面打印前的清理脚本，按页面类型分成两个文件，按需取用。

| 文件 | 适用页面 | 做法 |
| --- | --- | --- |
| `Cxstudy_Edge章节测试.js` | 章节测试、题目练习页 | 删除干扰节点 + 重算 iframe 高度 + 禁止跨页拆分 |
| `Cxstudy_Edge作业考试.js` | 作业详情、考试页面 | 一条样式隐藏干扰块，并把左侧栏撑满 |

## 用法

1. 在 Edge 打开题目页面（进入打印预览之前）。
2. 按 F12 打开开发者工具，切到 Console。
3. 把对应脚本全文粘进去回车运行。
4. 控制台有输出或页面变化后，再点页面上的打印。

## 章节测试脚本做了什么

1. 删除答案、知识点、上下题切换、AI 助手等节点（`.myAnswerBx`、`.answerKeyBx`、`.knowledgePointBx`、`.prev_title`、`#selector`、`#prevNextFocus`、`.cx-robot-wrapper`、`#aiAssistant`），包括嵌套在 iframe 里的。
2. 逐个按 iframe 实际内容高度重设高度，避免打印时题目被截断或留大片空白。
3. 给题目容器设置禁止跨页拆分，并放开 overflow，让一道题尽量落在同一页。

## 作业考试脚本做了什么

一条 `style` 注入，用 `display:none` 隐藏下面这些块，不改节点：

- 答题卡：`#rightHeight`、`.fanyaMarking_right`
- 答案解析：`.analysisDiv`
- 我的答案：`.mark_answer span.colorDeep`（保留“正确答案”）
- 得分与对错：`.mark_score`
- 顶部信息栏：`.infoHead`
- AI 讲解：`a.aiAssistant`

同时把 `.fanyaMarking_left` 擑到 100% 宽，避免答题卡那一列留下空白。

## 说明

- 两个脚本都只改当前页面的 DOM 与样式，不发送任何网络请求。
- 页面刷新后需要重新运行一次。
- 作业考试脚本用隐藏而不是删除，页面自身脚本不会因为节点消失报错。
- 学习通改版后类名可能变化，选择器都集中在文件开头，改一处即可。
