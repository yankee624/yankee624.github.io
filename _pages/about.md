---
layout: about
title: about
permalink: /
subtitle: Ph.D. Student, <a href='https://cse.snu.ac.kr/en'>Seoul National University</a>

profile:
  align: right
  image: prof_pic.jpg
  image_circular: false
  more_info: >
    <p>kichang.yang@hcs.snu.ac.kr</p>

selected_papers: false
social: true

announcements:
  enabled: false
  scrollable: true
  limit: 5

latest_posts:
  enabled: false
  scrollable: true
  limit: 3
---

## Research Interests

I build systems that make AI models fast and predictable on **mobile and edge devices**, across the model, compiler/runtime, and application layers. My recent work covers I/O-efficient inference of vision-language models on edge devices, memory-contention-aware serving of concurrent multi-model workloads on mobile SoCs, and real-time perception for **XR** and live video analytics.

## Education

**Ph.D. in Computer Science & Engineering** (2023 – Feb. 2028, expected)<br>
Seoul National University, Seoul, Republic of Korea<br>
_Advisor: Prof. Youngki Lee_

**M.S. in Computer Science & Engineering** (2021 – 2023)<br>
Seoul National University, Seoul, Republic of Korea<br>
_Advisor: Prof. Youngki Lee_<br>
**Best Thesis Award** in Computer Science & Engineering Department

**B.S. in Industrial Engineering** (2015 – 2021)<br>
Seoul National University, Seoul, Republic of Korea<br>
_Minor in Computer Science & Engineering_<br>
GPA: 4.05/4.30, **Summa Cum Laude** graduation

---

## Publications

{% bibliography %}

<small>\* Equal contribution</small>

---

## Other Research Projects

<div class="projects">
{% assign sorted_projects = site.projects | sort: "importance" %}
{% for project in sorted_projects %}
  <div class="project">
    <h3 class="h5 font-weight-bold mb-1">{{ project.title }}</h3>
    {% if project.authors %}<p class="mb-0">{{ project.authors | markdownify | remove: '<p>' | remove: '</p>' }}</p>{% endif %}
    {% if project.status %}<p class="mb-1"><em>{{ project.status }}</em></p>{% endif %}
    {{ project.content }}
  </div>
{% endfor %}
</div>

---

## Experience

**Applied Scientist Intern, Last Mile Delivery** (Jul. 2024 – Oct. 2024)<br>
Amazon, California, US<br>
• Researched on-device VLM inference for the team's AR smart glasses for delivery drivers; led to a first-author NeurIPS 2025 paper (VLM in a Flash)

**Data Scientist Intern** (Jun. 2019 – Aug. 2019)<br>
SK hynix, Gyeonggi-do, Republic of Korea<br>
• Built deep learning–based DRAM module inspection, augmenting data with classical computer vision (Best Project Award)

**Product Manager Intern** (Dec. 2018 – Feb. 2019)<br>
Educast, Seoul, Republic of Korea<br>
• _Linear Algebra for Machine Learning_ Course Development & Marketing

**Republic of Korea Auxiliary Police** (Feb. 2017 – Nov. 2018)<br>
Korean National Police Agency, Seoul, Republic of Korea

---

## Honors & Awards

- **Qualcomm Innovation Fellowship Korea, Winner** (for _VLM in a Flash_), 2026
- **Star Student Researcher Award**, Brain Korea 21, 2026
- **Research Scholarship**, Brain Korea 21, 2023 – 2024
- **Best Poster Award (1st place)**, SNU CSE Dept. Research Fair, 2023
- **Best Poster (3rd place)**, SNU AIIS Retreat, 2022
- **Industry Scholarship**, SK hynix, 2019 – 2021
- **National Scholarship for Science and Engineering**, Korean Government, 2015 – 2021

---

## Patents

- US Patent 12,561,815 and KR Patent 10-2858214, _Method of Detecting Object in Video and Video Analysis Terminal_, 2025 – 2026
- KR Patent 10-2987312 (US pending), _Method and Device for Low-Latency Video Streaming Based on Re-Decoding_, 2026
- KR Patent Application 10-2025-0149909, _Method and Apparatus for Accelerating Neural Network Inference Using Activation Sparsification Based on Chunk Selection Considering Latency-to-Importance Ratio in Flash Offloading Environment_, 2025

---

## Invited Talks

- Edge-enabled High-resolution Video Analytics: Naver, Megazone Cloud, Jul. 2022
- Edge-enabled High-resolution Video Analytics: Kakao Enterprise, CJ Logistics, Jun. 2022
- A3 Foresight Workshop on Intelligent IoT for Empowering the People's Lifestyle and Well-being, Nov. 2021

---

## Professional Service

**Reviewer**

- NeurIPS (2026)
- IEEE/ACM Transactions on Networking (2025 – 2026)
- IEEE Internet of Things Journal (2023 – 2024)

---

## Teaching

**Industry Lecture**

- Efficient ML System, Samsung Electronics DS<sup>2</sup> Program, Jun. 2026

**Teaching Assistant, Seoul National University**

- Theories and Lab of VR/AR, Spring 2024
- Computer Programming, Fall 2022
- Computer Programming, Fall 2021 (Best Course Award in CSE Dept.)
