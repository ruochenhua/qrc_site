# 云上铁道

在 railway 目录使用 Node 22 和 npm。运行 `npm ci` 安装依赖，`npm run build` 检查 TypeScript 并更新主页引用的静态包，`npm run preview` 在 http://127.0.0.1:4186/ 提供预览。预览仅提供根目录 index.html 和 assets/railway 里的资源。修改 TypeScript 后先重新构建再刷新。

`npx playwright install chromium` 后运行 `npm test`。已有 Chromium 时可以用环境变量 CHROMIUM_PATH 指定其可执行文件。

## 站点与内容

- [《云上铁道》世界观设定集](WORLD.md) 记录时代背景、魔法工业、交通体系、地区原型、勘察员与公务车厢，并标注待定设定。编写手记、设计铁路地图或准备概念图时可从这里开始。
- 根目录 index.html 包含个人介绍、主页控件与手记。各区段的手记文字在 src/main.ts，区段名称与里程在 src/geography.ts，路段生成规则在 src/route.ts。
- src/scene.ts 负责相机和环境，src/train.ts 与 src/landmarks.ts 负责列车和沿途建筑，src/audio.ts 合成环境音。
- 静态托管只需 index.html 和 assets/railway/，保持相对目录不变。根目录的 _config.yml 供 GitHub Pages 的 Jekyll 构建排除旧项目使用。不要把整个仓库用作未经筛选的公开静态目录。
- 远景是内置 imagegen 生成的全景贴图。车体、路轨、桥、植被、沿途钟楼和飞艇均为运行时生成的三维物体。靠窗机位使用独立的三维车厢内景。

## 远景生成提示词

`assets/railway/sky.png` 使用以下提示词生成。

Use case: stylized-concept. Production asset, an ultrawide panoramic distant skybox background for a cel shaded 3D JRPG world. Extremely wide 3:1 aspect ratio full bleed, no borders. Looking horizontally straight ahead from high on a hill, huge heavenly clear deep cerulean blue sky fading to light cyan, majestic bright puffy sunlit cumulus towers with sharp white edges like a gorgeous hand painted Japanese summer anime background, rich layers of delicate lavender-blue shadows. Lighter scattered small white clouds and long wind streaks across upper middle. At 62% down from top stretches a very distant range of dreamy layered blue alpine mountains with a few snow highlights receding into turquoise haze. Several enchanting, substantial floating islands with rocky tapered bottoms, waterfalls vanishing into the mist, grassy hilltop meadows and clusters of tiny cream buildings and windmills, one island group centered around 38% horizontally and 41% vertically, one on the far right, leaving the central sky open. At the bottom 28% of the frame are sunlit rolling grassy green hills around a turquoise inlet of sea glimpsed through hills, small distant terracotta roof villages, one distant grand steampunk fantasy capital on a distant hill near 62% horizontally, with many copper domes and clock spires. Airy open luminous daylight, sunlight from upper left, fresh blue green palette. Bold graphic silhouettes, painterly texture and stylized cel-shading, crisp delicate details. Everything VERY FAR AWAY. Only distant scenery and sky. Absolutely NO trains, NO vehicles, NO railroad tracks, NO paths, NO foreground objects or framing vegetation or close ups. No people, text or logos.

## 音乐和光照

- src/clouds.ts 在初始化时生成一张可平铺的 256 × 256 单通道云图。src/horizon.ts 让两层云以不同的速度飘过固定远景，湖中倒影共用这两层云。日落时云隙透光，雨天光束淡出。车速影响位移，风和云使用旅途时钟，暂停时一同静止。
- 发布时若修改主页脚本或样式，在 index.html 同步更新对应的资源版本参数。V1.6.3 的脚本和样式均使用 v=1.6.3。

- B 键或音符按钮单独开关背景音乐，M 键或喇叭按钮控制环境音。两路默认关闭，音量在旅途设置里单独调节。暂停列车或切到后台会让两路声音淡出。
- src/music.ts 包含四段区域主题。云海晴岸《晴空慢车》为六八拍，黄铜山谷《铜城报时》为四四拍，风铃原野《麦浪圆舞曲》为三四拍，镜湖长桥《镜湖余光》为慢速四四拍。Web Audio 按小节安排音符，到达新区段后从下一个未排程的小节开始新曲，保留上一曲的尾音。车速只影响列车音效，区域还会影响浪声和回声的强度。
- 四首曲子的单次循环依次约 96、100、80、120 秒。雨夜会收敛高频。src/rain.ts 分别合成雨幕、车顶和玻璃雨滴，三层循环为 7、11、17 秒。靠窗时车外声音减弱，玻璃敲击声偏向所选的窗户一侧。
- src/scenery.ts 生成野花、分层砂岩、草捆和桥灯，沿用区块网格批次。新增细节使用单独的随机序列，调整细节密度时不改变主线路的地标布置。src/landmarks.ts 的树冠、工场和风车仍复用模型。
- src/shapes.ts 的 ground 属性标记普通模型（0）、地面（1）、道砟（2）与隧道外岩层（3）。src/horizon.ts 使用随路线里程定位的 128 × 128 单通道纹理，避免地面颗粒随相机滑动。低处远景比山顶更早融入雾中。
- src/sunlight.ts 从太阳方向生成近景深度图，投影物体使用额外的摄像机图层，草地和轨道只接收阴影。投影方向随日落变化，按表面朝向调整深度偏移。src/horizon.ts 把日照、阴影和远景雾混合。
- 车轮下的接触阴影和车窗照到地面的暖光按每节车厢的位置与朝向近似计算，省电模式也保留。会车结束后立即移除对向列车的光影。src/train.ts 给车身、弧顶和黄铜饰件标记不同的材质编号，换车漆时同步更新。金属和雨中车顶采用随视角变化的近似高光。

