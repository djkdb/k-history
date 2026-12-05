import type { Chapter } from "@/lib/types";

export const CHAPTERS: Chapter[] = [
  { id: "norm", title: "함수 종속과 정규화", en: "Functional Dependencies and Normalization", source: "Lecture 7. Functional Dependencies and Normalization", blurb: "좋은 설계 지침 4가지, 갱신 이상, 함수 종속과 암스트롱 규칙, 1NF·2NF·3NF·BCNF, 종속성 보존·무손실 조인, 다치 종속과 4NF" },
  { id: "disk", title: "디스크 저장과 파일 구조", en: "Disk Storage and File Structure", source: "Lecture 8. Disk Storage and File Structure", blurb: "메모리 계층, HDD vs SSD, 블록 단위 I/O와 버퍼 관리(LRU·Clock), 고정·가변 길이 레코드, 블로킹 인수, spanned·unspanned, 힙·정렬·해시 파일" },
  { id: "index", title: "인덱스와 B-트리", en: "Indexing Structures for Data Files", source: "Lecture 9. Indexing Structures for Data Files", blurb: "클러스터드(기본) 인덱스 vs 보조 인덱스, 블록 접근 수 계산, 다단계 인덱스, B-트리의 성질·높이·검색·삽입(분할)·삭제" },
  { id: "query", title: "질의 처리와 최적화", en: "Query Processing and Optimization", source: "Lecture 10. Query Processing and Optimization", blurb: "질의 처리 단계, 외부 정렬(정렬-병합), SELECT 알고리즘 S1~S8, 조인 J1~J3과 비용, PROJECT·집합·집계, 휴리스틱 규칙 4가지, 비용 기반 최적화" },
  { id: "txn", title: "트랜잭션과 동시성 제어", en: "Transactions, Concurrency Control, Serializability", source: "Lecture 11. Transactions", blurb: "트랜잭션과 ACID, 트랜잭션 상태, 동시 실행의 세 문제(갱신 손실·커밋 안 된 의존성·모순된 분석), 직렬·비직렬 스케줄, 직렬 가능성, 충돌하는 명령, 선행 그래프 검사" },
  { id: "lab", title: "MySQL 실습과 SQL 기초", en: "MySQL Practice · SQL Basics (SELECT, Aggregates, GROUP BY)", source: "Practice. Ubuntu + MySQL · Ch03 SQL 기초", blurb: "Ubuntu에 MySQL 설치와 사용자·DB·테이블 만들기, 흔한 오류, 마당서점 데이터로 SELECT·WHERE·LIKE·ORDER BY·집계 함수·GROUP BY·HAVING과 실행 순서" },
  { id: "ddl", title: "DDL과 DML (14주차 실습)", en: "Lab #5·#6. DDL (CREATE · ALTER · DROP) and DML (INSERT · UPDATE · DELETE)", source: "Lab #5·#6. DDL과 DML (14주차 실습)", blurb: "CREATE TABLE과 데이터 타입, 제약조건과 외래키(CASCADE), ALTER·DROP과 부모·자식 순서, INSERT(NULL·대량 삽입), UPDATE·DELETE와 WHERE, 오류 번호 1175·1451·1452·3730·3819" },
];
