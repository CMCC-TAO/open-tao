<div align="center">

# TAO-0.5 Dual

**Towards Autonomous Operation**<br>
*Embodied Intelligence for a Better Life*


**[模型主页](https://cmcc-tao.github.io/open-tao/)**

[TAO-0.5 稳定页](https://cmcc-tao.github.io/open-tao/models/tao-0.5/) · TAO-1.0（即将发布）

[English](README.md) | [简体中文](README.zh-CN.md)

</div>

TAO-0.5 Dual 是面向家庭角色技能的具身基座模型。模型的“五双”架构涵盖五项核心创新：包括双视觉编码器、力觉与触觉双模态融合、双臂动作专家、双动作空间和双标签轨迹评分，支持机器人完成餐食制备、饮品制作、衣物折叠和桌面整理等多种家庭任务。

<video controls playsinline preload="metadata" width="100%" src="public/media/main-video-zh.mp4"></video>


## 🏠 家庭角色技能

TAO-0.5 Dual 覆盖 **10+ 项家庭角色技能**、**50+ 项家庭任务**和 **15+ 项原子技能**。在真机评测中，角色级任务的平均成功率为 **78.66%**，子任务的平均成功率为 **89.04%**。

[![家庭角色技能总览：厨房、餐厅、书房、客厅、卧室与玄关的 13 项真机演示](docs/images/home-skills.png)](https://cmcc-tao.github.io/open-tao/#skills)

## ✨ "五双" 架构创新点

[![TAO-0.5 Dual 模型架构与五个创新点](public/media/model-architecture-zh.jpg)](public/media/model-architecture-zh.jpg)

1. **双视觉编码器。** SigLIP 提取视觉语义，DINOv2 提供空间几何信息。对齐后的几何特征通过残差连接注入视觉语言主干，并经旁路直达动作专家。
2. **双模态力觉与触觉融合。** 力觉与触觉信号分别编码，再与视觉、语言及机器人状态融合。快慢协同的动作专家根据接触反馈调整动作。
3. **双臂动作专家。** 左右臂的 DiT 动作专家共享视觉语言主干。模型根据任务意图调度单臂或双臂专家，各臂独立生成动作，支持跨臂技能复用和双臂协同。
4. **双动作空间。** 模型通过可学习的本体提示，在关节空间或末端位姿空间生成动作，支持不同构型机器人的联合训练与技能迁移。
5. **双标签轨迹评分。** 轨迹判别器以成功轨迹为正样本、失败轨迹为负样本进行训练。推理时，它对策略生成的候选轨迹评分，选取得分最高的一条执行。

## ⚙️ 训练框架

[![数据、模型与训练流程](public/media/training-framework-zh.jpg)](public/media/training-framework-zh.jpg)

<table width="100%" align="center">
  <tr>
    <td width="43%" align="center">统一接口</td>
    <td width="57%" align="center">配置驱动的模型组合</td>
  </tr>
  <tr>
    <td align="center">多模型支持</td>
    <td align="center">多模态数据管线</td>
  </tr>
  <tr>
    <td align="center">灵活的训练策略</td>
    <td align="center">Open-RAIL 兼容</td>
  </tr>
</table>

## 📦 模型代码与权重

我们计划在后续版本中公开模型代码和权重。

## 👥 团队

中国移动具身智能产业创新中心 · [TAO 团队](https://cmcc-tao.github.io/)

合作请联系 [zhaoyongsheng@cmhi.chinamobile.com](mailto:zhaoyongsheng@cmhi.chinamobile.com)。

项目主页采用 Apache License 2.0 许可证，设计参考 Open-RAIL。[许可证](LICENSE-Open-TAO)

## 🔬 团队其他成果

- **TAO-DA** 面向需要双臂协调的操作任务。[论文](https://arxiv.org/abs/2609.33197)
- **TAO-Force** 将力觉感知与快慢控制结合，用于接触密集型操作。[论文](https://arxiv.org/abs/2609.18497)
- **Open-RAIL** 连接模型异步推理与机器人真机执行。[项目主页](https://cmcc-tao.github.io/open-rail/) · [论文](https://arxiv.org/abs/2512.24673)
