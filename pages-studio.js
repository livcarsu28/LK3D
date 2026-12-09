---
layout: null
permalink: /studio.js
---
{% assign assets = '/dist/assets/' | relative_url %}
{% for file in site.static_files %}
{% if file.path contains '/dist/assets/index-' and file.extname == '.js' %}
{% assign bundle = file.path | remove_first: '/' %}
{% capture compiled %}{% include_relative {{ bundle }} %}{% endcapture %}
{% assign happy = '/assets/happy.webp' %}
{% assign fresh_happy = '/assets/happy.webp?v=portfolio-1' %}
{{ compiled | replace: happy, fresh_happy | replace: '/assets/', assets }}
{% endif %}
{% endfor %}
