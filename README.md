<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/minkyu-k530/minkyu-k530/main/assets/header-dark.svg">
    <img alt="Jung Minkyu (정민규), developer who keeps servers running" src="https://raw.githubusercontent.com/minkyu-k530/minkyu-k530/main/assets/header-light.svg" width="100%">
  </picture>
</p>

<p align="center">
  <a href="https://github.com/JungMK0720"><img alt="Main GitHub — JungMK0720" src="https://img.shields.io/badge/Main%20GitHub-JungMK0720-181717?style=flat-square&logo=github&logoColor=white"></a>
  <a href="https://jungminkyu.netlify.app/%EC%A0%95%EB%AF%BC%EA%B7%9C_%ED%8F%AC%ED%8A%B8%ED%8F%B4%EB%A6%AC%EC%98%A4.pdf"><img alt="Portfolio (PDF)" src="https://img.shields.io/badge/Portfolio-PDF-002968?style=flat-square&logo=adobeacrobatreader&logoColor=white"></a>
  <a href="https://leetcode.com/u/MKJung/"><img alt="LeetCode MKJung" src="https://img.shields.io/badge/LeetCode-MKJung-002968?style=flat-square&logo=leetcode&logoColor=white"></a>
  <a href="https://solved.ac/u/k5until30"><img alt="Baekjoon k5until30 on solved.ac" src="https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2Fminkyu-k530%2Fminkyu-k530%2Foutput%2Fboj.json&style=flat-square&cacheSeconds=21600"></a>
  <img alt="SKALA 4th Key Player" src="https://img.shields.io/badge/SKALA%204th-Key%20Player%20%F0%9F%8F%86-0B4EA2?style=flat-square">
</p>

---

### Hi, I'm Minkyu.

I build services and keep them running.  
When something breaks, I bring it back first, narrow the cause with logs and metrics, then turn the check into code so it does not happen again.

<table>
  <tr>
    <td width="33%" valign="top">
      <strong>01 · Bring it back first</strong><br>
      <sub>Raise the limit or roll back immediately to restore service, then investigate the root cause.</sub>
    </td>
    <td width="33%" valign="top">
      <strong>02 · Find the cause in data</strong><br>
      <sub>Logs, Prometheus, and Grafana metrics come before guesses.</sub>
    </td>
    <td width="33%" valign="top">
      <strong>03 · Turn checks into code</strong><br>
      <sub>Every manual recovery check becomes an automated gate in the deploy pipeline.</sub>
    </td>
  </tr>
</table>

---

## SKALA 4th · Graduation & Key Player Award

Completed **SK AI Leader Academy (SKALA) 4th Cohort** (`2026.07.14 – 2026.12.18`, **862 hours / 107 days**) covering AI, Cloud, MSA, and production team projects — and received the **Key Player Award (내 동료가 뽑은 최고의 동료상, Class 2)**.

<p align="center">
  <img alt="SKALA 4th Certificate and Key Player Award — Jung Minkyu (정민규)" src="https://raw.githubusercontent.com/minkyu-k530/minkyu-k530/main/assets/shots/skala-award-card.webp" width="100%">
</p>

---

## Featured Projects

### D-MIN · Demurrage Minimization & Berth Optimization AI Agent
<sub>SKALA 4th Final Project · Team of 6 (Owned Infrastructure & Deployment) · Nov–Dec 2026</sub>  
<sub><code>Amazon EKS</code> <code>RDS PostgreSQL</code> <code>GitHub Actions</code> <code>Prometheus</code> <code>Grafana</code> <code>AI Agent</code></sub>

<p align="center">
  <img alt="D-MIN — Berth scheduling & demurrage optimization motion graphic" src="https://raw.githubusercontent.com/minkyu-k530/minkyu-k530/main/assets/shots/dmin-motion.webp" width="100%">
</p>

