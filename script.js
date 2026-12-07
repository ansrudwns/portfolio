(function () {
  "use strict";

  var THEME_KEY = "portfolio_vb_theme";
  var LANG_KEY = "portfolio_vb_lang";
  var root = document.documentElement;

  var translations = {
    ko: {
      "brand.name": "문경준",
      "nav.overview": "Overview",
      "nav.checkmate": "RAG · Serving",
      "nav.systems": "Agents · Voice",
      "nav.research": "Research",
      "nav.about": "About",
      "ctrl.themeDark": "Dark",
      "ctrl.themeLight": "Light",
      "common.zoomHint": "원본 크기 보기",
      "common.close": "닫기 (ESC)",
      "common.copied": "복사됨",
      "common.problem": "문제:",
      "common.arch": "구현:",
      "common.result": "결과:",
      "common.method": "방법:",
      "footer.note": "AI & Search Systems Portfolio",

      "idx.kicker": "문경준 · AI Systems Engineer",
      "idx.title": "AI 시스템의 병목을<br>측정하고 개선합니다.",
      "idx.summary": "법률 하이브리드 RAG와 ONNX INT8 CPU 추론 최적화(CheckMate v2), 비동기 멀티모달·실시간 음성 파이프라인, 지반 시계열 이상탐지 프로젝트를 기록했습니다.",
      "idx.ctaPrimary": "CheckMate v2 보기 →",
      "idx.ctaSecondary": "이력 · 연락처",
      "idx.l1Label": "법률 조문 검색 Recall@1",
      "idx.l1Sub": "50개 질의 · MRR@10 0.9125",
      "idx.l2Label": "ONNX INT8 CPU 리랭커",
      "idx.l2Sub": "865.9ms · 크기 4.0× 압축",
      "idx.l3Label": "규칙 판정 · PDF 물리 삭제",
      "idx.l3Sub": "110/110 체크 · PII 유출 0건",
      "idx.l4Label": "터널 천공(MWD) 이상탐지 F1",
      "idx.l4Sub": "기준선 대비 +9.22%p / +5.37%p",
      "idx.dirHead": "Selected Work",
      "idx.d2Title": "CheckMate v2 — 법률 하이브리드 RAG · ONNX INT8 · 가드레일",
      "idx.d2Desc": "v1 팀 프로젝트의 클라우드 구조를 로컬 환경으로 확장하고 8-Way 검색 비교, ONNX INT8 최적화, 물리 Redaction을 구축",
      "idx.d3Title": "Agents · Voice — VideoAgent · Aira Voice Companion",
      "idx.d3Desc": "멀티모달 비동기 동시성 제어, WebSocket 상태 가드 기반 실시간 음성 라우팅",
      "idx.d4Title": "Research — 터널 MWD 이상탐지 · CCTV 낙석 탐지",
      "idx.d4Desc": "전남대 암석역학 및 지하공간 연구실 학부연구생 시절 수행한 비지도 지반 이상탐지 및 프레임 차분 결합 비전 필터링",
      "idx.d5Title": "About — 학력 · 자원/AI 교육 · 자격 · 기술 스택",
      "idx.d5Desc": "전남대 에너지자원공학(전공 3.98/4.5), MS AI School 8기(956h), SSAFY 16기, 석유·자원·AI 교육 및 자격 이력",

      "cm.kicker": "CheckMate v1 → v2 · Case Study",
      "cm.title": "CheckMate v1 → v2: 측정 가능한 로컬 법률 계약 검증 시스템",
      "cm.lead": "4인 팀 프로젝트(v1)에서 FastAPI 규칙·RAG 분리와 Azure 기반 마스킹·배포를 구현한 경험을 바탕으로, 외부 클라우드 의존을 제거하고 정량 평가가 가능한 로컬 버전(v2)을 단독 구축했습니다.",
      "cm.meta": "14개 법령 PDF · 2,315 조문 청크 · 19/19 pytest · ruff 0 errors · v1 Team (2025.12) → v2 Solo (2026.12)",
      "cm.s1Title": "v1 팀 프로젝트에서 v2 로컬 아키텍처로의 확장",
      "cm.s1Desc": "단기간 팀 협업으로 동작 검증까지 마친 v1 구조를 로컬 실행과 재현 가능한 벤치마크 중심으로 고도화했습니다.",
      "cm.archCap": "<strong>로컬 전체 파이프라인:</strong> PDF 물리 삭제 후 결정론적 규칙 판정과 법령 하이브리드 RAG + ONNX INT8 리랭킹을 병렬 수행하고, SLM 생성 결과를 수치·조문 검증기로 점검해 API·UI로 반환합니다.",
      "cm.t1Col1": "계층",
      "cm.t1Col2": "v1 팀 프로젝트 (2025.12 · 4인)",
      "cm.t1Col3": "v2 단독 고도화 (2026.12 · 로컬)",
      "cm.r1K": "조문 청킹 · 검색",
      "cm.r1V1": "Azure AI Search 3종 인덱스(법령·사례·서식) 기반 하이브리드 검색 분리 적용",
      "cm.r1V2": "조/항 계층 법령 청킹(2,315청크) + Kiwi BM25 + E5 RRF + Cross-Encoder Rerank(R@1 0.8800)로 자체 벤치마크 구축",
      "cm.r2K": "CPU 리랭커 서빙",
      "cm.r2V1": "외부 클라우드 검색·임베딩 API 호출 중심(로컬 2차 리랭킹 미적용)",
      "cm.r2V2": "길이 정렬 마이크로배칭(bs=4) + ORT 그래프 최적화 + Dynamic QInt8로 PyTorch 대비 1.43× 가속(865.91ms), 크기 4.0× 압축(112.7MB)",
      "cm.r3K": "계약 위험도 · LLM",
      "cm.r3V1": "FastAPI Python 규칙 판정·LLM 연동 구현 (한국어 복합 금액·소형 LLM 수치 검증 보강 필요 확인)",
      "cm.r3V2": "복합 금액 파싱·합산 비율 보완(20/20 케이스 · 110/110 체크) + 오프라인 템플릿(0.13ms) + SLM 수치·조문 사후 검증기",
      "cm.r4K": "개인정보 보호 (PII)",
      "cm.r4V1": "Azure Document Intelligence OCR 좌표 + Language 탐지 기반 시각적 오버레이 마스킹",
      "cm.r4V2": "PyMuPDF 물리 삭제(apply_redactions)로 텍스트 레이어까지 제거, 당사자 주소 자동 탐지 및 목적물 주소 보존(유출 0건)",
      "cm.s2Title": "50개 실제 질의 기반 8-Way 검색 성능 비교",
      "cm.s2Desc": "동일 코퍼스(2,315 조문 청크)에서 워밍업 지연 시간(ms)과 Recall@1 · MRR@10을 통제 측정했습니다.",
      "cm.fig1Cap": "<strong>해석:</strong> 공백 토크나이저 위에서 조문 청킹만 바꿨을 때는 R@1 0.400 → 0.440에 그쳤으나, 한국어 형태소(Kiwi) 적용만으로 0.780(+34.0%p)까지 상승했습니다. 최종 Hybrid RRF + Cross-Encoder Top-10 리랭킹이 Recall@1 0.8800, MRR@10 0.9125를 달성했고 Top-20 리랭킹 대비 지연 시간은 약 2배 빠르면서 Recall@1도 앞섰습니다.",
      "cm.fig2Cap": "<strong>질의 유형별 보완 관계:</strong> 구어체 의역(14건)은 Rerank가 Hybrid 대비 R@1을 +15%p 끌어올렸고(0.64 → 0.79), 특약 조항(4건)에서 Dense E5 단독(0.25)이 실패한 사례를 Kiwi BM25 + Rerank 결합이 0.75 / MRR 0.875로 복구했습니다.",
      "cm.s3Title": "ONNX INT8 리랭커 CPU 서빙 병목 해결",
      "cm.s3Desc": "동일 Top-10 RRF 후보 500쌍(Ryzen AI 5 340 CPU, 1회 워밍업)에서 초기 ONNX FP32 역전 현상을 프로파일링으로 해결했습니다.",
      "cm.fig3Cap": "<strong>실측 결과:</strong> Top-1 Agreement 98.0%, Score Corr 0.9552를 유지하면서 모델 파일 크기를 448.9 MB → 112.7 MB(4.0×)로 줄이고 PyTorch 대비 1.43× 빠른 865.91ms를 달성했습니다.",
      "cm.onnxH": "초기 ONNX FP32가 PyTorch보다 2.4배 느렸던 원인과 해결",
      "cm.onnxP": "법령 청크 길이가 46~1,800자로 편차가 커 10건 통배치(2_onnx_fp32_full) 시 최대 길이에 맞춘 패딩 연산 낭비와 그래프 미퓨전이 결합해 2,987.38ms(0.41×)까지 느려졌습니다. 이를 길이순 정렬 마이크로배칭(bs=4)으로 1,401.26ms(2.13× 단축, 로짓 상관계수 1.0000)까지 줄인 뒤, ORT 그래프 최적화와 Dynamic QInt8 양자화를 적용해 최종 865.91ms(1.43×)에 도달했습니다.",
      "cm.s4Title": "실구동 화면으로 검증한 PII 물리 삭제 및 SLM 수치 검증",
      "cm.s4Desc": "임대차 계약서 샘플 PDF를 Streamlit 검증 UI에서 실행해 텍스트 레이어 삭제와 SLM 응답 비교를 확인한 화면입니다.",
      "cm.fig4Cap": "<strong>PyMuPDF 물리 삭제 실측:</strong> 임대인 성명·주민번호·계좌·연락처와 임대인 자택 주소를 자동 탐지·삭제(Redacted boxes: 10, PERSONAL_ADDRESS: 1)한 후에도 분석 대상 소재지(연남동 224-18 302호)는 text layer에 온전히 보존되며 잔존 PII는 0건입니다.",
      "cm.fig5Cap": "<strong>SLM 수치 축약 탐지 사례:</strong> 동일 계약에 대해 오프라인 템플릿(0.13ms)은 합산 부채비율 92.5%를 명시한 반면, 로컬 exaone3.5:2.4b(41.65s)는 이를 누락하고 단독 전세가율 55.0%만 출력했습니다. 이 실측 버그를 근거로 생성 후 verify_advice_grounding() 검증기와 템플릿 폴백을 필수 레이어로 고정했습니다.",
      "cm.limL": "01 · 한계 및 트레이드오프",
      "cm.lim1": "<strong>평가셋 표본 및 자기 평가 편향:</strong> 50개 질의셋(임대차 25·근로 25, 특히 <code>special_term</code> N=4)은 직접 구성한 소규모 벤치마크이므로 외부 미관측 법률 질의 전반으로 과대 일반화할 수 없습니다.",
      "cm.lim2": "<strong>CPU 지연 &amp; 스캔 PDF 입력 경계:</strong> ONNX INT8 리랭커는 로컬 CPU 기준 평균 <code>865.91ms</code>(P95 <code>1,232.74ms</code>)로 단일 검증엔 무리가 없으나 동시 요청 환경에선 병목이 될 수 있으며, PyMuPDF 물리 삭제는 텍스트 레이어 PDF에만 동작하므로 스캔 이미지 PDF에는 OCR 좌표 연동이 필요합니다.",
      "cm.fixL": "02 · 적용한 완화 조치",
      "cm.fix1": "<strong>빠른 1차 경로 &amp; 결정론적 분리:</strong> 정형·수치 조건은 <code>31.32ms</code> Hybrid RRF와 <code>0.13ms</code> 규칙 엔진·오프라인 템플릿으로 먼저 처리할 수 있게 계층을 분리하고, SLM 생성 시 <code>verify_advice_grounding()</code>으로 수치 누락(<code>92.5% → 55.0%</code>)을 차단했습니다.",
      "cm.fix2": "<strong>단위·회귀 검증 자동화:</strong> 한국어 복합 금액 파싱·합산 비율·Redaction 유출 0건 등을 20건 결정론적 시나리오(<code>110/110</code> 체크)와 <code>pytest</code> 스위트로 고정해 수정 시 회귀를 즉시 탐지하도록 구성했습니다.",
      "cm.nextL": "03 · 후속 고도화 설계",
      "cm.next1": "<strong>질의 유형 기반 선택적 리랭킹 &amp; 평가셋 확장:</strong> <code>exact_term</code>·<code>numerical_condition</code>처럼 Hybrid RRF만으로 <code>R@1 0.94</code>를 기록한 질의는 리랭킹을 생략하고 구어체·특약 질의만 선별 통과시켜 평균 지연을 줄이며, 외부 질의 기반 평가셋을 확장할 계획입니다.",
      "cm.next2": "<strong>스캔 PDF OCR 폴백 &amp; 검증기 보강:</strong> 텍스트 레이어가 비어 있는 PDF 감지 시 로컬 OCR 좌표 추출 → 이미지 마스킹 경로로 자동 분기하고, <code>verify_advice_grounding()</code>의 수치·조문 대조 규칙을 보강할 계획입니다.",

      "sys.kicker": "Agents · Voice · Multimodal",
      "sys.title": "멀티모달 비동기 · 실시간 음성 라우팅",
      "sys.lead": "해커톤과 팀 협업에서 동시성 손실 격리와 WebSocket 상태 가드를 실제 코드 기준으로 구현한 프로젝트들입니다.",
      "sys.vaTitle": "VideoAgent · KRAFTON AI R&D Hackathon",
      "sys.vaDate": "Solo Finalist · 2026.04",
      "sys.vaP": "제한 시간 900초 내에 장편 영상 20문항을 처리해야 했으며, 단일 장편 호출(기존 Google API 20분 초과 타임아웃)로는 제한 시간과 429 레이트 리밋을 견디기 어려웠습니다.",
      "sys.vaA": "FFmpeg(720px·2fps·300s, -reset_timestamps 0) 분할과 2중 asyncio.Semaphore(5×3)·지수 백오프(4^n / 2^n), Flash-Lite Map → Pro 2단계 자기검열 Reduce 및 asyncio.Lock 증분 저장을 구축했습니다.",
      "sys.vaO": "개인 본선 진출 후 비동기 파이프라인을 분리 기록했으며, 12건의 탐색 재실행에서 190.19~666.17초(중앙값 329.36초)로 모두 900초 상한 내 완료를 확인했습니다.",
      "sys.vaArchCap": "<strong>비동기 Map/Reduce 파이프라인:</strong> 영상별 외부 풀(Semaphore 5)과 청크별 내부 풀(Semaphore 3)로 최대 동시 호출을 15건으로 제한하고, 각 단계의 실패를 지수 백오프·대체 문자열·Lock 저장으로 격리했습니다.",
      "sys.vaRunsCap": "<strong>단계별 탐색 실행 시간(N=12):</strong> 기존 단일 장편 호출(20분 초과 타임아웃)과 달리 4단계 개선 실험의 12건 모두 190.19~666.17s(전체 중앙값 329.36s)로 900s 상한 내 완료를 기록했습니다. Stage 3~4는 스마트 청킹과 Pro 자기검열 패스가 추가되며 실행 폭이 넓어졌습니다.",
      "sys.vaTh1": "설계 요소",
      "sys.vaTh2": "구현 파라미터 (실코드)",
      "sys.vaTh3": "설계 근거 및 트레이드오프",
      "sys.vaR1K": "FFmpeg 전처리 · 분할",
      "sys.vaR1V": "페이로드 크기와 API 타임아웃 위험을 줄이면서 구간 간 절대 시각 [MM:SS]을 유지",
      "sys.vaR2K": "2중 Semaphore · 백오프",
      "sys.vaR2V": "최대 15개 동시 청크 호출로 429 폭주를 제한하고, 초과 실패 청크는 NO_RELEVANT_EVENTS로 격리",
      "sys.vaR3K": "Map/Reduce · 3단 파서",
      "sys.vaR3V": "추론 단가를 낮추되 자기검열로 중복 계수 오류를 점검하고, XML 누락 시 후미·단독 대문자·1차 응답 순 폴백",
      "sys.vaR4K": "Lock 저장 · 실험 경계",
      "sys.vaR4V": "비동기 완료 순서와 무관하게 중간 결과를 보존. 단, 12건 로그는 가변 설정 탐색 기록이며 통제 벤치마크가 아님",
      "sys.vaLimL": "01 · 한계 및 원인 분석",
      "sys.vaLim1": "<strong>결선 중단 코드 회고 (postmortem_blog.md):</strong> 업로드 <code>PROCESSING</code> 상태 폴링의 타임아웃 부재, <code>asyncio.gather()</code> 예외 시 잔여 태스크의 세마포어 점유, 429 재시도 시 동일 API 키 재사용 경로를 잠재 중단 원인으로 식별했습니다 <em>(외부 API 장애 단정과 코드상 중단 가능 경로를 분리 기록)</em>.",
      "sys.vaLim2": "<strong>잔여 구조 한계 (P07):</strong> 300초 분할·2fps 압축 특성상 짧은 이벤트나 청크 경계 장면이 누락될 수 있고, <code>asyncio.Lock</code> 저장은 동시 쓰기 경합 방지 목적이며 강제 종료 자동 복구까지 보장하지 않습니다. 12회 재실행은 가변 설정 탐색 로그이므로 통제된 정답 평가셋이 부재합니다.",
      "sys.vaFixL": "02 · 사후 코드 개선",
      "sys.vaFix1": "<strong>인라인 업로드 + 2중 세마포어:</strong> 파일 상태 폴링 대신 인라인 바이트(<code>Part.from_bytes</code>)로 전환하고 <code>Semaphore(5) × Semaphore(3)</code>(최대 15 호출)·지수 백오프(<code>4^n</code>/<code>2^n</code>)·청크 실패 시 <code>NO_RELEVANT_EVENTS</code> 격리를 적용해 12건 탐색 실행 모두 900s 내 완료를 확인했습니다.",
      "sys.vaFix2": "<strong>리소스·결과 격리:</strong> <code>asyncio.Lock</code> 증분 저장(<code>submission.txt</code>)과 <code>finally</code> 임시 청크 즉시 삭제로 장시간 실행 중 누적 손실과 디스크 점유를 줄였습니다.",
      "sys.vaNextL": "03 · 후속 보완 설계",
      "sys.vaNext1": "<strong>Hard Timeout &amp; 태스크 취소 정리 (refined-after-review):</strong> 청크별 <code>asyncio.wait_for</code> 상한, <code>asyncio.gather(..., return_exceptions=True)</code>, 재시도 루프 내 동적 클라이언트 로테이션으로 좀비 태스크와 키 고착을 원천 차단하는 구조를 설계했습니다.",
      "sys.vaNext2": "<strong>경계 손실 보완 &amp; 통제 평가셋:</strong> 300초 청크 경계에 짧은 오버랩 버퍼와 오디오/프레임 샘플링 분리를 검토하고, 공개 가능한 소규모 샘플 평가셋으로 완료 시간·답변 일관성·실패 모드 로그를 통제 측정할 계획입니다.",
      "sys.airaTitle": "Aira Voice Companion",
      "sys.airaDate": "Team Backend + Module PoC · 2026.01–02",
      "sys.airaP": "실시간 WebSocket 음성 대화에서 정형 명령을 매번 LLM으로 분류하는 지연과, 외부 도구 결과 주입 전 모델이 먼저 오디오를 발화해 턴이 겹치는 문제가 핵심이었습니다.",
      "sys.airaA": "개인 PoC 레포에서 Azure STT·Gemini Tool Calling·Vision·AI Search 메모리를 독립 검증한 뒤, 팀 백엔드에 7종 규칙 분기(fast_route_intent)·4.0초 폴백 라우터·arm_live_response_gate() 상태 가드를 통합했습니다.",
      "sys.airaO": "직접 오디오 차단(2.0s/2.2s)과 후속 뉴스·교통 턴 가드(1.2s + 0.8s)를 코드로 고정했으며, 개인 PoC 레포와 팀 백엔드 포크의 기여 경계를 커밋 단위로 분리 문서화했습니다.",
      "sys.fig7Cap": "<strong>듀얼 패스 & 상태 가드 구조:</strong> 개인 PoC 모듈(왼쪽, 09ed2ae/b36e817)을 입출력 계약 기준으로 팀 FastAPI WebSocket 런타임(오른쪽, 0b8ae4e)에 통합했습니다. 정형 발화는 규칙 분기로 즉시 처리하고 복합 요청만 IntentRouter(4.0s 타임아웃)로 보내며, 턴 상태 가드로 오디오 충돌을 차단합니다.",
      "sys.airaTimeCap": "<strong>턴 가드 & 타임아웃 윈도우:</strong> WsOrchestratorService는 도구 실행 직후 2.0s(날씨·미세먼지 2.2s) 동안 모델의 직접 음성 선행 발화를 차단하고, 교통·후속 컨텍스트는 1.2s + 0.8s 윈도우로 응답 순서를 보장합니다.",
      "sys.airaTh1": "모듈 / 파일",
      "sys.airaTh2": "검증된 동작 및 코드 기준",
      "sys.airaTh3": "기여 경계 및 한계",
      "sys.airaR1V": "fast_route_intent() 정규식·키워드 7종 분기 (timer_cancel, timer 5~21,600s, 미세먼지·날씨·식당·뉴스·지하철 경로)",
      "sys.airaR1K": "정형 발화에서 LLM 호출 왕복을 생략하고 즉시 도구 라우트로 전달",
      "sys.airaR2V": "arm_live_response_gate()(2.0s / env 2.2s), transit_turn_gate(1.2s), extend_post_context_gate(+0.8s), build_action_instruction()",
      "sys.airaR2K": "도구 결과 주입 전 네이티브 오디오 선행 발화로 턴이 겹치는 race condition 방지",
      "sys.airaR3V": "AzureOpenAI(timeout=4.0) + _fallback(); 뉴스 extract_topic(), is_detail_query(), is_followup_query() (2~3문장 브리핑 지시)",
      "sys.airaR3K": "분류 지연 시 세션 중단을 막고, 뉴스 상세·후속 질의 맥락을 단일 턴 지시문에 반영",
      "sys.airaR4K": "기여 분리 및 평가 경계",
      "sys.airaR4V": "4인 팀 백엔드 내 담당 영역과 개인 PoC를 분리 검증. 종단 지연 시간에 대한 별도 정량 A/B 벤치마크는 미측정",
      "sys.airaLimL": "01 · 식별된 운영 한계",
      "sys.airaLim1": "<strong>실시간 도착정보·집정보 누락 경로 (AIRA_FIX_PLAN.md):</strong> 경로(TMAP/ODSay)와 ETA(<code>realtimeStationArrival</code>)가 분리된 구조에서 도착 질의 분류 실패(<code>is_arrival_eta_query</code>), 역명 추출 누락, ENV 키 충돌(<code>SEOUL_API_KEY</code> vs <code>Seoul_API</code>), 네트워크 실패(<code>WinError 10061</code>), Cosmos DB 미연결(<code>container is None</code>) 시 무음 누락 경로를 식별했습니다.",
      "sys.airaLim2": "<strong>고정 타이머 &amp; 정량 검증 한계 (P06):</strong> <code>2.0s / 2.2s / 1.2s + 0.8s</code> 고정 차단 창은 네트워크 편차에 따라 불필요한 대기나 조기 해제가 발생할 수 있으며, 전 구간 종단 지연(E2E latency)이나 도구 호출 성공률의 통제 A/B 수치는 미측정 상태입니다.",
      "sys.airaFixL": "02 · 적용한 런타임 가드",
      "sys.airaFix1": "<strong>규칙 우회 &amp; 4.0s 안전망 (0b8ae4e):</strong> <code>fast_route_intent()</code> 7종 정형 분기와 <code>IntentRouter(timeout=4.0s)</code> + <code>_fallback()</code>을 연결해 분류 지연 시 음성 세션이 끊기지 않도록 구성했습니다.",
      "sys.airaFix2": "<strong>선행 발화·후속 문맥 제어:</strong> <code>arm_live_response_gate()</code>와 <code>NewsContextService</code>(<code>extract_topic</code>, <code>is_detail_query</code>, <code>is_followup_query</code>)로 도구 결과 주입 전 오디오 충돌과 뉴스 후속 질문 문맥 유실을 억제했습니다.",
      "sys.airaNextL": "03 · 4단계 개선 계획",
      "sys.airaNext1": "<strong>Fail-Closed &amp; 역명 우선순위 (AIRA_FIX_PLAN.md):</strong> <code>발화 역명 &gt; 출발역 &gt; 근처역</code> 순으로 조회를 통일하고, API 실패 시 명시적 안내 문구와 <code>row 수·선택 역명·ETA</code> 진단 로그, 집정보 추출 실패 시 1회 확인 질문·DB 미연결 시 세션 임시 반영 + 경고 로그, <code>SEOUL_API_KEY</code> 단일화 및 각 5종 회귀 테스트를 계획했습니다.",
      "sys.airaNext2": "<strong>이벤트 기반 턴 동기화 전환:</strong> 고정 초 단위 차단 창을 도구 완료 시그널(<code>asyncio.Event</code>) 기반 게이트로 전환하고, 단계별(STT → Router → Tool → Audio) 지연 계측 로그를 수집해 실제 단축 폭을 정량 검증할 계획입니다.",

      "res.kicker": "Undergraduate Research · 2024.11 – 2025.07",
      "res.title": "지반 데이터 이상탐지 및 비전 기반 낙석 후보 필터링",
      "res.lead": "전남대학교 에너지자원공학과 암석역학 및 지하공간 연구실 학부연구생으로 수행한 연구입니다. 정량 지표와 함께 현장 데이터의 한계도 함께 검토했습니다.",
      "res.mwdTitle": "터널 천공(MWD) 비지도 이상 탐지",
      "res.mwdDate": "Unsupervised Time-Series · 2024.11 – 2025.07",
      "res.mwdP": "실시간 천공 이상 구간의 직접 라벨이 부족한 환경에서 천공 속도·회전압·이송압 MWD 시계열과 RMR 암반등급 저하 구간을 정렬해야 했습니다.",
      "res.mwdA": "현장 2곳의 천공 로그(6,823행·1,936행)와 RMR 데이터(45행·15행)를 0.5m 깊이 구간(99개·28개)으로 정합한 뒤 StandardScaler 위에서 Isolation Forest·LOF·One-Class SVM을 비교했습니다.",
      "res.mwdO": "두 현장 모두에서 Isolation Forest(깊이+속도)가 F1 71.72%(기준선 대비 +9.22%p), 84.44%(+5.37%p)를 기록했습니다.",
      "res.mwdArchCap": "<strong>이중 스트림 깊이 정합 파이프라인:</strong> 서로 다른 주기의 MWD 천공 신호와 RMR 저하 기록을 표준화·이상 탐지(상단) 및 현장별 구간 확장(하단)으로 변환한 뒤, 공통 <code>0.5m</code> 깊이 격자 위에서 F1과 미탐 가중 벌점(<code>OMC = FP + 10·FN</code>)을 산출했습니다.",
      "res.mwdChartCap": "<strong>특징 조합 비교 및 혼동 행렬 변화:</strong> 현장 A·B 모두 단일 천공(깊이+속도) 조합이 다변량 결합보다 높은 F1을 기록했습니다. 회전압을 추가하면 현장 A 오탐(FP)은 5건 감소했으나 미탐(FN)이 13→25로 늘어 F1이 9.22%p 하락했고, 동일 ±0.5m 확장 민감도에서도 현장 A가 45.05%로 민감하게 변했습니다.",
      "res.fig9Cap": "0.5m 깊이 구간 기준 천공 신호와 RMR 저하 대리 라벨에 대한 비지도 이상탐지(Isolation Forest) 원본 실험 출력 플롯입니다.",
      "res.mwdLimL": "01 · 한계 및 원인 분석",
      "res.mwdLim1": "<strong>대리 라벨 &amp; 구간 확장 민감도 (P01):</strong> RMR 저하는 직접 위험 라벨이 아닌 대리 기준이며, 양 현장 확장을 동일 <code>0.5m</code>로 고정하면 현장 A F1이 <code>71.72% → 45.05%</code>로 크게 변동했습니다. 동일 기록 내 적합·평가 구조라 미관측 터널 일반화도 미검증 상태입니다.",
      "res.mwdLim2": "<strong>다변량 융합 FN 증가 &amp; 깊이 정렬 누락 (experiment_gui.py):</strong> 현장 A에 회전압을 추가하자 FP는 5건 줄었지만 TP −12·FN +12로 미탐이 늘었고, 현 코드는 행 순서대로 연속 구간을 묶어 깊이 역전 행을 자동 정렬하지 않습니다.",
      "res.mwdFixL": "02 · 적용한 검증 구조",
      "res.mwdFix1": "<strong>0.5m 정합 &amp; 그리드 탐색:</strong> 서로 다른 샘플링 간격의 천공 로그와 RMR을 <code>0.5m</code> 깊이 구간으로 정렬하고, <code>StandardScaler</code> + Isolation Forest/LOF/OCSVM 및 <code>contamination · merge_gap · min_length · expansion</code> 조합을 멀티프로세싱으로 일괄 비교했습니다.",
      "res.mwdFix2": "<strong>미탐 가중 지표 도입:</strong> F1 단일 지표의 한계를 보완하기 위해 미탐에 10배 가중치를 둔 <code>OMC = FP + 10 × FN</code> 지표와 혼동 행렬(<code>TP/FP/FN/TN</code>)을 함께 기록했습니다.",
      "res.mwdNextL": "03 · 후속 개선 설계",
      "res.mwdNext1": "<strong>깊이 정렬 전처리 &amp; 시간·구간 분할 검증:</strong> 구간 병합 전 <code>depth</code> 단조 정렬·역전 행 정제를 선행하고, 상류 굴진 구간 학습 → 하류 굴진 구간 평가 방식의 외표본(out-of-sample) 롤링 검증으로 일반화를 점검할 계획입니다.",
      "res.mwdNext2": "<strong>창 통계 특징 &amp; OMC 기반 튜닝:</strong> 원시 시점 결합 대신 깊이 창 이동평균·기울기 특징을 구성하고, 현장별 특징 선택 및 <code>OMC</code> 최소화 임계값 튜닝으로 미탐(<code>FN</code>) 증가를 억제하는 개선안을 도출했습니다.",
      "res.rockTitle": "노천광산 CCTV 기반 낙석 후보 탐지",
      "res.rockDate": "Hybrid Computer Vision · 2024.11 – 2025.07",
      "res.rockP": "노천광산 환경에서는 배경에 고정된 암석과 급격한 조도 변화 때문에 YOLOv8 객체 탐지 단독 추론 시 정적 오탐이 다수 발생했습니다.",
      "res.rockA": "YOLOv8 경계 상자와 OpenCV 프레임 차분 기반 MotionDetector를 결합하고, IoU > 0.4 또는 (교집합 면적 / 움직임 면적) > 50% 조건을 통과한 경우만 낙석 후보로 남겼습니다.",
      "res.rockO": "Confidence·타일 분할·EDSR ×2 옵션과 이벤트 타임스탬프 MP4 저장 기능을 포함한 검증용 GUI 프로토타입을 구현했습니다.",
      "res.rockArchCap": "<strong>이중 분기 하이브리드 파이프라인:</strong> YOLOv8 의미론적 암석 후보(<code>B_yolo</code>)와 <code>MotionDetector</code>의 프레임 차분·수직 윤곽(<code>h &gt; w</code>, <code>B_mod</code>)을 기하 교차 게이트로 결합해 움직임 근거가 없는 정적 암석을 걸러냅니다.",
      "res.rockGateCap": "<strong>기하 게이트 원리:</strong> 움직임이 없는 정적 암석(Case 1)은 차단하고, 일반 이동 낙석(Case 2)은 <code>IoU &gt; 0.4</code>로 통과시킵니다. 큰 암석 박스 안에 작은 낙석 움직임이 포함되면(Case 3) 합집합이 커져 IoU가 낮아지므로 <code>Inter / A_m &gt; 0.5</code>(IoM) 보조 조건을 함께 적용했습니다.",
      "res.fig10Cap": "YOLOv8 객체 탐지와 프레임 차분 움직임 영역의 기하학적 교차 게이트를 통과한 낙석 후보 출력 프레임입니다.",
      "res.rockLimL": "01 · 한계 및 코드 점검 결과",
      "res.rockLim1": "<strong>프레임 차분 민감도 &amp; 수직 필터 한계 (P02 · motion_detector.py):</strong> 고정 카메라 가정의 <code>absdiff</code>는 카메라 흔들림·풍진동·조도 급변에 취약하며, 수직 이동 강조 조건(<code>h &gt; w</code>)은 사면에서 대각선으로 구르거나 튀는 낙석을 걸러낼 위험이 있습니다.",
      "res.rockLim2": "<strong>타일 좌표 오프셋 · 계측 경계 (yolov8_motion_detection.py):</strong> 코드 점검에서 타일 분할 추론 시 로컬 타일 좌표(<code>box[:4]</code>)에 <code>(x, y)</code> 오프셋이 가산되지 않는 버그와 <code>mp.Process</code> 진행률 미연동(Queue 미연결)을 확인했습니다. 또한 모션 게이트 적용 전후의 분당 오탐·이벤트 재현율·처리 FPS는 정량 미측정 상태입니다.",
      "res.rockFixL": "02 · 적용한 하이브리드 필터",
      "res.rockFix1": "<strong>이중 기하 게이트 (T_IOU 0.4 / T_IOMY 0.5):</strong> YOLOv8 객체 상자와 <code>MotionDetector</code> 움직임 상자를 결합하고, 큰 암석 박스 내부의 작은 움직임을 놓치지 않도록 <code>Inter / A_m &gt; 0.5</code> 보조 조건을 추가해 정적 암석 오탐을 구조적으로 억제했습니다.",
      "res.rockFix2": "<strong>검토용 GUI 프로토타입:</strong> 모델 크기(<code>yolov8n</code>~<code>x</code>)별 권장 감도 안내, 모션 임계값(<code>diff_thresh</code>), 선택적 <code>EDSR ×2</code>, 2초 경보 표시 및 타임스탬프 <code>mp4v</code> 저장을 통합했습니다.",
      "res.rockNextL": "03 · 후속 개선 설계",
      "res.rockNext1": "<strong>글로벌 움직임 보상 &amp; 다중 프레임 추적:</strong> <code>absdiff</code> 전 특징점 정합·호모그래피(Homography) 보정 또는 적응형 배경 모델(<code>MOG2</code>)로 흔들림·조도 변화를 완화하고, 다중 프레임 트래커(SORT/ByteTrack)의 연속 하강 궤적(<code>dy &gt; 0</code>) 검증으로 단일 프레임 노이즈를 제거하는 구조를 설계했습니다.",
      "res.rockNext2": "<strong>타일 좌표 보정 &amp; 전후 정량 벤치마크:</strong> 타일 추론 결과에 <code>(x, y)</code> 오프셋 가산 + 타일 경계 NMS와 <code>multiprocessing.Queue</code> 진행률 연동을 수정하고, 고정 테스트 클립에서 모션 게이트 전후 분당 오탐 수·이벤트 재현율·FPS를 통제 계측할 계획입니다.",

      "abt.kicker": "Background · Education · Credentials",
      "abt.title": "학력 · 교육 · 자격 · 기술 스택",
      "abt.name": "문경준",
      "abt.role": "Gyeong June Mun · AI / Search Systems Engineer",
      "abt.bio": "기능을 만든 뒤에는 직접 수치를 재고 병목을 줄여 나가는 방식을 선호합니다. 법률 문서 검색·CPU 추론 경량화(CheckMate v2), 비동기 영상·음성 파이프라인, 지반 데이터 이상탐지 프로젝트를 진행했습니다.",
      "abt.eduH": "학력 및 집중 교육 이력",
      "abt.trainH": "자원·에너지 및 AI 추가 교육 수료",
      "abt.certH": "보유 자격 및 어학",
      "abt.stackH": "기술 스택 (활용 범위 기준)",
      "abt.ssafy": "삼성청년SW·AI아카데미 (SSAFY 16기)",
      "abt.ssafySub": "Python 트랙 · 알고리즘 · SQL · Django/DRF · 실전 AI 프로젝트 (진행 중)",
      "abt.ms": "Microsoft AI School 8기 (대한상공회의소 956시간)",
      "abt.msSub": "Azure AI · RAG · FastAPI 서비스 설계 및 클라우드 배포 수료",
      "abt.lab": "전남대학교 암석역학 및 지하공간 연구실 (학부연구생)",
      "abt.labSub": "터널 천공(MWD) 비지도 이상탐지 · 노천광산 CCTV 낙석 후보 탐지 연구",
      "abt.cn": "전남대학교 에너지자원공학과 공학사",
      "abt.cnSub": "총 평점 3.68 / 4.5 · 전공 평점 3.98 / 4.5 · 석유공학실험(공극률·투과도) 및 저류공학 수치해(Hall–Yarborough) 이수",
      "abt.done": "수료",
      "abt.tr1": "AI반도체 활용·응용 교육",
      "abt.tr1Org": "한국정보통신진흥협회(KAIT)",
      "abt.tr2": "Claude with the Anthropic API",
      "abt.tr2Org": "Anthropic Skilljar",
      "abt.tr3": "Mathematics for Machine Learning (3 Courses)",
      "abt.tr3Org": "Imperial College London / Coursera",
      "abt.tr4": "AWS Cloud Solutions Architect · Generative AI Applications",
      "abt.tr4Org": "AWS / Coursera (수료 과정)",
      "abt.tr5": "탄소 포집·운송 및 저장(CCS) 전주기 경제성 평가",
      "abt.tr5Org": "한국해외자원산업협회",
      "abt.tr6": "전략광물자원개발 전주기 핵심기술",
      "abt.tr6Org": "한국해외자원산업협회",
      "abt.tr7": "자원개발 AI 실무교육",
      "abt.tr7Org": "한국해외자원산업협회 (교육 과정)",
      "abt.s1H": "주력 활용 · Core",
      "abt.s1P": "Python, FastAPI, RAG (BM25 · Dense · RRF), PyMuPDF, scikit-learn, pandas, pytest",
      "abt.s2H": "프로젝트 적용 · Applied",
      "abt.s2P": "ONNX Runtime (INT8), Cross-Encoder, Ollama, OpenAI / Gemini / Azure AI API, asyncio, WebSocket, OpenCV, YOLOv8, Docker, SQLite",
      "abt.s3H": "협업 · 학습 중 · Working / Learning",
      "abt.s3P": "Django / DRF (SSAFY), SQL, Git / GitHub"
    },
    en: {
      "brand.name": "Gyeong June Mun",
      "nav.overview": "Overview",
      "nav.checkmate": "RAG · Serving",
      "nav.systems": "Agents · Voice",
      "nav.research": "Research",
      "nav.about": "About",
      "ctrl.themeDark": "Dark",
      "ctrl.themeLight": "Light",
      "common.zoomHint": "Inspect Full Size",
      "common.close": "Close (ESC)",
      "common.copied": "Copied",
      "common.problem": "Problem:",
      "common.arch": "Architecture:",
      "common.result": "Outcome:",
      "common.method": "Method:",
      "footer.note": "AI & Search Systems Portfolio",

      "idx.kicker": "Gyeong June Mun · AI Systems Engineer",
      "idx.title": "Building and profiling<br>reliable AI systems.",
      "idx.summary": "Selected work across Korean legal hybrid RAG and ONNX INT8 CPU optimization (CheckMate v2), async multimodal and voice pipelines, and geotechnical anomaly research.",
      "idx.ctaPrimary": "Explore CheckMate v2 →",
      "idx.ctaSecondary": "Background & Contact",
      "idx.l1Label": "Legal Retrieval Recall@1",
      "idx.l1Sub": "50 queries · MRR@10 0.9125",
      "idx.l2Label": "ONNX INT8 CPU Reranker",
      "idx.l2Sub": "865.9ms · 4.0× smaller",
      "idx.l3Label": "Rules & PDF Redaction",
      "idx.l3Sub": "110/110 checks · 0 PII leaks",
      "idx.l4Label": "Tunnel MWD Anomaly F1",
      "idx.l4Sub": "+9.22%p / +5.37%p vs baseline",
      "idx.dirHead": "Selected Work",
      "idx.d2Title": "CheckMate v2 — Legal Hybrid RAG · ONNX INT8 · Guardrails",
      "idx.d2Desc": "Expanded the v1 team cloud architecture into an offline local stack with 8-way retrieval ablation, ONNX INT8 optimization, and physical redaction",
      "idx.d3Title": "Agents · Voice — VideoAgent · Aira Voice Companion",
      "idx.d3Desc": "Two-level async concurrency isolation and WebSocket turn-state guard routing",
      "idx.d4Title": "Research — Tunnel MWD Anomaly · CCTV Rockfall Detection",
      "idx.d4Desc": "Undergraduate work at CNU Rock Mechanics Lab covering unsupervised anomaly detection and motion-gated YOLOv8 filtering",
      "idx.d5Title": "About — Education · Domain/AI Training · Stack",
      "idx.d5Desc": "CNU Energy & Resources Eng. (Major GPA 3.98/4.5), MS AI School (956h), SSAFY Cohort 16, energy/AI training & credentials",

      "cm.kicker": "CheckMate v1 → v2 · Case Study",
      "cm.title": "CheckMate v1 → v2: Measurable Local Legal Contract Verification",
      "cm.lead": "Building on the 4-person v1 team project—which separated FastAPI rules/RAG and deployed Azure-hosted OCR masking—v2 removes cloud dependencies into a locally runnable, benchmarked stack.",
      "cm.meta": "14 Statute PDFs · 2,315 Chunks · 19/19 pytest · ruff 0 errors · v1 Team (2025.12) → v2 Solo (2026.12)",
      "cm.s1Title": "Expanding v1 Team Architecture into a Local Benchmarked Stack (v2)",
      "cm.s1Desc": "Carried forward the working v1 rule/RAG separation while replacing cloud dependencies with local inference and reproducible benchmarks.",
      "cm.archCap": "<strong>End-to-End Local Flow:</strong> After PyMuPDF strips party PII physically, deterministic rules and Hybrid Legal RAG + ONNX INT8 reranking run in parallel, then pass output through the grounding verifier.",
      "cm.t1Col1": "Layer",
      "cm.t1Col2": "v1 Team Project (2025.12 · 4 Members)",
      "cm.t1Col3": "v2 Solo Expansion (2026.12 · Local)",
      "cm.r1K": "Chunking & Retrieval",
      "cm.r1V1": "Separated Azure AI Search across 3 indices (statutes, cases, forms) with hybrid lookup",
      "cm.r1V2": "Hierarchical statute chunker (2,315 chunks) + Kiwi BM25 + E5 RRF + Cross-Encoder Rerank (R@1 0.8800) with controlled benchmarks",
      "cm.r2K": "CPU Reranker Serving",
      "cm.r2V1": "Relied on managed cloud search/embedding endpoints without local second-stage reranking",
      "cm.r2V2": "Length-sorted micro-batching (bs=4) + ORT graph optimization + Dynamic QInt8: 1.43× speedup (865.91ms) and 4.0× compression (112.7MB)",
      "cm.r3K": "Rules & LLM",
      "cm.r3V1": "Implemented FastAPI deterministic rules + LLM output (later identified compound Korean currency & SLM numeric verification gaps)",
      "cm.r3V2": "Expanded compound-price & combined-ratio rules (20/20 cases, 110/110 checks) + offline template (0.13ms) + SLM numeric/citation verifier",
      "cm.r4K": "PDF Privacy (PII)",
      "cm.r4V1": "Mapped Azure Document Intelligence OCR boxes and Language PII offsets to visual overlays",
      "cm.r4V2": "PyMuPDF apply_redactions() strips PDF text objects physically with auto party-address detection and target address preservation (0 leaks)",
      "cm.s2Title": "Controlled 8-Way Retrieval Benchmark across 50 Real Queries",
      "cm.s2Desc": "Measured warm-start latency (ms), Recall@1, and MRR@10 uniformly on the identical 2,315-chunk statute corpus.",
      "cm.fig1Cap": "<strong>Takeaway:</strong> Article chunking under whitespace tokenization barely moved R@1 (0.400 → 0.440), whereas Korean morphology (Kiwi) jumped sparse R@1 to 0.780 (+34.0pp). Hybrid RRF + Top-10 Cross-Encoder achieved 0.8800 Recall@1 and 0.9125 MRR@10—faster (~2×) and higher Recall@1 than Top-20 reranking.",
      "cm.fig2Cap": "<strong>Query-Type Complementarity:</strong> On colloquial paraphrases (N=14), reranking lifted Hybrid R@1 by +15pp (0.64 → 0.79); on special contract terms (N=4), where Dense E5 failed (0.25), Kiwi + Rerank recovered R@1 to 0.75 (MRR 0.875).",
      "cm.s3Title": "Profiling & Resolving ONNX CPU Reranker Bottlenecks",
      "cm.s3Desc": "Evaluated over the identical Top-10 RRF candidate pool (500 pairs, Ryzen AI 5 340 CPU, 1 warmup).",
      "cm.fig3Cap": "<strong>Measured Tradeoff:</strong> Preserved 98.0% Top-1 agreement and 0.9552 score correlation while cutting footprint 4.0× (448.9 MB → 112.7 MB) and achieving 1.43× CPU speedup (865.91ms vs 1,235.85ms).",
      "cm.onnxH": "Why Naive ONNX FP32 Was 2.4× Slower Than PyTorch—and How It Was Fixed",
      "cm.onnxP": "Because statute chunks span 46–1,800 characters, padding an entire 10-doc batch wasted over 2× FLOPs and dropped naive ONNX FP32 to 2,987.38ms (0.41×). Sorting by length with bs=4 cut FP32 latency to 1,401.26ms (1.0000 score parity), and adding ORT graph optimization plus Dynamic QInt8 pushed final CPU serving to 865.91ms (1.43×).",
      "cm.s4Title": "Live Verification of Physical Redaction & SLM Numeric Grounding",
      "cm.s4Desc": "End-to-end captures on a sample lease contract PDF showing physical text-layer redaction and SLM output comparison.",
      "cm.fig4Cap": "<strong>PyMuPDF Redaction:</strong> Auto-detected and physically stripped 10 PII regions including party home address while keeping the target leased address intact in extract_text() with 0 leaked PII.",
      "cm.fig5Cap": "<strong>SLM Omission Caught:</strong> While the deterministic template (0.13ms) flagged the 92.5% combined jeonse ratio, local exaone3.5:2.4b (41.65s) dropped the combined metric and quoted only 55.0%. This observation motivated verify_advice_grounding() plus mandatory template fallback.",
      "cm.limL": "01 · Limits & Tradeoffs",
      "cm.lim1": "<strong>Small Self-Authored Eval Set:</strong> The 50-query benchmark (25 lease, 25 labor; <code>special_term</code> N=4) was self-constructed, so results cannot be over-generalized to unseen external legal queries.",
      "cm.lim2": "<strong>CPU Tail Latency &amp; Scanned PDFs:</strong> Local ONNX INT8 reranking averages <code>865.91ms</code> (P95 <code>1,232.74ms</code>), which fits single-user runs but constrains concurrent traffic; PyMuPDF text redaction also assumes selectable text layers rather than image scans.",
      "cm.fixL": "02 · Applied Mitigations",
      "cm.fix1": "<strong>Fast First Stage &amp; Rule Separation:</strong> Kept deterministic rules + offline templates (<code>0.13ms</code>) and Hybrid RRF (<code>31.32ms</code>) isolated from heavy reranking, and wired <code>verify_advice_grounding()</code> to catch SLM metric omissions (<code>92.5% → 55.0%</code>).",
      "cm.fix2": "<strong>Automated Regression Suite:</strong> Locked compound Korean currency parsing, combined debt ratios, and 0-leak PDF redaction into 20 deterministic scenarios (<code>110/110</code> checks) and <code>pytest</code> tests.",
      "cm.nextL": "03 · Next Refinement Plan",
      "cm.next1": "<strong>Query-Gated Selective Reranking:</strong> Skip Cross-Encoder reranking on <code>exact_term</code> and <code>numerical_condition</code> queries where Hybrid RRF already reaches <code>0.94</code> R@1, routing only colloquial/special queries while expanding external eval coverage.",
      "cm.next2": "<strong>Scanned PDF OCR Fallback &amp; Verifier Rules:</strong> Planned auto-fallback to OCR coordinate masking when text layers are empty and broader numeric/article verification rules inside <code>verify_advice_grounding()</code>.",

      "sys.kicker": "Agents · Voice · Multimodal",
      "sys.title": "Multimodal Concurrency · Voice State Guards",
      "sys.lead": "Systems engineered across competitions and team collaborations with bounded concurrency and explicit isolation boundaries.",
      "sys.vaTitle": "VideoAgent · KRAFTON AI R&D Hackathon",
      "sys.vaDate": "Solo Finalist · 2026.04",
      "sys.vaP": "Required answering 20 long-video questions under a 900s limit; single monolithic calls (legacy API >20m timeouts) risked timeouts and 429 rate-limit cascades.",
      "sys.vaA": "Built FFmpeg segmentation (720px, 2fps, 300s, -reset_timestamps 0), nested asyncio.Semaphore(5×3) with exponential backoff (4^n / 2^n), Flash-Lite Map → two-pass Pro Self-Critique Reduce, and asyncio.Lock incremental saving.",
      "sys.vaO": "Reached the solo finals and documented post-contest async reruns: all 12 exploratory runs finished within 900s (190.19–666.17s, median 329.36s).",
      "sys.vaArchCap": "<strong>Async Map/Reduce Architecture:</strong> Caps peak concurrent API load at 5 × 3 = 15 calls via nested semaphores while isolating failures with exponential backoff, chunk fallbacks, and Lock-protected checkpoints.",
      "sys.vaRunsCap": "<strong>Exploratory Rerun Latency by Stage (N=12):</strong> Unlike naive single-video calls (>20m timeouts), all 12 logged runs across 4 refinement stages completed in 190.19–666.17s (overall median 329.36s) inside the 900s budget; Stages 3–4 widened variance as smart chunking and Pro self-critique were added.",
      "sys.vaTh1": "Component",
      "sys.vaTh2": "Verified Implementation",
      "sys.vaTh3": "Rationale & Tradeoff",
      "sys.vaR1K": "FFmpeg Segmenter",
      "sys.vaR1V": "Shrinks payload size and timeout surface while preserving continuous global [MM:SS] timestamps across 5m chunks",
      "sys.vaR2K": "Nested Semaphore + Backoff",
      "sys.vaR2V": "Bounds concurrent calls to 15 to absorb 429 bursts; exhausted chunks degrade to NO_RELEVANT_EVENTS without killing siblings",
      "sys.vaR3K": "Map/Reduce + 3-Tier Parser",
      "sys.vaR3V": "Offloads scanning to Flash-Lite, checks double-counting with Pro self-critique, and falls back <ANSWER> → tail → standalone letter → Pass 1",
      "sys.vaR4K": "Lock Checkpoint & Scope",
      "sys.vaR4V": "Prevents write races across async completion order. Note: 12 logged runs reflect varying experimental configs, not a fixed benchmark",
      "sys.vaLimL": "01 · Limits & Root Cause",
      "sys.vaLim1": "<strong>Finals Hang Post-Mortem (postmortem_blog.md):</strong> Identified three potential stall paths in code review—no timeout on upload <code>PROCESSING</code> state polling, orphaned tasks from <code>asyncio.gather()</code> holding semaphores after sibling failure, and retrying 429s with the same exhausted key <em>(separating hypothesized API triggers from verified code paths)</em>.",
      "sys.vaLim2": "<strong>Remaining Limits (P07):</strong> 300s chunking at 2fps can miss brief events or boundary transitions, and <code>asyncio.Lock</code> only serializes checkpoint writes rather than guaranteeing crash recovery. Without a controlled answer key benchmark, the 12 runs measure execution progression only.",
      "sys.vaFixL": "02 · Post-Contest Fixes",
      "sys.vaFix1": "<strong>Inline Upload + Dual Semaphores:</strong> Replaced file-state polling with inline bytes (<code>Part.from_bytes</code>), added <code>Semaphore(5) × Semaphore(3)</code> capping concurrent calls at 15, exponential backoff (<code>4^n</code>/<code>2^n</code>), and <code>NO_RELEVANT_EVENTS</code> chunk fallback—completing all 12 runs under 900s.",
      "sys.vaFix2": "<strong>State &amp; Disk Isolation:</strong> Added <code>asyncio.Lock</code> checkpoints to <code>submission.txt</code> and immediate <code>finally</code> cleanup of temporary chunk files.",
      "sys.vaNextL": "03 · Next Refinement Plan",
      "sys.vaNext1": "<strong>Hard Timeouts &amp; Clean Cancellation (refined-after-review):</strong> Designed per-chunk <code>asyncio.wait_for</code> bounds, <code>asyncio.gather(..., return_exceptions=True)</code>, and dynamic client key rotation inside the retry loop to eliminate semaphore stalls.",
      "sys.vaNext2": "<strong>Boundary Overlap &amp; Controlled Eval:</strong> Evaluating short chunk-boundary overlaps, separate audio/frame sampling, and a publishable sample evaluation set logging completion time, answer consistency, and failure modes.",
      "sys.airaTitle": "Aira Voice Companion",
      "sys.airaDate": "Team Backend + Module PoC · 2026.01–02",
      "sys.airaP": "Live WebSocket voice interactions faced unnecessary LLM round-trips on fixed commands and turn collisions when native audio replied before tool context arrived.",
      "sys.airaA": "Validated Azure STT, Gemini Tool Calling, Vision, and AI Search memory as isolated PoCs before integrating 7-intent fast_route_intent(), a 4.0s fallback IntentRouter, and arm_live_response_gate() guards into the FastAPI backend.",
      "sys.airaO": "Enforced direct-audio blocking windows (2.0s / 2.2s) and transit/news turn gates (1.2s + 0.8s) in code while documenting strict commit ownership between personal PoCs and the 4-person team fork.",
      "sys.fig7Cap": "<strong>Dual-Path & State-Guard Flow:</strong> Integrated standalone PoCs (left: 09ed2ae/b36e817) behind explicit I/O contracts into the team FastAPI WebSocket runtime (right: 0b8ae4e). Deterministic intents bypass LLMs while complex turns enter IntentRouter (4.0s timeout) with turn-state audio guards.",
      "sys.airaTimeCap": "<strong>Turn-Guard & Timeout Windows:</strong> WsOrchestratorService blocks premature direct audio for 2.0s (2.2s on weather/air_quality) after tool execution and holds transit/news follow-ups within 1.2s + 0.8s context windows.",
      "sys.airaTh1": "Module / File",
      "sys.airaTh2": "Verified Code Behavior",
      "sys.airaTh3": "Ownership & Boundary",
      "sys.airaR1V": "fast_route_intent() regex/keyword dispatch across 7 intents (timer_cancel, timer 5–21,600s, air_quality, weather, restaurant, news, subway_route)",
      "sys.airaR1K": "Skips LLM intent classification on routine utterances and invokes deterministic handlers immediately",
      "sys.airaR2V": "arm_live_response_gate() (2.0s / env 2.2s), transit_turn_gate (1.2s), extend_post_context_gate() (+0.8s), build_action_instruction()",
      "sys.airaR2K": "Prevents native audio from speaking over pending tool injections and coordinates follow-up news briefs (2–3 sentences)",
      "sys.airaR3V": "AzureOpenAI(timeout=4.0) + _fallback(); News extract_topic(), is_detail_query(), is_followup_query()",
      "sys.airaR3K": "Prevents session stalls when the classifier times out and carries headline follow-up intent across single turns",
      "sys.airaR4K": "Ownership & Eval Boundary",
      "sys.airaR4V": "Cleanly separates team fork runtime (0b8ae4e) from personal PoCs (09ed2ae, b36e817). Focused on turn ordering guards; no controlled E2E latency A/B benchmark run",
      "sys.airaLimL": "01 · Operational Limits",
      "sys.airaLim1": "<strong>Transit ETA &amp; Profile Update Gaps (AIRA_FIX_PLAN.md):</strong> Because routing (TMAP/ODSay) and train ETA (<code>realtimeStationArrival</code>) were separated, identified silent-drop paths from <code>is_arrival_eta_query</code> misses, station extraction errors, env key collisions (<code>SEOUL_API_KEY</code> vs <code>Seoul_API</code>), network failures (<code>WinError 10061</code>), and <code>container is None</code> on Cosmos DB.",
      "sys.airaLim2": "<strong>Static Timers &amp; Eval Scope (P06):</strong> Fixed windows (<code>2.0s / 2.2s / 1.2s + 0.8s</code>) can over-wait or release early under API jitter, and end-to-end latency or tool success rates remain unmeasured under a controlled A/B test.",
      "sys.airaFixL": "02 · Applied Runtime Guards",
      "sys.airaFix1": "<strong>Rule Bypass &amp; 4.0s Safety Net (0b8ae4e):</strong> Combined 7-intent regex dispatch in <code>fast_route_intent()</code> with an <code>IntentRouter(timeout=4.0s)</code> + <code>_fallback()</code> path so classification delays do not stall live sessions.",
      "sys.airaFix2": "<strong>Turn &amp; Context Coordination:</strong> Wired <code>arm_live_response_gate()</code> and <code>NewsContextService</code> (<code>extract_topic</code>, <code>is_detail_query</code>, <code>is_followup_query</code>) to suppress premature native audio and preserve news follow-up context.",
      "sys.airaNextL": "03 · 4-Phase Fix Plan",
      "sys.airaNext1": "<strong>Fail-Closed &amp; Station Priority (AIRA_FIX_PLAN.md):</strong> Planned station priority resolution (<code>utterance &gt; origin &gt; nearby</code>), explicit fallback speech plus row/station/ETA diagnostic logs, single confirmation prompts on home-update misses, single <code>SEOUL_API_KEY</code> cleanup, and 5-case regression suites per flow.",
      "sys.airaNext2": "<strong>Event-Driven Synchronization:</strong> Planned migration from static second timers to <code>asyncio.Event</code> tool completion signals paired with stage-by-stage (STT → Router → Tool → Audio) latency logging.",

      "res.kicker": "Undergraduate Research · 2024.11 – 2025.07",
      "res.title": "Geotechnical Anomaly Detection & Motion-Gated Rockfall Vision",
      "res.lead": "Undergraduate research at Chonnam National University Rock Mechanics & Underground Space Lab, documenting both quantitative findings and experimental boundaries.",
      "res.mwdTitle": "Tunnel Drilling (MWD) Unsupervised Anomaly Detection",
      "res.mwdDate": "Unsupervised Time-Series · 2024.11 – 2025.07",
      "res.mwdP": "Lacking dense ground-truth drilling anomaly labels, MWD signals (drilling rate, rotation pressure, feed pressure) had to be aligned with RMR decline records.",
      "res.mwdA": "Aligned two site logs (6,823 & 1,936 drilling rows; 45 & 15 RMR rows) into 0.5m depth bins (99 & 28 bins) and compared StandardScaler + Isolation Forest, LOF, and One-Class SVM.",
      "res.mwdO": "Isolation Forest (depth + speed) achieved F1 71.72% (+9.22%p vs baseline) and 84.44% (+5.37%p) across the two sites.",
      "res.mwdArchCap": "<strong>Dual-Stream Depth Alignment:</strong> Transforms asynchronous MWD drilling logs and RMR deterioration records into standardized anomaly spans (top) and site-expanded proxy spans (bottom), then computes F1 and miss-weighted penalty (<code>OMC = FP + 10·FN</code>) over a unified <code>0.5m</code> grid.",
      "res.mwdChartCap": "<strong>Feature Ablation &amp; Confusion Shift:</strong> Drilling (depth + speed) outperformed fused multi-sensor inputs at both sites. Adding rotation pressure cut Site A FP by 5 but increased FN from 13 to 25 (-9.22pp F1); fixing ±0.5m expansion on both sites dropped Site A F1 to 45.05%.",
      "res.fig9Cap": "Original experimental output aligning 0.5m-binned MWD drilling signals with RMR proxy deterioration labels under Isolation Forest.",
      "res.mwdLimL": "01 · Limits & Root Cause",
      "res.mwdLim1": "<strong>Proxy Labels &amp; Expansion Sensitivity (P01):</strong> RMR decrease is an indirect proxy rather than ground-truth failure; switching to uniform <code>0.5m</code> expansion shifted Site A F1 from <code>71.72%</code> to <code>45.05%</code>. Fitting and scoring on the same tunnel log also leaves cross-tunnel generalization untested.",
      "res.mwdLim2": "<strong>Fusion FN Increase &amp; Unsorted Depth Rows (experiment_gui.py):</strong> Adding rotation pressure on Site A dropped TP by 12 and raised FN by 12, while contiguous range merging assumes depth-ordered rows without explicit sorting.",
      "res.mwdFixL": "02 · Applied Verification",
      "res.mwdFix1": "<strong>0.5m Binning &amp; Grid Search:</strong> Aligned disparate drilling and RMR series onto <code>0.5m</code> depth bins and compared <code>StandardScaler</code> + Isolation Forest/LOF/OCSVM across <code>contamination</code>, <code>merge_gap</code>, <code>min_length</code>, and <code>expansion</code> combinations via multiprocessing.",
      "res.mwdFix2": "<strong>Miss-Weighted Metric:</strong> Logged <code>OMC = FP + 10 × FN</code> alongside full confusion matrices (<code>TP/FP/FN/TN</code>) so missed-anomaly regressions are surfaced rather than masked by F1.",
      "res.mwdNextL": "03 · Next Refinement Plan",
      "res.mwdNext1": "<strong>Depth Sorting &amp; Rolling Split Validation:</strong> Planned monotonic depth sorting and outlier-row cleanup prior to range merging, plus upstream-fit / downstream-eval rolling splits for out-of-sample checks.",
      "res.mwdNext2": "<strong>Windowed Features &amp; OMC Tuning:</strong> Designing sliding-window moving-average and slope features instead of raw concatenation, paired with per-site feature selection and OMC-minimizing thresholds to limit FN growth.",
      "res.rockTitle": "Open-Pit Mine CCTV Rockfall Candidate Detection",
      "res.rockDate": "Hybrid Computer Vision · 2024.11 – 2025.07",
      "res.rockP": "Static quarry boulders and rapid lighting changes caused frequent false positives when running YOLOv8 object detection alone.",
      "res.rockA": "Combined YOLOv8 boxes with an OpenCV frame-difference MotionDetector, retaining candidates only when IoU > 0.4 or intersection/motion area > 50%.",
      "res.rockO": "Delivered an analysis GUI featuring confidence thresholds, tile splitting, optional EDSR ×2 upscaling, and timestamped MP4 export.",
      "res.rockArchCap": "<strong>Dual-Branch Filtering Pipeline:</strong> Combines YOLOv8 semantic rock proposals (<code>B_yolo</code>) with frame-difference vertical contours (<code>h &gt; w</code>, <code>B_mod</code>) through a geometric intersection gate to suppress static background boulders.",
      "res.rockGateCap": "<strong>Geometric Gate Principle:</strong> Rejects stationary detections with zero motion overlap (Case 1) while passing standard overlaps via <code>IoU &gt; 0.4</code> (Case 2). When a large rock box encloses small motion (Case 3), IoU drops below threshold, so the secondary <code>Inter / A_m &gt; 0.5</code> condition rescues valid small rockfall events.",
      "res.fig10Cap": "Inference output frame passing the geometric intersection gate between YOLOv8 rock boxes and OpenCV frame-difference contours.",
      "res.rockLimL": "01 · Limits & Code Audit",
      "res.rockLim1": "<strong>Frame-Diff &amp; Aspect Filter Limits (P02 · motion_detector.py):</strong> Fixed-camera <code>absdiff</code> remains sensitive to wind shake and sudden lighting shifts, and enforcing vertical elongation (<code>h &gt; w</code>) risks discarding diagonally bouncing or rolling rocks.",
      "res.rockLim2": "<strong>Tile Offset &amp; Metric Boundaries (yolov8_motion_detection.py):</strong> Code inspection surfaced missing <code>(x, y)</code> tile coordinate offsets during sliding-window inference and an unwired progress queue in <code>mp.Process</code>; before/after false positives per minute and FPS remain unmeasured.",
      "res.rockFixL": "02 · Applied Hybrid Filter",
      "res.rockFix1": "<strong>Dual Geometric Gate (T_IOU 0.4 / T_IOMY 0.5):</strong> Paired YOLOv8 semantics with <code>MotionDetector</code> contours and added the <code>Inter / A_m &gt; 0.5</code> rule to suppress static rocks without losing small motion inside large rock boxes.",
      "res.rockFix2": "<strong>Inspection GUI Prototype:</strong> Integrated model-specific confidence guidance (<code>yolov8n</code>–<code>x</code>), tunable <code>diff_thresh</code>, optional <code>EDSR ×2</code> upscaling, 2s alert overlay, and timestamped <code>mp4v</code> recording.",
      "res.rockNextL": "03 · Next Refinement Plan",
      "res.rockNext1": "<strong>Global Motion Compensation &amp; Multi-Frame Tracking:</strong> Planned feature-point homography stabilization (or adaptive <code>MOG2</code> background modeling) before differencing, combined with SORT/ByteTrack trajectory confirmation (<code>dy &gt; 0</code>) to filter single-frame noise.",
      "res.rockNext2": "<strong>Tile Coordinate Fix &amp; Controlled Before/After Eval:</strong> Fixing <code>(x, y)</code> tile offset summation with cross-tile NMS and <code>Queue</code> progress updates, then benchmarking false positives/min, event recall, and FPS on fixed clips.",

      "abt.kicker": "Background · Education · Credentials",
      "abt.title": "Education, Training, Certifications & Stack",
      "abt.name": "Gyeong June Mun",
      "abt.role": "Gyeong June Mun (문경준) · AI / Search Systems Engineer",
      "abt.bio": "I prefer measuring what I build and fixing bottlenecks step by step. My work spans Korean legal document search and CPU reranker optimization (CheckMate v2), async video/voice pipelines, and geotechnical anomaly detection.",
      "abt.eduH": "Education & Intensive Programs",
      "abt.trainH": "Domain & Technical Training Completed",
      "abt.certH": "Certifications & Language",
      "abt.stackH": "Technical Stack by Depth",
      "abt.ssafy": "Samsung SW Academy for Youth (SSAFY Cohort 16)",
      "abt.ssafySub": "Python Track · Algorithms, SQL, Django/DRF & Applied AI Projects (In Progress)",
      "abt.ms": "Microsoft AI School Cohort 8 (KCCI 956h)",
      "abt.msSub": "Completed Azure AI, Hybrid RAG, FastAPI Architecture & Cloud Delivery",
      "abt.lab": "CNU Rock Mechanics & Underground Space Lab (Researcher)",
      "abt.labSub": "Unsupervised tunnel MWD anomaly detection & open-pit CCTV rockfall vision",
      "abt.cn": "Chonnam National University · B.S. Energy & Resources Eng.",
      "abt.cnSub": "Cumulative GPA 3.68 / 4.5 · Major GPA 3.98 / 4.5 · Petroleum Lab (Porosity/Permeability) & Reservoir Simulation (Hall–Yarborough)",
      "abt.done": "Completed",
      "abt.tr1": "AI Semiconductor Application & Systems Course",
      "abt.tr1Org": "KAIT (Korea Association for ICT Promotion)",
      "abt.tr2": "Claude with the Anthropic API",
      "abt.tr2Org": "Anthropic Skilljar",
      "abt.tr3": "Mathematics for Machine Learning (3 Courses)",
      "abt.tr3Org": "Imperial College London / Coursera",
      "abt.tr4": "AWS Cloud Solutions Architect · Generative AI Applications",
      "abt.tr4Org": "AWS / Coursera (Non-Certification Track)",
      "abt.tr5": "Full-Cycle Carbon Capture, Transport & Storage (CCS) Economics",
      "abt.tr5Org": "EMRD Korea (Overseas Mineral Resources Association)",
      "abt.tr6": "Core Technologies in Strategic Mineral Resource Development",
      "abt.tr6Org": "EMRD Korea (Overseas Mineral Resources Association)",
      "abt.tr7": "Applied AI Practice for Resource Development",
      "abt.tr7Org": "EMRD Korea (Training Course)",
      "abt.s1H": "Core · Primary Use",
      "abt.s1P": "Python, FastAPI, RAG (BM25 · Dense · RRF), PyMuPDF, scikit-learn, pandas, pytest",
      "abt.s2H": "Applied · Project Delivery",
      "abt.s2P": "ONNX Runtime (INT8), Cross-Encoder, Ollama, OpenAI / Gemini / Azure AI API, asyncio, WebSocket, OpenCV, YOLOv8, Docker, SQLite",
      "abt.s3H": "Working · Ongoing Study",
      "abt.s3P": "Django / DRF (SSAFY), SQL, Git / GitHub"
    }
  };

  function getSavedTheme() {
    try {
      return localStorage.getItem(THEME_KEY) === "dark" ? "dark" : "light";
    } catch (_) {
      return "light";
    }
  }

  function getSavedLang() {
    try {
      return localStorage.getItem(LANG_KEY) === "en" ? "en" : "ko";
    } catch (_) {
      return "ko";
    }
  }

  function updateThemeButton(theme) {
    var btn = document.getElementById("theme-toggle");
    if (!btn) return;
    var lang = root.getAttribute("lang") || "ko";
    var dict = translations[lang] || translations.ko;
    btn.textContent = theme === "dark" ? dict["ctrl.themeLight"] : dict["ctrl.themeDark"];
    btn.setAttribute("aria-pressed", String(theme === "dark"));
  }

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute("content", theme === "dark" ? "#0E0E0D" : "#FCFCFA");
    }
    updateThemeButton(theme);
  }

  function applyLang(lang) {
    var safeLang = lang === "en" ? "en" : "ko";
    var dict = translations[safeLang];
    root.setAttribute("lang", safeLang);

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) {
        el.innerHTML = dict[key];
      }
    });

    var langBtn = document.getElementById("lang-toggle");
    if (langBtn) {
      langBtn.textContent = safeLang === "en" ? "KO" : "EN";
      langBtn.setAttribute("aria-label", safeLang === "en" ? "Switch to Korean" : "Switch to English");
    }

    var pageTitle = document.body.getAttribute(safeLang === "en" ? "data-title-en" : "data-title-ko");
    if (pageTitle) {
      document.title = pageTitle;
    }

    updateThemeButton(root.getAttribute("data-theme") || "light");
  }

  function initControls() {
    var themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) {
      themeBtn.addEventListener("click", function () {
        var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
        try {
          localStorage.setItem(THEME_KEY, next);
        } catch (_) {}
        applyTheme(next);
      });
    }

    var langBtn = document.getElementById("lang-toggle");
    if (langBtn) {
      langBtn.addEventListener("click", function () {
        var next = root.getAttribute("lang") === "en" ? "ko" : "en";
        try {
          localStorage.setItem(LANG_KEY, next);
        } catch (_) {}
        applyLang(next);
      });
    }
  }

  function initCopyEmail() {
    document.querySelectorAll(".copy-email-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var email = btn.getAttribute("data-email") || "m86865@naver.com";
        var label = btn.querySelector(".copy-email-label");
        var lang = root.getAttribute("lang") || "ko";
        var copiedText = (translations[lang] && translations[lang]["common.copied"]) || "Copied";

        function flashDone() {
          if (!label) return;
          var orig = email;
          label.textContent = copiedText + ": " + email;
          setTimeout(function () {
            label.textContent = orig;
          }, 1800);
        }

        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(email).then(flashDone, function () {
            window.location.href = "mailto:" + email;
          });
        } else {
          window.location.href = "mailto:" + email;
        }
      });
    });
  }

  function initLightbox() {
    var box = document.getElementById("lightbox");
    if (!box) return;
    var boxImg = document.getElementById("lightbox-img");
    var boxTitle = document.getElementById("lightbox-title");
    var closeBtn = document.getElementById("lightbox-close");
    var lastTrigger = null;

    function openBox(src, alt) {
      if (!boxImg || !boxTitle) return;
      boxImg.src = src;
      boxImg.alt = alt || "";
      boxTitle.textContent = alt || "";
      box.hidden = false;
      if (closeBtn) closeBtn.focus();
    }

    function closeBox() {
      box.hidden = true;
      if (boxImg) boxImg.src = "";
      if (lastTrigger && typeof lastTrigger.focus === "function") {
        lastTrigger.focus();
      }
      lastTrigger = null;
    }

    document.querySelectorAll(".plate-zoom").forEach(function (trigger) {
      trigger.addEventListener("click", function () {
        var img = trigger.querySelector("img");
        if (!img) return;
        lastTrigger = trigger;
        openBox(img.getAttribute("src"), img.getAttribute("alt"));
      });
    });

    if (closeBtn) {
      closeBtn.addEventListener("click", closeBox);
    }

    box.addEventListener("click", function (ev) {
      if (ev.target === box) {
        closeBox();
      }
    });

    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape" && !box.hidden) {
        closeBox();
      }
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    applyTheme(getSavedTheme());
    applyLang(getSavedLang());
    initControls();
    initCopyEmail();
    initLightbox();
  });
})();
