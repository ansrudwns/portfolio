(function () {
  "use strict";

  var THEME_KEY = "portfolio_vb_theme";
  var LANG_KEY = "portfolio_vb_lang";
  var root = document.documentElement;

  var translations = {
    ko: {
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

      "idx.kicker": "AI Systems Engineer",
      "idx.title": "문경준",
      "idx.summary": "AI 시스템의 병목을 측정하고 개선합니다.",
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
      "idx.d2Title": "RAG · Serving — CheckMate v2 (법률 RAG · ONNX INT8 · 가드레일)",
      "idx.d2Desc": "4인 2주 팀으로 만들었던 클라우드 기반 v1을 로컬에서 다시 짜고, 8-Way 검색 비교와 ONNX INT8 추론, PDF 물리 삭제까지 직접 재봤습니다.",
      "idx.d3Title": "Agents · Voice — VideoAgent · Aira Voice Companion",
      "idx.d3Desc": "긴 영상을 쪼개 병렬 처리하는 비동기 파이프라인과 WebSocket 음성 턴 가드 작업입니다.",
      "idx.d4Title": "Research — 터널 MWD 이상탐지 · CCTV 낙석 탐지",
      "idx.d4Desc": "전남대 연구실 학부연구생 때 진행한 터널 천공 이상탐지와 광산 CCTV 낙석 필터링 연구입니다.",
      "idx.d5Title": "About — 학력 · 자원/AI 교육 · 자격 · 기술 스택",
      "idx.d5Desc": "전남대 에너지자원공학(전공 3.98/4.5), MS AI School 8기(956h), SSAFY 16기, 관련 교육과 자격 이력입니다.",

      "cm.kicker": "RAG · Serving · Case Study",
      "cm.title": "CheckMate v1 → v2",
      "cm.lead": "4인 팀 프로젝트(v1)로 만들었던 법률 계약 검증 서비스를 외부 클라우드 없이 로컬에서 돌아가게 다시 짜고, 검색·속도·개인정보 삭제까지 직접 수치로 확인한 v2입니다.",
      "cm.meta": "14개 법령 PDF · 2,315 조문 청크 · 19/19 pytest · ruff 0 · v1 4인 2주(2025.12 · PM·백엔드 지원) → v2 단독(2026.12.06–07)",
      "cm.s1Title": "팀 데모(v1)에서 로컬 검증본(v2)으로 옮기며 바뀐 점",
      "cm.s1Desc": "짧은 팀 기간에 돌아가는 데모부터 만들었던 v1 구조를 바탕으로, 클라우드 의존성을 덜어내고 각 단계를 로컬에서 다시 재볼 수 있게 뜯어고쳤습니다.",
      "cm.archCap": "<strong>로컬 처리 흐름:</strong> PDF 개인정보를 먼저 물리 삭제한 뒤, 규칙 판정과 하이브리드 법령 RAG(+ONNX INT8 리랭킹)를 나란히 돌리고, SLM 답변도 수치 검증기로 한 번 더 확인해 내보냅니다.",
      "cm.t1Col1": "단계",
      "cm.t1Col2": "v1 4인 2주 팀 (2025.12 · PM + 백엔드 지원)",
      "cm.t1Col3": "v2 로컬 개선본 (2026.12 · 단독)",
      "cm.r1K": "조문 청킹 · 검색",
      "cm.r1V1": "Azure AI Search 3종 인덱스(법령·사례·서식)에 하이브리드 검색을 연결해 사용",
      "cm.r1V2": "조/항 단위로 2,315청크를 자르고 Kiwi BM25 + E5 RRF + Cross-Encoder(R@1 0.8800)까지 8가지 조합을 직접 비교",
      "cm.r2K": "CPU 리랭커 서빙",
      "cm.r2V1": "외부 클라우드 검색·임베딩 API만 호출해 로컬 2차 리랭킹은 적용하지 못함",
      "cm.r2V2": "길이순 정렬 마이크로배칭(bs=4) + ORT 그래프 최적화 + Dynamic QInt8로 PyTorch보다 1.43× 빠르게(865.91ms), 크기는 4.0× 작게(112.7MB) 줄임",
      "cm.r3K": "계약 위험도 · LLM",
      "cm.r3V1": "FastAPI 규칙 판정과 LLM 연동을 구현 (이후 한국어 복합 금액과 소형 LLM 수치 검증 보완 필요 확인)",
      "cm.r3V2": "복합 금액·합산 비율 규칙 보강(20/20 케이스 · 110/110 체크) + 오프라인 템플릿(0.13ms) + SLM 수치·조문 검증기 추가",
      "cm.r4K": "개인정보 보호 (PII)",
      "cm.r4V1": "Azure Document Intelligence OCR 좌표 + Language 탐지로 PDF 위에 검은 박스 마스킹",
      "cm.r4V2": "PyMuPDF(apply_redactions)로 텍스트 객체 자체를 지워 추출 유출 0건을 확인했고, 당사자 주소는 가리고 목적물 주소는 남김",
      "cm.s2Title": "50개 실제 질의로 해본 8-Way 검색 비교",
      "cm.s2Desc": "같은 2,315개 조문 청크 위에서 워밍업 후 지연 시간(ms)과 Recall@1 · MRR@10을 맞춰 비교해 봤습니다.",
      "cm.fig1Cap": "<strong>살펴본 결과:</strong> 8개 조합 중 대표 6개를 추렸습니다(Top-20 리랭킹 6c는 2,133ms · R@1 0.860). 공백 토크나이저 상태에서는 조문 단위로 잘라도 R@1이 0.400 → 0.440에 그쳤지만, 한국어 형태소(Kiwi)를 붙이자 0.780(+34.0%p)까지 올랐습니다. 최종 Hybrid RRF + Top-10 리랭킹이 Recall@1 0.8800, MRR@10 0.9125로 가장 좋았고 Top-20 리랭킹보다 약 2배 빠르면서도 Top-1 적중이 앞섰습니다.",
      "cm.fig2Cap": "<strong>질의 유형별 차이:</strong> 구어체 의역(14건)은 리랭킹을 붙이자 R@1이 0.64 → 0.79(+15%p)로 올랐고, 특약 조항(4건)은 Dense E5 혼자선 0.25에 그쳤지만 Kiwi BM25 + 리랭크 조합이 0.75 / MRR 0.875로 건져 올렸습니다.",
      "cm.s3Title": "ONNX INT8 리랭커 CPU 속도 역전 풀기",
      "cm.s3Desc": "같은 Top-10 RRF 후보 500쌍(Ryzen AI 5 340 CPU, 워밍업 1회)에서 처음에 ONNX FP32가 오히려 느려졌던 원인을 찾아 손봤습니다.",
      "cm.fig3Cap": "<strong>측정 결과:</strong> Top-1 일치율 98.0%, 점수 상관계수 0.9552를 지키면서 모델 크기를 448.9 MB → 112.7 MB(4.0×)로 줄이고 PyTorch 대비 1.43× 빠른 865.91ms를 만들었습니다.",
      "cm.onnxH": "왜 처음엔 ONNX FP32가 PyTorch보다 2.4배 느렸을까?",
      "cm.onnxP": "법령 청크 길이가 46자부터 1,800자까지 들쭉날쭉해서 10건을 한 배치(2_onnx_fp32_full)로 묶어 넣으니 가장 긴 문서에 맞춰 패딩 연산이 불필요하게 불어나 2,987.38ms(0.41×)까지 느려졌습니다. 길이순으로 정렬해 bs=4로 나눠 패딩을 줄이자 1,401.26ms(2.13× 단축, 점수 상관계수 1.0000)로 내려왔고, 여기에 ORT 그래프 최적화와 Dynamic QInt8 양자화를 더해 865.91ms(1.43×)까지 끌어내렸습니다.",
      "cm.s4Title": "실행 화면으로 확인한 PII 삭제와 SLM 수치 검증",
      "cm.s4Desc": "샘플 임대차 계약서 PDF를 Streamlit 화면에서 돌려 텍스트 레이어 삭제 결과와 SLM 출력 차이를 확인했습니다.",
      "cm.fig4Cap": "<strong>PyMuPDF 물리 삭제 화면:</strong> 임대인 성명·주민번호·계좌·연락처와 자택 주소까지 10곳(PERSONAL_ADDRESS: 1)을 지운 뒤에도 분석에 필요한 목적물 주소(연남동 224-18 302호)는 text layer에 그대로 남고 PII 유출은 0건이었습니다.",
      "cm.fig5Cap": "<strong>SLM 수치 누락 포착:</strong> 같은 계약서에 대해 오프라인 템플릿(0.13ms)은 합산 부채비율 92.5%를 짚어낸 반면, 로컬 exaone3.5:2.4b(41.65s)는 이 수치를 빼먹고 단독 전세가율 55.0%만 적었습니다. 이 사례를 보고 답변 뒤 verify_advice_grounding() 검증과 템플릿 폴백을 필수로 붙였습니다.",
      "cm.limL": "01 · 아쉬운 점과 한계",
      "cm.lim1": "<strong>작은 자체 평가셋 한계:</strong> 50개 질의(임대차 25·근로 25, 특히 <code>special_term</code> N=4)를 제가 직접 만들었기 때문에, 다른 외부 법률 질의에서도 똑같은 수치가 나온다고 보긴 어렵습니다.",
      "cm.lim2": "<strong>CPU 지연과 스캔 PDF 예외:</strong> 로컬 CPU에서 ONNX INT8 리랭커가 평균 <code>865.91ms</code>(P95 <code>1,232.74ms</code>)라 혼자 쓸 땐 괜찮지만 동시 접속이 몰리면 느려질 수 있습니다. PyMuPDF 삭제도 텍스트 레이어가 있는 PDF만 지우기 때문에 스캔 이미지 PDF는 OCR 좌표를 다시 연결해야 합니다.",
      "cm.fixL": "02 · 지금까지 손본 것",
      "cm.fix1": "<strong>빠른 1차 경로와 검증기 분리:</strong> 정형·수치 판정은 <code>31.32ms</code> Hybrid RRF와 <code>0.13ms</code> 규칙·템플릿으로 먼저 처리하고, SLM이 돌 때는 <code>verify_advice_grounding()</code>으로 수치 누락(<code>92.5% → 55.0%</code>)을 막았습니다.",
      "cm.fix2": "<strong>회귀 테스트 고정:</strong> 한국어 복합 금액 파싱, 합산 비율 계산, Redaction 유출 0건 등을 20개 시나리오(<code>110/110</code> 체크)와 <code>pytest</code>로 묶어 코드 수정 후 깨지는 부분이 바로 드러나게 했습니다.",
      "cm.nextL": "03 · 다음에 보완할 점",
      "cm.next1": "<strong>질의별 선택 리랭킹과 평가셋 보강:</strong> Hybrid RRF만으로 <code>R@1 0.94</code>가 나오는 <code>exact_term</code>·<code>numerical_condition</code> 질의는 리랭커를 건너뛰어 평균 지연을 더 낮추고, 외부 질의셋을 모아 평가 폭을 넓힐 생각입니다.",
      "cm.next2": "<strong>스캔 PDF OCR 폴백:</strong> 텍스트 레이어가 비어 있는 PDF가 들어오면 로컬 OCR 좌표를 뽑아 이미지 마스킹으로 넘기도록 분기를 넣고, <code>verify_advice_grounding()</code> 대조 규칙도 늘릴 계획입니다.",
      "cm.aiL": "04 · AI 활용과 검증 방식",
      "cm.ai1": "<strong>맡긴 일과 검증 기준:</strong> 반복 코드나 초안 작성에는 AI 도구를 활용하되, 검색 성능·규칙 계산·추론 속도는 <code>50개 질의</code>, <code>500쌍 벤치마크</code>, <code>pytest 19/19</code>, <code>ruff 0</code>으로 직접 돌려 확인했습니다.",
      "cm.ai2": "<strong>채택과 제외 판단:</strong> 로컬 LLM(<code>exaone3.5:2.4b</code>)이 합산 부채비율(<code>92.5%</code>)을 빼먹는 사례를 확인한 뒤 모델 출력만 믿지 않고 <code>verify_advice_grounding()</code> 사후 검증기와 <code>0.13ms</code> 템플릿 폴백을 붙였고, 외부 API 없이 로컬 CPU에서 바로 검증할 수 있는 구성을 택했습니다.",

      "sys.kicker": "Agents · Voice · Multimodal",
      "sys.title": "멀티모달 · 음성 파이프라인",
      "sys.lead": "해커톤과 팀 프로젝트에서 긴 영상 병렬 처리와 WebSocket 음성 턴 제어를 직접 코드를 짜며 다룬 기록입니다.",
      "sys.vaTitle": "VideoAgent · KRAFTON AI R&D Hackathon",
      "sys.vaDate": "개인 본선 · 2026.04.04–05",
      "sys.vaP": "제한 시간 900초 안에 긴 영상 20문항을 풀어야 했는데, 영상을 통째로 부르면(기존 Google API 20분 초과 타임아웃) 시간 초과와 429 레이트 리밋에 걸리기 쉬웠습니다.",
      "sys.vaA": "FFmpeg(720px·2fps·300s, -reset_timestamps 0)로 구간을 나누고 2중 asyncio.Semaphore(5×3)와 지수 백오프(4^n / 2^n), Flash-Lite Map → Pro 2패스 Reduce, asyncio.Lock 중간 저장을 붙였습니다.",
      "sys.vaO": "개인 본선 진출 후 비동기 재실행본을 분리해 기록했고, 12번의 탐색 실행에서 190.19~666.17초(중앙값 329.36초)로 모두 900초 안에 끝나는 것을 확인했습니다.",
      "sys.vaArchCap": "<strong>비동기 Map/Reduce 흐름:</strong> 영상 풀(Semaphore 5)과 청크 풀(Semaphore 3)로 동시 API 호출을 최대 15개로 묶고, 단계별 실패는 백오프·대체 문자열·Lock 저장으로 넘겨 전체가 같이 죽지 않게 나눴습니다.",
      "sys.vaRunsCap": "<strong>기능 추가별 전체 실행 시간(20문항 기준, N=12):</strong> 단일 호출(20분 초과 타임아웃)과 달리 기능을 누적해 본 4개 버전(Iter 1~4)의 12건 모두 190.19~666.17s(중앙값 329.36s)로 900s 안에 마쳤습니다. 다만 Iter 3~4에서는 스마트 청킹과 Pro 자기검열을 추가하면서 실행 시간 폭이 넓어졌습니다.",
      "sys.vaTh1": "구성 요소",
      "sys.vaTh2": "코드에 넣은 설정",
      "sys.vaTh3": "왜 이렇게 짰는지 · 주의할 점",
      "sys.vaR1K": "FFmpeg 전처리 · 분할",
      "sys.vaR1V": "파일 크기와 타임아웃 위험을 낮추면서도 구간을 넘나드는 [MM:SS] 절대 시각은 그대로 유지",
      "sys.vaR2K": "2중 Semaphore · 백오프",
      "sys.vaR2V": "동시 호출을 15개로 제한해 429 에러를 흡수하고, 끝내 실패한 청크만 NO_RELEVANT_EVENTS로 건너뜀",
      "sys.vaR3K": "Map/Reduce · 3단 파서",
      "sys.vaR3V": "1차 스캔은 Flash-Lite에 맡기고 Pro가 두 번 검수하며, XML 태그가 빠져도 후미·단독 대문자·1차 답 순으로 추출",
      "sys.vaR4K": "Lock 저장 · 실험 범위",
      "sys.vaR4V": "비동기 완료 순서가 섞여도 파일이 꼬이지 않게 보호. 다만 12건은 설정을 바꿔본 탐색 로그이지 정답률 벤치마크는 아님",
      "sys.vaLimL": "01 · 아쉬운 점과 한계",
      "sys.vaLim1": "<strong>결선 중단 회고 (postmortem_blog.md):</strong> 코드 리뷰에서 업로드 <code>PROCESSING</code> 폴링 타임아웃 누락, <code>asyncio.gather()</code> 예외 시 남은 태스크의 세마포어 점유, 429 재시도 시 같은 API 키 재사용 등 멈출 수 있는 경로 3가지를 찾았습니다 <em>(실제 API 장애 단정과는 구분해 적었습니다)</em>.",
      "sys.vaLim2": "<strong>남은 구조 한계 (P07):</strong> 300초·2fps 분할이라 짧은 사건이나 청크 경계 장면이 빠질 수 있고, <code>asyncio.Lock</code>은 동시 쓰기 충돌만 막아 강제 종료 복구까지 보장하진 않습니다. 고정 정답셋이 없어 12번 실행은 시간 기록만 담고 있습니다.",
      "sys.vaFixL": "02 · 지금까지 손본 것",
      "sys.vaFix1": "<strong>인라인 전송과 2중 세마포어:</strong> 파일 상태 폴링을 빼고 인라인 바이트(<code>Part.from_bytes</code>)로 바꾸면서 <code>Semaphore(5) × Semaphore(3)</code>(최대 15 호출)·지수 백오프(<code>4^n</code>/<code>2^n</code>)·청크 실패 격리를 적용해 12건 탐색 실행 모두 900s 내 완료를 확인했습니다.",
      "sys.vaFix2": "<strong>임시 파일·결과 정리:</strong> <code>asyncio.Lock</code>으로 <code>submission.txt</code>를 영상마다 백업하고, <code>finally</code>에서 임시 청크를 바로 지워 디스크가 차지 않도록 했습니다.",
      "sys.vaNextL": "03 · 다음에 보완할 점",
      "sys.vaNext1": "<strong>타임아웃과 태스크 정리 (refined-after-review):</strong> 청크별 <code>asyncio.wait_for</code> 상한, <code>asyncio.gather(..., return_exceptions=True)</code>, 재시도 루프 안 동적 키 교체를 넣어 좀비 태스크와 키 고착을 막는 구조로 다듬으려 합니다.",
      "sys.vaNext2": "<strong>경계 보완과 소규모 평가셋:</strong> 300초 청크 경계에 짧은 오버랩을 두거나 오디오·프레임 샘플링을 나누고, 공개 가능한 작은 평가셋으로 실행 시간과 답 일관성을 같이 재볼 계획입니다.",
      "sys.airaTitle": "Aira Voice Companion",
      "sys.airaDate": "6인 팀 (AI 모델링 1인 전담) · 2026.01.26–02.26",
      "sys.airaP": "실시간 WebSocket 음성 대화에서 뻔한 명령(타이머·날씨·지하철)까지 매번 LLM을 거치는 지연과, 도구 결과가 오기 전에 모델이 먼저 말을 꺼내 턴이 겹치는 문제가 있었습니다.",
      "sys.airaA": "개인 PoC 레포에서 Azure STT·Gemini Tool Calling·Vision·AI Search 메모리를 먼저 따로 확인한 뒤, 팀 백엔드에 7종 규칙 분기(fast_route_intent)·4.0초 폴백 라우터·arm_live_response_gate() 턴 가드를 연결했습니다.",
      "sys.airaO": "선행 오디오 차단(2.0s/2.2s)과 후속 뉴스·교통 가드(1.2s + 0.8s)를 코드로 넣었고, 개인 PoC 레포와 팀 백엔드 포크에서 제가 맡은 범위를 커밋 단위로 나눠 정리했습니다.",
      "sys.fig7Cap": "<strong>듀얼 패스 & 상태 가드 구조:</strong> 개인 PoC 모듈(왼쪽, 09ed2ae/b36e817)을 입출력 규격에 맞춰 팀 FastAPI WebSocket(오른쪽, 0b8ae4e)에 붙였습니다. 정형 발화는 규칙으로 바로 넘기고 복합 요청만 IntentRouter(4.0s 타임아웃)로 보내며, 상태 가드로 오디오 충돌을 막습니다.",
      "sys.airaTimeCap": "<strong>턴 가드 & 타임아웃 구간:</strong> WsOrchestratorService는 도구 실행 직후 2.0s(날씨·미세먼지 2.2s) 동안 직접 음성 발화를 막고, 교통·후속 맥락은 1.2s + 0.8s 창 안에서 순서를 맞춰 줍니다.",
      "sys.airaTh1": "모듈 / 파일",
      "sys.airaTh2": "코드에 들어간 동작",
      "sys.airaTh3": "기여 범위와 한계",
      "sys.airaR1V": "fast_route_intent() 정규식·키워드 7종 분기 (timer_cancel, timer 5~21,600s, 미세먼지·날씨·식당·뉴스·지하철 경로)",
      "sys.airaR1K": "정형 명령에서 LLM 분류 왕복을 건너뛰고 바로 도구 핸들러로 연결",
      "sys.airaR2V": "arm_live_response_gate()(2.0s / env 2.2s), transit_turn_gate(1.2s), extend_post_context_gate(+0.8s), build_action_instruction()",
      "sys.airaR2K": "도구 결과를 넣기 전에 모델 오디오가 먼저 터져나와 턴이 꼬이는 race condition 방지",
      "sys.airaR3V": "AzureOpenAI(timeout=4.0) + _fallback(); 뉴스 extract_topic(), is_detail_query(), is_followup_query() (2~3문장 브리핑)",
      "sys.airaR3K": "분류가 늦어질 때 세션이 멈추지 않게 막고 뉴스 후속 질문 맥락을 한 턴 지시문에 이어줌",
      "sys.airaR4K": "기여 분리 및 한계",
      "sys.airaR4V": "6인 팀(Lead/FS·BE·AI·Data·PM/FE·PM) 중 AI 모델링을 단독 전담해 개인 PoC와 팀 백엔드 기여를 커밋 단위로 분리 기록함. 전체 지연 A/B 수치는 따로 재지 않음",
      "sys.airaLimL": "01 · 아쉬운 점과 한계",
      "sys.airaLim1": "<strong>열차 도착·집정보 누락 경로 (AIRA_FIX_PLAN.md):</strong> 경로(TMAP/ODSay)와 ETA(<code>realtimeStationArrival</code>)가 나뉜 구조에서 질의 분류 누락(<code>is_arrival_eta_query</code>), 역명 추출 실패, ENV 키 충돌(<code>SEOUL_API_KEY</code> vs <code>Seoul_API</code>), 네트워크 오류(<code>WinError 10061</code>), Cosmos DB 미연결(<code>container is None</code>) 시 답이 조용히 빠지는 문제를 찾았습니다.",
      "sys.airaLim2": "<strong>고정 타이머와 미측정 범위 (P06):</strong> <code>2.0s / 2.2s / 1.2s + 0.8s</code> 고정 대기 창은 네트워크 속도에 따라 너무 길거나 일찍 풀릴 수 있고, 전체 E2E 지연 시간이나 도구 성공률 A/B 비교는 아직 재보지 못했습니다.",
      "sys.airaFixL": "02 · 지금까지 손본 것",
      "sys.airaFix1": "<strong>규칙 우회와 4.0s 안전망 (0b8ae4e):</strong> <code>fast_route_intent()</code> 7종 분기와 <code>IntentRouter(timeout=4.0s)</code> + <code>_fallback()</code>을 연결해 분류가 늦어도 대화 세션이 끊기지 않게 했습니다.",
      "sys.airaFix2": "<strong>선행 발화와 문맥 이어주기:</strong> <code>arm_live_response_gate()</code>와 <code>NewsContextService</code>(<code>extract_topic</code>, <code>is_detail_query</code>, <code>is_followup_query</code>)로 도구 주입 전 오디오 겹침과 뉴스 후속 질문 유실을 막았습니다.",
      "sys.airaNextL": "03 · 다음에 보완할 점",
      "sys.airaNext1": "<strong>실패 시 안내와 역명 우선순위 (AIRA_FIX_PLAN.md):</strong> <code>발화 역명 &gt; 출발역 &gt; 근처역</code> 순으로 조회를 정리하고, API 실패 시 안내 음성과 <code>row 수·역명·ETA</code> 로그 남기기, 집정보 1회 확인 질문, <code>SEOUL_API_KEY</code> 단일화 및 5종 회귀 테스트를 계획해 두었습니다.",
      "sys.airaNext2": "<strong>이벤트 기반 턴 동기화:</strong> 고정 초 단위 차단 대신 도구 완료 신호(<code>asyncio.Event</code> + <code>wait_for</code> 상한)로 바꾸고, STT → Router → Tool → Audio 단계별 시간 로그를 찍어 실제 단축 폭을 재볼 계획입니다.",

      "res.kicker": "Undergraduate Research · 2024.11 – 2025.07",
      "res.title": "지반 이상탐지 · CCTV 낙석 탐지",
      "res.lead": "전남대 에너지자원공학과 암석역학 및 지하공간 연구실 학부연구생으로 진행한 프로젝트 두 건입니다. 나온 수치와 현장에서 부딪힌 한계를 같이 정리했습니다.",
      "res.mwdTitle": "터널 천공(MWD) 비지도 이상 탐지",
      "res.mwdDate": "Unsupervised Time-Series · 2024.11 – 2025.07",
      "res.mwdP": "실시간 천공 이상 라벨이 거의 없는 상황에서 천공 속도·회전압·이송압 MWD 기록과 암반등급(RMR) 저하 구간을 깊이 기준으로 맞춰봐야 했습니다.",
      "res.mwdA": "현장 두 곳의 천공 로그(6,823행·1,936행)와 RMR 기록(45행·15행)을 0.5m 깊이 구간(99개·28개)으로 맞춘 뒤 StandardScaler 위에서 Isolation Forest·LOF·One-Class SVM을 비교했습니다.",
      "res.mwdO": "두 현장 모두 Isolation Forest(깊이+속도)가 F1 71.72%(기준선 대비 +9.22%p), 84.44%(+5.37%p)로 가장 나았습니다.",
      "res.mwdArchCap": "<strong>두 신호 깊이 정합 흐름:</strong> 간격이 다른 MWD 신호와 RMR 저하점을 각각 이상 구간(위)과 현장별 확장 구간(아래)으로 바꾼 뒤, 같은 <code>0.5m</code> 깊이 격자에서 F1과 미탐 가중 벌점(<code>OMC = FP + 10·FN</code>)을 계산했습니다.",
      "res.mwdChartCap": "<strong>특징 조합 비교와 혼동 행렬 변화:</strong> 현장 A·B 모두 천공(깊이+속도)만 썼을 때가 다른 센서를 섞었을 때보다 F1이 높았습니다. 회전압을 더하면 현장 A 오탐(FP)은 5건 줄었지만 미탐(FN)이 13→25로 늘어 F1이 9.22%p 빠졌고, 양 현장을 똑같이 ±0.5m로 고정하면 현장 A F1이 45.05%까지 달라졌습니다.",
      "res.fig9Cap": "0.5m 깊이 구간 기준으로 천공 신호와 RMR 저하 대리 라벨을 겹쳐 본 Isolation Forest 원본 실험 플롯입니다.",
      "res.mwdLimL": "01 · 아쉬운 점과 한계",
      "res.mwdLim1": "<strong>대리 라벨과 확장 폭 민감도 (P01):</strong> RMR 저하가 실제 사고 라벨은 아니고, 양 현장 확장 폭을 <code>0.5m</code>로 통일하면 현장 A F1이 <code>71.72% → 45.05%</code>로 크게 흔들렸습니다. 같은 데이터 안에서 맞추고 평가했기 때문에 다른 터널로 일반화되는지는 아직 모릅니다.",
      "res.mwdLim2": "<strong>센서 추가 시 미탐 증가와 깊이 정렬 누락 (experiment_gui.py):</strong> 현장 A에 회전압을 더하자 FP는 5건 줄었지만 TP −12·FN +12로 미탐이 늘었고, 현재 코드가 행 순서대로 구간을 묶어 깊이 역전 행을 따로 정렬하지 않는 점도 확인했습니다.",
      "res.mwdFixL": "02 · 지금까지 손본 것",
      "res.mwdFix1": "<strong>0.5m 정합과 그리드 비교:</strong> 샘플링 주기가 다른 MWD와 RMR을 <code>0.5m</code> 깊이 격자에 맞추고, <code>StandardScaler</code> 위에서 Isolation Forest·LOF·OCSVM 및 <code>contamination · merge_gap · min_length · expansion</code> 조합을 멀티프로세싱으로 비교했습니다.",
      "res.mwdFix2": "<strong>미탐 가중 벌점 추가:</strong> F1만 보면 미탐 위험이 가려져 <code>OMC = FP + 10 × FN</code>과 혼동 행렬(<code>TP/FP/FN/TN</code>)을 같이 기록했습니다.",
      "res.mwdNextL": "03 · 다음에 보완할 점",
      "res.mwdNext1": "<strong>깊이 정렬과 구간 분할 검증:</strong> 병합 전 <code>depth</code> 단조 정렬·역전 행 정제를 넣고, 앞쪽 굴진 구간으로 학습해 뒤쪽 구간을 평가하는 롤링 분할로 일반화 여부를 점검할 계획입니다.",
      "res.mwdNext2": "<strong>창 통계 특징과 OMC 기준 튜닝:</strong> 절대 깊이 대신 깊이 창 이동평균·기울기를 특징으로 쓰고, 현장별 특징 선택과 <code>OMC</code>가 가장 낮은 임계값 탐색으로 미탐(<code>FN</code>)을 줄이려 합니다.",
      "res.rockTitle": "노천광산 CCTV 기반 낙석 후보 탐지",
      "res.rockDate": "Hybrid Computer Vision · 2024.11 – 2025.07",
      "res.rockP": "노천광산 영상에서는 배경에 박혀 있는 바위와 햇빛 변화 때문에 YOLOv8만 돌리면 가만히 있는 돌까지 낙석으로 잡히는 오탐이 많았습니다.",
      "res.rockA": "YOLOv8 상자에 OpenCV 프레임 차분(MotionDetector)을 붙여, IoU &gt; 0.4 또는 (교집합 면적 / 움직임 면적) &gt; 50%를 넘긴 후보만 남겼습니다.",
      "res.rockO": "신뢰도·타일 분할·EDSR ×2 옵션과 이벤트 타임스탬프 MP4 저장이 되는 검증용 GUI 프로토타입을 만들었습니다.",
      "res.rockArchCap": "<strong>이중 분기 필터 흐름:</strong> YOLOv8이 잡은 암석 후보(<code>B_yolo</code>)와 <code>MotionDetector</code>의 세로 방향 움직임 윤곽(<code>h &gt; w</code>, <code>B_mod</code>)이 기하 게이트에서 겹칠 때만 남겨 정지한 바위 오탐을 걸러냅니다.",
      "res.rockGateCap": "<strong>기하 게이트 원리:</strong> 움직임이 없는 정적 바위(Case 1)는 버리고, 일반 낙석(Case 2)은 <code>IoU &gt; 0.4</code>로 남깁니다. 큰 바위 박스 안에 작은 낙석 움직임이 들어오면(Case 3) 합집합이 커져 IoU가 낮아지므로 <code>Inter / A_m &gt; 0.5</code>(IoM) 조건을 함께 걸어 살려냈습니다.",
      "res.fig10Cap": "YOLOv8 객체 상자와 프레임 차분 움직임 영역이 기하 게이트를 통과해 표시된 추론 화면입니다.",
      "res.rockLimL": "01 · 아쉬운 점과 코드 점검",
      "res.rockLim1": "<strong>프레임 차분과 수직 필터 약점 (P02 · motion_detector.py):</strong> 고정 카메라 기준 <code>absdiff</code>는 바람 흔들림이나 구름 그림자에 약하고, <code>h &gt; w</code> 조건은 사면에서 비스듬히 구르는 돌을 놓칠 수 있습니다.",
      "res.rockLim2": "<strong>타일 좌표 버그와 미측정 지표 (yolov8_motion_detection.py):</strong> 코드를 다시 보며 타일 분할 시 로컬 좌표(<code>box[:4]</code>)에 <code>(x, y)</code> 오프셋이 안 더해지는 버그와 <code>mp.Process</code> 진행률 Queue 미연결을 찾았습니다. 게이트 전후 분당 오탐이나 FPS도 아직 정량 비교하지 못했습니다.",
      "res.rockFixL": "02 · 지금까지 손본 것",
      "res.rockFix1": "<strong>이중 기하 게이트 (T_IOU 0.4 / T_IOMY 0.5):</strong> YOLOv8 상자와 <code>MotionDetector</code>를 결합하면서 큰 바위 속 작은 움직임까지 놓치지 않도록 <code>Inter / A_m &gt; 0.5</code> 조건을 함께 넣었습니다.",
      "res.rockFix2": "<strong>검토용 GUI 구성:</strong> 모델 크기별(<code>yolov8n</code>~<code>x</code>) 감도 가이드, <code>diff_thresh</code>, 선택형 <code>EDSR ×2</code>, 2초 경보 표시, 타임스탬프 <code>mp4v</code> 저장을 한 화면에 묶었습니다.",
      "res.rockNextL": "03 · 다음에 보완할 점",
      "res.rockNext1": "<strong>카메라 흔들림 보정과 다중 프레임 추적:</strong> 차분 전에 특징점 호모그래피 정렬이나 <code>MOG2</code> 배경 모델을 적용하고, SORT/ByteTrack으로 연속 하강 궤적(<code>dy &gt; 0</code>)을 확인해 한 프레임 노이즈를 거르려 합니다.",
      "res.rockNext2": "<strong>타일 버그 수정과 전후 비교 측정:</strong> 타일 추론 결과에 <code>(x, y)</code> 오프셋과 경계 NMS를 더하고 <code>Queue</code> 진행률을 연결한 뒤, 같은 테스트 영상에서 게이트 전후 오탐 수·재현율·FPS를 직접 재볼 계획입니다.",

      "abt.kicker": "Background · Education · Credentials",
      "abt.title": "학력 · 교육 · 자격 · 기술",
      "abt.name": "문경준",
      "abt.role": "Gyeong June Mun · AI / Search Systems Engineer",
      "abt.bio": "돌아가는 기능을 만든 뒤에는 직접 수치를 재고 어디서 느려지고 틀리는지 파고드는 편입니다. 법률 문서 검색과 CPU 추론 경량화(CheckMate v2), 비동기 영상·음성 파이프라인, 지반 데이터 이상탐지 프로젝트를 해왔고, 학습 내용과 SSAFY 기자단 활동은 블로그에 꾸준히 정리하고 있습니다.",
      "abt.eduH": "학력 및 집중 교육 이력",
      "abt.trainH": "자원·에너지 및 AI 추가 교육 수료",
      "abt.certH": "보유 자격 및 어학",
      "abt.stackH": "기술 스택 (활용 범위 기준)",
      "abt.ssafy": "삼성청년SW·AI아카데미 (SSAFY 16기)",
      "abt.ssafySub": "Python 트랙 · 알고리즘 · SQL · Django/DRF · 실전 AI 프로젝트 · SSAFY 기자단 활동 (진행 중)",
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
      "abt.s1P": "Python, FastAPI, RAG (BM25 · Dense · RRF), PyMuPDF, scikit-learn, pandas, pytest, Git / GitHub",
      "abt.s2H": "프로젝트 적용 · Applied",
      "abt.s2P": "ONNX Runtime (INT8), Cross-Encoder, Ollama, OpenAI / Gemini / Azure AI API, asyncio, WebSocket, OpenCV, YOLOv8, Docker, SQLite"
    },
    en: {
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

      "idx.kicker": "AI Systems Engineer",
      "idx.title": "Gyeong June Mun",
      "idx.summary": "Building and profiling reliable AI systems.",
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
      "idx.d2Title": "RAG · Serving — CheckMate v2 (Legal RAG · ONNX INT8 · Guardrails)",
      "idx.d2Desc": "Expanded the v1 team cloud architecture into an offline local stack with 8-way retrieval ablation, ONNX INT8 optimization, and physical redaction",
      "idx.d3Title": "Agents · Voice — VideoAgent · Aira Voice Companion",
      "idx.d3Desc": "Two-level async concurrency isolation and WebSocket turn-state guard routing",
      "idx.d4Title": "Research — Tunnel MWD Anomaly · CCTV Rockfall Detection",
      "idx.d4Desc": "Undergraduate work at CNU Rock Mechanics Lab covering unsupervised anomaly detection and motion-gated YOLOv8 filtering",
      "idx.d5Title": "About — Education · Domain/AI Training · Stack",
      "idx.d5Desc": "CNU Energy & Resources Eng. (Major GPA 3.98/4.5), MS AI School (956h), SSAFY Cohort 16, energy/AI training & credentials",

      "cm.kicker": "RAG · Serving · Case Study",
      "cm.title": "CheckMate v1 → v2",
      "cm.lead": "Building on the 4-person v1 team project—which separated FastAPI rules/RAG and deployed Azure-hosted OCR masking—v2 removes cloud dependencies into a locally runnable, benchmarked stack.",
      "cm.meta": "14 Statute PDFs · 2,315 Chunks · 19/19 pytest · ruff 0 · v1 4-Member 2-Week Team (2025.12 · PM & BE Support) → v2 Solo (2026.12.06–07)",
      "cm.s1Title": "Expanding v1 Team Architecture into a Local Benchmarked Stack (v2)",
      "cm.s1Desc": "Carried forward the working v1 rule/RAG separation while replacing cloud dependencies with local inference and reproducible benchmarks.",
      "cm.archCap": "<strong>End-to-End Local Flow:</strong> After PyMuPDF strips party PII physically, explicit rule checks and Hybrid Legal RAG + ONNX INT8 reranking run in parallel, then pass output through the grounding verifier.",
      "cm.t1Col1": "Layer",
      "cm.t1Col2": "v1 4-Member 2-Week Team (2025.12 · PM + BE Support)",
      "cm.t1Col3": "v2 Solo Expansion (2026.12 · Local)",
      "cm.r1K": "Chunking & Retrieval",
      "cm.r1V1": "Separated Azure AI Search across 3 indices (statutes, cases, forms) with hybrid lookup",
      "cm.r1V2": "Hierarchical statute chunker (2,315 chunks) + Kiwi BM25 + E5 RRF + Cross-Encoder Rerank (R@1 0.8800) with controlled benchmarks",
      "cm.r2K": "CPU Reranker Serving",
      "cm.r2V1": "Relied on managed cloud search/embedding endpoints without local second-stage reranking",
      "cm.r2V2": "Length-sorted micro-batching (bs=4) + ORT graph optimization + Dynamic QInt8: 1.43× speedup (865.91ms) and 4.0× compression (112.7MB)",
      "cm.r3K": "Rules & LLM",
      "cm.r3V1": "Implemented FastAPI rule checks + LLM output (later identified compound Korean currency & SLM numeric verification gaps)",
      "cm.r3V2": "Expanded compound-price & combined-ratio rules (20/20 cases, 110/110 checks) + offline template (0.13ms) + SLM numeric/citation verifier",
      "cm.r4K": "PDF Privacy (PII)",
      "cm.r4V1": "Mapped Azure Document Intelligence OCR boxes and Language PII offsets to visual overlays",
      "cm.r4V2": "PyMuPDF apply_redactions() strips PDF text objects physically with auto party-address detection and target address preservation (0 leaks)",
      "cm.s2Title": "Controlled 8-Way Retrieval Benchmark across 50 Real Queries",
      "cm.s2Desc": "Measured warm-start latency (ms), Recall@1, and MRR@10 uniformly on the identical 2,315-chunk statute corpus.",
      "cm.fig1Cap": "<strong>Takeaway:</strong> Highlighting 6 representative configs from the 8-way benchmark (Top-20 rerank 6c ran 2,133ms at 0.860 R@1). Article chunking under whitespace tokenization barely moved R@1 (0.400 → 0.440), whereas Korean morphology (Kiwi) jumped sparse R@1 to 0.780 (+34.0pp). Hybrid RRF + Top-10 Cross-Encoder achieved 0.8800 Recall@1 and 0.9125 MRR@10—faster (~2×) and higher Recall@1 than Top-20 reranking.",
      "cm.fig2Cap": "<strong>Query-Type Complementarity:</strong> On colloquial paraphrases (N=14), reranking lifted Hybrid R@1 by +15pp (0.64 → 0.79); on special contract terms (N=4), where Dense E5 failed (0.25), Kiwi + Rerank recovered R@1 to 0.75 (MRR 0.875).",
      "cm.s3Title": "Profiling & Resolving ONNX CPU Reranker Bottlenecks",
      "cm.s3Desc": "Evaluated over the identical Top-10 RRF candidate pool (500 pairs, Ryzen AI 5 340 CPU, 1 warmup).",
      "cm.fig3Cap": "<strong>Measured Tradeoff:</strong> Preserved 98.0% Top-1 agreement and 0.9552 score correlation while cutting footprint 4.0× (448.9 MB → 112.7 MB) and achieving 1.43× CPU speedup (865.91ms vs 1,235.85ms).",
      "cm.onnxH": "Why Naive ONNX FP32 Was 2.4× Slower Than PyTorch—and How It Was Fixed",
      "cm.onnxP": "Because statute chunks span 46–1,800 characters, padding an entire 10-doc batch wasted over 2× FLOPs and dropped naive ONNX FP32 to 2,987.38ms (0.41×). Sorting by length with bs=4 cut FP32 latency to 1,401.26ms (1.0000 score parity), and adding ORT graph optimization plus Dynamic QInt8 pushed final CPU serving to 865.91ms (1.43×).",
      "cm.s4Title": "Live Verification of Physical Redaction & SLM Numeric Grounding",
      "cm.s4Desc": "End-to-end captures on a sample lease contract PDF showing physical text-layer redaction and SLM output comparison.",
      "cm.fig4Cap": "<strong>PyMuPDF Redaction:</strong> Auto-detected and physically stripped 10 PII regions including party home address while keeping the target leased address intact in extract_text() with 0 leaked PII.",
      "cm.fig5Cap": "<strong>SLM Omission Caught:</strong> While the rule-based template (0.13ms) flagged the 92.5% combined jeonse ratio, local exaone3.5:2.4b (41.65s) dropped the combined metric and quoted only 55.0%. This observation motivated verify_advice_grounding() plus mandatory template fallback.",
      "cm.limL": "01 · Limits & Tradeoffs",
      "cm.lim1": "<strong>Small Self-Authored Eval Set:</strong> The 50-query benchmark (25 lease, 25 labor; <code>special_term</code> N=4) was self-constructed, so results cannot be over-generalized to unseen external legal queries.",
      "cm.lim2": "<strong>CPU Tail Latency &amp; Scanned PDFs:</strong> Local ONNX INT8 reranking averages <code>865.91ms</code> (P95 <code>1,232.74ms</code>), which fits single-user runs but constrains concurrent traffic; PyMuPDF text redaction also assumes selectable text layers rather than image scans.",
      "cm.fixL": "02 · Applied Mitigations",
      "cm.fix1": "<strong>Fast First Stage &amp; Rule Separation:</strong> Kept explicit rule checks + offline templates (<code>0.13ms</code>) and Hybrid RRF (<code>31.32ms</code>) isolated from heavy reranking, and wired <code>verify_advice_grounding()</code> to catch SLM metric omissions (<code>92.5% → 55.0%</code>).",
      "cm.fix2": "<strong>Automated Regression Suite:</strong> Locked compound Korean currency parsing, combined debt ratios, and 0-leak PDF redaction into 20 explicit scenarios (<code>110/110</code> checks) and <code>pytest</code> tests.",
      "cm.nextL": "03 · Next Refinement Plan",
      "cm.next1": "<strong>Query-Gated Selective Reranking:</strong> Skip Cross-Encoder reranking on <code>exact_term</code> and <code>numerical_condition</code> queries where Hybrid RRF already reaches <code>0.94</code> R@1, routing only colloquial/special queries while expanding external eval coverage.",
      "cm.next2": "<strong>Scanned PDF OCR Fallback &amp; Verifier Rules:</strong> Planned auto-fallback to OCR coordinate masking when text layers are empty and broader numeric/article verification rules inside <code>verify_advice_grounding()</code>.",
      "cm.aiL": "04 · AI Usage & Verification",
      "cm.ai1": "<strong>Delegated vs. Verified:</strong> Used AI coding assistants for boilerplate and drafting while personally verifying retrieval quality, rule math, and CPU latency against <code>50 queries</code>, <code>500-pair benchmarks</code>, <code>pytest 19/19</code>, and <code>ruff 0</code>.",
      "cm.ai2": "<strong>Adopt &amp; Reject Decisions:</strong> After catching <code>exaone3.5:2.4b</code> omitting a <code>92.5%</code> combined ratio, added <code>verify_advice_grounding()</code> plus the <code>0.13ms</code> template fallback instead of trusting raw LLM text, and kept the serving stack local on CPU.",

      "sys.kicker": "Agents · Voice · Multimodal",
      "sys.title": "Multimodal & Voice Pipelines",
      "sys.lead": "Systems engineered across competitions and team collaborations with bounded concurrency and explicit isolation boundaries.",
      "sys.vaTitle": "VideoAgent · KRAFTON AI R&D Hackathon",
      "sys.vaDate": "Solo Finalist · 2026.04.04–05",
      "sys.vaP": "Required answering 20 long-video questions under a 900s limit; single monolithic calls (legacy API >20m timeouts) risked timeouts and 429 rate-limit cascades.",
      "sys.vaA": "Built FFmpeg segmentation (720px, 2fps, 300s, -reset_timestamps 0), nested asyncio.Semaphore(5×3) with exponential backoff (4^n / 2^n), Flash-Lite Map → two-pass Pro Self-Critique Reduce, and asyncio.Lock incremental saving.",
      "sys.vaO": "Reached the solo finals and documented post-contest async reruns: all 12 exploratory runs finished within 900s (190.19–666.17s, median 329.36s).",
      "sys.vaArchCap": "<strong>Async Map/Reduce Architecture:</strong> Caps peak concurrent API load at 5 × 3 = 15 calls via nested semaphores while isolating failures with exponential backoff, chunk fallbacks, and Lock-protected checkpoints.",
      "sys.vaRunsCap": "<strong>End-to-End Rerun Time by Code Iteration (20 Videos, N=12):</strong> Unlike naive single-video calls (>20m timeouts), all 12 logged runs across 4 cumulative iterations (Iter 1–4) finished in 190.19–666.17s (overall median 329.36s) inside the 900s budget; Iter 3–4 widened variance after adding smart chunking and Pro self-critique.",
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
      "sys.airaDate": "6-Member Team (Sole AI Modeling) · 2026.01.26–02.26",
      "sys.airaP": "Live WebSocket voice interactions faced unnecessary LLM round-trips on fixed commands and turn collisions when native audio replied before tool context arrived.",
      "sys.airaA": "Validated Azure STT, Gemini Tool Calling, Vision, and AI Search memory as isolated PoCs before integrating 7-intent fast_route_intent(), a 4.0s fallback IntentRouter, and arm_live_response_gate() guards into the FastAPI backend.",
      "sys.airaO": "Enforced direct-audio blocking windows (2.0s / 2.2s) and transit/news turn gates (1.2s + 0.8s) in code while documenting strict commit ownership between personal PoCs and the 6-member team fork (sole AI Modeling).",
      "sys.fig7Cap": "<strong>Dual-Path & State-Guard Flow:</strong> Integrated standalone PoCs (left: 09ed2ae/b36e817) behind explicit I/O contracts into the team FastAPI WebSocket runtime (right: 0b8ae4e). Fixed intents bypass LLMs while complex turns enter IntentRouter (4.0s timeout) with turn-state audio guards.",
      "sys.airaTimeCap": "<strong>Turn-Guard & Timeout Windows:</strong> WsOrchestratorService blocks premature direct audio for 2.0s (2.2s on weather/air_quality) after tool execution and holds transit/news follow-ups within 1.2s + 0.8s context windows.",
      "sys.airaTh1": "Module / File",
      "sys.airaTh2": "Verified Code Behavior",
      "sys.airaTh3": "Ownership & Boundary",
      "sys.airaR1V": "fast_route_intent() regex/keyword dispatch across 7 intents (timer_cancel, timer 5–21,600s, air_quality, weather, restaurant, news, subway_route)",
      "sys.airaR1K": "Skips LLM intent classification on routine utterances and invokes fixed rule handlers immediately",
      "sys.airaR2V": "arm_live_response_gate() (2.0s / env 2.2s), transit_turn_gate (1.2s), extend_post_context_gate() (+0.8s), build_action_instruction()",
      "sys.airaR2K": "Prevents native audio from speaking over pending tool injections and coordinates follow-up news briefs (2–3 sentences)",
      "sys.airaR3V": "AzureOpenAI(timeout=4.0) + _fallback(); News extract_topic(), is_detail_query(), is_followup_query()",
      "sys.airaR3K": "Prevents session stalls when the classifier times out and carries headline follow-up intent across single turns",
      "sys.airaR4K": "Ownership & Eval Boundary",
      "sys.airaR4V": "Served as sole AI Modeling owner on a 6-member team (Lead/FS · BE · AI · Data · PM/FE · PM), separating team fork commits (0b8ae4e) from personal PoCs (09ed2ae, b36e817). No controlled E2E latency A/B run",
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
      "res.title": "Geotechnical Anomaly & Rockfall Vision",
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
      "abt.title": "Education, Training, Credentials & Stack",
      "abt.name": "Gyeong June Mun",
      "abt.role": "Gyeong June Mun (문경준) · AI / Search Systems Engineer",
      "abt.bio": "I prefer measuring what I build and fixing bottlenecks step by step. My work spans Korean legal document search and CPU reranker optimization (CheckMate v2), async video/voice pipelines, and geotechnical anomaly detection, and I document my study notes and SSAFY student-reporter posts on my blog.",
      "abt.eduH": "Education & Intensive Programs",
      "abt.trainH": "Domain & Technical Training Completed",
      "abt.certH": "Certifications & Language",
      "abt.stackH": "Technical Stack by Depth",
      "abt.ssafy": "Samsung SW Academy for Youth (SSAFY Cohort 16)",
      "abt.ssafySub": "Python Track · Algorithms, SQL, Django/DRF, Applied AI Projects & SSAFY Student Reporter (In Progress)",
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
      "abt.s1P": "Python, FastAPI, RAG (BM25 · Dense · RRF), PyMuPDF, scikit-learn, pandas, pytest, Git / GitHub",
      "abt.s2H": "Applied · Project Delivery",
      "abt.s2P": "ONNX Runtime (INT8), Cross-Encoder, Ollama, OpenAI / Gemini / Azure AI API, asyncio, WebSocket, OpenCV, YOLOv8, Docker, SQLite"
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
