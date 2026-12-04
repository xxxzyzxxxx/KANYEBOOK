# Kanye West

一本以 Kanye West 的六张专辑和地球巡演舞台为主题的 3D 立体书。

## 直接打开

在仓库中打开 [Sound-Archive-3D.html](Sound-Archive-3D.html)，下载原始文件，用开启 WebGL 的浏览器打开。场景、模型和纹理都包含在这个 HTML 文件里，可以离线阅读。

- 点击封面开书。拖动封面或书页中间可以旋转。
- 拖书角或点击外侧页边翻页，也可以用左右方向键。
- 在 Graduation 向前一页翻可以合书。
- 点击下方页码可以跳到其他章节。

## 从源码运行

在仓库根目录运行 `python -m http.server 8000`，在浏览器打开 `http://localhost:8000`。运行 `python -X utf8 export_offline.py` 可以重新生成单文件版本。

Three.js 的许可证在 [vendor/LICENSE](vendor/LICENSE)。各章的视觉参考可从书内的 Visual source 打开。
