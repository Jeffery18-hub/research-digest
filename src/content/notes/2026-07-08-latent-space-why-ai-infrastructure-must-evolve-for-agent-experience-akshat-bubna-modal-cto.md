---
title: "Why AI Infrastructure must evolve for Agent Experience — Akshat Bubna, Modal CTO"
---

## TL;DR / 一句话摘要

AI基础设施公司Modal的CTO Akshat Bubna在播客中讨论了模态从服务器less运行时向AI云的转型过程，以及AI代理对基础设施的新要求。Modal已获得3.55亿美元C轮融资，其平台专为AI负载设计，支持弹性推理、GPU快照、沙箱、多节点训练等特性。Akshat解释了为什么Kubernetes不适合突发性AI工作负载，以及模态如何从开发者体验转向代理体验（AX）。

## Key Data / 关键数据

- Modal完成3.55亿美元C轮融资
- Modal在ChatGPT发布前一年就已支持GPU（A100）
- RL rollout可能需要10万个沙箱
- Modal拥有17个云提供商组成的容量池
- Modal使用DeFlash和推测解码提升推理性能
- Modal Bench用于评估代理基础设施的性能不足

## Direct Quotes / 原始引文

- “Kubernetes is not built for bursty AI workloads.”
- “We’ve changed our SDK team to think about agent experience instead of developer experience.”
- “The same benefits that apply for DX also apply for AX.”
- “RL rollouts can require 100,000 sandboxes.”
- “Observability matters when agents are writing the code.”
- “We added GPUs to the product a year before ChatGPT came out.”

## Implications / 启示

- Kubernetes不是为突发性AI工作负载设计的，缺乏良好的开发者体验。
- Modal通过装饰器提供软件定义的基础设施，将配置与代码共置，提升开发者和代理的体验。
- AI基础设施必须从开发者体验转向代理体验（AX），因为代理需要自主迭代、调试和快速反馈。
- 沙箱是代理运行的关键原语，可轻松创建隔离环境，用于强化学习、自动化研究等。
- 弹性推理和GPU快照对于推理工作负载至关重要，因为推理需求具有高度突发性。
- 观测性比阅读代码更重要，因为代理编写的工具需要可观测性来调试和验证。
- Modal采用17云提供商超级云策略，通过容量池管理GPU资源，减少供应商锁定。
- 开源模型和多语言支持（Python和TypeScript）对于代理基础设施的未来至关重要。
- 生产级代理需要硬性护栏和专用沙箱，以确保安全和可靠性。
- AI使基础设施再次变得令人兴奋，加速了从实验到生产的转化。

## Verifiable Predictions / 可验证预测

- AI基础设施将持续向为代理设计的方向演进，沙箱和弹性计算成为标准原语
- 开源模型和开源基础设施将更加重要，降低供应商锁定
- 观测性和护栏将成为代理部署的必备组件
- Python和TypeScript将继续作为AI代理的主要语言
- 推理工作负载的突发性将进一步推动GPU快照和冷启动优化技术的发展

## Hypothesis Links / 假设关联

- https://www.latent.space/p/modal2026
- https://modal.com
- https://www.linkedin.com/in/akshat-bubna-188885103
- https://x.com/akshat_b

## Verification Warnings / 待核查红灯

- None
