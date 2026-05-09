# Architecture Map

## 项目概览
纯静态个人网站"我的小世界"，8 个生活板块。

## 文件职责

### 页面文件
| 文件 | 职责 |
|------|------|
| index.html | 首页，8 个板块卡片导航 |
| personal.html | 个人板块：个人信息 + 轨迹 tab（6 子类别）+ 日程 tab（localStorage 任务清单） |
| dog.html | 狗狗板块：宠物档案 + 日常记录 |
| cooking.html | 菜谱板块：下厨记录 |
| outfits.html | 穿搭板块：每日穿搭 |
| inspiration.html | 灵感板块：灵感笔记 |
| favorites.html | 好物分享板块 |
| watching.html | 观影追剧板块 |
| crafts.html | 手工板块 |

### 样式与脚本
| 文件 | 职责 |
|------|------|
| css/style.css | 全局样式：变量、导航、卡片、个人信息区、轨迹卡片/详情、日程任务、响应式 |
| js/main.js | 全局交互：菜单、tab 切换、折叠面板、灯箱、回到顶部、轨迹卡片点击、日程任务 CRUD (localStorage) |

### 数据存储
| 键 | 用途 |
|------|------|
| localStorage `myworld_tasks` | 日程任务列表 JSON：[{id, text, done}] |

### 记忆库
| 文件 | 职责 |
|------|------|
| memory-bank/design-document.md | 设计文档，定义范围和交互 |
| memory-bank/tech-stack.md | 技术栈决策 |
| memory-bank/implementation-plan.md | 分步实施计划 |
| memory-bank/progress.md | 执行进度日志 |
| memory-bank/architecture.md | 本文件，架构地图 |
