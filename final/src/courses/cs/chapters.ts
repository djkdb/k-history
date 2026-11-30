import type { Chapter } from "@/lib/types";

export const CHAPTERS: Chapter[] = [
  { id: "sync", title: "프로세스 간 자원 경쟁과 동기화", source: "CS 04-4. 프로세스 간 자원경쟁과 동기화", blurb: "공유 자원·경쟁 상태·임계 구역·상호 배제, 인터럽트 차단과 test-and-set, 세마포어, 교착상태의 4조건과 예방·회피·탐지, 스풀링" },
  { id: "net", title: "네트워크 기초와 통신 원리", source: "CS 05-1. 네트워크 기초와 통신 원리", blurb: "대역폭·처리량·지연, PAN·LAN·MAN·WAN, 토폴로지, 프로토콜, CSMA/CD·CSMA/CA·RTS/CTS, 리피터·스위치·라우터, MAC·IP, 소켓, 클라이언트-서버·P2P, 클러스터·그리드·클라우드" },
  { id: "internet", title: "인터넷", source: "CS 05-2. 인터넷", blurb: "인터넷의 의미와 발전, 실제 연결 구조, 성능과 전달 경로, IP 주소와 네트워크 설정, 도메인 이름·DNS·포트, 대규모 인터넷 서비스" },
  { id: "www", title: "WWW", source: "CS 05-3. WWW", blurb: "웹의 개념과 발전, URL·HTTP, 브라우저의 화면 구성과 실행, 현대 웹의 데이터 처리, 웹의 성능과 보안" },
  { id: "tcpip", title: "인터넷 프로토콜", source: "CS 05-4. 인터넷 프로토콜", blurb: "계층화, TCP/IP 4계층, 캡슐화와 데이터 전달 과정, IP의 역할, TCP와 UDP의 차이" },
  { id: "ds1", title: "기본 자료구조와 저장 방식", source: "CS 06-1. 기본 자료구조와 저장 방식", blurb: "자료구조의 개념, 배열(1·2차원 주소 계산), 구조체·포인터, 연속형·연결 리스트, 스택(LIFO), 큐와 순환형 큐, 트리 용어, 이진트리의 포인터·배열 표현" },
  { id: "ds2", title: "자료구조의 설계와 추상화", source: "CS 06-2. 자료구조의 설계와 추상화", blurb: "사용자 정의 자료형(구조체), 스택을 함수로 다루기, 연결 리스트 조작의 추상화, 추상 자료형(ADT)과 구현의 분리, 클래스와 객체" },
  { id: "algo", title: "알고리즘", source: "CS 07. 알고리즘", blurb: "알고리즘의 조건과 표현(의사코드), 최댓값 찾기, 반복 구조, 순차 검색, 삽입 정렬, 재귀(팩토리얼), 이진 검색" },
  { id: "pl", title: "프로그래밍 언어", source: "CS 08. 프로그래밍언어", blurb: "기계어·어셈블리어·고급언어, 대표 언어, 절차지향·객체지향·명령형·선언형, C의 컴파일·링킹·로딩, Python·Java의 바이트코드와 가상 머신, 캡슐화·상속·다형성, Python과 AI" },
  { id: "swe", title: "소프트웨어 공학", source: "CS 09. 소프트웨어공학", blurb: "프로그램과 소프트웨어, 소프트웨어 위기, 수명주기(요구사항→설계→구현→테스트→배포→운영·유지보수), 폭포수·반복적·점진적·프로토타입, 애자일·스크럼·DevOps·CI/CD, 품질과 테스트, 버전관리·문서화·라이선스" },
  { id: "db", title: "데이터베이스", source: "CS10. 데이터베이스", blurb: "파일 관리의 한계와 DBMS, 서버형·내장형, 테이블·스키마·기본키·외래키·복합 기본키, SQL(SELECT·INSERT·UPDATE·DELETE·ALTER·JOIN·GROUP BY), 인덱스, 제약조건, 트랜잭션·ACID, 동시성 제어·잠금, 복구·백업, 뷰·권한, JSON과 문서형·키값·그래프 DB" },
];