## 黄铜山谷远景

`assets/railway/brass.png` 用内置 imagegen 生成。黄铜山谷使用独立的砂岩和工业城全景。其余三段使用 sky.png 的不同取景和雾色。着色器按贴图尺寸和纬度修正比例，过渡区通过雾气淡化两层轮廓。

Use case: stylized-concept. Production SKYBOX for a cel-shaded fantasy railway world. Generate an extremely wide 3:1 ultrawide panoramic matte painting, full bleed. Horizontal view at eye level. Only very distant features. The top 60% is luminous clear teal-blue sky graded down to a soft warm apricot haze at the horizon with immense billowing cream clouds with pale violet shadows, dramatic golden edges and delicate wind streaks, in bright afternoon sunlight from the upper left. Below, many overlapping layers of sunlit ochre and rust sandstone mesas, narrow spires, winding canyons and flat top buttes fading away in the luminous copper mist. The silhouettes of mesa tops extend up to 42% down from top here and there. In the lower middle distance are several very far away compact steampunk industrial settlements nestled into the mesas. A cluster near 38% from the left has ornate Victorian copper domes, slim brick smokestacks with long trails of soft white steam, spired clock towers, tiny golden sunlit windows and a delicate iron viaduct bridging the gap between two mesas. Dreamy bright hand-painted Japanese summer anime scenery, nuanced atmospheric perspective, clean graphic shapes, bold light and shadow, subtly textured brushwork. No close foreground, no close buildings, no visible ground in front, no train, no vehicles or airships, no floating islands, no snow, no green fields, no water, no sun disk, no text or logos or borders.

## 旅途与机位

- 旅途设置中的「省电模式」默认关闭，偏好保存在本机。开启后将画面更新限制在约 30 帧/秒，绘图缓冲区最多约 128 万像素，跳过实时阴影绘制，保留车灯、昼夜和天气。高分屏上细节会稍软。src/playback.ts 只限制渲染频率，行程仍按两次绘制间的时间推进。
- 车漆有松绿、酒红、靛蓝三种。更换车漆会更新本车驾驶室、两节客车和窗框饰条，不影响对向列车，选择保存在本机。
- 旅行手记里的菱形标记显示列车在四区循环线上的位置。区域决定天空、音乐和区域提示，地貌可跨区复用。例如同样的林丘，在海岸保留左侧海面，在原野则扩展到轨道两侧。完整大陆地图仍处在[设定讨论阶段](WORLD.md)。
- 右上角的折页地图按钮或 G 键打开「沿线地图」。箭头随列车移动，标出当前区段、地貌和距下一站的里程。看图时保持原来的行驶或暂停状态，按 Esc 关闭。每圈从出发点算起，晴汐站在 224 米处，风穗站在 1984 米处。
- src/geography.ts 中的 stations 按里程升序排列，站心位于 32 米的整数倍处。站牌、站铃、过站邮戳与地图都以此定位。src/atlas.ts 将区段进度换算成图上曲线的弧长，底图 assets/railway/survey.svg 与 index.html 的线路共用 720 × 436 的坐标范围。
- 按 C 切换列车跟随、车头前望、车厢靠窗、车侧远景、迎面跟拍。竖屏侧拍更靠近车头，外部镜头接近山谷隧道时沿轨道收拢。
- 车厢靠窗时可以点右上角的按钮换到另一侧。浏览器在本机保存机位、车窗朝向、车速、音量及自动隐藏偏好。每次打开仍默认静音。每首配乐在本次旅程里单独记住下一小节。
- 每圈 3328 米，每个完整区域 832 米。默认速度下，开场已进入海岸 92 米，约 74 秒后进入山谷，之后每区约 83 秒。第一圈约 22 秒经过右侧的晴汐站，约 99 至 106 秒进入山谷隧道，约 179 至 186 秒与红色列车交会。使用 M 开启环境音可听到站铃、隧道回声和交会汽笛。
- src/encounters.ts 根据路线种子和圈数安排景物。从第二圈起，山谷隧道与原野会车每圈至少出现其一。隧道长 64 或 96 米。列车经过两站时均不停靠。旅行手记只保留本次旅程最近一站的站名和里程，刷新即重置。
- src/station.ts 生成站台、站房与站牌。src/lake.ts 生成镜湖上的帆船、浑天仪和古桥遗迹。连续三圈可以看到三种湖景，桥两侧的布景随路线变化。
- 风车、飞艇、飞鸟、工厂蒸汽、草木与水面由旅途时钟驱动，不随列车变速。暂停或隐藏页面时，旅途时钟与行驶距离一起停止。
- 在 railway 目录运行 `node review.mjs` 生成固定路线的机位截图，默认目录为 `node_modules/.cache/railway-review`。

