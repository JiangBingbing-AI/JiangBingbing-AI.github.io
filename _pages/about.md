---
permalink: /
title: ""
excerpt: ""
author_profile: true
redirect_from:
  - /about/
  - /about.html
---

{% if site.google_scholar_stats_use_cdn %}
{% assign gsDataBaseUrl = "https://cdn.jsdelivr.net/gh/" | append: site.repository | append: "@" %}
{% else %}
{% assign gsDataBaseUrl = "https://raw.githubusercontent.com/" | append: site.repository | append: "/" %}
{% endif %}
{% assign gsBadgeUrl = gsDataBaseUrl | append: "google-scholar-stats/gs_data_shieldsio.json" %}

<span class='anchor' id='about-me'></span>

Dr. Bingbing Jiang is an Associate Professor in the School of Information Science and Technology, Hangzhou Normal University (HZNU), Hangzhou, China. He received the BSc degree from the School of Computer Science and Technology, Chongqing University of Posts and Telecommunications (CQUPT), Chongqing, China, in 2014, and the PhD degree from the School of Computer Science and Technology, University of Science and Technology of China (USTC), Hefei, China, in 2019. His research focuses on robust machine learning theory and data mining methods for practical application scenarios, with emphasis on semi-supervised learning, sparse learning, representation learning, causal learning and inference, Bayesian optimization, multi-view fusion and learning, and unsupervised clustering.

Dr. Jiang has actively published in prestigious conferences and journals in machine learning and data mining <a href="{{ site.author.googlescholar }}"><img src="https://img.shields.io/endpoint?logo=Google%20Scholar&amp;url={{ gsBadgeUrl | url_encode }}&amp;labelColor=f6f6f6&amp;color=9cf&amp;style=flat&amp;label=citations&amp;cacheSeconds=300"></a>, including IEEE TPAMI, IEEE TIP, IEEE TNNLS, IEEE TFS, IEEE TKDE, IEEE TCYB, IEEE TII, IEEE TGRS, IEEE TETCI, ACM TKDD, ACM SIGKDD, ACM MM, AAAI, and IJCAI. He serves as an Editorial Board Member of Information Processing & Management, an Associate Editor of IEEE Transactions on Image Processing, Applied Soft Computing, Neurocomputing, Pattern Recognition, and IEEE Signal Processing Letters, and a reviewer or program committee member for 30+ prestigious journals and conferences.

<span class='anchor' id='recent-news'></span>
# 🔥 Recent News

#### Academic Services

- *Oct. 2026*: Dr. Jiang has been appointed as an Associate Editor of IEEE Transactions on Image Processing (TIP).
- *Oct. 2026*: Dr. Jiang has been appointed as an Associate Editor of Applied Soft Computing.
- *Jul. 2026*: Dr. Jiang has been invited to serve as a Senior Program Committee (SPC) member for AAAI 2027.
- *2026*: Dr. Jiang serves as an Associate Editor of Pattern Recognition and IEEE Signal Processing Letters.
- *2026*: Dr. Jiang serves as an Editorial Board Member of Information Processing & Management.

#### Research Highlights

