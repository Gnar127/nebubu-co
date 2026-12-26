# NEBUBU 主站维护

从仓库根目录运行 `node scripts/preview.cjs`，在浏览器打开 [本机预览](http://127.0.0.1:8765/)。服务仅监听回环地址。也可直接打开 [index.html](../../index.html)，本地文件模式下部分浏览器会限制海报导出和本地存储。

## 页面与入口

- [index.html](../../index.html) 和 [hub/site.css](../../hub/site.css) 管理主站布局。首页角色、岛屿选择、游戏开发画廊、三支短片与音乐控制在 [hub/site.js](../../hub/site.js)。岛屿在同一标签页内记忆，音乐默认关闭。
- [hub/library.js](../../hub/library.js) 与 [hub/library.css](../../hub/library.css) 是图鉴、每日签与本命测试。沿用 world-data.js 和 assets/art/species_v2。保留 #quiz、#fortune、#index、#codex 与 #nbb-17-berry 等链接。
- [入队相册](../../album/index.html) 收录创始星卜卜与八族居民。主站的居民图鉴、每日一签与本命结果上的小照片会打开对应相册页，例如 [少了一口的蛋糕](../../album/index.html#nbb-17-berry)。链接使用物种 ID，翻页沿用图鉴编号。
- [星屿大世界](../../games/star-isles/README.md) 支持 ?isle=0 到 8 和 ?visit=1 到 64。主站缺少 WebGL 2 时显示原画和静态地图，登岛改为浏览居民。原版长卷在 [story.html](../../story.html)。
- 游戏乐园第一款采用喵喵冲锋队的[独立网页试玩版](../../games/nebubu-rush/index.html)。保留本机进度，不与微信账号或正式存档联通，移除原构建的广告、云服务和调试入口。后续若从游戏仓库重新导入，要复核以上差异和返回链接。
- 第二款当前暂名星卜卜防卫队，取材自项目的 T003 第一章。assets/defense 中是游戏封面与五张正式截图。需要更新时，替换对应媒体并更新 hub/site.js 的 stills 数组即可。主站未收录内部试玩包。
- 星光剧场的蜜糖烘焙街来自 Honey-Lane.mp4，新伙伴集结来自 Nebubu-Loop2-chamber-mobile.mp4，首页可选音乐来自 Nebubu-Loop2-instrumental.mp3。初见星卜卜沿用原站的 nebubu-promo.mp4。主站两张云海背景是针对横竖构图分别生成的静态素材。角色、星核、旋转浮岛均为实时几何模型。

## 修改三维场景

普通页面改动无需打包。修改 [mascot.js](mascot.js)、[stage.js](stage.js) 或星屿游戏共享的 cast.js、pinna.js、houses.js 后再构建。产物为 hub/stage.js。字体与 Three.js 的许可在 assets/hub 内。

[原型卜卜](mascot.js)参照 [v1 设定](../../nebubu-animate/nebubuv1.txt) 和三视图建模。主站的近景会额外生成绒毛，星屿的旅人共用轮廓、五官与花纹。64 位居民由 [cast.js](../../games/star-isles/cast.js) 创建，主站与游戏对话传入 `makeCat(n,true)`。耳廓由 [pinna.js](../../games/star-isles/pinna.js) 生成。修改共享模型后，再运行 `node games/star-isles/build.cjs` 和 `node games/star-isles/tests/lookbook.cjs` 更新离线游戏和[原画对照页](../../nebubu-animate/star-isles/Lookbook.html)。

```powershell
npm install --prefix scripts/hub
npm run build --prefix scripts/hub
node scripts/hub/verify.cjs
```

验证脚本在本机临时端口启动预览服务，覆盖桌面、手机模拟、关闭 WebGL 的降级路径、角色切换、八岛、图鉴和媒体。需要本机 Chrome 或 Edge，可通过 PORTFOLIO_BROWSER 指定 Chromium 可执行文件。输出写入 .verification/hub。

旧版绘本、作品集和原小游戏的回归测试为 `node scripts/verify.cjs`。请先启动本机预览。运行构建和验证命令不会部署。

## 星光剧场

首页直接包含三张封面和视频链接。支持对话框的浏览器会在页内播放。Cloudflare 仅对 wrangler.jsonc 列出的三支短片优先运行 [分段响应脚本](../cinema-worker.mjs)，其余页面保留静态托管。部署构建自动运行 `node scripts/hub/film-sizes.cjs`，以便静态资源缺少长度响应头时也能正确处理视频请求。

本地验证可启动 `wrangler dev --local --port 8773`，再运行 `node scripts/hub/check-films.cjs`。发布后用 `node scripts/hub/check-films.cjs https://gnar127.com` 核对实际返回的分段内容。

## 更新入队相册

图片与故事取自品牌素材中的《星卜卜入队照索引》。导入脚本按 NBB 编号核对姓名和栖息地，跟随索引路径读取正式版本。草莓奶油卜卜的第二版照片在索引的上一级目录。网站保留每张照片的故事，去掉帖尾互动提问与游戏招募说明。

在仓库根目录运行以下命令。将示例路径换成包含索引 HTML 的文件夹。完整导入依赖 FFmpeg 和 libwebp，生成等尺寸 WebP 及 320 像素缩略图。仅更新文案可在第一条命令末尾添加 `--stories-only`。校验和部署均无需原始图片目录。

```powershell
node scripts/hub/import-album.cjs "素材目录/星卜卜入队照"
node scripts/hub/check-album.cjs
node scripts/hub/verify.cjs
```