## 车厢靠窗 · B2 勘察员工作台

- 在机位菜单中选择「车厢靠窗」，或从默认跟随机位按两次 C。拖动查看桌面和仪表墙，滚轮调节视野。换窗按钮切换到另一侧沿线风景，工作台保留同一布局。
- 点击桌上图纸打开沿线地图，点击皮革手记打开旅行手记，点击台灯切换照明。暂停时仍能操作。台灯开关仅在本次浏览中保留，刷新后重新亮起。地图和手记也可用页首按钮打开。
- 打开「旅途设置 → 车厢陈设」，可分别选择绿釉铜灯或琥珀花灯、车漆镶铜或胡桃木窗框、黄铜圆钟或珐琅方钟。点击「切到靠窗视角」查看搭配。窄屏下拖动画面向左即可看到右墙的挂钟。三项选择随本机偏好保存。
- src/cabinDecor.ts 构建灯罩与钟壳，两种款式共用灯泡、指针和表盘。更换款式会让内景日光阴影缓存失效。琥珀灯的窗上倒影采用与灯罩相配的暖色轮廓。
- src/cabin.ts 在首次使用靠窗机位时创建内景。先画实时路线，再清空深度缓冲并绘制有实际窗口开口的车厢。窗外与车内使用各自的相机，内景复用旅途时间、天气与隧道状态。车漆决定窗框饰边和手记书脊的颜色。
- src/cabinArt.ts 生成胡桃木纹、表盘、接触阴影和供黄铜与搪瓷使用的环境贴图。木纹按木板尺寸铺设。桌面地图复用 survey.svg 和页面中的环线路径。桌上的图纸是静态印刷版，展开后显示实时车位。
- src/cabinLight.ts 根据昼夜、降雨和隧道调整窗外来光和台灯亮度。日光方向固定，缓存窗框和桌面物件的阴影，画幅比例改变时重新计算。省电模式关闭这层投影。
- src/cabinGlass.ts 把雨滴和雾气放在窗玻璃上，随视角移动。灯罩倒影按台灯位置和观察方向近似计算，关灯时消失。金属与玻璃均无需每帧重新渲染镜中场景。
- src/cabinMotion.ts 控制挂在行李架下的罗盘和纪念品、窗帘褶皱与咖啡热气。吊饰摆幅受行驶里程和弯道影响。暂停后转头、换窗或开灯会保留原来的姿态。系统设置为减少动态效果时，这三处保持静止。
- 途经晴汐站（224 米）和风穗站（1984 米）时，窗边分别挂上珐琅灯塔和麦色风车。所有机位都能收集，点击罗盘或纪念品可打开手记。src/souvenirs.ts 按 src/geography.ts 中的站点里程判定，按吊饰标识在本机浏览器存储，每件只收集一次。禁用存储时仅在本页面生效。刷新后里程和最近一次过站邮戳从头记录。
- 内景以坐姿和有限转头范围构图，暂不支持离座行走和自由布置家具。

## 昼夜与天气

- 旅途设置里的时段和天气可以分别选择。两项都默认自动，也可以固定为白昼、黄昏或星夜，搭配晴朗或细雨。浏览器会记住选择。刷新页面后，自动模式从晴朗白昼重新开始。
- src/weather.ts 用旅途时钟计算光照和雨量。昼夜周期为 360 秒，前 90 秒保持日光。每 267 秒根据路线种子安排一场 65 秒的阵雨，包含渐入与渐出。切换车速不改变这两个周期，暂停或隐藏页面则同时冻结它们。
- src/horizon.ts 让天空、水面和远景雾共用时段与雨量。车灯照亮前方，车窗和沿途灯具用顶点标记保留暖光。雨丝按世界坐标生成，车厢靠窗机位另有沿玻璃滑落的水珠。雨声受环境音开关与音量控制，进入隧道时减弱。
