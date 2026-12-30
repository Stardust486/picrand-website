# PicRand Custom

PicRand Custom 基于原作者 [SANS41478](https://github.com/SANS41478) 的开源项目 [PicRand](https://github.com/SANS41478/Picrand) 改良而来，是独立维护的 Windows 素材管理工具。

[访问 PicRand Custom 官网](https://picrandx.pages.dev/) · [备用地址](https://stardust486.github.io/picrand-website/)

## 下载 .36

在「设置 → 云端 → 同步到本地」选择已收录的图库或子文件夹，再选网盘和图库之外的本机位置。默认关闭，每台电脑单独设置。只下载图片原件，预览时优先读本机。PicRand 运行期间每 5 分钟检查变化，清理副本不会删除原图。保留网盘客户端挂载以扫描新素材和整理图库。

- [回退至 .35 和扩展 1.6.0](https://github.com/Stardust486/picrand-website/releases/tag/v2.77.0-custom.35)

- [Edge / Chrome 网页存图扩展 1.6.0](https://github.com/Stardust486/picrand-website/releases/download/v2.77.0-custom.36/PicRand-Browser-1.6.0.zip) · [扩展 SHA-256](https://github.com/Stardust486/picrand-website/releases/download/v2.77.0-custom.36/PicRand-Browser-1.6.0.zip.sha256)

- [Windows x64 便携版](https://github.com/Stardust486/picrand-website/releases/download/v2.77.0-custom.36/PicRand-Custom-2.77.0-custom.36-win64.zip)
- [SHA-256 校验文件](https://github.com/Stardust486/picrand-website/releases/download/v2.77.0-custom.36/PicRand-Custom-2.77.0-custom.36-win64.zip.sha256)
- [此版本的对应源码](https://github.com/Stardust486/picrand-website/releases/download/v2.77.0-custom.36/PicRand-Custom-2.77.0-custom.36-source.zip)
- [回退至 .34 和扩展 1.6.0](https://github.com/Stardust486/picrand-website/releases/tag/v2.77.0-custom.34) · [回退至 .28 和扩展 1.5.1](https://github.com/Stardust486/picrand-website/releases/tag/v2.77.0-custom.28) · [历史版本](https://github.com/Stardust486/picrand-website/releases)

先解压整个 ZIP，再双击 `Start PicRand.cmd`。Windows 版为未签名的便携试用版。应用遵循 GNU GPL v3 或后续版本，离线模型及第三方许可随包提供。

## [新版功能演示](https://picrandx.pages.dev/#updates)

- 从 .35 起，Windows 版运行时每 12 小时检查一次，错过的检查会在下次启动时补做。发现新版先提醒，点「更新」才下载并校验，安装到相邻的新目录。重启前会再次确认。可在「设置 → 其他 → 检查更新」手动检查。旧版用户需先手动安装 .36，扩展单独更新。
- 桌面端运行时，配对的扩展可优先收藏有权保存的高清直链视频，支持图文说明、图片与视频混选和整组建文件夹。单个视频最大 1 GiB。分段或受限视频尝试留封面或链接。解压扩展后加载含 manifest.json 的文件夹，按 README.md 配对。升级时覆盖原扩展文件并重新加载。
- 顶栏切换图库，点子文件夹封面进入。右键编辑显示名、颜色和备注。长按拖到边缘排序，拖到中间确认后移动。支持创建、移入回收站与还原。
- 两台电脑在「设置 → 云端」开启同一个可写网盘目录，同步图片标签、星级、收藏以及子文件夹显示名、颜色、备注和顺序。原件依赖网盘客户端同步。

回退前备份图库和设置，按需还原回收站中的文件夹。退出软件，将旧版解压到单独目录，再运行旧版启动脚本。切换版本不会撤销实际的目录移动。
