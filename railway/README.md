# 云上铁道

在 railway 目录使用 Node 22 和 npm。运行 `npm ci` 安装依赖，`npm run build` 检查 TypeScript 并更新主页引用的静态包，`npm run preview` 在 http://127.0.0.1:4186/ 提供预览。预览仅提供根目录 index.html 和 assets/railway 里的资源。修改 TypeScript 后先重新构建再刷新。

`npx playwright install chromium` 后运行 `npm test`。已有 Chromium 时可以用环境变量 CHROMIUM_PATH 指定其可执行文件。

## 站点与内容

- 根目录 index.html 包含个人介绍、主页控件与手记。各区段的手记文字在 src/main.ts，区段名称和路段生成规则在 src/route.ts。
- src/scene.ts 负责相机和环境，src/train.ts 与 src/landmarks.ts 负责列车和沿途建筑，src/audio.ts 合成环境音。
- 静态托管只需 index.html 和 assets/railway/，保持相对目录不变。根目录的 _config.yml 供 GitHub Pages 的 Jekyll 构建排除旧项目使用。不要把整个仓库用作未经筛选的公开静态目录。
- 远景是内置 imagegen 生成的全景贴图。车体、路轨、桥、植被、沿途钟楼和飞艇均为运行时生成的三维物体。车窗边框为屏幕叠层。

## 远景生成提示词

`assets/railway/sky.png` 使用以下提示词生成。

Use case: stylized-concept. Production asset, an ultrawide panoramic distant skybox background for a cel shaded 3D JRPG world. Extremely wide 3:1 aspect ratio full bleed, no borders. Looking horizontally straight ahead from high on a hill, huge heavenly clear deep cerulean blue sky fading to light cyan, majestic bright puffy sunlit cumulus towers with sharp white edges like a gorgeous hand painted Japanese summer anime background, rich layers of delicate lavender-blue shadows. Lighter scattered small white clouds and long wind streaks across upper middle. At 62% down from top stretches a very distant range of dreamy layered blue alpine mountains with a few snow highlights receding into turquoise haze. Several enchanting, substantial floating islands with rocky tapered bottoms, waterfalls vanishing into the mist, grassy hilltop meadows and clusters of tiny cream buildings and windmills, one island group centered around 38% horizontally and 41% vertically, one on the far right, leaving the central sky open. At the bottom 28% of the frame are sunlit rolling grassy green hills around a turquoise inlet of sea glimpsed through hills, small distant terracotta roof villages, one distant grand steampunk fantasy capital on a distant hill near 62% horizontally, with many copper domes and clock spires. Airy open luminous daylight, sunlight from upper left, fresh blue green palette. Bold graphic silhouettes, painterly texture and stylized cel-shading, crisp delicate details. Everything VERY FAR AWAY. Only distant scenery and sky. Absolutely NO trains, NO vehicles, NO railroad tracks, NO paths, NO foreground objects or framing vegetation or close ups. No people, text or logos.

## 音乐和光照

- B 键或音符按钮单独开关背景音乐，M 键或喇叭按钮控制环境音。两路默认关闭，音量在旅途设置里单独调节。暂停列车或切到后台会让两路声音淡出。
- src/music.ts 包含四段区域主题。云海晴岸《晴空慢车》为六八拍，黄铜山谷《铜城报时》为四四拍，风铃原野《麦浪圆舞曲》为三四拍，镜湖长桥《镜湖余光》为慢速四四拍。Web Audio 按小节安排音符，到达新区段后从下一个未排程的小节开始新曲，保留上一曲的尾音。车速只影响列车音效，区域还会影响浪声和回声的强度。
- src/sunlight.ts 从太阳方向生成近景深度图，投影物体使用额外的摄像机图层，草地和轨道只接收阴影。src/horizon.ts 把日照、阴影和远景雾混合。

## 黄铜山谷远景

`assets/railway/brass.png` 用内置 imagegen 生成。黄铜山谷使用独立的砂岩和工业城全景。其余三段使用 sky.png 的不同取景和雾色。着色器按贴图尺寸和纬度修正比例，过渡区通过雾气淡化两层轮廓。

Use case: stylized-concept. Production SKYBOX for a cel-shaded fantasy railway world. Generate an extremely wide 3:1 ultrawide panoramic matte painting, full bleed. Horizontal view at eye level. Only very distant features. The top 60% is luminous clear teal-blue sky graded down to a soft warm apricot haze at the horizon with immense billowing cream clouds with pale violet shadows, dramatic golden edges and delicate wind streaks, in bright afternoon sunlight from the upper left. Below, many overlapping layers of sunlit ochre and rust sandstone mesas, narrow spires, winding canyons and flat top buttes fading away in the luminous copper mist. The silhouettes of mesa tops extend up to 42% down from top here and there. In the lower middle distance are several very far away compact steampunk industrial settlements nestled into the mesas. A cluster near 38% from the left has ornate Victorian copper domes, slim brick smokestacks with long trails of soft white steam, spired clock towers, tiny golden sunlit windows and a delicate iron viaduct bridging the gap between two mesas. Dreamy bright hand-painted Japanese summer anime scenery, nuanced atmospheric perspective, clean graphic shapes, bold light and shadow, subtly textured brushwork. No close foreground, no close buildings, no visible ground in front, no train, no vehicles or airships, no floating islands, no snow, no green fields, no water, no sun disk, no text or logos or borders.
