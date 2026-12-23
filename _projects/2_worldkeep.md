---
layout: page
title: "WorldKeep: Real-Time Persistent 6D Object Tracking for Mobile XR"
description: "Real-time persistent 6D object tracking for mobile XR"
authors: "Changmin Jeon, **Kichang Yang**, Seonjun Kim, Jingyu Lee, Youngki Lee"
status: "Under review at ACM MobiSys 2027"
importance: 2
category: research
---

- RGB-only multi-object 6D tracker that keeps each object's pose and uncertainty through occlusion and loss, and spends compute on each object according to that uncertainty.
- Re-acquires objects after full occlusion in 71.7% of episodes (vs. 23.4% for a frame-centric tracker) with 8.57× less compute over whole sequences; median 9.04 ms per frame on Galaxy S23 Ultra.
