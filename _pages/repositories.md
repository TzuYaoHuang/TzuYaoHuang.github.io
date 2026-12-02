---
layout: page
permalink: /repositories/
title: repositories
description: Open-source software I develop and contribute to.
nav: true
nav_order: 4
---

{% if site.data.repositories.github_users %}

## GitHub activity

<div class="repositories d-flex flex-wrap flex-md-row flex-column justify-content-between align-items-center">
  {% for user in site.data.repositories.github_users %}
    {% include repository/repo_user.liquid username=user %}
  {% endfor %}
</div>

{% if site.repo_trophies.enabled %}

<div class="repo-trophies">
  <p class="text-center mt-3 mb-0">
    Trophies for my public GitHub contributions: commits, pull requests, issues, repositories, stars, and followers.
  </p>
  {% for user in site.data.repositories.github_users %}
    {% if site.data.repositories.github_users.size > 1 %}
      <h4>{{ user }}</h4>
    {% endif %}
    <div class="repositories d-flex flex-wrap flex-md-row flex-column justify-content-between align-items-center">
      {% include repository/repo_trophies.liquid username=user %}
    </div>
  {% endfor %}
</div>
{% endif %}

---

{% endif %}

{% if site.data.repositories.github_repos %}

## Repositories

<div class="repositories d-flex flex-wrap flex-md-row flex-column justify-content-between align-items-center">
  {% for repo in site.data.repositories.github_repos %}
    {% include repository/repo.liquid repository=repo %}
  {% endfor %}
</div>
{% endif %}
