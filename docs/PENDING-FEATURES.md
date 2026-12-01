# 待办清单

> 只记未完成的事。已完成项见 git 提交记录，写完的规范见
> [CONTENT-SCHEMA.md](CONTENT-SCHEMA.md) 与 [STYLE-GUIDE.md](STYLE-GUIDE.md)。
>
> **这份文件里的数字只在两种情况下出现**：要么是待补的缺口，要么是
> `npm run validate` / `depth` 当场会报的基线。改动内容后请重跑命令
> 确认，不要把旧数字往下传。

**最近一次核对：2026-12-01**

---

## 待办

### U1 控件尺寸

已统一为三档令牌 `--control-sm|md|lg` + `--control-lh`，
stylelint 已加 `declaration-property-value-allowed-list` 拦截裸值。

**剩余**：三个断点（375 / 768 / 1024+）的视觉复核。

### U2 时间线可读性

已加：泳道内子分层错开、同泳道事件连线、加粗主轴与箭头、纵向列表轴线。

**剩余**：时间线在 `4844fa1` 重做为非线性轴后，相关常量是
`TimelineLayoutB.vue` 里的 `SLOT_STEP`（52）与 `MIN_SEG`。
此前记录的 `MIN_GAP` / `layerStep` 属于已删除的旧实现，不再是待办项。
当前需要复核的是：放大到单世纪、缩小到全域各看一次，确认
`SLOT_STEP` 在两端都不至于挤成一团或过于稀疏。

### U3 事件覆盖（原「事件密度」）

**「每个世纪 ≥ 4 条」这条验收标准已于 2026-11 取消。**

取消的理由：历史事件在史料里本来就不是均匀分布的。先秦两千年留下的
可考节点远少于明清，而近代一段（1912–1949）只有几十年。硬凑配额
只会逼人为了凑数写没有史料支撑的条目，与「没有出处不写进正文」
的第一原则直接冲突。`npm run density` 已从「缺口清单」改为
「覆盖率报告」，不再有达标概念。

**补录清单已单独成文**：[EVENT-OUTLINE.md](EVENT-OUTLINE.md)

那份文档列出从文明起源到 2026 的 **464 条事件大纲**，逐条标注
已做 / 未做，并给出分章与分类型的统计。

**2026-12-01：464 条已全部补齐**（19 章均 100%）。事件 219 → 462。
差额 2 条来自「一稿覆盖多条」，详见该文档的对照表。

**执行顺序见**：[EVENT-BATCH-PLAN.md](EVENT-BATCH-PLAN.md)
按史料可得性分 8 批（元明清 → 宋辽金 → 魏晋 → 秦汉 → 隋唐 →
先秦 → 近代 → 1949 后），每批先补史料库再写事件。**8 批均已完成。**

### U5 人物覆盖（新，2026-12-01）

事件补全期间，**人物一条未加**（395 → 395），史料却从 609 增至 955。
结果是「事件有内容、人物是空的」：

- **零参与者事件 187 条**（原为 0）。其中 126 条显式写
  `participants: []`，另有 61 条连该字段都没有。
- **中华人民共和国政权下人物数为 0**，28 条 1949 后事件全部零参与者。
- **民国人物仅 10 位**。
- 未挂事件的孤立人物 59 位。

零参与者事件按政权分布：中华人民共和国 28、唐 16、先秦 15、
战国 13、汉 13、春秋 13、民国 9、隋 5、传说时代 4、秦 4、其他 9。

成因有两类：一是**没有对应的人物条目**（1949 后全部、屈原、孙武等）；
二是**该事件确实难以指认在场者**（制度类、科技类、灾异类）。

**待做**：优先补 1949 后关键人物，把 28 条事件接上；其余按
`npm run orphans` 的输出逐条判断，能接的接，不能接的保持空并在
正文说明原因。仍遵守「不硬接」原则 —— 宁可留空，不制造史实错误。

### U4 事件按类型筛选

事件已有 `categories` 字段（6 类：政治 / 军事 / 制度 / 文化 / 科技 / 灾异，
见 `src/content.config.ts` 的 `EVENT_CATEGORIES`），但站内没有按类型
查看的入口 —— 时间线只按政权筛选。

**2026-12-01 核实**：`src/components/timeline/TimelineLayoutB.vue` 里只有
`activeLaneId`（按政权泳道切换），没有任何 category 维度的筛选；
`src/pages/` 下也没有 `/events` 索引页，只有 `events/[id].astro` 详情页。

**待做**：在时间线页的政权筛选之外，并列一个类型筛选；或单独做
`/events` 索引页，可按类型与世纪两个维度交叉过滤。

**验收数据**：462 条事件全部带 `categories`，可直接作为筛选功能的
测试用例集。

