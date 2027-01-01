# AGENTS.md — AI 协作必读（任何窗口开工前先读这个文件）

> 本仓库由多个 AI 窗口并行维护。不遵守本文件规则会直接覆盖别人的工作或让构建失败。

## 1. 这个项目是什么

- 英文简历内容站 `resumepathlab.com`，托管在 Cloudflare Pages
- 目标：通过 Google AdSense 审核 + 联盟营销（Kickresume/ResumeGenius/Zety）
- 受众：美国 entry-level / 无经验求职者（ML、软件、数据方向）
- 内容全部英文；协作者之间的交流用中文

## 2. 技术结构与命令

```
pages/*.md      → 指南源稿（Markdown，36 篇）
legal/*.md      → 合规页源稿（about/contact/privacy-policy/terms/disclaimer；about 含 About the author 节）
build_site.py   → 构建脚本：Markdown → 静态 HTML；顶部 AUTHOR 常量是全站署名笔名，站长可改
validate_build.py → 构建后校验（schema/FAQ/CTA/canonical）
content_queue/  → 100 个预留选题与待发布全文；只有 manifest 标记 ready 才会发布
publish_next.py → 每次校验并移动一篇 ready 文章到 pages/；--check 只校验不改文件
.github/workflows/publish-scheduled-guide.yml → 每周一、三、五 01:17 UTC（北京时间 09:17）自动发布一篇
PRODUCT.md      → 产品、受众、约束与无障碍要求
DESIGN.md       → 当前视觉方向、设计 token、组件与响应式规范
site/           → 构建产物（已提交进仓库，Cloudflare Pages 发布的就是它）
static/keyword-checker.js → ATS 关键词对照工具源脚本（构建时复制到 site/assets/）
site/ats-keyword-checker.html → 构建生成的免费工具页（导航 "ATS checker" 指向它）
site/templates.html → 构建生成的模板下载页（导航 CTA "Free Templates" 指向它）
site/downloads/ → Word 模板 docx
site/assets/og/ → OG 分享图（每页一张 1200x630 png，没有则自动回退 home.png）
```

```bash
python build_site.py       # 构建（改完任何 md 或 py 后必须跑）
python validate_build.py   # 校验
python publish_next.py --check  # 校验下一篇待发布文章，不改文件
python publish_next.py     # 手动将一篇 ready 文章移入 pages/，随后生成 OG、构建、校验再提交
```

## 3. 部署机制（重要）

- **push 到 `main` 分支 ≈ 1 分钟后自动上线**（Cloudflare Pages 连着 GitHub）
- **不想上线就推到功能分支**：`git push origin window-X-主题`，不要 merge
- 上线前务必本地 `python build_site.py` 跑通并提交 `site/` 产物
- 每周一、三、五的发布工作流只处理 `content_queue/manifest.json` 中的 `ready` 文章；`draft` 不是完整内容，禁止改成 ready 凑数。无 ready 文章时不提交
- 发布器会拒绝重复标题/关键词、跨文章 12 词以上重复句，以及 8 词片段 Jaccard 相似度 ≥ 0.20 的候选文章；命中后保留队列并人工复核，禁止为频率降低标准

## 4. 并行协作规则（防撞车）

1. **开工前先 `git pull origin main`**，拿到最新状态
2. 每个窗口一个功能分支，命名 `window-编号-主题`，如 `window-2-cover-letters`
3. 完工后：`git pull --rebase origin main` → 跑构建 → 再 push
4. push 被拒（non-fast-forward）= 有别人推了新东西，**不要 force push**，先 pull 合并
5. **一个主题只能有一页**。动笔前先看第 6 节的页面清单，撞主题就换题，不要写重复内容（Google 会判定关键词自相残杀，伤 SEO 和 AdSense）

## 5. 写新页面的硬性规范

构建脚本的 Markdown 解析器只支持：**`#`/`##`/`###` 标题、`-` 列表、`1.` 列表、`> ` 引用、`**粗体**`、`` `代码` ``**

支持链接 `[text](url)`（2026-09-22 起，渲染成 <a> 标签）。禁止（会原样显示成乱码）：表格 `|`、图片、`---` 分割线、HTML 标签

构建脚本自动生成（源稿里不要手写）：byline 署名行（AUTHOR 常量）、Quick summary 摘要框（取第一节开场段落，≤100 词）、Key takeaways 框（各 `##` 节首句或首条 bullet）、sticky TOC + 移动端折叠 "In this guide"、第 1 节后和文末各一个模板下载框、文末 author box。

文件开头的 YAML frontmatter（`---` 包裹的 title/description 等）会被构建脚本剥离、不渲染；页面元数据一律以 `PAGES` 条目为准，写了 frontmatter 也要同步维护 PAGES。

