---
layout: page
title: About
permalink: /about/
weight: 3
---

# **About Me**

Hi I am **{{ site.author.name }}** :wave:,<br>
AI/ML Engineer and Researcher with 4 years of experience building intelligent systems across the full stack, from production NLP pipelines and generative AI architectures to training large language models from scratch. Currently contributing to **BharatGen** at IIT Bombay, one of India's foundational model initiatives, with expertise in SFT, RL-based alignment, synthetic data generation, and model evaluation.

Want to connect with me?

- <i class="fab fa-linkedin"></i> [linkedin](https://www.linkedin.com/in/vijay-devane)
- <i class="fab fa-github"></i> [github](https://www.github.com/vmd7)
- <i class="fab fa-medium"></i> [medium](https://medium.com/@devanevijay007)

Or, just keep scrolling :wink:

<!-- <div class="row">
{% include about/skills.html title="Programming Skills" source=site.data.programming-skills %}
{% include about/skills.html title="Other Skills" source=site.data.other-skills %}
</div> -->

<div class="row">
{% include about/timeline.html %}
</div>

---

## Publications

{% if site.data.papers %}
<div class="row">
{% for paper in site.data.papers %}
  <div class="col-12 mb-3">
    <div class="card h-100">
      <div class="card-body">
        <h5 class="card-title mb-1">
          <a href="{{ paper.url }}" target="_blank">{{ paper.title }}</a>
        </h5>
        <p class="card-text text-muted mb-1"><small>{{ paper.authors }}</small></p>
        <p class="card-text text-muted mb-2"><em><small>{{ paper.venue }}</small></em></p>
        <p class="card-text">{{ paper.description }}</p>
      </div>
    </div>
  </div>
{% endfor %}
</div>
{% endif %}