### P7 人物与事件的关联

- 未出现在任何事件的人物：**59 / 395**（2026-12-01）
- 没有任何参与者的事件：**187 / 462**（2026-12-01）

2026-11 清理时发现 `participants` 长期被当作「相关人物」用，导致 100 处人物生卒与事件年份不符。全部改挂真正在场的参与者后，零参与者事件一度归零。

**但 2026-12 的事件补全使这个数字回升到 187**（详见 U5）。原因是新增的 243 条事件里，大量条目没有可挂的人物条目（尤其 1949 后），或本身难以指认在场者。

剩余未挂事件的 59 位人物，用下面这条命令打印（直接复制即可运行）：

```bash
npm run orphans
```

### 为什么这些挂不上

未挂上的多为思想家、文学家、科学家（道安、慧远、陶渊明、王羲之、韩愈、
柳宗元、玄奘、刘勰、萧统、屈原等），本书的事件体系里没有对应条目。

**不硬接**：往 `participants` 加人涉及「此人是否真的参与此事」的史实判断。
批量填充会制造错误——本仓库有过先例（把前蜀王建的内容写进南宋王坚的条目，
两人拼音相同）。宁可留空。

---

## 不做清单

| 项目 | 原因 |
|---|---|
| `/sources/[id]` 详情页 | 单条史料内容量太小，独立成页价值低于维护成本 |
| 多主题切换（editorial / nocturne） | 已废弃，只保留 classical |
| Tailwind CSS | 已明确不用，原生 CSS + `@layer` |
| `places` 集合 / 地图 | 不在当前范围 |
| 图片 `srcset` / `loading="lazy"` | 全站零 `<img>` |
| 竖排文字 | 用户选择「稍后」 |
| webfont / 字体分片 | 已改用系统字体，首屏字体请求为 0 |
| 固定 Lighthouse 版本 | 字体不再是瓶颈，指标稳定 |

---

## 基线（改动内容后请重跑命令核对）

| 指标 | 数值 | 怎么查 |
|---|---|---|
| 内容规模 | 395 人物 / 462 事件 / 34 政权 / 955 史料 | `npm run validate` |
| 事件脚注 | 462 / 462（无脚注事件 0 条） | `npm run validate` |
| 事件跨书互证 | 462 / 462 | `npm run validate` |
| 事件争议块 | 12 / 462 | `npm run validate` |
| 人物带出处评价 | 395 / 395 | `npm run depth` |
| 人物第二书目 | 395 / 395 | `npm run validate` |
| 字数与小节 | sig=5 161 条、sig=4 265 条，全部达标 | `npm run depth` |
| 事件大纲覆盖 | 464 / 464（19 章均 100%） | `EVENT-OUTLINE.md` |
| 史料类型 | classic（古籍）+ modern（近代文献） | schema 的 `type` 字段 |

> 上表为 2026-12-01 快照。`validate` 与 `depth` 是唯一权威。

> 原有「行内注释」「人物 `disputed`」两行已移除：前者与内容量强相关、
> 每次增补都要重数，价值低于维护成本；后者统计的是 `disputed: true`
> 标记数，而该字段与 `disputes` 块的关系已在 CONTENT-SCHEMA 中说明，
> 不重复计数。

---

## 命令

```bash
npm run validate   # 引用完整性、id 前缀、书目多样性、互证、争议块联动
npm run depth      # 字数与小节完整性
npm run density    # 事件覆盖率报告（按世纪，不设达标线）
npm run check      # TypeScript 类型
npm run lint:css   # 样式令牌约束
npm test           # 纯函数单测 + git hook 单测
npm run build      # 完整构建（含 Pagefind 索引）
```

## 写作样板

字段规范见 [CONTENT-SCHEMA.md](CONTENT-SCHEMA.md) 第 3.1 节。想直接看一份写全的原文，读这四个：

| 文件 | 示范什么 |
|---|---|
| [src/content/events/qin-unify.md](src/content/events/qin-unify.md) | 四小节齐全、跨书互证、行内注释 |
| [src/content/events/sanguo-chibi.md](src/content/events/sanguo-chibi.md) | 6 处行内注释 + `disputes` 差异对照 |
| [src/content/events/tang-an-lushan-end.md](src/content/events/tang-an-lushan-end.md) | 四小节、跨书互证（通鉴 + 旧唐书） |
| [src/content/people/tang-wu-zetian.md](src/content/people/tang-wu-zetian.md) | 评价三类齐备（evaluation / influence / dispute），两个书目 |

人物侧的 gloss 参照 `sanguo-chibi.md` 的写法：只标真正难懂的 2–4 处，
不要逐句翻译。