新页面 checklist：

- [ ] 在 `pages/` 建 `{slug}.md`，1500–1900 词，全英文
- [ ] 结构模仿 `pages/entry-level-machine-learning-engineer-resume.md`（开场 → Who this page is for → 完整示例 → 分步方法 → Common mistakes → Copy-ready 模板 → FAQ）
- [ ] 必须有 `## FAQ` 章节：一行 `## FAQ` + 4–5 个 `### 问题`，每个问题下一段回答（构建脚本按此格式提取 FAQPage 结构化数据，格式错了 schema 就没了）
- [ ] 在 `build_site.py` 的 `PAGES` 列表加条目：
  ```python
  {
      'slug': 'your-slug',            # 和文件名一致
      'category': 'Resume Basics',    # Resume Basics / Machine Learning / Software / Data，首页按它分组、文章页 eyebrow 显示
      'title': '...',                  # 浏览器标题，60 字符内
      'nav': '...',                    # 短名（仅 pillar: True 的页面进顶部导航）
      'keyword': '主关键词',
      'description': '...',            # meta description，155 字符内
      'summary': '...',                # 首页/相关推荐卡片用语，1–2 句
      'template': 'entry-level-ml-engineer-resume-template.docx',  # 决定下载框显示哪个 docx
      'related': ['3-4个已存在的slug'],  # 必须真实存在，否则构建报错
  }
  ```
- [ ] 跑 `python build_site.py && python validate_build.py`，确认新页面有 `Article + FAQPage` schema、`cta=True`
- [ ] 更新 `build_status` 里的篇数/字数统计
- [ ] 承诺类话术禁用：不写"guaranteed interview"之类

## 6. 页面清单（撞题检查用）

| slug | 关键词 |
|---|---|
| entry-level-machine-learning-engineer-resume | entry level machine learning engineer resume（pillar） |
| how-to-write-machine-learning-resume-without-experience | how to write machine learning resume without experience |
| software-engineer-resume-no-experience | software engineer resume no experience |
| entry-level-data-science-resume | entry level data science resume |
| machine-learning-projects-for-resume | machine learning projects for resume beginner |
| machine-learning-resume-summary-examples | machine learning resume summary examples |
| kaggle-projects-for-resume | kaggle projects for resume |
| entry-level-data-analyst-resume | entry level data analyst resume |
| resume-with-no-work-experience | how to write a resume with no work experience |
| ats-friendly-resume-guide | ats friendly resume for tech jobs |
| machine-learning-engineer-cover-letter | machine learning engineer cover letter entry level |
| resume-skills-section-tech | resume skills section tech |
| data-science-internship-resume | data science internship resume |
| python-projects-for-resume | python projects for resume |
| data-science-cover-letter-entry-level | data science cover letter entry level |
| internship-resume-computer-science | computer science internship resume |
| entry-level-software-developer-portfolio | entry level software developer portfolio |
| how-to-list-projects-on-resume | how to list projects on resume |
| entry-level-data-engineer-resume | entry level data engineer resume |
| sql-projects-for-resume | sql projects for resume |

| software-engineer-cover-letter-entry-level | software engineer cover letter entry level |

| data-analyst-intern-resume | data analyst intern resume |

| react-projects-for-resume | react projects for resume |

| machine-learning-intern-resume | machine learning intern resume |

| entry-level-cloud-engineer-resume | entry level cloud engineer resume |

| resume-summary-no-experience | resume summary no experience |

| resume-objective-vs-summary | resume objective vs summary |

| one-page-resume-entry-level | one page resume entry level |

| resume-format-for-fresh-graduates | resume format for fresh graduates |

| resume-coursework-section | relevant coursework on resume |

| resume-gpa-when-to-include | when to include gpa on resume |

| resume-volunteer-work-entry-level | volunteer work on resume entry level |

| resume-part-time-work-transferable-skills | part time work resume transferable skills |

| resume-honors-and-awards-students | honors and awards on student resume |

| resume-certifications-entry-level-tech | certifications on entry level tech resume |

| resume-references-entry-level | references on entry level resume |

合规页（在 `legal/`，不在 PAGES）：about / contact / privacy-policy / terms / disclaimer / editorial-policy

### 建议的下一批主题（未被占用）

- `backend-developer-resume-no-experience` — 无经验后端开发简历
- `data-analyst-portfolio-projects` — 数据分析作品集项目

## 7. 不能动的东西

- `<head>` 里的两个验证 meta：`google-site-verification`、`verify-yeahpromos`（动了 Search Console 和广告联盟验证会失效）
- `AFFILIATE` 链接结构（换链接可以，别删 `rel="sponsored"`）
- canonical / sitemap / robots 生成逻辑
