import type { Chapter } from "@/lib/types";

export const CHAPTERS: Chapter[] = [
  { id: "req", title: "요구공학", en: "Requirement Engineering", source: "#4 Ch4 Requirement Engineering", blurb: "요구사항의 뜻과 추상화, 사용자·시스템 요구사항, 이해당사자, 기능·비기능 요구사항과 분류·측정, RE 프로세스, 도출 기법(인터뷰·민족지학·시나리오), 명세(자연어·구조화·SRS 문서), 검증, 변경 관리" },
  { id: "model", title: "시스템 모델링", en: "System Modeling", source: "#5 Ch5 System Modeling", blurb: "네 가지 관점과 UML 다이어그램, 컨텍스트 모델과 시스템 경계, 유스케이스·시퀀스 다이어그램, 클래스 다이어그램·일반화·집합, 데이터·이벤트 구동 행위 모델과 상태 기계, 모델 기반 공학(MDE)" },
  { id: "arch", title: "아키텍처 설계", en: "Architectural Design", source: "#6 Ch6 Architectural Design", blurb: "아키텍처 설계와 추상화 수준, 명시적 아키텍처의 장점, 설계 결정과 비기능 특성, 4+1 뷰, MVC·계층·저장소·클라이언트-서버·파이프 필터 패턴, 트랜잭션·정보 시스템·언어 처리 시스템" },
  { id: "test", title: "소프트웨어 테스팅", en: "Software Testing", source: "#7 Ch7 Software Testing", blurb: "버그·오류·결함·고장, 검증 vs 확인, 인스펙션, 개발 테스팅(단위·컴포넌트·시스템), 동등 분할·원인-결과 그래프·커버리지, TDD와 회귀 테스트, 릴리스·사용자 테스팅, 모듈 통합 방식" },
];
