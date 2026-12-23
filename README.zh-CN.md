# 编码前先观察：智能体图像生成中的视觉先验

**Look Before You Code: Visual Priors for Agentic Image Generation**

Jiahang Li, Jiang Lin, Weitao Chen, Duo Li, Zili Yi · 南京大学

[项目主页](https://seakafuka.github.io/VisCode/) · [arXiv:2612.32791](https://arxiv.org/abs/2612.32791) · [论文 PDF](https://arxiv.org/pdf/2612.32791) · [引用](viscode.bib) · [English](README.md)

VisCode 是一种无需额外训练的智能体文生图方法。图像生成器先提供场景草稿，代码智能体参考草稿编写 SVG，并依据原始请求核对和修订。随后，修订后的布局引导 FLUX 或 Qwen-Image 生成图像。

## 有错误的草稿仍能帮助规划吗？

第一行要求画出三台笔记本电脑和三把椅子。草稿只画出一台电脑，却提供了可用的视角和座椅排列。智能体在 SVG 中补上两台电脑，保留原有的场景布局。物体数量、属性和关系均以原始请求为准。

![论文图 3 展示生成草稿、初始 SVG、修订 SVG 和最终图像](viscode-svg-revision.png)

## 图像生成时如何保留 SVG 布局？

VisCode 沿用 FreeControl 的方法，对 SVG 渲染图做一次前向计算并缓存注意力查询特征，在去噪前期将其注入指定层。生成器可以在布局引导下合成材质、纹理和光照。

## 定性对比

[打开图库](https://seakafuka.github.io/VisCode/#gallery)，查看 VisCode 与 EliGen、Canny ControlNet、Qwen-Image-Edit、Kontext 和 GPT-Image-1.5 的对比。FLUX、Qwen-Image 和图像渲染三个页签中，每行共用一份 SVG。真实感页签对比采用纯文本规划的 GPT-Image-1.5 与采用视觉引导规划的 VisCode。点开图片即可滑动比较。

## 效果

在 GenEval++ 的 280 条提示上，视觉引导规划相较纯文本规划，在五条受测解码路径上均提高了构图准确率。下表列出两个采用结构注入的骨干模型，分数为 GPT-4.1 评估的七类平均准确率。

| 骨干 | 直接生成 | 纯文本 SVG | VisCode |
|---|---:|---:|---:|
| FLUX | 28.93% | 42.14% | 47.14% |
| Qwen-Image | 62.50% | 60.71% | 66.43% |

在 GenEval 的 553 条提示上，VisCode 使用 FLUX 和 Qwen-Image 分别达到 74.55% 和 91.83%。由同一批 SVG 提取边缘的 Canny ControlNet 分别为 71.76% 和 88.15%。

## 视觉真实感

在 GenEval++ 的 280 对图像中，GPT-6-Luna 对每对图像交换顺序进行两次盲评。搭配 VisCode 的开放权重模型 Qwen-Image 一致胜出 **156 次（55.7%）**，采用纯文本 SVG 规划的闭源模型 GPT-Image-1.5 一致胜出 **77 次（27.5%）**，胜率相差 **28.2 个百分点**。其余 47 对未形成一致偏好。[论文图 7](https://arxiv.org/pdf/2612.32791#page=11)