<table>
  <tr>
    <td width="50%" valign="top">
      <strong>Product · Demurrage & Laytime AI</strong>
      <ul>
        <li><b>Berth optimization:</b> Evaluates 5,760 berth & sequence combinations under weather/gale constraints to cut expected demurrage (<code>$43,537 → $21,495</code>).</li>
        <li><b>Contract & settlement AI:</b> Cross-checks charter-party clauses against SOF logs, summarizes claim disputes, and drafts counter-claim emails to shipowners.</li>
      </ul>
    </td>
    <td width="50%" valign="top">
      <strong>My Role · Infrastructure & Reliability</strong>
      <ul>
        <li><b>Memory:</b> Resolved OOMKill by raising limits first, then fixing JVM heap headroom (50Mi → safe margin).</li>
        <li><b>DB history:</b> Restored broken migration history and added an automated deploy check.</li>
        <li><b>Auto rollback:</b> Scoped 300s post-deploy metric checks to new Pods only, eliminating day-one false alarms.</li>
      </ul>
    </td>
  </tr>
</table>

<details>
<summary><b>📈 D-MIN Observability: Grafana container memory panel</b></summary>
<br>
<p align="center">
  <img alt="Grafana panel of server memory against its container limit" src="https://raw.githubusercontent.com/minkyu-k530/minkyu-k530/main/assets/shots/dmin-memory.webp" width="75%">
</p>
</details>

<br>

<table>
  <tr>
    <td width="50%" valign="top">
      <img alt="Warhop main menu" src="https://raw.githubusercontent.com/minkyu-k530/minkyu-k530/main/assets/shots/warhop.webp" width="100%">
      <br><br>
      <strong><a href="https://github.com/minkyu-k530/warhop-core">Warhop</a></strong><br>
      <sub>Browser multiplayer game operated live · 262 sign-ups · Nov 2026–Now</sub>
      <br><br>
      <sub><code>Cloudflare Pages</code> <code>Supabase</code> <code>AWS EC2</code> <code>Terraform</code></sub>
      <ul>
        <li><b>Zero-downtime migration:</b> Moved the live service to a new domain on Cloudflare Pages & EC2 when the old host went down.</li>
        <li><b>Points integrity:</b> Changed save API from trusting client totals to server-verified deltas.</li>
        <li><b>Safe deploys:</b> Rewrote deploy checklist to verify active matches before restarts.</li>
      </ul>
    </td>
    <td width="50%" valign="top">
      <img alt="Server Room Simulator with a disk I/O alert on web-01" src="https://raw.githubusercontent.com/minkyu-k530/minkyu-k530/main/assets/shots/srs.webp" width="100%">
      <br><br>
      <strong>Server Room Simulator</strong><br>
      <sub>Educational web game about fixing server failures · Solo · Oct 2026</sub>
      <br><br>
      <sub><code>Java</code> <code>Spring Boot</code> <code>PostgreSQL</code> <code>React</code></sub>
      <ul>
        <li><b>Disk full:</b> Surfaced silent save failures immediately so 27s of progress is never lost unseen.</li>
        <li><b>Corrupted saves:</b> Added automatic recovery across two generations of rolling backups.</li>
        <li><b>Tick budget:</b> Moved client sends off the tick loop, cutting worst tick from <b>537 ms → 28.7 ms</b>.</li>
      </ul>
    </td>
  </tr>
</table>

<details>
<summary><b>📊 Benchmark: How Server Room Simulator got under its 100 ms tick budget</b></summary>
<br>

Under a 15-second load test with 100 players, the worst tick took **537 ms**, five times the 100 ms budget. Sending updates to clients happened on the tick thread, so one slow client held up the whole game. Moving those sends off the tick thread brought the worst tick down to **28.7 ms**, with no tick over budget.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/minkyu-k530/minkyu-k530/main/assets/srs-chart-dark.svg">
    <img alt="Max tick time with 100 players: 537 ms before, 28.7 ms after moving sends off the tick thread" src="https://raw.githubusercontent.com/minkyu-k530/minkyu-k530/main/assets/srs-chart-light.svg" width="65%">
  </picture>
</p>

</details>

<details>
<summary><b>🗂️ More Projects & SKALA Archive</b></summary>
<br>

