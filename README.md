这是“无相智镜Studio”的双入口静态站点：企业 AI 项目落地与 AI 产品转行训练分开表达。

## 本地预览

```bash
cd /Users/Abigale/All_project/20260515zuopinji/jianjing-studio
python3 -m http.server 4173 --bind 127.0.0.1
```

访问 `http://127.0.0.1:4173/`。

## 当前结构

- 双入口首页：`index.html`
- 企业 AI 服务页：`enterprise-ai.html`
- AI 产品转行训练页：`ai-career.html`
- 企业案例数据与渲染：`script.js` 顶部的 `projects`
- 颜色、排版和响应式：`styles.css`
- 线上项目截图素材：`assets/project-*.png`

当前三个展示项目为：

1. AI销售陪练与知识辅助平台
2. 企业员工智能服务台
3. 金牌导师AI

页面末尾的合作弹窗仍为占位入口，后续可按企业合作和课程咨询分别接入微信二维码、邮箱或表单。
