<div align="center">

# TAO-0.5

**Towards Autonomous Operation**<br>
*Embodied Intelligence for a Better Life*


**[Project homepage](https://cmcc-tao.github.io/open-tao/)**

[TAO-0.5](https://cmcc-tao.github.io/open-tao/models/tao-0.5/) · TAO-1.0 (coming soon)

[English](README.md) | [简体中文](README.zh-CN.md)

</div>

TAO-0.5 is an embodied foundation model for role-based household skills. It features five core architectural innovations: dual-stream geometric fusion, dual-modality force and tactile enhancement, dual-arm action modeling, embodiment-aware dual action representation, and a dual-label generative adversarial network. Together, these innovations enable robots to perform diverse household tasks, from meal and beverage preparation to clothes folding and household organization.

<video controls playsinline preload="metadata" width="100%" poster="public/media/main-video-en.jpg" src="public/media/main-video-en.mp4"></video>


## 🏠 Home Skills

TAO-0.5 covers **10+ household role skills**, **50+ household tasks**, and **15+ atomic skills**. In real-robot evaluations, the mean success rate was **78.66%** for role-level tasks and **89.04%** for subtasks.

[![Floor plan showing 13 robot demonstrations across the kitchen, dining room, study, living room, bedroom, and entryway](docs/images/home-skills-en.png)](https://cmcc-tao.github.io/open-tao/#skills)

## ✨ Five Dual Architectural Innovations

[![TAO-0.5 model architecture showing the five innovations](public/media/overall.png)](public/media/overall.png)

1. **Dual-Stream Geometric Fusion.** SigLIP extracts semantic features, while DINOv2 provides geometry-aware visual features. Aligned geometric features enter the backbone through a residual connection and reach the action experts through a bypass.
2. **Dual-Modality Force and Tactile Enhancement.** Force and tactile signals are encoded separately and fused with vision, language, and robot state. A force expert compensates for contact forces, while a tactile expert refines upcoming actions using fingertip feedback.
3. **Dual-Arm Action Modeling.** Intent routing activates the left-arm, right-arm, or both DiT experts on a shared vision–language backbone. Dedicated action experts enable arm-specific action generation, cross-arm skill reuse, and coordinated bimanual manipulation.
4. **Embodiment-Aware Dual Action Representation.** A learnable embodiment prompt enables action generation in either joint space or end-effector pose space, supporting unified training and cross-embodiment skill transfer.
5. **Dual-Label GAN.** The outcome critic learns from successful and failed trajectories. Its scores guide the action generator during training and rank candidate trajectories at inference.

## ⚙️ Configuration-Driven Modular Training Framework

The framework registers data loaders, processors, collators, backbones, action heads, and trainers in a shared module library. A configuration file selects and instantiates these components to build the training pipeline automatically.

<table align="center">
  <tr>
    <td colspan="2" align="center">
      <a href="public/media/pipeline.png">
        <img src="public/media/pipeline.png" width="720" alt="Data and training pipelines">
      </a>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">Unified Interface</td>
    <td width="50%" align="center">Configuration-Driven Model Composition</td>
  </tr>
  <tr>
    <td align="center">Multi-Model Support</td>
    <td align="center">Multimodal Data Pipeline</td>
  </tr>
  <tr>
    <td align="center">Flexible Training Strategies</td>
    <td align="center">Open-RAIL Compatibility</td>
  </tr>
</table>

## 📦 Code and Checkpoints

We plan to release the model code and checkpoints in a future update.

## 👥 Team

China Mobile Embodied Intelligence Industry Innovation Center · [TAO Team](https://cmcc-tao.github.io/)

For collaboration, contact [zhaoyongsheng@cmhi.chinamobile.com](mailto:zhaoyongsheng@cmhi.chinamobile.com).

The project page is licensed under Apache License 2.0 and draws on the design of Open-RAIL. [License](LICENSE-Open-TAO)

## 🔬 More from the TAO Team

- **TAO-DA** coordinates both arms for manipulation tasks. [Paper](https://arxiv.org/abs/2609.33197)
- **TAO-Force** combines force-aware perception with fast and slow control for contact-rich manipulation. [Paper](https://arxiv.org/abs/2609.18497)
- **Open-RAIL** connects asynchronous model inference to real-robot execution. [Project page](https://cmcc-tao.github.io/open-rail/) · [Paper](https://arxiv.org/abs/2512.24673)