| Project | Category | Summary |
| --- | --- | --- |
| **[skala_seoul_bike](https://github.com/minkyu-k530/skala_seoul_bike)** | `SKALA Capstone` | Seoul bike rebalancing optimization with OR-Tools, RAG MCP, and AI Agent |
| **[sk-portwise](https://github.com/minkyu-k530/sk-portwise)** | `SKALA Project` | SK Ulsan liquid terminal & vessel operations platform (2D map + 3D simulation) |
| **[demurrage-desk](https://github.com/minkyu-k530/demurrage-desk)** | `SKALA Project` | Maritime demurrage calculator prototype running a Python engine in-browser (Pyodide) |
| **[SKALA-Agile-MSA](https://github.com/minkyu-k530/SKALA-Agile-MSA)** | `SKALA Team` | Agile MSA team project & ML pipeline |
| **[compare-stock](https://github.com/minkyu-k530/compare-stock)** | `Performance` | Measures perceived latency of stock trading apps via non-decrypting network analysis |
| **[FinMATE](https://github.com/oh-my-finance/omf-frontend)** | `Fintech` | Investment learning service with rule-engine based profile grading |
| **tradingBot** | `Private` | ETF paper-trading bot; diagnosed rate-limit errors in logs and hardened retry logic |
| **PlantGuard AI** | `Private` | Semiconductor equipment failure prediction built with a team of four |

<sub>Coursework repositories from SKALA (`DevOps`, `Spring Boot`, `Database`, `Python`, `Vue.js`, `Git`) are labeled with <code>skala</code> topics and archived for reference.</sub>

</details>

---

## Tech Stack

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://skillicons.dev/icons?i=kubernetes%2Cdocker%2Caws%2Cterraform%2Cgithubactions%2Cprometheus%2Cgrafana%2Clinux%2Cbash%2Cpython%2Cjava%2Cspring%2Cpostgres%2Creact&theme=dark">
    <img alt="Kubernetes, Docker, AWS, Terraform, GitHub Actions, Prometheus, Grafana, Linux, Bash, Python, Java, Spring, PostgreSQL, React" src="https://skillicons.dev/icons?i=kubernetes%2Cdocker%2Caws%2Cterraform%2Cgithubactions%2Cprometheus%2Cgrafana%2Clinux%2Cbash%2Cpython%2Cjava%2Cspring%2Cpostgres%2Creact&theme=light">
  </picture>
</p>

---

## Activity

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/minkyu-k530/minkyu-k530/output/calendar-dark.svg">
    <img alt="Contributions in the last year" src="https://raw.githubusercontent.com/minkyu-k530/minkyu-k530/output/calendar-light.svg" width="100%">
  </picture>
</p>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/minkyu-k530/minkyu-k530/output/stats-dark.svg">
    <img alt="Activity in the last 12 months" src="https://raw.githubusercontent.com/minkyu-k530/minkyu-k530/output/stats-light.svg" width="49%">
  </picture>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/minkyu-k530/minkyu-k530/output/recent-dark.svg">
    <img alt="Recently pushed public repositories" src="https://raw.githubusercontent.com/minkyu-k530/minkyu-k530/output/recent-light.svg" width="49%">
  </picture>
</p>

---

## About & Awards

- **Training** SK AI Leader Academy (SKALA) 4th Cohort — Completed (`2026.07.14 – 2026.12.18`, 862 hrs)
- **Education** Myongji University, B.S. in Applied Software (`Aug 2026`)
- **Certifications** Engineer Information Processing (정보처리기사), Big Data Analysis Engineer (빅데이터분석기사), SQLD, ADsP
- **Awards**
  - **Key Player Award (내 동료가 뽑은 최고의 동료상)**, SKALA 4th Cohort, Class 2 (`2026.12`)
  - Excellence Award, Cultureland pre-mission, 3rd of 100 (`2026`)
  - Best Award, Business Model Competition for TrustBuilder, 1st of 27 (`2026`)
  - Best Active Participant Award, MJ Major Mentors (`2025`)
  - Excellence Award, Korean Tutoring, Team Leader (`2024`)

<br>

<p align="center">
  <sub>Activity cards are redrawn every night by <a href="https://github.com/minkyu-k530/minkyu-k530/blob/main/.github/workflows/profile.yml">a GitHub Actions workflow</a>.</sub>
</p>
