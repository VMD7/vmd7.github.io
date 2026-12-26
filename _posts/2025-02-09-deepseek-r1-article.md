---
title: A deep seek within DeepSeek-R1
tags: [LLM, DeepSeek]
style: fill
color: info
description: DeepSeek has introduced three major innovations in their latest research on the DeepSeek-R1 model, taking AI reasoning and performance to new heights. Here's a detailed breakdown of these exciting advancements
#external_url: https://blog.usejournal.com/how-to-undo-your-git-failure-b76e31ecac74
---

DeepSeek has introduced three major innovations in their latest research on the [DeepSeek-R1 model](https://github.com/deepseek-ai/DeepSeek-R1/blob/main/DeepSeek_R1.pdf), taking AI reasoning and performance to new heights. Here's a detailed breakdown of these exciting advancements:

## DeepSeek-R1-Zero
* Trained on Large-Scale Reinforcement Learning (RL): Built on DeepSeek V3, this model leverages the GRPO (Group Relative Policy Optimization) RL framework for improved reasoning.
* GRPO Framework: Focuses on relative performance within groups, setting new benchmarks in AI reasoning. First introduced in April 2024, GRPO improves performance through step-by-step refinement, much like a group of students learning together.
* RL Over SFT: DeepSeek-R1-Zero relies entirely on RL, bypassing Supervised Fine-Tuning (SFT) to avoid complications like reward hacking and additional resource needs. The model doesn’t use a reward model, simplifying the training pipeline.
* Prompt Style: Reasoning is enclosed in `<think></think>`, and the answer in `<answer></answer>`, ensuring clear separation of thought process and output during training.
* Performance Gains: AIME improved from 15.6% to 71% after thousands of RL steps, with majority voting boosting accuracy to 86.7%. However, challenges remain in readability and language consistency.

## DeepSeek-R1
* RL + Cold-Start Data: Combines RL with a small amount of cold-start data in a multi-stage training process, with CoT (Chain-of-Thought) examples guiding reasoning.
* Readable Output: Uses a response pattern with each answer summarizing the reasoning process, defined as: 
`|special_token|<reasoning_process>|special_token|<summary>`.
* Training Approach: Includes a few-shot prompting technique and post-processing by human annotators for clarity. The model is trained with 600k reasoning-related and 200k non-reasoning samples, finetuning DeepSeek-V3-Base over 2 epochs.
* Rewards for Consistency: RL training is guided by rewards for helpfulness, harmlessness, and language consistency.

## Distilled Models
* Performance Breakthroughs: Distilled models for both 32B and 70B architectures have set new performance benchmarks.
* SFT-Based: These models are distilled using 800k samples and rely solely on Supervised Fine-Tuning (SFT), leaving the exploration of RL for the community.
* Future Potential: The RL exploration offers opportunities for further innovation in future iterations.
