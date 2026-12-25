# Silicon Studio · LVS 02 · 原理图连接图

[中文课堂 · CAST](https://gateultra.github.io/lvs-lesson2/?lang=zh&voice=cast) · [中文配音](https://gateultra.github.io/lvs-lesson2/?lang=zh&voice=zh) · [English lesson](https://gateultra.github.io/lvs-lesson2/?lang=en&voice=cast) · [练习](https://gateultra.github.io/lvs-lesson2/?lang=zh&voice=cast&view=practice) · [三关挑战](https://gateultra.github.io/lvs-lesson2/?lang=zh&voice=cast&view=challenge&case=1) · [第三关](https://gateultra.github.io/lvs-lesson2/?lang=zh&voice=cast&view=challenge&case=3)

**Schematic Connectivity Graph** · 两张画法不同的原理图，接线是否相同？跟着克劳德·香农和詹姆斯·克拉克·麦克斯韦，从原理图抽取器件、网络和带引脚标记的边，再逐项核对。

## 课堂与实验室

- 正片有四处操作题。答对后听完点评自动续播，也可取消「遇到操作题自动暂停」。讲稿、笔记时间点和图文目录都能跳转。
- CAST 使用 Andrew 美式英语与 Thomas 英式英语双人配音。另有英式、美式、印度英语和普通话。CC 可单独选择中、英、德、西、法、日、韩七种字幕，或关闭。人物对白为教学创作，声音为合成配音。
- 手机支持横竖屏、缩放和平移。若浏览器拦截自动发声，点声音按钮即可恢复。笔记和进度保存在当前浏览器。
- 每次进入实验室默认从第一关开始。历史成绩和本轮进度分开，可以选择指定关卡。命令行只解释列出的教学命令，输入前缀可用 Tab 补全。

1. 阅读镜像反相器，重建六条连接。
2. 沿中间网络核对两级反相器，修复错接的漏极。
3. U17 工单的计数和网络度数都正确。先用引脚证据确定两个匿名网络，再从 18 条记录中定位错接，复核并导出 JSON 报告。

本课按既定器件映射比较 G、D、S 记录。工单为教学仿真，使用给定的提取记录。

## 本地使用与维护

下载并解压仓库，Windows 可双击 `START_PREVIEW.cmd`。也可执行 `python -B serve_site.py --port 9036` 后访问 [本机预览](http://127.0.0.1:9036/?lang=zh&voice=cast)。

- `site/` 是完整静态网页。主分支更新后由 GitHub Actions 将该目录部署到 Pages。网页播放所需的图片、字体和音频已随仓库提供。
- `production/` 包含讲稿、教学数据和中英两条主轨的七语字幕。`site/score.js` 与 `site/timing.js` 保存播放时间轴。
- `node tools/check-model.cjs` 验证判定逻辑。`python -B tools/check-serving.py` 需要 Node.js、Playwright 和 Chrome，可用环境变量 `CHROME` 指定浏览器路径。
- 如需导出连续放映版，在安装 FFmpeg、Chrome 和 Playwright 后运行 `node tools/export.cjs en` 或 `node tools/export.cjs zh`。影片会生成在本地 `films/` 目录中。

## 来源

基准数据来自 Yongfu Li 的 [原理图连接图课程](https://github.com/yongfu-li/eda-learning/tree/main/courses/learn_lvs/module01-01-schematic-graph) 和 [tiny_lvs.json](https://github.com/yongfu-li/eda-learning/blob/main/courses/learn_lvs/common/tiny_lvs.json)，沿用 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)。本课将原始输入改编为双语讲解与互动图，另设两级电路及 U17 教学案例。可对照 [教师参考代码](https://github.com/yongfu-li/eda-learning/blob/main/courses/learn_lvs/common/solvers.py)。

导师画面根据提供的角色母图改编。生平介绍可查阅 [MIT 的香农资料](https://news.mit.edu/2001/shannon) 与 [圣安德鲁斯大学的麦克斯韦传记](https://mathshistory.st-andrews.ac.uk/Biographies/Maxwell/)。字体授权文件在 `site/fonts/`。

