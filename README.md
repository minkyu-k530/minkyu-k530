<p>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/minkyu-k530/minkyu-k530/main/assets/header-dark.svg">
    <img alt="Jung Minkyu (정민규), developer who keeps servers running" src="https://raw.githubusercontent.com/minkyu-k530/minkyu-k530/main/assets/header-light.svg" width="100%">
  </picture>
</p>

<p>
  <a href="https://jungminkyu.netlify.app/%EC%A0%95%EB%AF%BC%EA%B7%9C_%ED%8F%AC%ED%8A%B8%ED%8F%B4%EB%A6%AC%EC%98%A4.pdf"><img alt="Portfolio (PDF)" src="https://img.shields.io/badge/Portfolio-PDF-002968?style=flat-square&logo=adobeacrobatreader&logoColor=white"></a>
  <a href="https://leetcode.com/u/MKJung/"><img alt="LeetCode MKJung" src="https://img.shields.io/badge/LeetCode-MKJung-002968?style=flat-square&logo=leetcode&logoColor=white"></a>
  <a href="https://solved.ac/u/k5until30"><img alt="Baekjoon k5until30 on solved.ac" src="https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2Fminkyu-k530%2Fminkyu-k530%2Foutput%2Fboj.json&style=flat-square&cacheSeconds=21600"></a>
</p>

### Hi, I'm Minkyu.

I build services and keep them running.

When something breaks, I bring it back first, narrow the cause with logs and metrics, then turn the check into code so it does not happen again.

## How I work

- **Bring it back first.** Raise the limit or roll back, then look for the cause.
- **Find the cause in the data.** Logs, Prometheus and Grafana come before guesses.
- **Turn checks into code.** A check a person ran by hand becomes a step in the deploy.

## Projects

<p>
  <img alt="Grafana panel of server memory against its container limit" src="https://raw.githubusercontent.com/minkyu-k530/minkyu-k530/main/assets/shots/dmin-memory.webp" width="32%">
  <img alt="Warhop main menu" src="https://raw.githubusercontent.com/minkyu-k530/minkyu-k530/main/assets/shots/warhop.webp" width="32%">
  <img alt="Server Room Simulator with a disk I/O alert on web-01" src="https://raw.githubusercontent.com/minkyu-k530/minkyu-k530/main/assets/shots/srs.webp" width="32%">
</p>

### D-MIN: an AI agent service on a shared Kubernetes cluster
<sub>Team of six, I owned infrastructure and deployment. Nov to Dec 2026. Amazon EKS, RDS PostgreSQL, GitHub Actions, Prometheus, Grafana</sub>

- **Memory.** The server was OOMKilled. I raised the limit to bring it back, then found a setting that left only 50Mi outside the heap and fixed it.
- **DB history.** The server restarted for an hour. I restored the migration history and added a check to the deploy so the same mistake stops there.
- **Auto rollback.** After each deploy, 300 seconds of metrics decide whether to roll back. A false alarm on day one led me to watch only the new Pod.

### [Warhop](https://github.com/minkyu-k530/warhop-core): a browser multiplayer game I ran myself
<sub>Started alone, one teammate joined, 262 sign-ups. Nov 2026 to now. Cloudflare Pages, Supabase, AWS EC2, Terraform</sub>

- **Moving the service.** When the old host went down, I moved it to a new domain on Cloudflare Pages and EC2.
- **Points bug.** A save function trusted the total sent by the browser. Now it only accepts the change.
- **My mistake.** I took the server down without checking who was playing and cut a match short, so I rewrote the deploy steps.

### Server Room Simulator: an educational web game about fixing server failures
<sub>Solo, built with AI coding tools. Oct 2026. Java, Spring Boot, PostgreSQL, React</sub>

- **Disk full.** Saves failed silently and 27 seconds of play were lost. Now the failure shows on screen.
- **Broken save file.** The game would not start, so it now restores from two generations of backups.
- **One slow player.** One player leaving froze everyone for 0.5 s. Sending to each client off the game loop brought the worst tick from 537 ms to 28.7 ms.