{% comment %}Keep the thesis award first. Add new papers below it, newest first.{% endcomment %}
- {:.news-pinned} <i class="far fa-bookmark" role="img" aria-label="Pinned" title="Pinned"></i> *Dec. 2026*: 🎉 Congratulations to [Chenglong Zhang](https://zhangchenglong-ai.github.io/), Dr. Jiang's master's student, on receiving the **Zhejiang Provincial Outstanding Master's Thesis Award (Academic Degree)**!
- *Dec. 2026*: One paper, CORE: Coupled Representation and Cluster-Aware Topology for Scalable Multi-View Clustering, has been accepted by ICLR 2027 <span class="news-tag news-tag--ccf">CCF-A</span>.
- *Dec. 2026*: <button type="button" class="news-papers-toggle" aria-expanded="false" aria-controls="aaai-2027-papers">Four papers</button> have been accepted by AAAI 2027 <span class="news-tag news-tag--ccf">CCF-A</span>.
  <ul id="aaai-2027-papers" class="news-paper-titles" hidden>
    <li>Dynamic Balancing Multimodal Clustering for Unsupervised Semantic Discovery</li>
    <li>Everything Comes with a Price: Cost-aware Active Learning with Partial Feedback</li>
    <li>VL2M: Multi-view Multi-label Learning Driven by View-Label Correlations</li>
    <li>Reliability-Guided Metric Adaptation for Multi-View Density Peak Clustering</li>
  </ul>
- *Sep. 2026*: One paper, Resolution-Aware Structural Density Peak Clustering, has been accepted by NeurIPS 2026 <span class="news-tag news-tag--ccf">CCF-A</span>.
- *Jul. 2026*: One paper, Multi-view Feature Selection Method with Adaptive Projection Subspace Fusion, has been accepted by Pattern Recognition <span class="news-tag news-tag--sci">SCI Q1</span>.

<details class="news-more" markdown="1">
<summary><span class="news-more__closed">More News</span><span class="news-more__open">Hide News</span></summary>

- *Jun. 2026*: One paper, Scalable Semi-supervised Learning with Discriminative Label Propagation and Correction, has been accepted by IEEE Transactions on Pattern Analysis and Machine Intelligence <span class="news-tag news-tag--ccf">CCF-A</span> <span class="news-tag news-tag--sci">SCI Q1</span>.
- *Jun. 2026*: One paper, Self-Enhanced Density Clustering for High Dimension and Low Sample Size Data, has been accepted by ACM SIGKDD 2026 <span class="news-tag news-tag--ccf">CCF-A</span>.
- *Jun. 2026*: One paper, Robust multi-view clustering via quadratic matrix factorization with manifold learning, has been accepted by IEEE Transactions on Image Processing <span class="news-tag news-tag--ccf">CCF-A</span> <span class="news-tag news-tag--sci">SCI Q1</span>.
- *Jun. 2026*: One paper, Semi-Supervised Multi-Label Feature Selection with Consistent Sparse Graph Learning, has been accepted by Neural Networks <span class="news-tag news-tag--sci">SCI Q1</span>.
- *Mar. 2026*: One paper, Multi-View Clustering with Granularity-Aware Pseudo Supervision, has been accepted by AAAI 2026 <span class="news-tag news-tag--ccf">CCF-A</span>.
- *Jan. 2026*: One paper, M-STEP: Multi-Scale Temporal Information Enhancement and Propagation for Hierarchical Visual Transformer Tracking, has been accepted by IEEE Transactions on Multimedia <span class="news-tag news-tag--sci">SCI Q1</span>.
- *Apr. 2025*: One paper, Collaborative Similarity Fusion and Consistency Recovery for Incomplete Multi-view Clustering, has been accepted by AAAI 2025 <span class="news-tag news-tag--ccf">CCF-A</span>.

</details>

<span class='anchor' id='research'></span>
# 🔬 Research Interests

- **Trustworthy Semi-supervised Learning**: developing robust learning methods that use limited labeled data and abundant unlabeled data to improve model performance and reliability.
- **Multi-view Representation and Fusion**: studying robust representation, effective fusion, and intelligent analysis for homogeneous and heterogeneous multi-source data.
- **Sparse and Automated Learning**: exploring feature selection for high-dimensional data, sparse learning, algorithm selection for large language models, and Bayesian optimization.
- **Causal and Bayesian Learning**: investigating causal discovery, causal inference, Bayesian inference, and uncertainty-aware learning for data-driven decision making.
- **Clustering and Industrial Intelligence**: designing fuzzy, spectral, and density-based clustering methods, with applications to industrial process fault detection and graph-based learning.

<span class='anchor' id='experience'></span>
# 📖 Work and Education Experiences

- *2019.10 - Present*, Hangzhou Normal University, Associate Professor
  - School of Information Science and Technology
  - Main cooperators: Weiping Ding, Zidong Wang, and Huanhuan Chen
- *2014.09 - 2019.06*, University of Science and Technology of China, PhD
  - School of Computer Science and Technology
  - Supervisors and main cooperators: Huanhuan Chen and Xin Yao
- *2010.09 - 2014.06*, Chongqing University of Posts and Telecommunications, BSc
  - School of Computer Science and Technology
  - Undergraduate advisor: Qinghua Zhang

<span class='anchor' id='publications'></span>
# 📝 Selected Publications

**Note**: \* indicates the corresponding author, and † indicates equal contribution.

1. **Bingbing Jiang**, Jie Wen, Zidong Wang, Weiguo Sheng, Zhiwen Yu, Huanhuan Chen, Weiping Ding. Scalable Semi-supervised Learning with Discriminative Label Propagation and Correction. IEEE Transactions on Pattern Analysis and Machine Intelligence, 48(6): 6156-6173, 2026.
2. **Bingbing Jiang**, Chenglong Zhang, Zhongli Wang, Xinyan Liang, Peng Zhou, Liang Du, Qinghua Zhang, Weiping Ding, Yi Liu, et al. Scalable Fuzzy Clustering with Collaborative Structure Learning and Preservation. IEEE Transactions on Fuzzy Systems, vol 33 (9), pp. 3047 - 3060, 2025. <strong class="publication-highlight">ESI Highly Cited Paper</strong>
3. Yadi Wang, Fan Zhang, **Bingbing Jiang**\*. Robust multi-view clustering via quadratic matrix factorization with manifold learning. IEEE Transactions on Image Processing, 35: 7005-7017, 2026.
4. **Bingbing Jiang**, Zhongli Wang, Jie Yang, Guang-Kui Xu, Wei Chen, et al. Self-Enhanced Density Clustering for High Dimension and Low Sample Size Data. ACM SIGKDD Conference on Knowledge Discovery and Data Mining, 2026: 508-519.
5. **Bingbing Jiang**, Chenglong Zhang, Xinyan Liang, et al. Collaborative Similarity Fusion and Consistency Recovery for Incomplete Multi-view Clustering. AAAI Conference on Artificial Intelligence, 2025: 21411-21419.
6. **Bingbing Jiang**, Xingyu Wu, Xiren Zhou, et al. Semi-supervised multiview feature selection with adaptive graph learning. IEEE Transactions on Neural Networks and Learning Systems, 35(3): 3615-3629, 2024.

<span class='anchor' id='professional-services'></span>
# ⏳ Professional Services

#### Editorship Services

- Associate Editor, IEEE Transactions on Image Processing (Oct. 2026-present)
- Associate Editor, Applied Soft Computing (Oct. 2026-present); previously Editorial Board Member (2024-2026)
- Associate Editor, Neurocomputing (2025-present)
- Associate Editor, Pattern Recognition (2026-present)
- Associate Editor, IEEE Signal Processing Letters (2026-present)
- Editorial Board Member, Information Processing & Management (2026-present)

#### Program Committee Members

- Senior Program Committee Member, AAAI 2027
- Senior Program Committee Member, IJCAI 2026
- Program Committee Member, ICML 2025/2026
- Program Committee Member, ICLR 2025
- Program Committee Member, NeurIPS 2024/2025/2026
- Program Committee Member, ACM MM 2024/2025

#### Journal Invited Reviewers

- IEEE Transactions on Pattern Analysis and Machine Intelligence
- IEEE Transactions on Knowledge and Data Engineering
- IEEE Transactions on Neural Networks and Learning Systems
- IEEE Transactions on Fuzzy Systems
- IEEE Transactions on Image Processing

<details class="news-more" id="more-journals" markdown="1">
<summary><span class="news-more__closed">More Journals</span><span class="news-more__open">Hide Journals</span></summary>

- IEEE Transactions on Emerging Topics in Computational Intelligence
- IEEE Transactions on Industrial Informatics
- IEEE Transactions on Big Data
- IEEE Transactions on Cybernetics
- IEEE Transactions on Information Forensics & Security
- IEEE Transactions on Dependable and Secure Computing
- IEEE Transactions on Circuits and Systems for Video Technology
- IEEE Transactions on Multimedia
- IEEE Transactions on Systems, Man, and Cybernetics: Systems
- IEEE Transactions on Signal Processing
- IEEE/CAA Journal of Automatica Sinica
- IEEE Internet of Things Journal
- IEEE Journal of Biomedical and Health Informatics
- Information Sciences
- Pattern Recognition
- Information Fusion
- Applied Soft Computing
- Neurocomputing
- Neural Networks
- Expert Systems with Applications
- Knowledge-Based Systems
- ACM Transactions on Knowledge Discovery from Data

</details>
