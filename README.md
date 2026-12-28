# 물리전자 3일 완성 — 50장 인터랙티브 복습 교재

> **웹에서 바로 열기 (GitHub Pages):**  
> 👉 **https://vexgriff.github.io/solid-state-devices-3day/**

Ben G. Streetman & Sanjay Kumar Banerjee, *Solid State Electronic Devices* (7th Ed.) 및 학부 물리전자 핵심 내용을 바탕으로 제작한 **50장 모바일·데스크톱 반응형 인터랙티브 슬라이드 교재**입니다.

---

## 주요 기능

- **반응형 레이아웃:** 데스크톱(16:9 슬라이드 + 키보드 `←`/`→`/`Space` 이동) 및 모바일 세로 카드 흐름(좌우 스와이프 + 다이어그램 탭 확대) 지원
- **듀얼 테마:** `Dark Modern` (기본) / `White Academic` (태블릿 필기용 여백 노트 모드 + PDF 인쇄 최적화 `@media print`)
- **100% 프로그램 생성 SVG + 인터랙티브 시뮬레이터:** 에너지 밴드 다이어그램, PN 접합 공핍층/I-V 곡선, MOS C-V 및 문턱전압, BJT 소수 캐리어 프로파일, CMOS VTC 등을 실시간 슬라이더로 조작 가능
- **오프라인 단일 파일 버전 포함:** [`물리전자_3일완성_50장_단일파일.html`](./물리전자_3일완성_50장_단일파일.html)을 다운로드하면 인터넷 없이 Chrome에서 더블클릭만으로 열람 가능

---

## 3일 완성 커리큘럼 구성 (총 50장)

| 일정 | 단원 | 핵심 주제 |
| :--- | :--- | :--- |
| **Day 1** | Cover, Ch. 1 ~ Ch. 4 | 결정 구조·도핑, 양자우물·터널링, 에너지 밴드·페르미 분포·Mass-Action Law, Drift/Diffusion·연속 방정식·Quasi-Fermi Level |
| **Day 2** | Ch. 5 ~ Ch. 6 | PN Junction 평형/순·역방향 I-V, 항복(Zener/Avalanche)·접합 커패시턴스, Schottky/Ohmic, MOS Capacitor C-V, MOSFET $V_T$·$I_D$-$V_{DS}$·단채널 효과·FinFET/GAA |
| **Day 3** | Ch. 7 ~ Ch. 10 | NPN BJT 동작 원리·전류 이득($\alpha, \beta$)·Early Effect·MOSFET vs BJT 비교, 광소자(Photodiode/Solar Cell/LED/Laser), CMOS Inverter·메모리(DRAM/SRAM/V-NAND), 저차원 DOS 및 나노소자 |

---

## 폴더 구조

```text
.
├── index.html                           # GitHub Pages 진입점 (모듈형 50장 웹 교재)
├── 물리전자_3일완성_50장_단일파일.html   # 오프라인 단일 파일 배포본
├── css/
│   ├── themes.css                       # Dark Modern / White Academic 테마 변수
│   └── layout.css                       # 반응형 슬라이드 & 인쇄 레이아웃
└── js/
    ├── engine.js                        # 슬라이드 엔진, 터치 스와이프, 챕터 점프, 공식 모음
    ├── svg-helpers.js                   # SVG 좌표·축·곡선 유틸리티
    ├── cheatsheet.js                    # 핵심 물리 상수 및 공식 치트시트
    └── slides/                          # 단원별·일차별 슬라이드 모듈
```
