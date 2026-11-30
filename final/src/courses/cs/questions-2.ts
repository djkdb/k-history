import type { Question } from "@/lib/types";

/* internet · www · tcpip */
export const QUESTIONS_2: Question[] = [
  // internet-meaning
  { kind: "ox", id: "cs-q-im-1", concept: "internet-meaning", q: "인터넷은 한 회사나 중앙 컴퓨터가 전체를 소유·운영한다.", answer: false, explain: "== 정답: X\n각 네트워크 운영자가 자기 구간을 관리하며 서로 연결한다." },
  { kind: "mc", id: "cs-q-im-2", concept: "internet-meaning", q: "인터넷과 웹의 관계로 옳은 것은?", options: ["같은 말이다", "인터넷은 통신 기반이고 웹은 인터넷을 이용하는 서비스 중 하나다", "웹이 인터넷을 포함한다", "인터넷은 웹 위에서 동작한다"], answer: 1, explain: "== 정답: 인터넷은 통신 기반이고 웹은 인터넷을 이용하는 서비스 중 하나다" },
  { kind: "mc", id: "cs-q-im-3", concept: "internet-meaning", q: "인터넷을 이루는 3요소가 아닌 것은?", options: ["단말 시스템", "통신 링크", "전달 장치", "웹 브라우저"], answer: 3, explain: "== 정답: 웹 브라우저\n세 요소: 단말 시스템, 통신 링크, 전달 장치(스위치·라우터)." },

  // internet-history
  { kind: "mc", id: "cs-q-ih-1", concept: "internet-history", q: "1969년에 4개 노드를 연결한 연구기관의 패킷 교환망은?", options: ["ARPANET", "SDN", "WWW", "W3C"], answer: 0, explain: "== 정답: ARPANET" },
  { kind: "short", id: "cs-q-ih-2", concept: "internet-history", q: "서로 다른 네트워크의 상호 연결 기반이 된 TCP/IP가 공통 규칙으로 채택된 해는?", answers: ["1983", "1983년"], hint: "숫자만", explain: "== 정답: 1983년" },
  { kind: "mc", id: "cs-q-ih-3", concept: "internet-history", q: "1982년 서울대학교와 한국전자기술연구소 사이에 연결된 국내 초기 연구망은?", options: ["ARPANET", "SDN", "KREN", "LTE"], answer: 1, explain: "== 정답: SDN" },

  // internet-structure
  { kind: "mc", id: "cs-q-is-1", concept: "internet-structure", q: "여러 사업자가 모여 서로 트래픽을 교환하는 지점은?", options: ["IXP", "AP", "NAT", "DNS"], answer: 0, explain: "== 정답: IXP (Internet Exchange Point)" },
  { kind: "mc", id: "cs-q-is-2", concept: "internet-structure", q: "지역·국가·대륙의 네트워크를 연결하는 인터넷의 고속 핵심 네트워크는?", options: ["접속 네트워크", "백본", "LAN", "PAN"], answer: 1, explain: "== 정답: 백본(backbone)" },
  { kind: "ox", id: "cs-q-is-3", concept: "internet-structure", q: "Wi-Fi 연결에 성공했다면 인터넷도 반드시 사용할 수 있다.", answer: false, explain: "== 정답: X\nWi-Fi는 기기와 AP 사이 연결일 뿐, ISP나 서버 구간에 문제가 있으면 인터넷을 쓸 수 없다." },
  { kind: "mc", id: "cs-q-is-4", concept: "internet-structure", q: "기존 전화선을 이용해 인터넷에 접속하는 기술은?", options: ["DSL", "광가입자망", "Wi-Fi", "Bluetooth"], answer: 0, explain: "== 정답: DSL\n케이블 인터넷은 케이블 TV망." },
  { kind: "mc", id: "cs-q-is-5", concept: "internet-structure", q: "데이터가 이동하는 일반적인 순서는?", options: ["ISP → 사용자 측 네트워크 → 접속망 → 서버", "사용자 측 네트워크 → 접속 네트워크 → ISP → 백본·다른 ISP → 목적지 네트워크", "백본 → LAN → ISP → 서버", "서버 → 접속망 → LAN → ISP"], answer: 1, explain: "== 정답: 사용자 측 네트워크 → 접속 네트워크 → ISP → 백본·다른 ISP…" },

  // packet-switching
  { kind: "mc", id: "cs-q-ps-1", concept: "packet-switching", q: "패킷이 몰려 장비의 대기 공간(버퍼)이 꽉 차면?", options: ["패킷이 버려질 수 있다", "링크 속도가 자동으로 두 배가 된다", "패킷이 합쳐진다", "모든 패킷이 즉시 전송된다"], answer: 0, explain: "== 정답: 버려질 수 있다 (손실)" },
  { kind: "mc", id: "cs-q-ps-2", concept: "packet-switching", q: "패킷 도착 간격이 들쭉날쭉한 현상으로 음성·실시간 영상에 특히 영향을 주는 것은?", options: ["대역폭", "지연 변동", "패킷 손실", "TTL"], answer: 1, explain: "== 정답: 지연 변동 (jitter)" },
  { kind: "ox", id: "cs-q-ps-3", concept: "packet-switching", q: "경로 중간 구간 하나만 혼잡해도 전체 통신이 느려질 수 있다.", answer: true, explain: "== 정답: O\n그래서 전체 경로가 중요하다." },
  { kind: "mc", id: "cs-q-ps-4", concept: "packet-switching", q: "온라인 게임·화상회의에 가장 크게 영향을 주는 성능 요소는?", options: ["대역폭", "지연 시간", "도메인 이름", "MAC 주소"], answer: 1, explain: "== 정답: 지연 시간\n대용량 다운로드는 대역폭." },

  // ip-address
  { kind: "short", id: "cs-q-ia-1", concept: "ip-address", q: "IPv4 주소는 몇 비트인가?", answers: ["32", "32비트"], hint: "숫자만", explain: "== 정답: 32비트 (8비트 × 4옥텟)" },
  { kind: "mc", id: "cs-q-ia-2", concept: "ip-address", q: "192.168.1.20/24에서 /24의 의미는?", options: ["포트 번호가 24", "앞 24비트가 네트워크 부분이고 나머지 8비트가 호스트 부분", "24개의 장치", "TTL이 24"], answer: 1, explain: "== 정답: 앞 24비트가 네트워크 부분이고 나머지 8비트가 호스트 부분 (접두사 길이)" },
  { kind: "mc", id: "cs-q-ia-3", concept: "ip-address", q: "IPv4 한 옥텟이 가질 수 있는 10진수 범위는?", options: ["0~99", "0~255", "1~256", "0~1023"], answer: 1, explain: "== 정답: 0~255 (8비트)" },
  { kind: "mc", id: "cs-q-ia-4", concept: "ip-address", q: "'목적지 장치 안에서 어느 프로그램과 통신할지'를 식별하는 것은?", options: ["도메인 이름", "IP 주소", "포트 번호", "MAC 주소"], answer: 2, explain: "== 정답: 포트 번호" },
  { kind: "ox", id: "cs-q-ia-5", concept: "ip-address", q: "IP 주소는 장비에 고정된 물리적 주소라서 네트워크 설정이 바뀌어도 변하지 않는다.", answer: false, explain: "== 정답: X\n네트워크 설정에 따라 쓰는 **논리적** 주소라 바뀔 수 있다." },

  // subnet-mask
  { kind: "mc", id: "cs-q-sb-1", concept: "subnet-mask", q: "접두사 길이 /24에 해당하는 서브넷 마스크는?", options: ["255.0.0.0", "255.255.0.0", "255.255.255.0", "255.255.255.255"], answer: 2, explain: "== 정답: 255.255.255.0" },
  { kind: "short", id: "cs-q-sb-2", concept: "subnet-mask", q: "/25에 해당하는 서브넷 마스크는? (점 표기)", answers: ["255.255.255.128"], explain: "== 정답: 255.255.255.128\n마지막 옥텟 10000000 = 128" },
  { kind: "mc", id: "cs-q-sb-3", concept: "subnet-mask", q: "A = 192.168.1.20, B = 192.168.2.30 이 모두 /16일 때 판단은?", options: ["같은 네트워크 (192.168.0.0)", "다른 네트워크", "판단 불가", "B가 A의 게이트웨이"], answer: 0, explain: "== 정답: 같은 네트워크\n/24라면 192.168.1.0과 192.168.2.0으로 다른 네트워크." },
  { kind: "mc", id: "cs-q-sb-4", concept: "subnet-mask", q: "A = 192.168.1.20, B = 192.168.2.30 이 모두 /24일 때 두 컴퓨터가 통신하려면?", options: ["라우터 없이 같은 LAN에서 전달", "기본 게이트웨이(라우터)를 거쳐 전달", "통신할 수 없다", "DNS를 거쳐 전달"], answer: 1, explain: "== 정답: 게이트웨이\n네트워크 주소가 192.168.1.0 vs 192.168.2.0으로 다르다." },
  { kind: "ox", id: "cs-q-sb-5", concept: "subnet-mask", q: "IP 주소만 보면 두 장치가 같은 네트워크인지 항상 판단할 수 있다.", answer: false, explain: "== 정답: X\n접두사 길이나 서브넷 마스크 정보가 함께 필요하다." },

  // private-ip-nat
  { kind: "mc", id: "cs-q-pn-1", concept: "private-ip-nat", q: "NAT의 역할은?", options: ["도메인 이름을 IP로 변환", "외부로 보낼 때 출발지 사설 IP를 공인 IP로 변환하고 응답을 내부로 전달", "MAC을 IP로 변환", "IPv4를 IPv6로 변환"], answer: 1, explain: "== 정답: 외부로 보낼 때 출발지 사설 IP를 공인 IP로 변환하고 응답을 내부…" },
  { kind: "ox", id: "cs-q-pn-2", concept: "private-ip-nat", q: "사설 IPv4 주소는 서로 다른 내부 네트워크에서 같은 주소를 다시 사용할 수 있다.", answer: true, explain: "== 정답: O" },
  { kind: "ox", id: "cs-q-pn-3", concept: "private-ip-nat", q: "공인 IP 주소를 가진 장치는 외부에서 반드시 접속할 수 있다.", answer: false, explain: "== 정답: X" },

  // ipv6
  { kind: "short", id: "cs-q-v6-1", concept: "ipv6", q: "IPv6 주소는 몇 비트인가?", answers: ["128", "128비트"], hint: "숫자만", explain: "== 정답: 128비트\n16비트씩 8개 그룹, 16진수, 콜론 구분." },
  { kind: "mc", id: "cs-q-v6-2", concept: "ipv6", q: "2001:0db8:0000:0000:0000:0000:0000:0010 을 줄여 쓴 것으로 옳은 것은?", options: ["2001:db8::10", "2001:db8:0:10", "2001::db8::10", "2001.db8..10"], answer: 0, explain: "== 정답: 2001:db8::10\n앞의 0 생략 + 연속 0 그룹을 ::로 한 번." },
  { kind: "ox", id: "cs-q-v6-3", concept: "ipv6", q: "IPv6 주소에서 ::는 여러 번 사용할 수 있다.", answer: false, explain: "== 정답: X\n한 주소에서 한 번만 — 여러 번 쓰면 몇 그룹이 생략됐는지 알 수 없다." },
  { kind: "mc", id: "cs-q-v6-4", concept: "ipv6", q: "IPv4와 IPv6를 모두 지원하는 환경을 무엇이라 하는가?", options: ["듀얼 스택", "NAT", "애니캐스트", "CDN"], answer: 0, explain: "== 정답: 듀얼 스택 (dual stack)" },

  // domain-dns
  { kind: "mc", id: "cs-q-dn-1", concept: "domain-dns", q: "도메인 이름에 대응하는 IPv6 주소를 담은 DNS 레코드는?", options: ["A", "AAAA", "MX", "CNAME"], answer: 1, explain: "== 정답: AAAA\nA = IPv4, MX = 메일 서버." },
  { kind: "mc", id: "cs-q-dn-2", concept: "domain-dns", q: "DNS 조회에서 '.com, .kr 같은 최상위 도메인 DNS 서버의 위치를 안내'하는 서버는?", options: ["재귀 DNS 리졸버", "루트 DNS 서버", "권한 DNS 서버", "웹 서버"], answer: 1, explain: "== 정답: 루트 DNS 서버" },
  { kind: "mc", id: "cs-q-dn-3", concept: "domain-dns", q: "캐시가 없을 때 DNS 조회 순서로 옳은 것은?", options: ["리졸버 → TLD → 루트 → 권한", "리졸버 → 루트 → TLD → 권한", "권한 → TLD → 루트 → 리졸버", "루트 → 리졸버 → 권한 → TLD"], answer: 1, explain: "== 정답: 리졸버 → 루트 → TLD → 권한" },
  { kind: "mc", id: "cs-q-dn-4", concept: "domain-dns", q: "www.example.com 에서 최상위 도메인(TLD)은?", options: ["www", "example", "com", "example.com"], answer: 2, explain: "== 정답: com\nexample.com = 등록 도메인, www = 그 아래 이름." },
  { kind: "ox", id: "cs-q-dn-5", concept: "domain-dns", q: "DNS는 웹페이지 자체를 전달하는 시스템이다.", answer: false, explain: "== 정답: X\n도메인 이름과 관련된 정보(IP 등)를 조회하는 시스템이다." },
  { kind: "ox", id: "cs-q-dn-6", concept: "domain-dns", q: "하나의 도메인 이름이 여러 IP 주소를 가리킬 수 있고, 이용자 위치에 따라 조회 결과가 달라질 수 있다.", answer: true, explain: "== 정답: O\n요청 분산, 장애 우회, 가까운 서버 선택 등." },
  { kind: "mc", id: "cs-q-dn-7", concept: "domain-dns", q: "메일을 받을 서버 정보를 담은 DNS 레코드는?", options: ["A", "AAAA", "MX", "TXT"], answer: 2, explain: "== 정답: MX" },

  // cdn-streaming
  { kind: "mc", id: "cs-q-cd2-1", concept: "cdn-streaming", q: "CDN에 대한 설명으로 틀린 것은?", options: ["여러 위치의 서버로 콘텐츠를 전달한다", "원본 서버의 부담을 줄인다", "반드시 지리적으로 가장 가까운 서버를 선택한다", "해외 서비스 영상도 국내 CDN 서버에서 받을 수 있다"], answer: 2, explain: "== 정답: 반드시 지리적으로 가장 가까운 서버를 선택한다\n경로·부하·정책을 고려하므로 가장 가까운 서버가 아닐 수 있다." },
  { kind: "mc", id: "cs-q-cd2-2", concept: "cdn-streaming", q: "적응형 스트리밍에서 전송이 느려지면?", options: ["재생을 멈추고 전체를 다운로드한다", "다음 영상 구간의 화질을 낮춰 끊김을 줄인다", "CDN을 끈다", "TCP를 UDP로 바꾼다"], answer: 1, explain: "== 정답: 다음 구간 화질을 낮춘다\n여러 화질 버전을 미리 준비해 둔다." },
  { kind: "ox", id: "cs-q-cd2-3", concept: "cdn-streaming", q: "스트리밍은 콘텐츠 전체 다운로드가 끝나야 재생을 시작한다.", answer: false, explain: "== 정답: X\n받으면서 재생 — 수신과 재생을 동시에." },
  { kind: "mc", id: "cs-q-cd2-4", concept: "cdn-streaming", q: "스포츠 실시간 방송처럼 그때 생성되는 콘텐츠의 스트리밍은?", options: ["주문형 스트리밍", "라이브 스트리밍", "적응형 다운로드", "P2P"], answer: 1, explain: "== 정답: 라이브 스트리밍\n송출 지연이 중요하다." },

  // cast-types
  { kind: "mc", id: "cs-q-ct-1", concept: "cast-types", q: "같은 주소의 여러 서버 중 네트워크 경로에 따라 선택된 하나로 전달되며 DNS에 쓰이는 방식은?", options: ["유니캐스트", "브로드캐스트", "멀티캐스트", "애니캐스트"], answer: 3, explain: "== 정답: 애니캐스트" },
  { kind: "mc", id: "cs-q-ct-2", concept: "cast-types", q: "그룹에 가입한 수신 장치들에게만 전달하며 일부 IPTV에 쓰이는 방식은?", options: ["유니캐스트", "브로드캐스트", "멀티캐스트", "애니캐스트"], answer: 2, explain: "== 정답: 멀티캐스트" },
  { kind: "mc", id: "cs-q-ct-3", concept: "cast-types", q: "개별 웹 요청은 어떤 전달 방식인가?", options: ["유니캐스트", "브로드캐스트", "멀티캐스트", "애니캐스트"], answer: 0, explain: "== 정답: 유니캐스트" },

  // realtime-vs-video
  { kind: "mc", id: "cs-q-rv-1", concept: "realtime-vs-video", q: "화상회의에서 버퍼를 너무 많이 쓰면 생기는 문제는?", options: ["화질이 좋아진다", "대화 지연", "대역폭 증가", "패킷 손실 감소"], answer: 1, explain: "== 정답: 대화 지연\n저장된 동영상은 버퍼로 끊김을 줄이지만 실시간 대화는 지연이 문제." },
  { kind: "ox", id: "cs-q-rv-2", concept: "realtime-vs-video", q: "저장된 동영상 시청에서는 충분한 전송률과 버퍼가 중요하다.", answer: true, explain: "== 정답: O" },

  // app-protocols
  { kind: "mc", id: "cs-q-ap-1", concept: "app-protocols", q: "메일을 보낼 때 쓰는 프로토콜은?", options: ["SMTP", "IMAP", "POP3", "SSH"], answer: 0, explain: "== 정답: SMTP\nIMAP·POP3는 조회·수신." },
  { kind: "mc", id: "cs-q-ap-2", concept: "app-protocols", q: "서버에 저장된 메일을 여러 기기에서 조회하고 읽음·폴더 상태를 서버와 동기화하는 프로토콜은?", options: ["SMTP", "IMAP", "POP3", "FTP"], answer: 1, explain: "== 정답: IMAP" },
  { kind: "mc", id: "cs-q-ap-3", concept: "app-protocols", q: "통신 내용을 암호화하지 않아 인터넷 원격 접속에 부적절한 것은?", options: ["SSH", "Telnet", "SFTP", "HTTPS"], answer: 1, explain: "== 정답: Telnet" },
  { kind: "mc", id: "cs-q-ap-4", concept: "app-protocols", q: "SSH 위에서 동작하는 안전한 파일 전송 프로토콜은?", options: ["FTP", "SFTP", "SMTP", "Telnet"], answer: 1, explain: "== 정답: SFTP\n기본 FTP는 암호화 없음." },
  { kind: "mc", id: "cs-q-ap-5", concept: "app-protocols", q: "TLS가 하는 일이 아닌 것은?", options: ["데이터 암호화", "통신 상대가 진짜인지 확인", "데이터가 중간에 바뀌지 않았는지 검증", "도메인 이름을 IP로 변환"], answer: 3, explain: "== 정답: 도메인 → IP 변환은 DNS" },

  // web-hypertext
  { kind: "mc", id: "cs-q-wh-1", concept: "web-hypertext", q: "1989년 CERN 연구자들의 정보 공유 방법으로 웹을 제안한 사람은?", options: ["팀 버너스리", "빌 게이츠", "리누스 토르발스", "앨런 튜링"], answer: 0, explain: "== 정답: 팀 버너스리" },
  { kind: "mc", id: "cs-q-wh-2", concept: "web-hypertext", q: "웹 표준을 위해 1994년에 설립된 기구는?", options: ["IETF", "W3C", "ICANN", "CERN"], answer: 1, explain: "== 정답: W3C" },
  { kind: "mc", id: "cs-q-wh-3", concept: "web-hypertext", q: "'서로 연결된 여러 페이지와 관련 자료의 모음'은?", options: ["웹 페이지", "웹 사이트", "하이퍼링크", "URL"], answer: 1, explain: "== 정답: 웹 사이트\n웹 페이지 = 하나의 웹 문서." },

  // web-client-server
  { kind: "mc", id: "cs-q-wc-1", concept: "web-client-server", q: "로그인·검색·수강 신청 같은 기능을 처리하고 DB를 조회·저장하는 것은?", options: ["웹 브라우저", "서버 응용 프로그램", "DNS", "CSS"], answer: 1, explain: "== 정답: 서버 응용 프로그램\n웹 서버는 요청과 자원 전달 담당." },
  { kind: "ox", id: "cs-q-wc-2", concept: "web-client-server", q: "클라이언트와 서버는 장치의 종류가 아니라 통신에서 맡는 역할이다.", answer: true, explain: "== 정답: O" },

  // url
  { kind: "mc", id: "cs-q-ur-1", concept: "url", q: "https://example.com/courses?id=3#schedule 에서 '?id=3'은?", options: ["스킴", "경로", "쿼리", "프래그먼트"], answer: 2, explain: "== 정답: 쿼리 — 서버에 전달하는 추가 정보" },
  { kind: "mc", id: "cs-q-ur-2", concept: "url", q: "같은 URL에서 일반적으로 서버에 전송되지 않는 부분은?", options: ["https", "example.com", "/courses?id=3", "#schedule"], answer: 3, explain: "== 정답: #schedule (프래그먼트)\n브라우저가 받은 문서에서 위치를 찾는 데 쓴다." },
  { kind: "mc", id: "cs-q-ur-3", concept: "url", q: "URL에서 'https'는 무엇을 나타내는가?", options: ["자원에 접근하는 방식(스킴)", "호스트 이름", "포트 번호", "파일 이름"], answer: 0, explain: "== 정답: 스킴" },
  { kind: "ox", id: "cs-q-ur-4", concept: "url", q: "URL의 경로 /courses는 서버의 실제 파일 경로와 다를 수 있다.", answer: true, explain: "== 정답: O" },

  // http
  { kind: "mc", id: "cs-q-ht-1", concept: "http", q: "권한이 없는 게시물에 접근했을 때의 HTTP 상태 코드는?", options: ["200", "301", "403", "500"], answer: 2, explain: "== 정답: 403\n없는 페이지 404, 서버 오류 500." },
  { kind: "mc", id: "cs-q-ht-2", concept: "http", q: "5xx 상태 코드가 나타내는 것은?", options: ["성공", "다른 위치 안내", "클라이언트 요청 문제", "서버 처리 문제"], answer: 3, explain: "== 정답: 서버 처리 문제" },
  { kind: "mc", id: "cs-q-ht-3", concept: "http", q: "데이터를 서버에 제출할 때 주로 쓰는 HTTP 메서드는?", options: ["GET", "POST", "HEAD", "TRACE"], answer: 1, explain: "== 정답: POST\nGET = 조회." },
  { kind: "short", id: "cs-q-ht-4", concept: "http", q: "주소를 잘못 입력해 요청한 페이지가 없을 때의 상태 코드는?", answers: ["404"], hint: "숫자만", explain: "== 정답: 404" },
  { kind: "mc", id: "cs-q-ht-5", concept: "http", q: "HTTP 응답 헤더 Content-Type: text/html 의 의미는?", options: ["요청 메서드", "응답 데이터가 HTML 문서임", "서버의 IP", "쿠키 값"], answer: 1, explain: "== 정답: 응답 데이터의 형식이 HTML" },

  // https-tls
  { kind: "mc", id: "cs-q-hs-1", concept: "https-tls", q: "HTTPS가 보호하는 것이 아닌 것은?", options: ["기밀성", "무결성", "서버 인증", "사이트 내용의 진실성"], answer: 3, explain: "== 정답: 사이트 내용의 진실성\n피싱·사기 사이트도 HTTPS를 쓸 수 있다." },
  { kind: "ox", id: "cs-q-hs-2", concept: "https-tls", q: "주소창이 https://로 시작하면 그 사이트는 안전하고 믿을 수 있다.", answer: false, explain: "== 정답: X\n통신 구간만 보호할 뿐 사이트 자체의 안전성은 보장하지 않는다." },
  { kind: "mc", id: "cs-q-hs-3", concept: "https-tls", q: "HTTPS에서 접속한 서버의 신원을 확인하는 수단은?", options: ["쿠키", "인증서", "포트 번호", "DNS 캐시"], answer: 1, explain: "== 정답: 인증서" },

  // web-access-flow
  { kind: "mc", id: "cs-q-wa-1", concept: "web-access-flow", q: "브라우저가 처음 웹 페이지를 열 때 가장 먼저 하는 것은?", options: ["HTTP 응답 수신", "DNS 조회", "렌더링", "CSS 요청"], answer: 1, explain: "== 정답: DNS 조회 (URL 입력 다음)\n→ 서버 연결 → TLS → HTTP 요청·응답 → HTML 분석 → 추가 자원 → 렌더링." },
  { kind: "ox", id: "cs-q-wa-2", concept: "web-access-flow", q: "HTTPS인 경우 HTTP 요청을 보내기 전에 TLS 설정을 한다.", answer: true, explain: "== 정답: O" },
  { kind: "ox", id: "cs-q-wa-3", concept: "web-access-flow", q: "브라우저는 HTML을 읽은 뒤 거기서 참조하는 CSS·JavaScript·이미지를 추가로 요청한다.", answer: true, explain: "== 정답: O" },

  // html-css-js
  { kind: "mc", id: "cs-q-hc-1", concept: "html-css-js", q: "웹 문서의 구조와 의미를 표현하는 마크업 언어는?", options: ["HTML", "CSS", "JavaScript", "JSON"], answer: 0, explain: "== 정답: HTML" },
  { kind: "mc", id: "cs-q-hc-2", concept: "html-css-js", q: "HTML 요소의 색·글꼴·여백 등 시각적 표현을 지정하는 것은?", options: ["HTML", "CSS", "HTTP", "DOM"], answer: 1, explain: "== 정답: CSS — 내용과 디자인을 분리" },
  { kind: "mc", id: "cs-q-hc-3", concept: "html-css-js", q: "하이퍼링크를 만드는 HTML 태그는?", options: ["<p>", "<a>", "<img>", "<h1>"], answer: 1, explain: "== 정답: <a href=\"주소\">" },
  { kind: "ox", id: "cs-q-hc-4", concept: "html-css-js", q: "JavaScript와 Java는 같은 언어의 서로 다른 버전이다.", answer: false, explain: "== 정답: X\n이름만 비슷한 별개의 언어다." },
  { kind: "mc", id: "cs-q-hc-5", concept: "html-css-js", q: "CSS 규칙 h1 { color: #800020; } 에서 'color'는?", options: ["선택자(대상)", "속성", "값", "태그"], answer: 1, explain: "== 정답: 속성\nh1 = 대상, #800020 = 값." },
  { kind: "mc", id: "cs-q-hc-6", concept: "html-css-js", q: "HTML 문서에서 문자 인코딩을 지정하는 것은?", options: ["lang=\"ko\"", "charset=\"utf-8\"", "<title>", "viewport"], answer: 1, explain: "== 정답: charset=\"utf-8\"\nlang = 기본 언어, viewport = 모바일 표시 기준." },

  // rendering-dom
  { kind: "mc", id: "cs-q-rd-1", concept: "rendering-dom", q: "브라우저 렌더링 순서로 옳은 것은?", options: ["화면 그리기 → CSS 적용 → HTML 해석 → 배치", "HTML 해석·DOM 생성 → CSS 적용 → 배치 계산 → 화면 그리기", "CSS 적용 → HTML 해석 → 화면 그리기 → 배치", "배치 → HTML 해석 → 화면 그리기 → CSS"], answer: 1, explain: "== 정답: HTML 해석·DOM 생성 → CSS 적용 → 배치 계산 → 화면 그리기" },
  { kind: "mc", id: "cs-q-rd-2", concept: "rendering-dom", q: "DOM에 대한 설명으로 옳은 것은?", options: ["서버의 데이터베이스", "HTML 문서를 객체 형태로 표현한 구조로, JavaScript가 이를 통해 내용·스타일을 바꾼다", "CSS 파일의 다른 이름", "네트워크 프로토콜"], answer: 1, explain: "== 정답: HTML 문서를 객체 형태로 표현한 구조로, JavaScript가 이…" },
  { kind: "ox", id: "cs-q-rd-3", concept: "rendering-dom", q: "DOM이 변경되면 브라우저는 필요한 부분을 다시 처리해 화면에 반영한다.", answer: true, explain: "== 정답: O" },

  // web-app-api
  { kind: "mc", id: "cs-q-wp-1", concept: "web-app-api", q: "'API는 기능 이용 규칙, HTTP는 ___, JSON은 데이터 표현 형식'에서 빈칸은?", options: ["화면 표시 규칙", "통신 규칙", "보안 규칙", "저장 규칙"], answer: 1, explain: "== 정답: 통신 규칙" },
  { kind: "mc", id: "cs-q-wp-2", concept: "web-app-api", q: "웹 애플리케이션의 예가 아닌 것은?", options: ["수강 신청", "이메일", "온라인 문서 편집", "학교 공지 하나를 읽는 페이지"], answer: 3, explain: "== 정답: 공지 페이지 — 정보 열람 중심의 웹 페이지" },
  { kind: "ox", id: "cs-q-wp-3", concept: "web-app-api", q: "웹 API를 쓰면 대학 홈페이지와 스마트폰 앱이 같은 서버 기능을 이용할 수 있다.", answer: true, explain: "== 정답: O" },
  { kind: "mc", id: "cs-q-wp-4", concept: "web-app-api", q: "수강 신청을 처리할 때 서버가 확인해야 할 것이 아닌 것은?", options: ["로그인한 학생인지", "이미 같은 과목을 신청했는지", "남은 수강 인원", "브라우저 창의 크기"], answer: 3, explain: "== 정답: 브라우저 창 크기\n신청 가능 기간도 확인한다." },

  // html-json
  { kind: "mc", id: "cs-q-hj-1", concept: "html-json", q: "JSON의 표현 방법은?", options: ["태그로 문서 구성", "이름과 값의 쌍", "이진 코드", "SQL 문"], answer: 1, explain: "== 정답: 이름과 값의 쌍\n프로그램 사이 데이터 교환에 쓴다." },
  { kind: "ox", id: "cs-q-hj-2", concept: "html-json", q: "HTML과 JSON은 모두 HTTP 응답으로 전달될 수 있다.", answer: true, explain: "== 정답: O" },

  // cookie-session
  { kind: "mc", id: "cs-q-cs-1", concept: "cookie-session", q: "쿠키와 세션이 일반적으로 저장·관리되는 곳은?", options: ["쿠키 = 서버, 세션 = 브라우저", "쿠키 = 브라우저, 세션 = 서버", "둘 다 브라우저", "둘 다 DNS"], answer: 1, explain: "== 정답: 쿠키 = 브라우저, 세션 = 서버\n세션 식별자로 둘을 연결한다." },
  { kind: "ox", id: "cs-q-cs-2", concept: "cookie-session", q: "HTTP는 요청 사이의 로그인 상태를 스스로 기억한다.", answer: false, explain: "== 정답: X\n기억하지 않아서 쿠키와 세션을 쓴다." },

  // web-cache-security
  { kind: "mc", id: "cs-q-wk-1", concept: "web-cache-security", q: "웹 캐시의 효과가 아닌 것은?", options: ["불필요한 다운로드 감소", "네트워크 전송량 감소", "웹페이지 표시 속도 향상", "항상 최신 내용 보장"], answer: 3, explain: "== 정답: 항상 최신 보장 X\n오래된 자료가 보일 수 있다." },
  { kind: "mc", id: "cs-q-wk-2", concept: "web-cache-security", q: "다른 학생의 신청 정보에 접근하려는 요청을 막는 방법은?", options: ["이미지 압축", "서버에서 접근 권한 확인", "CDN 사용", "캐시 삭제"], answer: 1, explain: "== 정답: 서버에서 접근 권한 확인" },

  // layering
  { kind: "mc", id: "cs-q-ly-1", concept: "layering", q: "계층화의 장점으로 옳은 것은?", options: ["모든 기능을 한 계층에 모은다", "하위 연결 방식이 바뀌어도 같은 상위 서비스를 쓸 수 있다", "통신 속도가 항상 빨라진다", "보안이 자동으로 보장된다"], answer: 1, explain: "== 정답: 하위 연결 방식이 바뀌어도 같은 상위 서비스를 쓸 수 있다\n또 역할 구분으로 설계·문제 분석이 쉬워진다." },
  { kind: "ox", id: "cs-q-ly-2", concept: "layering", q: "노트북의 연결을 Wi-Fi에서 유선 이더넷으로 바꾸면 이메일·웹 서비스를 다시 설정해야 한다.", answer: false, explain: "== 정답: X\n하위(링크) 방식이 바뀌어도 상위 서비스는 그대로 쓸 수 있다 — 계층화 덕분." },

  // tcpip-4layers
  { kind: "mc", id: "cs-q-tl-1", concept: "tcpip-4layers", q: "TCP/IP 4계층 중 IP 주소로 경로를 선택하고 패킷을 전달하는 계층은?", options: ["응용 계층", "전송 계층", "네트워크(인터넷) 계층", "링크 계층"], answer: 2, explain: "== 정답: 네트워크 계층" },
  { kind: "mc", id: "cs-q-tl-2", concept: "tcpip-4layers", q: "UDP가 사용하는 데이터 단위는?", options: ["세그먼트", "데이터그램", "프레임", "메시지"], answer: 1, explain: "== 정답: 데이터그램\nTCP = 세그먼트, IP = 패킷, 링크 = 프레임." },
  { kind: "mc", id: "cs-q-tl-3", concept: "tcpip-4layers", q: "링크 계층의 대표 기술은?", options: ["HTTP, DNS", "TCP, UDP", "IP", "이더넷, Wi-Fi"], answer: 3, explain: "== 정답: 이더넷, Wi-Fi" },
  { kind: "mc", id: "cs-q-tl-4", concept: "tcpip-4layers", q: "송신 측에서 데이터가 계층을 지나는 순서(캡슐화)는?", options: ["링크 → 네트워크 → 전송 → 응용", "응용 → 전송 → 네트워크 → 링크", "전송 → 응용 → 링크 → 네트워크", "네트워크 → 링크 → 응용 → 전송"], answer: 1, explain: "== 정답: 응용 → 전송 → 네트워크 → 링크\n수신은 반대(역캡슐화)." },
  { kind: "ox", id: "cs-q-tl-5", concept: "tcpip-4layers", q: "TCP/IP 4계층의 링크 계층은 전기·빛·무선 신호를 이용한 물리적 전송 기능도 포함한다.", answer: true, explain: "== 정답: O" },

  // application-layer
  { kind: "mc", id: "cs-q-al-1", concept: "application-layer", q: "응용 계층의 대표 프로토콜이 아닌 것은?", options: ["HTTP", "DNS", "SMTP", "UDP"], answer: 3, explain: "== 정답: UDP (전송 계층)" },
  { kind: "mc", id: "cs-q-al-2", concept: "application-layer", q: "응용 계층이 전송 계층에 데이터를 넘길 때 쓰는 것은?", options: ["소켓", "MAC 주소", "TTL", "FCS"], answer: 0, explain: "== 정답: 소켓" },

  // tcp-udp
  { kind: "mc", id: "cs-q-tu-1", concept: "tcp-udp", q: "메시지 경계를 유지하는 전송 프로토콜은?", options: ["TCP", "UDP", "둘 다", "둘 다 아님"], answer: 1, explain: "== 정답: UDP\nTCP는 경계 없는 연속 바이트 스트림." },
  { kind: "mc", id: "cs-q-tu-2", concept: "tcp-udp", q: "TCP에 대한 설명으로 틀린 것은?", options: ["연결 설정이 필요하다", "데이터 순서를 보장한다", "손실 시 재전송한다", "독립적인 데이터그램 단위로 전달한다"], answer: 3, explain: "== 정답: 독립적인 데이터그램 단위로 전달한다 — UDP의 특징" },
  { kind: "mc", id: "cs-q-tu-3", concept: "tcp-udp", q: "UDP가 주로 쓰이는 서비스는?", options: ["파일 전송", "일부 실시간 음성·영상, 게임", "이메일 본문 전송", "웹 페이지 다운로드"], answer: 1, explain: "== 정답: 실시간 음성·영상, 게임" },
  { kind: "ox", id: "cs-q-tu-4", concept: "tcp-udp", q: "UDP를 사용해도 QUIC 같은 상위 프로토콜에서 신뢰성 기능을 구현할 수 있다.", answer: true, explain: "== 정답: O" },
  { kind: "mc", id: "cs-q-tu-5", concept: "tcp-udp", q: "전송 계층이 통신할 응용 서비스를 구분하는 기준은?", options: ["IP 주소", "MAC 주소", "포트 번호", "도메인 이름"], answer: 2, explain: "== 정답: 포트 번호" },

  // tcp-handshake
  { kind: "mc", id: "cs-q-th-1", concept: "tcp-handshake", q: "TCP 3-way handshake의 두 번째 메시지는?", options: ["SYN", "SYN+ACK", "ACK", "FIN"], answer: 1, explain: "== 정답: SYN+ACK\n① SYN → ② SYN+ACK → ③ ACK" },
  { kind: "mc", id: "cs-q-th-2", concept: "tcp-handshake", q: "TCP의 확인 응답(ACK)이 알려 주는 것은?", options: ["이미 받은 마지막 바이트 번호", "다음에 받기를 기대하는 바이트 번호", "보낸 패킷의 개수", "TTL 값"], answer: 1, explain: "== 정답: 다음에 받기를 기대하는 바이트 번호" },
  { kind: "ox", id: "cs-q-th-3", concept: "tcp-handshake", q: "TCP의 연결 설정은 물리적인 선을 연결하는 것이다.", answer: false, explain: "== 정답: X\n논리적 연결 — 통신 상태를 마련하는 것." },
  { kind: "ox", id: "cs-q-th-4", concept: "tcp-handshake", q: "TCP는 손실 복구와 순서 관리를 하므로 통신 성공을 무조건 보장한다.", answer: false, explain: "== 정답: X\n무조건 보장하지는 않는다." },

  // ip-best-effort
  { kind: "mc", id: "cs-q-ib-1", concept: "ip-best-effort", q: "IP 프로토콜의 특징으로 옳은 것은?", options: ["연결 설정 후 신뢰성 있는 전달", "비연결형·최선 노력 — 도착·순서·재전송을 보장하지 않음", "메시지 경계를 보존하는 데이터그램", "MAC 주소로 전달"], answer: 1, explain: "== 정답: 비연결형·최선 노력 — 도착·순서·재전송을 보장하지 않음" },
  { kind: "mc", id: "cs-q-ib-2", concept: "ip-best-effort", q: "목적지 IP와 경로 정보를 보고 패킷을 내보낼 출력 인터페이스를 고르는 것은?", options: ["라우팅", "포워딩", "캡슐화", "ARP"], answer: 1, explain: "== 정답: 포워딩\n라우팅 = 경로 정보 결정·관리." },
  { kind: "mc", id: "cs-q-ib-3", concept: "ip-best-effort", q: "TTL의 목적과 동작으로 옳은 것은?", options: ["전송 속도 측정, 1초마다 감소", "패킷의 무한 순환 방지, 라우터를 지날 때마다 1 감소하고 0이면 폐기", "암호화 키, 매번 증가", "포트 번호 관리"], answer: 1, explain: "== 정답: 패킷의 무한 순환 방지, 라우터를 지날 때마다 1 감소하고 0이면 폐기" },
  { kind: "ox", id: "cs-q-ib-4", concept: "ip-best-effort", q: "중간 라우터는 일반적으로 패킷을 전송 계층까지 올려 처리한 뒤 다음 경로로 보낸다.", answer: false, explain: "== 정답: X\n전송 계층으로 올리지 않고 네트워크 계층에서 포워딩한다." },
  { kind: "short", id: "cs-q-ib-5", concept: "ip-best-effort", q: "TTL이 5인 IPv4 패킷이 라우터 3개를 지난 뒤의 TTL 값은?", answers: ["2"], hint: "숫자만", explain: "== 정답: 2\n라우터마다 1씩 감소: 5 − 3 = 2" },

  // link-layer-arp
  { kind: "mc", id: "cs-q-lk-1", concept: "link-layer-arp", q: "IPv4 주소에 대응하는 MAC 주소를 알아내는 프로토콜은?", options: ["DNS", "ARP", "NAT", "TLS"], answer: 1, explain: "== 정답: ARP" },
  { kind: "mc", id: "cs-q-lk-2", concept: "link-layer-arp", q: "내 컴퓨터 → 라우터 A → 라우터 B → 웹 서버. 첫 이더넷 링크 프레임의 목적지 MAC 주소는?", options: ["웹 서버의 MAC", "라우터 A 인터페이스의 MAC", "라우터 B의 MAC", "브로드캐스트 MAC"], answer: 1, explain: "== 정답: 라우터 A\n그 안 IP 패킷의 목적지 IP는 웹 서버." },
  { kind: "mc", id: "cs-q-lk-3", concept: "link-layer-arp", q: "데이터가 여러 링크를 지날 때 구간마다 바뀌는 것과 유지되는 것은?", options: ["IP는 바뀌고 MAC은 유지", "MAC은 바뀌고 최종 목적지 IP는 유지", "둘 다 유지", "둘 다 바뀜"], answer: 1, explain: "== 정답: MAC은 링크마다 변경, IP는 유지 (TTL은 라우터마다 1 감소)" },
  { kind: "mc", id: "cs-q-lk-4", concept: "link-layer-arp", q: "링크 계층 프레임에 포함되어 오류 여부를 검사하는 정보는?", options: ["TTL", "FCS", "포트 번호", "SYN"], answer: 1, explain: "== 정답: FCS (오류 검출 정보)" },
  { kind: "short", id: "cs-q-lk-5", concept: "link-layer-arp", q: "HTTPS 요청의 TCP 세그먼트에 들어가는 목적지 포트 번호는?", answers: ["443"], hint: "숫자만", explain: "== 정답: 443" },
];
