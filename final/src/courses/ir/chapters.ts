import type { Chapter } from "@/lib/types";

export const CHAPTERS: Chapter[] = [
  { id: "eval", title: "검색 평가와 결과 요약", en: "Evaluation & Result Summaries", source: "IIR 8. Evaluation & Result Summaries (08eval)", blurb: "사용자 만족과 적합성, 정보 요구 vs 질의, 정밀도·재현율·F·정확도, P-R 곡선·11점 보간 정밀도·ROC, 벤치마크(Cranfield·TREC·ClueWeb09), 카파, A/B 테스트, 정적·동적 요약" },
  { id: "expand", title: "적합성 피드백과 질의 확장", en: "Relevance Feedback & Query Expansion", source: "IIR 9. Relevance Feedback & Query Expansion (09expand)", blurb: "재현율 높이기(지역 vs 전역), 적합성 피드백, 중심점, Rocchio(이론·SMART), 가정 A1·A2, 잔여 컬렉션 평가, 의사 적합성 피드백과 질의 표류, 시소러스·질의 로그 기반 확장" },
  { id: "web", title: "웹 검색 광고와 링크 분석", en: "Web Search Ads & Link Analysis (PageRank)", source: "IIR 19 · 21. Ads & PageRank (10-Merged)", blurb: "Goto와 Google의 검색 광고, CTR·ad rank, 2차 가격 경매, 키워드 차익거래·상표, 인용 분석, 랜덤 워크, 마르코프 연쇄, 순간이동, 에르고딕, 정상 분포, 거듭제곱법" },
  { id: "cls", title: "텍스트 분류", en: "Text Classification: NB, Rocchio, kNN, SVM", source: "IIR 13 · 14 · 15. Classification (11-Merged)", blurb: "분류의 정의, 수작업·규칙·통계적 방법, 나이브 베이즈(MAP·로그·add-one 스무딩·예제·시간 복잡도), 마이크로·매크로 평균, 벡터 공간 분류, Rocchio, kNN, SVM 마진" },
  { id: "clu", title: "군집화", en: "Flat & Hierarchical Clustering", source: "IIR 16 · 17. Clustering (12-Merged)", blurb: "군집화의 정의, 군집 가설, 평면·계층, 하드·소프트, K-means(RSS·수렴·초기화·복잡도), 순도·Rand 지수, HAC, 단일·완전·중심·그룹 평균 연결, 체이닝과 이상치" },
  { id: "rag", title: "검색 증강 생성 (RAG)", en: "Retrieval-Augmented Generation", source: "13. RAG", blurb: "모수적·비모수적 지식, RAG vs 미세조정 vs 긴 문맥, 색인→검색→생성, 청킹·임베딩·프롬프트, BM25 vs 밀집 검색, 바이·크로스 인코더, 재순위화, RRF, ColBERT MaxSim, ANN·HNSW, Recall@k·MRR·nDCG·충실도" },
];
