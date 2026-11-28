# Gasilin — GitHub Pages 网站文件

**调式名称：Gasilin · 作者署名：Kasilindiea**

这个文件包可以上传到你自己的 GitHub 仓库，使用 GitHub Pages 发布。网站是 HTML、CSS、JavaScript 静态文件，无需安装依赖、构建程序或申请 API 密钥。

## 最快发布步骤

1. 解压 `Gasilin_GitHub_Pages.zip`。
2. 登录 GitHub，创建一个 **Public（公开）** 仓库，名字可以用 `gasilin`。使用普通 GitHub Free 账号时选择公开仓库即可启用 Pages。
3. 进入仓库，通过 **Add file → Upload files**（新建空仓库也可能显示 **uploading an existing file**）上传解压后的文件及文件夹，然后 **Commit changes**。上传的是文件内容，不是 ZIP 本身。
4. 检查仓库首页能直接看到 `index.html`、`style.css`、`app.js`、`tracks.json`。不要把这些文件再套在一个外层文件夹中。
5. 打开仓库的 **Settings → Pages**，在 **Build and deployment** 下设置：
   - **Source：Deploy from a branch**
   - **Branch：main**（如果你的实际默认分支名称不同，选择实际分支）
   - **Folder：/(root)**
   - 点击 **Save**。
6. 等 GitHub 完成发布，再从同一个 Pages 设置页复制网站地址。上传文件并不代表网站已经发布，Pages 设置页或 Actions 中的成功状态才是确认依据。

若你用 `gasilin` 作为仓库名，默认地址格式是 `https://你的GitHub用户名.github.io/gasilin/`。这里的用户名是你的 GitHub 账号名，不是自动使用作者署名；最终以 GitHub 显示的地址为准。

## 地址怎么改

- 想改变地址末尾的 `/gasilin/`，选择其他仓库名称即可；之后也可在仓库设置中重命名，再核对 Pages 显示的新地址。
- 若希望网站直接位于 `https://你的GitHub用户名.github.io/`，使用精确名为 `你的GitHub用户名.github.io` 的仓库，并同样从根目录发布。
- 网站没有写死域名，样式、脚本、图标和音乐目录均按当前网站位置加载。普通项目网址和账号首页网址都可以使用这份文件。
- 如果需要为搜索引擎指定正式地址，可在 `index.html` 的 `<head>` 中补充 canonical 与 `og:url`，填写 Pages 设置页显示的实际网址；这不是网站运行的必要步骤。

## 文件说明

| 文件或目录 | 用途 |
| --- | --- |
| `index.html` | 网页入口，上传后必须位于仓库根目录 |
| `style.css` | 电脑及手机布局 |
| `app.js` | 中英文切换、五音点击试听、音乐播放器逻辑 |
| `favicon.svg` | 网站图标 |
| `tracks.json` | 公开试听的音乐列表，当前为空 |
| `audio/` | 已含五个竖琴试听音；以后也可放 MP3／WAV 作品 |
| `audio/tones/` | 五个音的真实竖琴录音采样与来源说明，请一起上传 |
| `licenses/VSCO-2-CE.txt` | 竖琴原始采样的 CC0 许可全文 |
| `examples/tracks.example.json` | 添加音乐时可参考的配置，不会自动播放 |
| `.nojekyll` | 告诉 Pages 按静态文件发布；文件内容为空是正常的 |
| `.gitignore` | 避免提交常见电脑临时文件 |
| `RIGHTS.md` | 当前署名与许可安排 |

如果电脑隐藏了点号开头的文件，可开启“显示隐藏文件”后一起上传。这个包没有构建输出目录，不需要再选 `dist`。

## 以后添加 MP3 或 WAV

“五个音的距离”中，五个圆点已可点击试听真实竖琴采样。完整音乐的展示区另外保留，当前仍显示“示范音乐准备中”。

1. 把已确定可公开试听的音频上传到 `audio/`，例如 `gasilin-demo.mp3`。
2. 编辑根目录的 `tracks.json`。最简单的 MP3 示例：

```json
{
  "tracks": [
    {
      "id": "gasilin-demo",
      "title": { "zh": "你的曲名", "en": "Your track title" },
      "description": { "zh": "试听介绍", "en": "Listening notes" },
      "sources": [
        { "src": "./audio/gasilin-demo.mp3", "type": "audio/mpeg" }
      ]
    }
  ]
}
```

WAV 使用 `./audio/gasilin-demo.wav` 与 `audio/wav`。推荐采用常见的 PCM WAV。可以只放一种格式，也可以提供 MP3 和 WAV 两种来源；只保留实际存在的文件路径。网页会为每首作品显示播放器。

两种格式的完整配置见 `examples/tracks.example.json`。复制这个示例之前，先放入实际音频，并改好曲名、说明与文件名。

GitHub 网页上传的单个文件上限为 25 MiB。若 WAV 超过网页上传限制，优先用体积较小的 MP3 做网页试听，或另行选择合适的大文件发布方式。不要直接填入未上传的音频地址。

页面保留“仅供试听，商用需询问作者”的说明。网页播放器不能阻止接收端保存或录制音频。

## 改文字

双语内容在 `app.js` 的 `copy.zh` 和 `copy.en` 中；页面初始中文内容也在 `index.html` 中。修改正文时保持两处一致。作者署名为 Kasilindiea，五音结构为 17-EDO 的 `{0, 2, 4, 8, 11}`。

## 常见问题

- **为什么像有两个网页文件？** 本包只有 `index.html` 一个 HTML。`favicon.svg` 是网站图标，也可能显示为浏览器关联的文件；它不是另一个网页。
- **圆点没有声音**：确认 `audio/tones/` 的五个 MP3 都已上传，设备音量已打开，再点击圆点。页面不会自动发声。

- **打开是代码或 README**：检查是否开启 Pages，并使用 Pages 提供的网址，而不是 GitHub 仓库页面地址。
- **404**：确认根目录有小写的 `index.html`，Pages 指向实际存在的分支和 `/(root)`，并等待发布成功。
- **样式、图标或音频丢失**：把对应文件一起上传；保留 `./` 相对路径，核对大小写。
- **双击本地 HTML 后音乐目录加载失败**：浏览器可能限制 `file://` 页面读取 JSON。正式 GitHub Pages 页面通过 HTTPS 加载，不受这个本地限制。若要在电脑预览，可在解压目录运行 `python -m http.server 8000`，再打开 `http://localhost:8000/`。

## 官方说明

- [GitHub Pages 发布来源设置](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
- [GitHub Pages 网址类型](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages)
- [向仓库上传文件](https://docs.github.com/en/repositories/working-with-files/managing-files/adding-a-file-to-a-repository)

文件包更新日期：2026-11-28。
