/** 개념 카드마다 강의 PDF 어디(쪽 범위)에서 왔는가 — PDF 뷰어의 쪽 번호 기준, 슬라이드 제목과 대조해 정했다. */
import type { PdfRef } from "@/lib/types";

const F = [
  "CS 04-4. 프로세스 간 자원경쟁과 동기화",
  "CS 05-1. 네트워크 기초와 통신 원리",
  "CS 05-2. 인터넷",
  "CS 05-3. WWW",
  "CS 05-4. 인터넷 프로토콜",
  "CS 06-1. 기본 자료구조와 저장 방식",
  "CS 06-2. 자료구조의 설계와 추상화",
  "CS 07. 알고리즘",
  "CS 08. 프로그래밍언어",
  "CS 09. 소프트웨어공학",
  "CS10. 데이터베이스",
] as const;

export const PDFS: string[] = [...F];

const r = (f: number, from: number, to = from): PdfRef => ({ file: F[f], from, to });

export const SOURCES: Record<string, PdfRef[]> = {
  // 04-4 sync
  "race-critical": [r(0, 4, 5)],
  "flag-problem": [r(0, 6)],
  "interrupt-disable": [r(0, 7)],
  "test-and-set": [r(0, 8, 9)],
  "semaphore": [r(0, 10, 11)],
  "deadlock": [r(0, 12, 13)],
  "deadlock-handling": [r(0, 14, 15)],
  "spooling": [r(0, 16)],

  // 05-1 net
  "network-basics": [r(1, 4, 5), r(1, 7, 8)],
  "network-performance": [r(1, 6)],
  "network-scope": [r(1, 9, 14)],
  "topology": [r(1, 15, 18)],
  "protocol": [r(1, 19)],
  "csma-cd": [r(1, 20, 22)],
  "duplex-switch": [r(1, 23, 24)],
  "wifi-csma-ca": [r(1, 25, 29)],
  "network-devices": [r(1, 30), r(1, 32, 33), r(1, 37)],
  "mac-ip": [r(1, 31), r(1, 36)],
  "switch-forwarding": [r(1, 34, 35)],
  "lan-paths": [r(1, 38, 39)],
  "ipc-socket": [r(1, 40, 41)],
  "client-server-p2p": [r(1, 42, 43)],
  "distributed-cluster-grid": [r(1, 44, 47)],
  "cloud": [r(1, 48, 50)],

  // 05-2 internet
  "internet-meaning": [r(2, 4, 6)],
  "internet-history": [r(2, 7, 8)],
  "internet-structure": [r(2, 9, 10), r(2, 14, 18)],
  "packet-switching": [r(2, 11, 13)],
  "ip-address": [r(2, 19, 21)],
  "subnet-mask": [r(2, 22, 23)],
  "private-ip-nat": [r(2, 24)],
  "ipv6": [r(2, 25)],
  "domain-dns": [r(2, 26, 29)],
  "cdn-streaming": [r(2, 30, 32)],
  "cast-types": [r(2, 33)],
  "realtime-vs-video": [r(2, 34)],
  "app-protocols": [r(2, 35, 37)],

  // 05-3 www
  "web-hypertext": [r(3, 4, 7)],
  "web-client-server": [r(3, 9, 10)],
  "url": [r(3, 11)],
  "http": [r(3, 12, 14)],
  "https-tls": [r(3, 15)],
  "web-access-flow": [r(3, 16)],
  "html-css-js": [r(3, 18, 21)],
  "rendering-dom": [r(3, 22, 23)],
  "web-app-api": [r(3, 25, 27)],
  "html-json": [r(3, 28, 29)],
  "cookie-session": [r(3, 30)],
  "web-cache-security": [r(3, 32, 33)],

  // 05-4 tcpip
  "layering": [r(4, 4, 5)],
  "tcpip-4layers": [r(4, 6)],
  "application-layer": [r(4, 7, 8)],
  "tcp-udp": [r(4, 9), r(4, 12, 14)],
  "tcp-handshake": [r(4, 10, 11)],
  "ip-best-effort": [r(4, 15, 17)],
  "link-layer-arp": [r(4, 18, 21)],

  // 06-1 ds1
  "data-structure": [r(5, 4)],
  "array": [r(5, 5, 7)],
  "struct-pointer": [r(5, 8, 9)],
  "list": [r(5, 10, 12)],
  "stack": [r(5, 13, 14)],
  "queue": [r(5, 15, 18)],
  "tree": [r(5, 19, 21)],
  "binary-tree": [r(5, 22, 25)],

  // 06-2 ds2
  "udt": [r(6, 4, 6)],
  "stack-functions": [r(6, 7, 9)],
  "list-abstraction": [r(6, 10, 11)],
  "adt": [r(6, 12, 14)],
  "class-object": [r(6, 15, 16)],

  // 07 algo
  "algorithm-concept": [r(7, 4, 5)],
  "algorithm-representation": [r(7, 6, 8)],
  "max-value": [r(7, 9, 10)],
  "loop-structure": [r(7, 12)],
  "sequential-search": [r(7, 13, 17)],
  "insertion-sort": [r(7, 18, 22)],
  "recursion": [r(7, 25, 26), r(7, 30, 31)], // 27~29쪽 팩토리얼은 시험 범위 밖
  "binary-search": [r(7, 32, 34), r(7, 36)], // 35쪽 재귀로 표현한 이진 검색은 시험 범위 밖

  // 08 pl
  "language-levels": [r(8, 4, 6)],
  "major-languages": [r(8, 7)],
  "language-classification": [r(8, 9)],
  "paradigms": [r(8, 10, 12), r(8, 21)],
  "c-build": [r(8, 14, 15)],
  "python-java-exec": [r(8, 16, 18)],
  "compiler-interpreter": [r(8, 19)],
  "oop-basics": [r(8, 22, 23)],
  "oop-pillars": [r(8, 24, 26)],
  "oop-languages": [r(8, 27)],
  "python-ai": [r(8, 29, 31)],

  // 09 swe
  "program-vs-software-cs": [r(9, 4, 7)],
  "sw-lifecycle": [r(9, 10, 11), r(9, 22)],
  "requirements-cs": [r(9, 12, 14)],
  "design-modularity": [r(9, 15, 17)],
  "test-deploy-maintain": [r(9, 18, 21)],
  "process-models": [r(9, 24, 27)],
  "agile-scrum-devops": [r(9, 28, 30)],
  "sw-quality-testing": [r(9, 33, 36)],
  "collaboration": [r(9, 37, 40)],

  // 10 db
  "db-need": [r(10, 4, 5)],
  "db-dbms": [r(10, 6)],
  "db-request-flow": [r(10, 7)],
  "dbms-functions": [r(10, 8)],
  "server-embedded-dbms": [r(10, 9)],
  "table-schema": [r(10, 12, 13)],
  "primary-foreign-key": [r(10, 14, 15)],
  "composite-key": [r(10, 16)],
  "table-split": [r(10, 17, 19)],
  "sql-overview": [r(10, 22, 23)],
  "sql-select": [r(10, 24)],
  "sql-dml": [r(10, 25, 26)],
  "alter-table": [r(10, 27)],
  "sql-join": [r(10, 28, 31)],
  "sql-aggregate": [r(10, 32, 33)],
  "db-index": [r(10, 34, 35)],
  "integrity-constraints": [r(10, 38, 39)],
  "transaction": [r(10, 40, 41)],
  "acid": [r(10, 42, 43)],
  "concurrency-lock": [r(10, 44, 46)],
  "recovery-backup": [r(10, 47)],
  "view-privilege": [r(10, 48)],
  "db-safety-summary": [r(10, 49)],
  "json-format": [r(10, 51)],
  "relational-vs-document": [r(10, 52, 53)],
  "kv-graph-db": [r(10, 54, 55)],
  "db-selection": [r(10, 56, 57)],
};
