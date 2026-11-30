import type { Question } from "@/lib/types";

/* sync · net */
export const QUESTIONS_1: Question[] = [
  // race-critical
  { kind: "mc", id: "cs-q-rc-1", concept: "race-critical", q: "실행 순서나 타이밍에 따라 결과가 달라지는 상황은?", options: ["임계 구역", "경쟁 상태", "상호 배제", "교착상태"], answer: 1, explain: "== 정답: 경쟁 상태 (Race Condition)" },
  { kind: "mc", id: "cs-q-rc-2", concept: "race-critical", q: "한 번에 하나의 프로세스만 임계 구역에 들어가도록 하는 원칙은?", options: ["상호 배제", "선점", "스풀링", "백오프"], answer: 0, explain: "== 정답: 상호 배제 (mutual exclusion)" },
  { kind: "mc", id: "cs-q-rc-3", concept: "race-critical", q: "'공용 프린터를 실제로 조작하는 코드 구간'처럼 보호가 필요한 코드 구간은?", options: ["공유 자원", "임계 구역", "대기열", "프로세스"], answer: 1, explain: "== 정답: 임계 구역 (Critical Section)" },
  { kind: "mc", id: "cs-q-rc-4", concept: "race-critical", q: "공유 자원 중 '장치 자원'에 해당하는 것은?", options: ["공유 변수", "파일", "프린터", "DB"], answer: 2, explain: "== 정답: 프린터\n데이터 자원: 공유 변수, 공유 메모리, 파일, DB / 장치 자원: 프린터, 저장장치." },

  // flag-problem
  { kind: "mc", id: "cs-q-fp-1", concept: "flag-problem", q: "단순한 flag 제어가 실패하는 근본 원인은?", options: ["flag 값이 3가지 이상이라서", "사용 상태 확인(Read)과 변경(Write)이 하나의 단위로 처리되지 않아서", "프린터가 느려서", "프로세스가 하나뿐이라서"], answer: 1, explain: "== 정답: 사용 상태 확인(Read)과 변경(Write)이 하나의 단위로 처리되…\n검사와 변경 사이에 인터럽트가 걸리면 A, B 모두 0을 읽고 자원을 차지한다." },
  { kind: "ox", id: "cs-q-fp-2", concept: "flag-problem", q: "flag 검사와 변경 사이에 인터럽트가 걸리면 두 프로세스가 모두 자원을 점유할 수 있다.", answer: true, explain: "== 정답: O" },

  // interrupt-disable
  { kind: "mc", id: "cs-q-id-1", concept: "interrupt-disable", q: "인터럽트 차단 방식의 한계가 아닌 것은?", options: ["일반 사용자 프로그램은 쓸 수 없다", "너무 오래 차단하면 응답성이 나빠진다", "다른 코어의 접근은 막지 못한다", "단일 CPU에서도 전혀 동작하지 않는다"], answer: 3, explain: "== 정답: 단일 CPU에서도 전혀 동작하지 않는다\n인터럽트 차단은 단일 CPU 환경에서 생각해 볼 수 있는 방법이다." },
  { kind: "ox", id: "cs-q-id-2", concept: "interrupt-disable", q: "인터럽트를 켜고 끄는 명령은 OS만 사용할 수 있는 특권 명령이다.", answer: true, explain: "== 정답: O\n그래서 일반 사용자 코드에서는 이 방식을 쓸 수 없다." },

  // test-and-set
  { kind: "mc", id: "cs-q-ts-1", concept: "test-and-set", q: "test-and-set을 실행해 돌려받은 기존 값이 0이면?", options: ["이미 사용 중이라 권한을 얻지 못함", "자원이 사용 중이 아니었으므로 사용 권한 획득", "오류", "flag를 0으로 바꿈"], answer: 1, explain: "== 정답: 사용 권한 획득\n1이면 이미 다른 프로세스가 사용 중." },
  { kind: "mc", id: "cs-q-ts-2", concept: "test-and-set", q: "test-and-set이 flag에 쓰는 값은?", options: ["항상 0", "항상 1", "기존 값의 반대", "프로세스 번호"], answer: 1, explain: "== 정답: 항상 1\n판단은 읽어 온 기존 값으로 한다." },
  { kind: "mc", id: "cs-q-ts-3", concept: "test-and-set", q: "test-and-set 방식의 한계는?", options: ["멀티코어에서 동작하지 않는다", "자원을 얻을 때까지 CPU가 계속 확인하는 바쁜 대기가 생긴다", "일반 프로그램이 쓸 수 없다", "검사와 지정이 분리된다"], answer: 1, explain: "== 정답: 바쁜 대기(busy waiting)\n또 자원이 여러 개일 때 관리가 복잡하다." },
  { kind: "ox", id: "cs-q-ts-4", concept: "test-and-set", q: "test-and-set은 하드웨어 수준에서 원자성을 보장하므로 멀티코어 환경의 동시 접근 문제도 해결한다.", answer: true, explain: "== 정답: O\n메모리 컨트롤러 등 하드웨어가 순서를 강제한다." },
  { kind: "short", id: "cs-q-ts-5", concept: "test-and-set", q: "중간에 인터럽트나 다른 프로세스가 끼어들 수 없는, 더 쪼갤 수 없는 최소 단위의 연산을 무엇이라 하는가?", answers: ["원자적 연산", "atomic operation", "원자 연산", "원자적연산"], explain: "== 정답: 원자적 연산 (atomic operation)" },

  // semaphore
  { kind: "mc", id: "cs-q-sm-1", concept: "semaphore", q: "세마포어에서 자원 사용 권한을 반납하고(S + 1) 대기 중인 프로세스를 깨우는 연산은?", options: ["wait(S)", "signal(S)", "test-and-set", "kill"], answer: 1, explain: "== 정답: signal(S)\nwait(S)는 진입 — 자원이 있으면 하나 줄이고, 없으면 대기." },
  { kind: "mc", id: "cs-q-sm-2", concept: "semaphore", q: "세마포어가 test-and-set의 바쁜 대기 문제를 해결하는 방법은?", options: ["CPU 속도를 높인다", "자원이 없으면 프로세스를 대기(sleep/block) 상태로 전환한다", "인터럽트를 차단한다", "모든 자원을 한꺼번에 요청한다"], answer: 1, explain: "== 정답: 대기 상태로 전환\nCPU를 낭비하지 않는다." },
  { kind: "mc", id: "cs-q-sm-3", concept: "semaphore", q: "S = 1인 세마포어로 임계 구역을 보호할 때, 한 프로세스가 wait(S)를 마친 직후 S의 값은?", options: ["-1", "0", "1", "2"], answer: 1, explain: "== 정답: 0\nwait로 1 → 0, signal로 0 → 1." },
  { kind: "ox", id: "cs-q-sm-4", concept: "semaphore", q: "세마포어는 카운터를 써서 여러 개의 자원 접근도 쉽게 제어할 수 있다.", answer: true, explain: "== 정답: O (다중 자원 관리)" },

  // deadlock
  { kind: "mc", id: "cs-q-dl-1", concept: "deadlock", q: "교착상태의 4가지 필요조건이 아닌 것은?", options: ["상호 배제", "점유 및 대기", "선점", "순환 대기"], answer: 2, explain: "== 정답: 선점\n조건은 **비선점** — 남의 자원을 강제로 빼앗을 수 없음." },
  { kind: "mc", id: "cs-q-dl-2", concept: "deadlock", q: "'자원을 가진 채로 다른 자원을 추가 요청하며 기다림'은 어떤 조건인가?", options: ["상호 배제", "점유 및 대기", "비선점", "순환 대기"], answer: 1, explain: "== 정답: 점유 및 대기" },
  { kind: "mc", id: "cs-q-dl-3", concept: "deadlock", q: "단순한 대기와 교착상태를 가르는 핵심은?", options: ["대기 시간의 길이", "서로의 진행을 막는 순환적 대기 관계", "프로세스의 개수", "자원의 종류"], answer: 1, explain: "== 정답: 순환적 대기 관계\n단순 대기는 시간이 지나면 해결되지만 교착상태는 외부 개입 없이 영구 정지." },
  { kind: "ox", id: "cs-q-dl-4", concept: "deadlock", q: "교착상태의 4가지 조건 중 하나라도 성립하지 않게 만들면 교착상태를 예방할 수 있다.", answer: true, explain: "== 정답: O" },

  // deadlock-handling
  { kind: "mc", id: "cs-q-dh-1", concept: "deadlock-handling", q: "프린터 스풀러 도입은 교착상태의 어떤 조건을 방지하는가?", options: ["상호 배제", "점유 및 대기", "비선점", "순환 대기"], answer: 0, explain: "== 정답: 상호 배제\n자원을 공유 가능하게 바꾼 것(자원의 공유화)." },
  { kind: "mc", id: "cs-q-dh-2", concept: "deadlock-handling", q: "'모든 프로세스는 항상 프린터 → 테이프 드라이브 순서로만 요청'은 어떤 조건을 깨는가?", options: ["상호 배제", "점유 및 대기", "비선점", "순환 대기"], answer: 3, explain: "== 정답: 순환 대기 (요청 순서 통일)" },
  { kind: "mc", id: "cs-q-dh-3", concept: "deadlock-handling", q: "필요한 자원을 한꺼번에 요청하는 '일괄 요청'의 치명적 한계는?", options: ["교착상태가 더 자주 생긴다", "많은 자원이 필요한 프로세스가 끝없이 기다리는 기아 현상", "자원을 공유할 수 없다", "OS가 필요 없어진다"], answer: 1, explain: "== 정답: 기아(starvation)" },
  { kind: "mc", id: "cs-q-dh-4", concept: "deadlock-handling", q: "자원을 내어 줘도 시스템이 안전 상태를 유지하는지 미리 계산한 뒤에만 할당하는 방식은?", options: ["예방", "회피", "탐지", "복구"], answer: 1, explain: "== 정답: 회피(Avoidance)" },
  { kind: "mc", id: "cs-q-dh-5", concept: "deadlock-handling", q: "교착상태 복구 방법으로 강의에서 든 것은?", options: ["프로세스 강제 종료와 자원 선점", "일괄 요청과 순서 통일", "스풀링과 백오프", "인터럽트 차단"], answer: 0, explain: "== 정답: 강제 종료(kill)와 자원 선점(preemption)" },
  { kind: "ox", id: "cs-q-dh-6", concept: "deadlock-handling", q: "교착상태 탐지는 OS가 주기적으로 자원 할당 그래프를 순찰하며 교착상태 발생 여부를 감시하는 것이다.", answer: true, explain: "== 정답: O" },

  // spooling
  { kind: "mc", id: "cs-q-sp-1", concept: "spooling", q: "스풀링에서 대기열의 인쇄 작업을 프린터에 순서대로 전달하는 것은?", options: ["스풀러(Spooler)", "세마포어", "라우터", "스케줄러"], answer: 0, explain: "== 정답: 스풀러" },
  { kind: "ox", id: "cs-q-sp-2", concept: "spooling", q: "스풀링을 쓰면 인쇄를 요청한 프로세스는 실제 인쇄가 끝날 때까지 기다려야 한다.", answer: false, explain: "== 정답: X\n대기열에 맡기고 바로 해방되어 다음 작업을 한다." },
  { kind: "mc", id: "cs-q-sp-3", concept: "spooling", q: "스풀링의 핵심 목적은?", options: ["프린터 속도 향상", "여러 프로세스가 공유 자원에 동시에 접근할 때의 충돌과 출력 뒤섞임 방지", "네트워크 대역폭 증가", "메모리 절약"], answer: 1, explain: "== 정답: 여러 프로세스가 공유 자원에 동시에 접근할 때의 충돌과 출력 뒤섞임 방지" },

  // network-basics
  { kind: "mc", id: "cs-q-nb-1", concept: "network-basics", q: "네트워크의 기본 구성으로 옳은 것은?", options: ["CPU ─ 메모리 ─ 디스크", "송신 장치 ─ 전송 매체 ─ 수신 장치", "클라이언트 ─ DB ─ 캐시", "컴파일러 ─ 링커 ─ 로더"], answer: 1, explain: "== 정답: 송신 장치 ─ 전송 매체 ─ 수신 장치" },
  { kind: "ox", id: "cs-q-nb-2", concept: "network-basics", q: "네트워크를 쓰면 다른 컴퓨터의 CPU나 메모리를 내 컴퓨터처럼 직접 사용한다.", answer: false, explain: "== 정답: X\n데이터를 보내거나 원격 서비스를 요청하고 결과를 받는 방식이다." },
  { kind: "mc", id: "cs-q-nb-3", concept: "network-basics", q: "유선 전송 매체가 아닌 것은?", options: ["꼬임선", "동축케이블", "광섬유", "전파"], answer: 3, explain: "== 정답: 전파 (무선)" },

  // network-performance
  { kind: "mc", id: "cs-q-np-1", concept: "network-performance", q: "'실제 환경에서 얻은 전송 속도'는?", options: ["대역폭", "처리량", "지연 시간", "프로토콜"], answer: 1, explain: "== 정답: 처리량 (Throughput)\n대역폭은 이론적 최대." },
  { kind: "mc", id: "cs-q-np-2", concept: "network-performance", q: "도로 비유에서 '도로의 차선 수'에 해당하는 것은?", options: ["대역폭", "처리량", "지연 시간", "패킷"], answer: 0, explain: "== 정답: 대역폭\n처리량 = 실제로 통과한 차량 수, 지연 = 이동에 걸린 시간." },
  { kind: "mc", id: "cs-q-np-3", concept: "network-performance", q: "지연 시간(latency)의 대표 단위는?", options: ["bps", "ms", "MB", "Hz"], answer: 1, explain: "== 정답: ms\n대역폭·처리량은 bps." },
  { kind: "mc", id: "cs-q-np-4", concept: "network-performance", q: "처리량에 영향을 주는 요소가 아닌 것은?", options: ["네트워크 혼잡", "패킷 손실 및 재전송", "통신 규칙의 제어 정보", "모니터의 해상도"], answer: 3, explain: "== 정답: 모니터 해상도" },

  // network-scope
  { kind: "mc", id: "cs-q-ns-1", concept: "network-scope", q: "스마트폰과 무선 이어폰을 Bluetooth로 연결한 네트워크는?", options: ["PAN", "LAN", "MAN", "WAN"], answer: 0, explain: "== 정답: PAN" },
  { kind: "mc", id: "cs-q-ns-2", concept: "network-scope", q: "대학 캠퍼스의 여러 건물 네트워크를 연결한 것은 주로 무엇으로 분류하는가?", options: ["PAN", "LAN", "MAN", "SAN"], answer: 2, explain: "== 정답: MAN" },
  { kind: "ox", id: "cs-q-ns-3", concept: "network-scope", q: "인터넷은 WAN의 예이지만 모든 WAN이 인터넷인 것은 아니다.", answer: true, explain: "== 정답: O" },
  { kind: "mc", id: "cs-q-ns-4", concept: "network-scope", q: "LAN의 대표 기술 짝으로 옳은 것은?", options: ["유선: Bluetooth, 무선: 이더넷", "유선: 이더넷, 무선: Wi-Fi", "유선: Wi-Fi, 무선: 광섬유", "유선: 5G, 무선: 동축"], answer: 1, explain: "== 정답: 유선 이더넷, 무선 Wi-Fi" },
  { kind: "ox", id: "cs-q-ns-5", concept: "network-scope", q: "PAN·LAN·MAN·WAN은 특정 거리(km)로 경계가 엄격하게 정해져 있다.", answer: false, explain: "== 정답: X\n대략적인 범위를 나타내는 분류다." },
  { kind: "mc", id: "cs-q-ns-6", concept: "network-scope", q: "서울 본사와 부산 지사를 연결한 네트워크는?", options: ["PAN", "LAN", "MAN", "WAN"], answer: 3, explain: "== 정답: WAN" },

  // topology
  { kind: "mc", id: "cs-q-tp-1", concept: "topology", q: "중앙 장비의 장애에 특히 취약한 토폴로지는?", options: ["버스", "스타", "메시", "링"], answer: 1, explain: "== 정답: 스타\n버스는 공통 회선 장애에 취약." },
  { kind: "mc", id: "cs-q-tp-2", concept: "topology", q: "버스 토폴로지에서 데이터를 받는 방식은?", options: ["스위치가 목적지 포트로만 전달", "모든 장치가 신호를 확인하고 목적지 주소가 자기와 같은 장치만 수신", "라우터가 경로를 계산", "중앙 AP가 전달"], answer: 1, explain: "== 정답: 모든 장치가 신호를 확인하고 목적지 주소가 자기와 같은 장치만 수신\n나머지 장치는 무시한다." },
  { kind: "ox", id: "cs-q-tp-3", concept: "topology", q: "무선 LAN은 물리적으로는 AP 중심의 스타형이지만, 같은 무선 채널을 공유하므로 버스형과 비슷한 공유 매체 특성이 나타날 수 있다.", answer: true, explain: "== 정답: O" },
  { kind: "mc", id: "cs-q-tp-4", concept: "topology", q: "스타 토폴로지의 장점이 아닌 것은?", options: ["장치별 연결 상태 관리가 쉽다", "한 장치의 케이블 문제가 다른 연결에 영향을 주지 않는다", "장치 추가·제거가 쉽다", "중앙 장비가 없어도 된다"], answer: 3, explain: "== 정답: 중앙 장비가 없어도 된다\n중앙 장비가 필요 없는 건 버스형의 특징." },
  { kind: "ox", id: "cs-q-tp-5", concept: "topology", q: "버스 토폴로지는 현재 유선 LAN에서 가장 일반적으로 쓰는 연결 방식이다.", answer: false, explain: "== 정답: X\n초기 이더넷을 이해하기 위한 개념이며 현재는 스위치 기반 스타형이 일반적." },

  // protocol
  { kind: "mc", id: "cs-q-pr-1", concept: "protocol", q: "프로토콜이 정하는 내용이 아닌 것은?", options: ["메시지의 형식", "메시지의 의미", "보내는 순서와 조건", "케이블의 색깔"], answer: 3, explain: "== 정답: 케이블 색깔\n그 밖에 오류 처리 방법." },
  { kind: "ox", id: "cs-q-pr-2", concept: "protocol", q: "장치가 물리적으로 연결되어 있으면 프로토콜이 달라도 통신할 수 있다.", answer: false, explain: "== 정답: X\n같은 프로토콜을 쓰지 않으면 통신할 수 없다." },

  // csma-cd
  { kind: "mc", id: "cs-q-cd-1", concept: "csma-cd", q: "CSMA/CD에서 충돌이 발생하면?", options: ["계속 전송한다", "전송을 중단하고 임의 시간 기다린 뒤 재전송한다", "AP에 RTS를 보낸다", "전송을 영구 포기한다"], answer: 1, explain: "== 정답: 중단 → 임의 대기(백오프) → 재전송" },
  { kind: "mc", id: "cs-q-cd-2", concept: "csma-cd", q: "채널이 비어 있음을 확인하고 보냈는데도 충돌이 나는 이유는?", options: ["프로토콜이 달라서", "신호가 전달되는 데 시간이 걸려 다른 장치가 아직 그 신호를 받지 못했기 때문", "케이블이 끊겨서", "MAC 주소가 같아서"], answer: 1, explain: "== 정답: 신호 전달 지연\n'내 위치에서 조용하다'가 '다른 곳에서도 아무도 안 보낸다'는 뜻은 아니다." },
  { kind: "mc", id: "cs-q-cd-3", concept: "csma-cd", q: "충돌한 장치들이 서로 다른 시간 동안 기다린 뒤 다시 보내게 하는 절차는?", options: ["백오프", "스풀링", "라우팅", "캡슐화"], answer: 0, explain: "== 정답: 백오프 (backoff)\n반복 충돌 가능성을 줄인다." },
  { kind: "short", id: "cs-q-cd-4", concept: "csma-cd", q: "여러 장치가 전송 매체를 공유할 때 각 장치의 전송 시점을 정하는 규칙을 무엇이라 하는가?", answers: ["매체 접근 제어", "MAC", "media access control", "매체접근제어"], explain: "== 정답: 매체 접근 제어" },

  // duplex-switch
  { kind: "mc", id: "cs-q-dx-1", concept: "duplex-switch", q: "무전기처럼 한 번에 한 방향으로만 전송하는 통신 방식은?", options: ["전이중", "반이중", "단방향 전송만 가능한 브로드캐스트", "멀티캐스트"], answer: 1, explain: "== 정답: 반이중 (Half Duplex)" },
  { kind: "ox", id: "cs-q-dx-2", concept: "duplex-switch", q: "현대 스위치 기반 이더넷은 일반적으로 CSMA/CD를 사용하지 않는다.", answer: true, explain: "== 정답: O\n장치마다 개별 링크 + 전이중이라 충돌이 일반적으로 없다." },
  { kind: "mc", id: "cs-q-dx-3", concept: "duplex-switch", q: "현대 스위치 기반 이더넷의 주요 문제는?", options: ["신호 충돌", "스위치 혼잡으로 인한 대기나 패킷 손실", "숨은 단말 문제", "반이중 통신"], answer: 1, explain: "== 정답: 혼잡으로 인한 대기·패킷 손실" },

  // wifi-csma-ca
  { kind: "mc", id: "cs-q-wf-1", concept: "wifi-csma-ca", q: "숨은 단말 문제에서 충돌이 일어나는 곳은?", options: ["단말 A", "단말 B", "AP", "라우터"], answer: 2, explain: "== 정답: AP\nA와 B는 서로를 못 듣지만 둘 다 AP와 통신하므로 AP 쪽에서 신호가 겹친다." },
  { kind: "mc", id: "cs-q-wf-2", concept: "wifi-csma-ca", q: "CSMA/CA에서 전송 성공을 판단하는 방법은?", options: ["케이블 전압 변화 측정", "AP의 수신 확인 응답(ACK)", "잼 신호", "MAC 주소 테이블"], answer: 1, explain: "== 정답: ACK\nACK가 없으면 충돌·오류로 보고 재전송." },
  { kind: "mc", id: "cs-q-wf-3", concept: "wifi-csma-ca", q: "RTS/CTS 절차의 순서로 옳은 것은?", options: ["CTS → RTS → 데이터 → ACK", "RTS → CTS → 데이터 → ACK", "데이터 → RTS → CTS → ACK", "ACK → RTS → 데이터 → CTS"], answer: 1, explain: "== 정답: RTS → CTS → 데이터 → ACK\nAP 범위의 모든 단말이 CTS를 듣고 그 시간 동안 대기한다." },
  { kind: "ox", id: "cs-q-wf-4", concept: "wifi-csma-ca", q: "RTS/CTS는 모든 Wi-Fi 전송에서 반드시 사용하며, 사용하면 무선 충돌이 완전히 사라진다.", answer: false, explain: "== 정답: X\n필요할 때 선택적으로 쓰고(짧은 데이터엔 비효율), 써도 RTS 자체가 충돌할 수 있다." },
  { kind: "mc", id: "cs-q-wf-5", concept: "wifi-csma-ca", q: "CSMA/CD와 CSMA/CA의 차이로 옳은 것은?", options: ["CD는 무선, CA는 유선", "CD는 충돌을 감지한 뒤 수습, CA는 충돌을 회피하도록 미리 대비", "둘 다 충돌을 직접 감지한다", "CA는 이진 지수 백오프, CD는 ACK를 쓴다"], answer: 1, explain: "== 정답: CD는 충돌을 감지한 뒤 수습, CA는 충돌을 회피하도록 미리 대비\nCD = 유선(과거 버스형 이더넷), CA = Wi-Fi. CA는 충돌을 직접 감지하지 않는다." },
  { kind: "mc", id: "cs-q-wf-6", concept: "wifi-csma-ca", q: "CSMA/CA에서 채널이 일정 시간 비어 있으면?", options: ["바로 전송한다", "바로 보내지 않고 임의의 시간만큼 추가로 기다린 뒤 전송한다", "RTS를 반드시 보낸다", "잼 신호를 보낸다"], answer: 1, explain: "== 정답: 임의 시간 추가 대기 후 전송" },

  // network-devices
  { kind: "mc", id: "cs-q-nd-1", concept: "network-devices", q: "IP 주소를 보고 서로 다른 네트워크 사이에서 길을 찾아 패킷을 보내는 장비는?", options: ["리피터", "브리지", "스위치", "라우터"], answer: 3, explain: "== 정답: 라우터" },
  { kind: "mc", id: "cs-q-nd-2", concept: "network-devices", q: "데이터 내용도 주소도 보지 않고 약해진 신호를 재생해 전달 거리를 늘리는 장비는?", options: ["리피터", "스위치", "라우터", "AP"], answer: 0, explain: "== 정답: 리피터\n충돌까지 그대로 전달한다." },
  { kind: "mc", id: "cs-q-nd-3", concept: "network-devices", q: "'포트가 많은 브리지'로 불리며 MAC 주소 테이블을 쓰는 장비는?", options: ["리피터", "스위치", "라우터", "모뎀"], answer: 1, explain: "== 정답: 스위치" },
  { kind: "mc", id: "cs-q-nd-4", concept: "network-devices", q: "기본 게이트웨이(default gateway)에 대한 설명으로 옳은 것은?", options: ["같은 LAN의 프린터 주소", "다른 네트워크로 나가는 출구 — 보통 같은 LAN에 연결된 라우터 인터페이스의 IP 주소", "DNS 서버의 MAC 주소", "스위치의 포트 번호"], answer: 1, explain: "== 정답: 다른 네트워크로 나가는 출구 — 보통 같은 LAN에 연결된 라우터 인…\n목적지가 다른 네트워크면 먼저 기본 게이트웨이로 보낸다." },
  { kind: "mc", id: "cs-q-nd-5", concept: "network-devices", q: "가정용 공유기에 들어 있는 기능이 아닌 것은?", options: ["라우터", "이더넷 스위치", "무선 AP", "CPU 스케줄러"], answer: 3, explain: "== 정답: CPU 스케줄러\n그 밖에 IP 자동 할당, 방화벽." },
  { kind: "ox", id: "cs-q-nd-6", concept: "network-devices", q: "라우터는 패킷마다 전체 경로를 실시간으로 계산해 반드시 가장 빠른 길을 선택한다.", answer: false, explain: "== 정답: X\n라우팅 테이블을 보고 다음 경로를 정할 뿐, 매번 최단 경로를 계산하는 것은 아니다." },

  // mac-ip
  { kind: "mc", id: "cs-q-mi-1", concept: "mac-ip", q: "물리적으로 직접 연결된 구간에서 전달되는 데이터 단위는?", options: ["패킷", "프레임", "세그먼트", "메시지"], answer: 1, explain: "== 정답: 프레임\n패킷 = 서로 다른 네트워크를 거쳐 최종 목적지까지 가는 단위." },
  { kind: "mc", id: "cs-q-mi-2", concept: "mac-ip", q: "MAC 주소를 가지고 있는 것은?", options: ["NIC(네트워크 인터페이스 카드)", "운영체제", "응용 프로그램", "포트 번호"], answer: 0, explain: "== 정답: NIC" },
  { kind: "mc", id: "cs-q-mi-3", concept: "mac-ip", q: "응용 프로그램이 데이터를 보낼 때 거치는 순서로 옳은 것은?", options: ["응용 → NIC → OS → 드라이버", "응용 → OS 네트워크 기능 → 장치 드라이버 → NIC", "NIC → 응용 → OS → 드라이버", "응용 → 드라이버 → NIC → OS"], answer: 1, explain: "== 정답: 응용 → OS 네트워크 기능 → 장치 드라이버 → NIC\n응용 프로그램은 NIC를 직접 조작하지 않는다." },
  { kind: "mc", id: "cs-q-mi-4", concept: "mac-ip", q: "'어느 네트워크에 있는 장치인가'를 나타내는 주소는?", options: ["MAC 주소", "IP 주소", "포트 번호", "URL"], answer: 1, explain: "== 정답: IP 주소" },

  // switch-forwarding
  { kind: "mc", id: "cs-q-sf-1", concept: "switch-forwarding", q: "스위치가 MAC 주소 테이블을 채울 때 기록하는 것은?", options: ["목적지 MAC과 나갈 포트", "출발지 MAC과 들어온 포트", "IP 주소와 서브넷", "URL과 포트"], answer: 1, explain: "== 정답: 출발지 MAC + 들어온 포트\n목적지 MAC으로는 보낼 포트를 고른다." },
  { kind: "short", id: "cs-q-sf-2", concept: "switch-forwarding", q: "브로드캐스트 프레임의 목적지 MAC 주소는? (콜론으로 구분)", answers: ["FF:FF:FF:FF:FF:FF", "ff:ff:ff:ff:ff:ff", "FF-FF-FF-FF-FF-FF"], explain: "== 정답: FF:FF:FF:FF:FF:FF\n이 LAN의 모든 장치." },
  { kind: "mc", id: "cs-q-sf-3", concept: "switch-forwarding", q: "스위치가 MAC 주소 테이블에 없는 목적지로 온 유니캐스트 프레임을 받으면?", options: ["버린다", "출발지 포트를 제외한 모든 포트로 전달한다", "라우터로 보낸다", "출발지로 되돌린다"], answer: 1, explain: "== 정답: 출발지 포트 빼고 모두에 전달\n응답이 오면 테이블이 채워진다." },
  { kind: "mc", id: "cs-q-sf-4", concept: "switch-forwarding", q: "브로드캐스트의 예로 강의에서 든 것은?", options: ["PC에서 서버로 파일 전송", "주소를 묻는 ARP 요청", "이메일 전송", "웹 페이지 다운로드"], answer: 1, explain: "== 정답: ARP 요청" },
  { kind: "ox", id: "cs-q-sf-5", concept: "switch-forwarding", q: "PC A와 PC B가 동시에 같은 서버 포트로 보내면 한쪽은 스위치의 대기 큐에서 기다린다.", answer: true, explain: "== 정답: O" },

  // lan-paths
  { kind: "ox", id: "cs-q-lp-1", concept: "lan-paths", q: "같은 LAN에 있는 PC끼리 통신할 때는 반드시 라우터를 거친다.", answer: false, explain: "== 정답: X\n같은 LAN은 AP·스위치가 프레임을 전달하고 라우터가 필요 없다." },
  { kind: "mc", id: "cs-q-lp-2", concept: "lan-paths", q: "노트북이 다른 IP 네트워크의 서버로 데이터를 보낼 때 반드시 거치는 것은?", options: ["다른 노트북", "기본 게이트웨이(라우터)", "프린터", "Bluetooth"], answer: 1, explain: "== 정답: 기본 게이트웨이(라우터)" },

  // ipc-socket
  { kind: "mc", id: "cs-q-ip-1", concept: "ipc-socket", q: "서로 다른 컴퓨터의 프로세스가 통신할 때 대표적으로 쓰는 것은?", options: ["공유 메모리", "파이프", "소켓", "세마포어"], answer: 2, explain: "== 정답: 소켓\n공유 메모리·파이프는 같은 컴퓨터 안." },
  { kind: "mc", id: "cs-q-ip-2", concept: "ipc-socket", q: "같은 서버에서 웹 서비스와 메일 서비스를 구분하는 것은?", options: ["IP 주소", "포트 번호", "MAC 주소", "도메인 이름"], answer: 1, explain: "== 정답: 포트 번호\nIP 주소는 같다." },
  { kind: "mc", id: "cs-q-ip-3", concept: "ipc-socket", q: "한 프로세스의 출력을 다른 프로세스로 한 방향으로 전달하는 IPC 방법은?", options: ["파이프", "공유 메모리", "소켓", "RTS"], answer: 0, explain: "== 정답: 파이프" },
  { kind: "ox", id: "cs-q-ip-4", concept: "ipc-socket", q: "같은 컴퓨터의 프로세스는 서로의 메모리를 직접 읽을 수 있으므로 OS의 도움이 필요 없다.", answer: false, explain: "== 정답: X\n직접 읽을 수 없어 OS가 제공하는 통신 방법(공유 메모리, 파이프, 메시지 전달)을 쓴다." },

  // client-server-p2p
  { kind: "mc", id: "cs-q-cp-1", concept: "client-server-p2p", q: "BitTorrent 같은 파일 공유 시스템의 구조는?", options: ["클라이언트-서버", "P2P", "클러스터", "IaaS"], answer: 1, explain: "== 정답: P2P" },
  { kind: "mc", id: "cs-q-cp-2", concept: "client-server-p2p", q: "P2P 구조의 주요 고려 사항은?", options: ["서버 확장과 장애 대응", "참여자의 접속 변동과 자원 차이", "중앙 서버의 성능", "단일 고장점"], answer: 1, explain: "== 정답: 접속 변동과 자원 차이\n서버 확장·장애 대응은 클라이언트-서버의 고려 사항." },
  { kind: "mc", id: "cs-q-cp-3", concept: "client-server-p2p", q: "TCP의 특징으로 옳은 것은?", options: ["연결 없이 빠르게 보낸다", "데이터가 순서대로 빠짐없이 전달되도록 연결을 먼저 맺고 전달 여부를 확인한다", "손실을 허용한다", "브로드캐스트 전용이다"], answer: 1, explain: "== 정답: 데이터가 순서대로 빠짐없이 전달되도록 연결을 먼저 맺고 전달 여부를 …\n파일·웹 페이지처럼 정확해야 하는 데이터에 쓴다." },

  // distributed-cluster-grid
  { kind: "mc", id: "cs-q-dg-1", concept: "distributed-cluster-grid", q: "서로 다른 기관·지역의 컴퓨팅 자원을 연결해 하나의 큰 작업을 공동 처리하는 방식은?", options: ["클러스터", "그리드", "SaaS", "P2P"], answer: 1, explain: "== 정답: 그리드\n클러스터는 한 조직이 가까운 곳의 컴퓨터를 통합." },
  { kind: "mc", id: "cs-q-dg-2", concept: "distributed-cluster-grid", q: "ORNL Frontier 슈퍼컴퓨터는 어떤 방식의 사례인가?", options: ["클러스터", "그리드", "P2P", "PaaS"], answer: 0, explain: "== 정답: 클러스터\nCERN WLCG가 그리드 사례." },
  { kind: "mc", id: "cs-q-dg-3", concept: "distributed-cluster-grid", q: "그리드 컴퓨팅에 적합한 작업은?", options: ["컴퓨터 사이 통신이 아주 많은 작업", "통신보다 계산량이 많아 나눠 독립적으로 계산하고 결과만 모으면 되는 작업", "실시간 게임", "단일 PC 작업"], answer: 1, explain: "== 정답: 통신보다 계산량이 많아 나눠 독립적으로 계산하고 결과만 모으면 되는 작업" },
  { kind: "ox", id: "cs-q-dg-4", concept: "distributed-cluster-grid", q: "서버를 여러 대 연결하기만 하면 고가용성이 자동으로 보장된다.", answer: false, explain: "== 정답: X\n장애 감지, 요청 전환, 데이터 복제 등의 설계가 필요하다." },
  { kind: "mc", id: "cs-q-dg-5", concept: "distributed-cluster-grid", q: "클러스터의 주요 목적이 아닌 것은?", options: ["고성능 계산", "부하 분산", "고가용성", "다른 기관의 유휴 자원 활용"], answer: 3, explain: "== 정답: 다른 기관 자원 활용 → 그리드" },
  { kind: "ox", id: "cs-q-dg-6", concept: "distributed-cluster-grid", q: "여러 컴퓨터가 단순히 네트워크로 연결되어 있기만 하면 분산 시스템이다.", answer: false, explain: "== 정답: X\n공통의 서비스나 작업을 위해 서로 협력해야 분산 시스템이다." },

  // cloud
  { kind: "mc", id: "cs-q-cl-1", concept: "cloud", q: "Gmail, Google Docs, Microsoft 365는 어떤 클라우드 서비스 유형인가?", options: ["IaaS", "PaaS", "SaaS", "그리드"], answer: 2, explain: "== 정답: SaaS (완성된 응용 프로그램)" },
  { kind: "mc", id: "cs-q-cl-2", concept: "cloud", q: "Amazon EC2처럼 가상 서버·저장 공간을 빌려 쓰고 OS와 응용 프로그램은 사용자가 관리하는 유형은?", options: ["IaaS", "PaaS", "SaaS", "P2P"], answer: 0, explain: "== 정답: IaaS" },
  { kind: "mc", id: "cs-q-cl-3", concept: "cloud", q: "Heroku, Google App Engine처럼 개발·실행 환경을 제공해 개발자가 작성과 배포에만 집중하게 하는 유형은?", options: ["IaaS", "PaaS", "SaaS", "클러스터"], answer: 1, explain: "== 정답: PaaS" },
  { kind: "ox", id: "cs-q-cl-4", concept: "cloud", q: "클라우드를 이용하면 비용 절감과 데이터 안전이 자동으로 보장된다.", answer: false, explain: "== 정답: X\n계정·권한 관리, 백업, 비용 확인은 사용자의 책임이다." },
  { kind: "mc", id: "cs-q-cl-5", concept: "cloud", q: "클라우드 컴퓨팅의 핵심 특징이 아닌 것은?", options: ["필요할 때 자원 요청", "사용량에 따라 자원 증감", "여러 사용자가 자원 풀 공유", "반드시 사용자가 하드웨어를 구매"], answer: 3, explain: "== 정답: 하드웨어 구매\n그 밖에 사용량 측정으로 요금·할당량 관리." },
];
