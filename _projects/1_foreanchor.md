---
layout: page
title: "ForeAnchor: Display-Time Perception for Virtual Content Overlay"
description: "Display-time perception for virtual content overlay in XR"
authors: "**Kichang Yang**, Changmin Jeon, Youngki Lee"
status: "Under review at ACM MobiSys 2027"
importance: 1
category: research
---

- Measured sensor capture, inference, render/scanout, and passthrough latency on a video see-through headset (Quest 3) and optical see-through glasses (RayNeo X2); perception lags the wearer's view by 100–191 ms.
- Built a display-centric pipeline that returns a moving person's pose for the time content is seen, with a calibrated error radius, by combining a learned motion forecast with points tracked in newer camera frames.
- Lowers mean misalignment by 38% on Quest 3 and by 27–47% on RayNeo X2 (moving people); judged to follow the body better in 84% of comparisons in a 20-person user study.
