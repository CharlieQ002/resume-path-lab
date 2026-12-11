# 原始抓取受阻记录

抓取客户端：Python 3.13 标准库 `urllib`，未自定义或伪装 User-Agent，未绕过防护，未并发请求。

按顺序请求三次，均返回：

- 状态：`HTTP Error 403: Forbidden`
- 响应正文原文：`error code: 1010`
- Content-Type：`text/plain; charset=UTF-8`
- X-Robots-Tag：未返回

具体 URL：

1. `https://resumepathlab.com/robots.txt` → `robots.txt`、`robots.txt.error`
2. `https://resumepathlab.com/sitemap.xml` → `sitemap.xml`、`sitemap.xml.error`
3. `https://resumepathlab.com/` → `home.html`、`home.html.error`

完整状态与响应头字段见 `metadata.json`。收到连续 403 后停止该客户端的后续抓取，未用其他 UA 重试。

旁证（不与原始字节抓取混为一谈）：

- 内置浏览器可正常打开并使用线上 ATS 工具。
- Search Console 的旧文章检查显示 `URL is on Google`、`Page is indexed`。
- 新工具的线上收录请求完成，显示 `Indexing requested` 和 `URL was added to a priority crawl queue`。
- Search Console 的 Sitemaps 页显示 `/sitemap.xml` 于 2026-12-07 读取成功，发现 33 页；2026-12-11 重新提交后显示 `Sitemap submitted successfully`。

因此，本报告不将 error 1010 直接解释为 Googlebot 被屏蔽，也不建议仅凭这一条修改 Cloudflare。