<details>
<summary><b>How the Server Room Simulator got under its tick budget</b></summary>
<br>

Under a 15-second load test with 100 players, the worst tick took 537 ms, five times the 100 ms budget. Sending updates to clients happened on the tick thread, so one slow client held up the whole game. Moving those sends off the tick thread brought the worst tick down to 28.7 ms, with no tick over budget.

<p>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/minkyu-k530/minkyu-k530/main/assets/srs-chart-dark.svg">
    <img alt="Max tick time with 100 players: 537 ms before, 28.7 ms after moving sends off the tick thread" src="https://raw.githubusercontent.com/minkyu-k530/minkyu-k530/main/assets/srs-chart-light.svg" width="60%">
  </picture>
</p>

</details>

<details>
<summary><b>Other projects</b></summary>
<br>

- **[compare-stock](https://github.com/minkyu-k530/compare-stock)** Measures how fast two stock apps feel, from network traffic without decrypting it.
- **[FinMATE](https://github.com/oh-my-finance/omf-frontend)** A learning service for investing. Profile grades come from a rule engine, not an LLM.
- **tradingBot** An ETF trading bot on a broker's paper-trading API. I found rate-limit errors in the logs and fixed the retries.
- **PlantGuard AI** Failure prediction for semiconductor equipment, built with a team of four.

<sub>Projects without a link are not public.</sub>

</details>

## Stack

<p>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://skillicons.dev/icons?i=kubernetes%2Cdocker%2Caws%2Cterraform%2Cgithubactions%2Cprometheus%2Cgrafana%2Clinux%2Cbash%2Cpython%2Cjava%2Cspring%2Cpostgres%2Creact&theme=dark">
    <img alt="Kubernetes, Docker, AWS, Terraform, GitHub Actions, Prometheus, Grafana, Linux, Bash, Python, Java, Spring, PostgreSQL, React" src="https://skillicons.dev/icons?i=kubernetes%2Cdocker%2Caws%2Cterraform%2Cgithubactions%2Cprometheus%2Cgrafana%2Clinux%2Cbash%2Cpython%2Cjava%2Cspring%2Cpostgres%2Creact&theme=light">
  </picture>
</p>

## Activity

<p>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/minkyu-k530/minkyu-k530/output/calendar-dark.svg">
    <img alt="Contributions in the last year" src="https://raw.githubusercontent.com/minkyu-k530/minkyu-k530/output/calendar-light.svg" width="100%">
  </picture>
</p>

<p>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/minkyu-k530/minkyu-k530/output/stats-dark.svg">
    <img alt="Activity in the last 12 months" src="https://raw.githubusercontent.com/minkyu-k530/minkyu-k530/output/stats-light.svg" width="49%">
  </picture>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/minkyu-k530/minkyu-k530/output/recent-dark.svg">
    <img alt="Recently pushed public repositories" src="https://raw.githubusercontent.com/minkyu-k530/minkyu-k530/output/recent-light.svg" width="49%">
  </picture>
</p>

## About

- **Now** SK AI Leader Academy (SKALA), AI, cloud and MSA, July to December 2026
- **School** Myongji University, B.S. in Applied Software, August 2026
- **Certifications** Engineer Information Processing, Big Data Analysis Engineer, SQLD, ADsP
- **Awards**
  - Excellence Award, Cultureland pre-mission, 3rd of 100 (2026)
  - Best Award, business model competition for TrustBuilder, 1st of 27 (2026)
  - Best Active Participant Award, MJ Major Mentors (2025)
  - Excellence Award, Korean Tutoring, as team leader (2024)

<br>

<sub>The activity cards are redrawn every night by <a href="https://github.com/minkyu-k530/minkyu-k530/blob/main/.github/workflows/profile.yml">a GitHub Actions workflow</a>.</sub>
