# 我们的节日 · 中国传统节日文化

Web 前端期末考核作品。纯静态站点，使用 HTML5 + CSS3 + 原生 JavaScript 手写，未使用任何第三方前端框架。

## 一、目录结构

```
chinese-festivals/          ← 站点根目录（提交时整个文件夹上传）
├── index.html              ← 主页（首页）
├── festivals.html          ← 子页 1：节日总览
├── customs.html            ← 子页 2：民俗风俗
├── poetry.html             ← 子页 3：诗词赏析 + 留言表单
├── ai.txt                  ← 全部 AI 提示词
├── README.md               ← 本说明文件
├── css/
│   └── style.css           ← 全站统一样式表
├── js/
│   └── main.js             ← 全站交互脚本
├── images/                 ← 图片素材（7 张原创插画）
├── audio/
│   └── bgm.wav             ← 背景音乐
└── video/
    └── festival-intro.mp4  ← 首页宣传短片（32 秒 / 6.6 MB）
```

## 二、本地预览

直接双击 `index.html` 即可在浏览器中打开。若希望更接近线上环境，可在本站点根目录执行：

```bash
# 任选其一
python -m http.server 8000
# 然后访问 http://localhost:8000
```

## 三、考核要求对照

| 要求 | 实现位置 |
|---|---|
| 首页 + 2 个以上子页面 | 共 4 个页面，导航互相跳转 |
| 导航栏 | 每页顶部固定导航，含当前页高亮、移动端汉堡菜单 |
| 图文展示区 | 首页「何以中国节」、民俗页三大节俗图文区 |
| 卡片布局 | 首页六大节日卡片、总览页逐节细说卡片 |
| 图片排版 | 首页浮动图文、内页横幅、卡片悬停放大 |
| 传统配色 | 中国红 #a62b24 / 鎏金 #c8a15a / 宣纸米白 #f7f1e4 / 墨色 #241d17 |
| CSS 选择器 | 类选择器、后代选择器、伪类（:hover/:focus/:nth-child）、伪元素（::before/::after） |
| 盒子模型 | 统一 `box-sizing: border-box`，配合 padding / border / margin / 阴影 |
| 浮动布局 | `customs.html` 图文区 `.media-text` 左右浮动 + `clear` 清除浮动 |
| 弹性布局 | 导航、卡片内元素、页脚、表单按钮组使用 flex |
| 网格布局 | 卡片区与三列信息块使用 grid + `auto-fit` |
| 背景样式 | 首页大图背景、宣纸渐变底纹、渐变表头 |
| 边框 | 图片装裱描边、提示框虚线边框、卡片顶边色条 |
| hover 交互 | 卡片上浮、导航下划线展开、按钮位移、图片放大 |
| 表格 | 总览页节日一览表、南北年俗对比表（斑马纹 + 悬停高亮） |
| 无序 / 有序列表 | 导航、快速导航、`list-deco` 无序列表、`list-num` 有序列表、时间轴 `ol` |
| 表单控件 | `poetry.html` 文本框、邮箱、下拉框、复选框、单选框、多行文本、提交 / 重置按钮 |
| 音频 | 首页背景音乐（可播放、唱片图标随播放旋转） |
| 视频 | 首页嵌入 MP4 短片（controls + poster） |
| 动画 | 滚动渐显、下拉提示线、唱片旋转、选项卡淡入、按钮过渡 |
| JavaScript 交互 | 导航折叠、滚动渐显、返回顶部、春节倒计时、诗词选项卡、表单校验与本地留言 |
| 页脚 | 版权声明、制作人员、联系方式四栏结构 |
| 无空链接 | 所有链接均指向有效页面、锚点或外部地址 |

## 四、部署到 GitHub Pages

1. 在 GitHub 新建仓库，仓库名建议 `chinese-festivals`（也可用 `用户名.github.io` 形式）。
2. 在 `chinese-festivals` 文件夹内初始化并推送：

```bash
git init
git add .
git commit -m "feat: 中国传统节日文化网站"
git branch -M main
git remote add origin https://github.com/<你的用户名>/chinese-festivals.git
git push -u origin main
```

3. 仓库页面 → **Settings → Pages** → Source 选择 `Deploy from a branch`，分支选 `main`、目录选 `/ (root)` → Save。
4. 等待 1～2 分钟，访问地址为：

```
https://<你的用户名>.github.io/chinese-festivals/
```

> 注意：`index.html` 必须位于仓库根目录（即上传的是 `chinese-festivals` 文件夹里的内容本身，而不是外层文件夹）。

## 五、演示视频与 PPT

- 网站首页已嵌入 `video/festival-intro.mp4`（原创插画合成，32 秒，6.6 MB，符合「3 分钟以内、10 MB 以内」的要求）。
- 若老师要求的是**项目实操演示**（录屏讲解设计思路与功能），录制后可命名同样的文件名覆盖 `video/festival-intro.mp4`，页面无需改动即可播放新视频。
- 压缩视频可用剪映 / HandBrake，导出时选择 720p、码率 1.5 Mbps 左右即可控制在 10 MB 内。

### 3 分钟讲稿提纲

1. **0:00–0:30 选题与思路**：为什么选传统节日——时间刻度与情感共鸣；确定四个页面结构。
2. **0:30–1:00 视觉设计**：朱红 + 鎏金 + 宣纸米白；印章 Logo、祥云分隔、装裱式图片；七张原创插画统一风格。
3. **1:00–2:10 功能演示**：首页大图 → 卡片悬停 → 倒计时 → 诗词选项卡切换 → 表单校验与留言保存 → 背景音乐与短片播放。
4. **2:10–2:40 技术要点**：浮动图文 + 清除浮动、grid 卡片自适应、IntersectionObserver 滚动渐显、localStorage 本地留言、媒体查询响应式。
5. **2:40–3:00 总结**：不依赖框架、代码规范注释完整；后续可扩展节日地图与音频讲解。

## 六、说明

- 全部图片、音频、视频均由 AI 依据 `ai.txt` 中的提示词生成，为原创素材，可直接提交。
- 页脚中的邮箱、电话、GitHub 链接为占位信息，提交前请替换为你本人的真实信息。
- 留言表单不连接后台，数据保存在浏览器 localStorage 中，适合纯静态演示。