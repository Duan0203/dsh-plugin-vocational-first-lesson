# 高职备课 · 首课体验

**第一次课，怎样让学生动手做一次，再改好一次？**   
告诉助手你教什么、课时怎么分、第一堂课有多长，就可以试备一节课。

[**下载首课工作区 ZIP**](https://github.com/Duan0203/dsh-plugin-vocational-first-lesson/releases/download/v1.0.10/vocational-first-lesson-dsh-1.0.10.zip)　·　[版本与校验文件](https://github.com/Duan0203/dsh-plugin-vocational-first-lesson/releases/tag/v1.0.10)　·　[获取 DeepSeek Harness](https://www.deepseek.com/harness/)

## 第一次用，建议选工作区

1. 在电脑上准备好 DeepSeek Harness 和可用的对话模型。点上面的「下载首课工作区 ZIP」，**完整解压**。请保留隐藏的 `.dsh` 文件夹。
2. 用 Harness 打开解压后的 **首课工作区** 这个文件夹。打开后能看到 `00从这里开始.txt`。如果眼前还有一层「首课工作区」，请再进一层。
3. 新开对话，从 `/` 菜单选择 `vocational-first-lesson`，或直接复制下方整段。把书名、数字和课堂任务换成自己的即可。

```text
/vocational-first-lesson 我教《门店运营实务》，32 学时，理论 8、实践 24，2 学分。
第一堂课 2 学时，每学时 40 分钟。让学生判断今天能接几单明信片。
请直接给三段可分开复制的文字，教师稿、当堂任务、再试一次。
两张学生纸分别写全已知条件和交件要求，答案和评分只放教师稿。
```

| 你会拿到什么 | 在课堂上怎么用 |
| --- | --- |
| 教师稿 | 自己留用。先看开场、用时、算式和分项给分依据。 |
| 当堂任务 | 只发第一张。让学生独立判断，写下依据。 |
| 再试一次 | 收齐第一张再发。换一个条件，检查学生能不能修正原来的决定。 |

课程条件有矛盾时，先确认再排课。想快速试一试，可以另开对话发这句。

```text
/vocational-first-lesson 我教《仓储入门》，总共 24 学时，理论 8，实践 20，1.5 学分。帮我排第一次课。
```

应先发现 8 + 20 = 28，比 24 多 4 学时，询问以哪组数据为准。请勿把教师稿发给学生。专业计算、评分和校内要求请任课教师复核。

## 想在多个项目使用，可以改选插件

**工作区和插件选一种即可。** 首次试用无需安装全局插件。本仓库由作者独立维护，属于第三方自定义来源。

1. 在 Harness 的「插件」→「实验性插件」中打开「自定义插件索引」。
2. 进入「发现」→「添加索引源」，粘贴下方地址。
3. 找到「高职备课 · 首课体验」，确认作者为「初见不晚」、版本为 **1.0.10**、来源为本仓库，再点安装。按照提示重新加载，在当前配置下新开对话使用。

```text
https://raw.githubusercontent.com/Duan0203/dsh-plugin-vocational-first-lesson/main/catalog.json
```

[Harness 自定义索引说明](https://deepseek-harness.github.io/deepseek-harness/guide/plugin-market.html)　·　[查看本版本程序入口](index.js)　·　[查看技能说明](skill/SKILL.md)

### 遇到问题时

- **找不到技能**　确认打开的是包含隐藏目录的「首课工作区」并新开对话。工作区模式只在这个项目生效。不要用绿色 Code 菜单里的源码压缩包代替工作区。
- **索引或 Git 下载失败**　可先用工作区。要离线安装插件，请从[发布页](https://github.com/Duan0203/dsh-plugin-vocational-first-lesson/releases/tag/v1.0.10)下载 `.tgz`，熟悉命令行的用户可在下载目录执行下方命令。示例使用 `web` 配置，若使用其他配置，请替换为相应名称。
- **能找到技能但不能对话**　先用普通新会话确认模型服务已配置且可用。体验版不提供模型账户、额度或 API 密钥。
- **停止使用**　工作区方式只需切换项目。插件方式在对应配置的「已安装」里卸载。删除索引源和卸载插件是两项操作。

```sh
dsh plugin --profile web add ./dsh-plugin-vocational-first-lesson-1.0.10.tgz --ignore-scripts
```

## 试用和分享

**作者　初见不晚　｜　版本 1.0.10**  
首课体验包免费，限一堂课的文字初稿。模型服务可能计费，请按自己的设置确认。插件本身只从包内读取技能，实际对话由你选择的模型服务处理。请使用虚构或脱敏情境，不要输入学生姓名、真实成绩和未公开校内资料。

欢迎教师下载安装用于个人备课试用，并把[本页链接](https://github.com/Duan0203/dsh-plugin-vocational-first-lesson)转给同事。除平台条款及法律另有规定外，作者保留其他权利，未授权将插件、提示词或配套素材重新打包分发、转售或作为其他商业产品发布。
