# ha-house3d — Home Suite 户型 3D 套件

自建的静态户型展示与装修设计站点，线上地址：https://su.dawinai.com

纯静态站点（HTML/CSS/JS + 图片/视频资源），无后端、无构建步骤，任意静态托管即可运行。

## 功能

- **三套户型**：傲璟86方06、85㎡两房两卫、钧明城3-1801・135㎡
- **装修设计（designer/）**：空间与家具编辑，三套户型各一个页面
  （`aojing-06.html`、`custom-85.html`、`plan135.html`）
- **全屋漫游（advanced/）**：Three.js 3D 漫游 + AI 实景帧混合
  - `aojing.html` / `custom85.html`：漫游页，含实景帧切换（`real/`、`real-custom85/`、`real-plan135/`）
  - 60 秒 AI 实景漫游视频（`advanced/real/tour.mp4`）
  - `person.html` 等：小人平面漫游（纯俯视，30 秒视频）
- **智能家居（smart/）**：户型平面与设备控制演示页
- 首页 `index.html` + `suite.js` + `homes.json`：户型入口与数据

> 说明：Three.js 漫游是渲染级而非照片级；AI 实景帧存在空间漂移，
> 仅用于空间感与路线顺序参考，不作验收依据。

## 目录结构

```
public/                 # 站点根目录（部署时作为 webroot）
├── index.html          # 首页入口
├── suite.js            # 首页逻辑
├── homes.json          # 户型数据
├── convert.js          # 数据转换工具脚本
├── designer/           # 装修设计（三套户型编辑页 + vendor 依赖）
├── advanced/           # 全屋漫游 / 小人漫游 / 实景帧与视频
│   ├── real/           # 傲璟实景帧 + tour.mp4
│   ├── real-custom85/  # 85㎡实景帧
│   └── real-plan135/   # 135㎡实景帧
└── smart/              # 智能家居演示
docs/
└── deployment.md       # 部署过程与运维说明
```

## 本地预览

```bash
cd public
python3 -m http.server 8080
# 打开 http://localhost:8080
```

或任意静态服务器（nginx、Caddy、`npx serve` 等），根目录指向 `public/`。

## 编辑约定（重要）

- 空间/家具编辑在「装修设计」（designer/）里做；
  House 3D 里的编辑在同步时会被覆盖，不要在那里改。
- 「样板间体验」入口已于 2026-12-09 移除，不要加回。
- 静态资源有浏览器/CDN 缓存，更新后看不到变化先强刷或加版本号参数。

## 部署

见 [docs/deployment.md](docs/deployment.md)：静态托管、nginx 示例、
Cloudflare Tunnel 接入、更新同步流程与缓存注意事项。

## 相关开源项目评估

本项目为自建静态站，**未直接整合**下列项目的代码。2026-12-16 对 9 个
开源户型/家居 3D 项目做了评估，结论是保留现有底座、按模块借鉴：

| 项目 | 评估要点 | 结论 |
| --- | --- | --- |
| [egmalt/house-planner](https://github.com/egmalt/house-planner) | 预算/工程量/价格目录独一档；React 重栈、需 PHP | 借预算模块思路 |
| [laanlabs/openPlan3D](https://github.com/laanlabs/openPlan3D) | 墙体编辑、房间识别、导出（SVG/DXF/PDF）最强；Svelte 栈、非纯静态 | 参照墙体编辑与导出设计 |
| [Mastershort/neonplan3d](https://github.com/Mastershort/neonplan3d) | 灯光（13 类灯具/太阳轨迹/昼夜）与眼高漫游最贴需求；与 Home Assistant 深耦合 | 借灯光参数与漫游交互 |
| [wy51ai/floorplan-3d](https://github.com/wy51ai/floorplan-3d) | 单文件、60+ 程序化家具、日照/夜景滑块；户型硬编码、已停更 | 作家具原型来源（保留 MIT 声明） |
| [ecy88214/FloorPlan-3D-OpenSource](https://github.com/ecy88214/FloorPlan-3D-OpenSource) | Vue3+Three，build 后纯静态、依赖最轻；小社区、已停滞 | 纯静态形态可参照 |
| [charmlinn/blueprint3d-modern](https://github.com/charmlinn/blueprint3d-modern) | TS 核心库（墙图模型）；无导出/漫游/预算、已停更 | 不作底座，仅模型参考 |
| [o3LL/floorplan-editor](https://github.com/o3LL/floorplan-editor) | 真画墙、墙几何（miter/洞口切割）、STL 导出；其余皆弱 | 轻量墙几何可审计参考 |
| [cvdlab/react-planner](https://github.com/cvdlab/react-planner) | 2016 年老项目，React16+Redux；近期不活跃 | 仅历史架构参考 |
| [hazhirrashidi/floorplan-3d](https://github.com/hazhirrashidi/floorplan-3d) | 与 wy51ai 逐项对应，疑似衍生且归属声明存疑 | **明确避免，不作代码来源** |

注：以上项目代码均为 MIT，但家具模型/纹理/图片等资产许可需逐项另行核查。
