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

## 旅途与机位

- 按 C 切换列车跟随、车头前望、车厢靠窗、车侧远景、迎面跟拍。竖屏侧拍更靠近车头，外部镜头接近山谷隧道时沿轨道收拢。
- 车厢靠窗时可以点右上角的按钮换到另一侧。浏览器在本机保存机位、车窗朝向、车速、音量及自动隐藏偏好。每次打开仍默认静音。每首配乐在本次旅程里单独记住下一小节。
- 每圈 2048 米。第一圈正常速度约 19 至 26 秒经过右侧的晴汐站，约 70 秒进入山谷隧道，约 118 秒与红色列车交会。使用 M 开启环境音可听到站铃、隧道回声和交会汽笛。
- src/encounters.ts 根据路线种子和圈数安排景物。从第二圈起，山谷隧道与原野会车每圈至少出现其一。隧道长 64 或 96 米。海岸的晴汐站和原野的风穗站逐圈交替，列车经过时不停靠。旅行手记只保留本次旅程最近一站的站名和里程，刷新即重置。
- src/station.ts 生成站台、站房与站牌。src/lake.ts 生成镜湖上的帆船、浑天仪和古桥遗迹。连续三圈可以看到三种湖景，桥两侧的布景随路线变化。
- 风车、飞艇、飞鸟、工厂蒸汽、草木与水面由旅途时钟驱动，不随列车变速。暂停或隐藏页面时，旅途时钟与行驶距离一起停止。
- 在 railway 目录运行 `node review.mjs` 生成固定路线的机位截图，默认目录为 `node_modules/.cache/railway-review`。

## 昼夜与天气

- 旅途设置里的时段和天气可以分别选择。两项都默认自动，也可以固定为白昼、黄昏或星夜，搭配晴朗或细雨。浏览器会记住选择。刷新页面后，自动模式从晴朗白昼重新开始。
- src/weather.ts 用旅途时钟计算光照和雨量。昼夜周期为 360 秒，前 90 秒保持日光。每 267 秒根据路线种子安排一场 65 秒的阵雨，包含渐入与渐出。切换车速不改变这两个周期，暂停或隐藏页面则同时冻结它们。
- src/horizon.ts 让天空、水面和远景雾共用时段与雨量。车灯照亮前方，车窗和沿途灯具用顶点标记保留暖光。雨丝按世界坐标生成，车厢靠窗机位另有沿玻璃滑落的水珠。雨声受环境音开关与音量控制，进入隧道时减弱。
