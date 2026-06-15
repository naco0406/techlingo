# AWS 인프라 온보딩 — 개념 사전

> 백엔드·인프라 온보딩에 필요한 개념들을 **CS 기초**와 **AWS 서비스**로 구분해 정리한 레퍼런스 문서입니다.

---

## 목차

### CS 기초 개념

1. [TCP/IP](#tcp-ip)
2. [HTTP / HTTPS](#http-https)
3. [TLS 오프로딩](#tls-오프로딩)
4. [DNS](#dns)
5. [OSI 7계층](#osi-7계층)
6. [포트](#포트)
7. [공개키 / 개인키 암호화](#공개키-개인키-암호화)
8. [CIDR](#cidr)
9. [NAT (Network Address Translation)](#nat-network-address-translation)
10. [프로세스 vs 스레드](#프로세스-vs-스레드)
11. [로드밸런싱 알고리즘](#로드밸런싱-알고리즘)
12. [캐시 (Cache)](#캐시-cache)
13. [컨테이너 & 가상화](#컨테이너-가상화)
14. [CDN 원리](#cdn-원리)

### AWS 서비스 & 개념

1. [Route53](#route53)
2. [ACM](#acm)
3. [VPC](#vpc)
4. [IAM](#iam)
5. [ALB / ELB](#alb-elb)
6. [AMI & Auto Scaling](#ami-auto-scaling)
7. [ECS / Fargate](#ecs-fargate)
8. [RDS](#rds)
9. [ElastiCache](#elasticache)
10. [Secrets Manager](#secrets-manager)
11. [S3](#s3)
12. [CloudFront](#cloudfront)
13. [CloudWatch](#cloudwatch)
14. [SSM (Session Manager)](#ssm-session-manager)
15. [WAF](#waf)
16. [CDK](#cdk)
17. [EC2](#ec2)
18. [Elastic IP](#elastic-ip)
19. [Security Group](#security-group)
20. [Network ACL (NACL)](#network-acl-nacl)
21. [Internet Gateway](#internet-gateway)
22. [NAT Gateway](#nat-gateway)
23. [EBS (Elastic Block Store)](#ebs-elastic-block-store)
24. [ECR (Elastic Container Registry)](#ecr-elastic-container-registry)
25. [CodeDeploy](#codedeploy)
26. [Lambda](#lambda)
27. [Lambda@Edge](#lambda-edge)
28. [SNS (Simple Notification Service)](#sns-simple-notification-service)
29. [SES (Simple Email Service)](#ses-simple-email-service)
30. [VPC Peering & Transit Gateway](#vpc-peering-transit-gateway)
31. [CloudFormation](#cloudformation)
32. [Prometheus & Grafana](#prometheus-grafana)
33. [Parameter Store](#parameter-store)

---

# CS 기초 개념

## TCP/IP

**🟢 CS 기초** · Phase 2, 3-4

> 인터넷 통신의 기반. IP는 주소 지정, TCP는 신뢰성 있는 전송을 담당한다.

### 상세 설명

IP(Internet Protocol)는 패킷을 목적지 주소로 전달하는 역할. TCP는 그 위에서 연결을 맺고, 패킷 순서를 보장하며, 손실 시 재전송한다. 연결은 3-way handshake(SYN→SYN-ACK→ACK)로 시작된다. UDP는 연결 없이 빠르게 전송하지만 도착 보장 없음.

### 비유

IP = 우편 주소 시스템. TCP = 등기우편(도착 확인, 분실 시 재발송). UDP = 일반 우편(빠르지만 보장 없음).

### 예시 / 코드

```
TCP 3-way handshake:
Client → SYN     → Server  (연결 요청)
Client ← SYN-ACK ← Server  (수락)
Client → ACK     → Server  (확립)
이후 데이터 교환 시작
```

### AWS에서 왜 중요한가

Security Group에서 포트를 열 때 TCP/UDP를 선택한다. HTTP는 TCP 80, SSH는 TCP 22. TCP인 이유는 웹/SSH 모두 신뢰성 있는 전송이 필요하기 때문이다.

### 연관 개념

`HTTP/HTTPS` · `포트` · `Security Group`

---

## HTTP / HTTPS

**🟢 CS 기초** · Phase 1, 12

> 웹 통신 프로토콜. HTTP는 평문, HTTPS는 TLS로 암호화된 버전.

### 상세 설명

HTTP(HyperText Transfer Protocol)는 클라이언트-서버 요청/응답 구조. HTTPS는 HTTP + TLS. TLS 핸드셰이크에서 인증서로 서버를 인증하고 대칭키를 교환한 뒤 암호화 통신을 시작한다. 브라우저는 CA(인증기관)의 공개키로 서버 인증서의 서명을 검증한다.

### 비유

HTTP = 엽서(내용이 다 보임). HTTPS = 봉인된 편지(내용은 숨기고 발신인만 확인).

### 예시 / 코드

```
TLS 핸드셰이크 과정:
1. Client Hello  → 지원 암호화 방식 목록 전송
2. Server Hello  ← 서버 인증서(공개키 포함) 전송
3. 클라이언트가 CA 서명으로 인증서 검증
4. 대칭키 교환 → 이후 암호화 통신
```

### AWS에서 왜 중요한가

ACM 인증서가 TLS 핸드셰이크의 '서버 인증서'다. ALB가 HTTPS 443을 받아 TLS 처리 후 앱으로는 HTTP로 전달(TLS 오프로딩). 앱 코드에 HTTPS 로직이 없어도 되는 이유.

### 연관 개념

`ACM` · `TLS 오프로딩` · `ALB/ELB`

---

## TLS 오프로딩

**🟢 CS 기초** · Phase 12

> 로드밸런서가 TLS 암호화/복호화를 대신 처리해 앱 서버는 평문 HTTP만 받는 패턴.

### 상세 설명

TLS 암호화 연산은 CPU를 많이 소비한다. ALB에서 443을 받아 복호화하고 백엔드에는 80으로 전달하면 앱 서버 부담이 줄고 인증서 관리가 ALB 한 곳에서만 이루어진다. 앱 서버를 늘려도 인증서 추가 작업이 불필요하다.

### AWS에서 왜 중요한가

Phase 12에서 ALB에 ACM 인증서를 붙이고 백엔드는 HTTP 3000으로 받는 구조가 이 패턴이다. 인증서 만료, 갱신 관리를 ALB+ACM이 자동으로 처리한다.

### 연관 개념

`ALB/ELB` · `ACM` · `HTTP/HTTPS`

---

## DNS

**🟢 CS 기초** · Phase 1, 6

> 도메인(google.com)을 IP(142.250.x.x)로 변환하는 인터넷의 전화번호부.

### 상세 설명

계층적으로 동작한다. 브라우저가 google.com을 요청하면: 1) 로컬 캐시 확인 → 2) ISP Recursive Resolver → 3) Root NS(.com 담당 서버 반환) → 4) TLD NS(google.com 담당 반환) → 5) Authoritative NS(최종 IP 반환). TTL 동안 캐시된다.

### 비유

DNS = 도서관 사서. '파이썬 책 주세요(domain)' → 사서가 위치(IP)를 알려줌. 한번 찾으면 TTL만큼 기억.

### 예시 / 코드

```
조회 흐름:
browser → Recursive Resolver (ISP)
Resolver → Root NS        (누가 .com 관리?)
Resolver → .com TLD NS    (누가 google.com 관리?)
Resolver → google.com NS  (IP가 뭐야?)
Resolver ← 142.250.x.x   (이 IP야)
browser  ← 142.250.x.x
```

### AWS에서 왜 중요한가

Route53 Hosted Zone의 NS 레코드를 도메인 등록기관에 설정해야 하는 이유: 'classumsandbox.com의 네임서버는 Route53'임을 인터넷에 알리는 것. 없으면 아무도 Route53에 쿼리하지 않는다.

### 연관 개념

`Route53` · `A 레코드` · `NS 레코드`

---

## OSI 7계층

**🟢 CS 기초** · Phase 2, 21

> 네트워크 통신을 7단계로 나눈 모델. L3(IP), L4(TCP/포트), L7(HTTP 내용)이 인프라에서 핵심.

### 상세 설명

L1 물리 → L2 데이터링크 → L3 네트워크(IP, 라우팅) → L4 전송(TCP/UDP, 포트) → L5 세션 → L6 표현 → L7 응용(HTTP, 내용 기반). 인프라/백엔드에서 L3, L4, L7이 핵심이다.

### AWS에서 왜 중요한가

ALB는 L7 로드밸런서(HTTP 내용 보고 라우팅). NLB는 L4(포트/IP). Security Group은 L3/L4(IP, 포트 기반). WAF는 L7(요청 내용 분석). 계층을 알면 각 서비스가 왜 다른 기능을 하는지 명확해진다.

### 연관 개념

`ALB/ELB` · `Security Group` · `WAF`

---

## 포트

**🟢 CS 기초** · Phase 2, 3-4

> 하나의 IP에서 여러 서비스를 구분하는 번호. IP가 건물 주소라면 포트는 호수.

### 상세 설명

0-1023: 잘 알려진 포트. 1024-49151: 등록된 포트. 49152-65535: 임시(ephemeral) 포트. TCP 연결 시 클라이언트는 임시 포트를 자동 할당받아 응답을 수신한다.

### 예시 / 코드

```
HTTP   →  80    HTTPS  → 443
SSH    →  22    MySQL  → 3306
Redis  →  6379  앱서버 → 3000 (관례)
임시포트 → 32768-60999 (Linux 기본)
```

### AWS에서 왜 중요한가

NACL이 stateless라 아웃바운드 '모든 트래픽'을 열어야 하는 이유: HTTP 요청 응답 시 클라이언트의 임시 포트(예: 54321)로 나가는데 이 번호를 미리 알 수 없어 전체 범위를 열어야 한다.

### 연관 개념

`TCP/IP` · `Security Group` · `NACL`

---

## 공개키 / 개인키 암호화

**🟢 CS 기초** · Phase 3-4, 1

> 한 쌍의 키로 암호화와 복호화를 나누는 비대칭 암호화. TLS와 SSH의 핵심 원리.

### 상세 설명

공개키로 암호화 → 개인키로만 복호화. 개인키로 서명 → 공개키로 검증. SSH에서는 서버에 공개키를 놓고 클라이언트가 개인키로 인증. TLS에서는 CA가 개인키로 인증서에 서명하고 브라우저는 CA의 공개키로 검증.

### 비유

공개키 = 자물쇠. 개인키 = 열쇠. 누구나 자물쇠로 잠글 수 있지만 열쇠가 있는 사람만 열 수 있다.

### AWS에서 왜 중요한가

EC2 키 페어 생성 시 AWS는 공개키를 인스턴스에, .pem(개인키)은 사용자에게 준다. SSH 접속 시 내 .pem으로 '공개키의 주인임'을 증명. 개인키를 잃으면 접속 불가인 이유가 이것이다.

### 연관 개념

`HTTP/HTTPS` · `ACM` · `SSM`

---

## CIDR

**🟢 CS 기초** · Phase 2, 20

> IP 주소 범위를 슬래시(/)로 표현하는 방법. /뒤 숫자가 작을수록 더 넓은 범위.

### 상세 설명

/16 → 65,536개 IP. /24 → 256개 IP. /32 → IP 하나. 서브넷은 더 큰 VPC CIDR 안에 속해야 하며 겹치면 안 된다.

### 예시 / 코드

```
10.0.0.0/16  → 10.0.0.0 ~ 10.0.255.255  (65,536개)
10.0.1.0/24  → 10.0.1.0 ~ 10.0.1.255   (256개)
10.0.1.5/32  → 10.0.1.5 하나만
0.0.0.0/0    → 인터넷 전체 (모든 IP)
```

### AWS에서 왜 중요한가

Security Group '0.0.0.0/0'은 인터넷 전체 허용. NAT GW 라우팅 '0.0.0.0/0 → NAT GW'는 모든 외부 트래픽을 NAT로 보내는 의미. VPC Peering에서 다른 CIDR을 써야 하는 이유는 겹치면 라우팅이 모호해지기 때문.

### 연관 개념

`VPC` · `서브넷` · `라우팅 테이블` · `Security Group`

---

## NAT (Network Address Translation)

**🟢 CS 기초** · Phase 4, 25

> 사설 IP를 공인 IP로 변환해 인터넷 통신을 가능하게 하는 기술.

### 상세 설명

Private Subnet 인스턴스(10.0.2.x)는 인터넷과 직접 통신 불가. NAT Gateway가 트래픽을 받아 자신의 공인 IP(Elastic IP)로 변환해 내보내고, 응답을 받아 원래 사설 IP로 돌려준다. 외부에서는 Elastic IP만 보인다.

### 비유

회사 공유기와 동일. 192.168.x.x인 내 PC가 인터넷에 나갈 때 공유기 IP로 변환. 외부에서는 공유기 IP만 보인다.

### AWS에서 왜 중요한가

Phase 4에서 Private Instance ping이 성공하게 된 이유. Lambda를 VPC Private Subnet에 놓으면 NAT GW의 Elastic IP가 Lambda의 아웃바운드 IP → 외부 API에 IP 화이트리스트 등록 가능.

### 연관 개념

`NAT Gateway` · `Elastic IP` · `VPC`

---

## 프로세스 vs 스레드

**🟢 CS 기초** · Phase 5-6

> 프로세스는 독립 메모리의 실행 단위, 스레드는 프로세스 내 메모리를 공유하는 작업 단위.

### 상세 설명

Node.js는 기본 싱글 스레드 이벤트 루프. CPU 집약 작업은 병목이 생긴다. pm2 클러스터 모드는 여러 프로세스를 fork해 멀티코어를 활용. 각 프로세스는 독립 메모리라 하나가 죽어도 다른 프로세스에 영향 없다.

### AWS에서 왜 중요한가

pm2 클러스터가 에러 후에도 서비스를 유지하는 이유: 워커 프로세스 crash 시 pm2 마스터가 감지하고 새 워커를 fork. 이 사이 다른 워커들이 요청을 처리.

### 연관 개념

`ECS / Fargate` · `컨테이너 & 가상화`

---

## 로드밸런싱 알고리즘

**🟢 CS 기초** · Phase 12

> 여러 서버에 트래픽을 분산하는 방식. Round Robin, Least Connections 등.

### 상세 설명

Round Robin: 순서대로 분배. Least Connections: 현재 연결이 가장 적은 서버로. IP Hash: 같은 클라이언트는 항상 같은 서버로(세션 고정). ALB는 기본 Round Robin, Least Outstanding Requests도 지원.

### AWS에서 왜 중요한가

세션을 서버 메모리에 저장하면 다른 서버로 요청이 가면 세션이 없는 문제가 생긴다. 그래서 세션은 Redis(ElastiCache)에 저장하는 것이 표준 패턴이다.

### 연관 개념

`ALB/ELB` · `ElastiCache`

---

## 캐시 (Cache)

**🟢 CS 기초** · Phase 10

> 느린 저장소(DB) 결과를 빠른 저장소(메모리)에 임시 보관해 응답 속도를 높이는 패턴.

### 상세 설명

Cache-Aside: 앱이 캐시 확인 → 미스 시 DB 조회 후 캐시 저장. Write-Through: 쓸 때 캐시+DB 동시. TTL: 만료 시간 설정. 캐시 무효화(invalidation)가 어렵다 - '언제 지울지'가 핵심 과제.

### 비유

책상 위의 자주 쓰는 서류(캐시) vs 파일 캐비닛(DB). 캐비닛까지 가는 대신 책상 위를 먼저 확인.

### AWS에서 왜 중요한가

ElastiCache를 DB 앞에 두면 같은 쿼리 결과를 매번 DB에서 가져오지 않는다. 특히 읽기가 많고 자주 안 바뀌는 데이터에 효과적. 세션도 여기 저장해 모든 서버에서 공유.

### 연관 개념

`ElastiCache` · `RDS` · `로드밸런싱 알고리즘`

---

## 컨테이너 & 가상화

**🟢 CS 기초** · Phase 17

> 컨테이너는 OS 커널을 공유하는 경량 격리 환경. VM은 OS 전체를 포함한 무거운 가상화.

### 상세 설명

VM: 하이퍼바이저가 하드웨어 가상화 → 각 VM에 OS 전체 포함 → 수 GB, 부팅 수 분. 컨테이너: OS 커널 공유, 프로세스 격리만 → 수십 MB, 부팅 수 초. Docker는 이미지(불변 레이어) + 실행 시 쓰기 레이어 구조.

### 비유

VM = 건물 전체 임대(땅, 배관 전부). 컨테이너 = 사무실 하나 임대(건물 공용 시설 공유, 내부만 독립).

### AWS에서 왜 중요한가

'내 PC에서는 되는데'를 Docker가 해결하는 이유: 이미지에 Node.js 버전, 패키지, OS 라이브러리가 모두 포함. EC2 AMI와의 차이: AMI는 OS 전체를 포함한 VM 이미지, Docker는 앱+라이브러리만.

### 연관 개념

`ECS / Fargate` · `ECR` · `AMI & Auto Scaling`

---

## CDN 원리

**🟢 CS 기초** · Phase 15-16

> 전 세계 엣지 서버에 콘텐츠를 캐시해 사용자와 가까운 곳에서 응답하는 네트워크.

### 상세 설명

오리진(S3, EC2) 콘텐츠를 전 세계 PoP(Point of Presence)에 복제. 사용자는 가장 가까운 엣지에서 응답. Cache-Control 헤더로 엣지 캐시 시간 제어. 캐시 히트 시 오리진에 요청이 가지 않아 비용과 지연 모두 감소.

### AWS에서 왜 중요한가

CloudFront의 이점: 1) 속도(서울 사용자는 서울 엣지에서 응답), 2) 보안(S3 퍼블릭 노출 불필요), 3) 비용(S3 직접 전송보다 저렴), 4) HTTPS(커스텀 도메인 HTTPS 지원).

### 연관 개념

`CloudFront` · `S3` · `Lambda@Edge`

---

# AWS 서비스 & 개념

## Route53

**🔵 AWS 서비스** · Phase 1, 6

> AWS의 DNS 서비스. 도메인 등록, DNS 레코드 관리, 헬스체크 기반 라우팅까지 지원.

### 상세 설명

Hosted Zone: 하나의 도메인에 대한 DNS 레코드 컨테이너. Alias 레코드: IP가 동적으로 바뀌는 AWS 리소스(ALB, CloudFront)에 도메인을 연결하는 AWS 전용 확장. 루트 도메인에도 사용 가능. 라우팅 정책: Simple, Weighted, Latency, Failover, Geolocation.

### 예시 / 코드

```
레코드 타입:
A     → 도메인 → IPv4 주소
AAAA  → 도메인 → IPv6 주소
CNAME → 도메인 → 다른 도메인
Alias → 도메인 → AWS 리소스 (AWS 전용)
MX    → 메일 서버
TXT   → 텍스트 (SPF, DKIM, 도메인 인증)
NS    → 네임서버 (DNS 권한 위임)
```

### AWS에서 왜 중요한가

Alias vs CNAME: CNAME은 루트 도메인(classumsandbox.com)에 쓸 수 없다(RFC 표준). Alias는 루트 도메인 가능 + ALB IP 변경 자동 추적.

### 연관 개념

`DNS` · `ACM` · `ALB/ELB` · `CloudFront`

---

## ACM

**🔵 AWS 서비스** · Phase 1

> SSL/TLS 인증서를 무료로 발급하고 자동 갱신까지 처리하는 AWS 서비스.

### 상세 설명

Amazon이 CA로서 서명한 인증서를 무료 발급. DNS 검증 방식: Route53에 CNAME 레코드 추가 → 자동 검증 + 자동 갱신(만료 60일 전 시작). ALB, CloudFront에 직접 연결 가능. EC2에 직접 설치나 파일 내보내기는 불가.

### AWS에서 왜 중요한가

CloudFront용 ACM 인증서는 반드시 us-east-1에서 만들어야 한다. CloudFront가 글로벌 서비스라 설정을 us-east-1에서 관리하기 때문. ALB용 인증서는 ALB가 있는 리전에서 만들면 된다.

### 연관 개념

`TLS 오프로딩` · `Route53` · `ALB/ELB` · `CloudFront`

---

## VPC

**🔵 AWS 서비스** · Phase 2

> AWS에서 논리적으로 격리된 사설 네트워크. 모든 리소스는 반드시 VPC 안에 위치한다.

### 상세 설명

커스텀 VPC를 만들어 IP 범위(CIDR), 서브넷, 라우팅을 직접 설계. 멀티 AZ 구성: 같은 VPC 안에서 AZ별 서브넷을 나눠 데이터센터 장애 시에도 서비스 유지. Internet Gateway, NAT Gateway, VPC Endpoint 등으로 외부와 연결.

### 예시 / 코드

```
VPC: 10.0.0.0/16
├── Public  Subnet A (10.0.1.0/24) - ap-northeast-2a
├── Public  Subnet B (10.0.3.0/24) - ap-northeast-2c
├── Private Subnet A (10.0.2.0/24) - ap-northeast-2a
└── Private Subnet B (10.0.4.0/24) - ap-northeast-2c

※ ALB는 최소 2개 AZ의 Public Subnet 필요
```

### AWS에서 왜 중요한가

ALB 생성 시 최소 2개 서브넷을 선택해야 하는 이유: ALB는 고가용성을 위해 여러 AZ에 걸쳐야 한다. 서브넷 하나 = AZ 하나 = 그 데이터센터 장애 시 ALB도 중단.

### 연관 개념

`CIDR` · `Security Group` · `NACL` · `Internet Gateway` · `NAT Gateway`

---

## IAM

**🔵 AWS 서비스** · Phase 8, 11

> AWS 리소스 접근 권한 관리. '누가 무엇을 할 수 있는가'를 정의하는 핵심 보안 서비스.

### 상세 설명

User(사람), Group(묶음), Role(서비스/앱에 부여), Policy(권한 JSON). 최소 권한 원칙(Principle of Least Privilege). IAM Role은 STS를 통해 임시 자격증명을 발급 → 영구 키 노출 위험 없음.

### 예시 / 코드

```
// Policy 예시: S3 특정 버킷 읽기만 허용
{
  "Version": "2012-10-17",
  "Statement": [{
    "Effect": "Allow",
    "Action": ["s3:GetObject"],
    "Resource": "arn:aws:s3:::my-bucket/*"
  }]
}
```

### AWS에서 왜 중요한가

EC2에 IAM Role을 붙이는 이유: 코드에 AWS_ACCESS_KEY_ID를 쓰면 GitHub 유출 위험. IAM Role은 EC2 메타데이터 서버(169.254.169.254)에서 자동으로 임시 키를 받아와 SDK가 투명하게 사용.

### 연관 개념

`SSM` · `ECS / Fargate` · `Secrets Manager` · `Lambda`

---

## ALB / ELB

**🔵 AWS 서비스** · Phase 12

> AWS 로드밸런서. ALB는 HTTP/HTTPS(L7), NLB는 TCP/UDP(L4) 레이어에서 동작.

### 상세 설명

ALB: L7 라우팅. URL 경로(/api/* → 백엔드), 호스트 헤더(api.domain.com vs app.domain.com), HTTP 메서드 기반 라우팅 가능. NLB: L4, 초고성능, 고정 IP 지원. Target Group: 트래픽을 보낼 인스턴스 묶음 + 헬스체크.

### AWS에서 왜 중요한가

ALB를 쓰는 이유: 경로 기반 라우팅, HTTPS 처리(TLS 오프로딩), 헬스체크, ECS/ASG 자동 연동. NLB는 고정 IP 필요하거나 TCP 레벨 성능이 필요할 때.

### 연관 개념

`TLS 오프로딩` · `Target Group` · `Security Group` · `Route53` · `WAF`

---

## AMI & Auto Scaling

**🔵 AWS 서비스** · Phase 14

> AMI는 EC2 인스턴스의 스냅샷 이미지. ASG는 조건에 따라 자동으로 인스턴스를 늘리고 줄인다.

### 상세 설명

AMI: OS, 설치된 소프트웨어, 설정 포함. Launch Template: 인스턴스 생성 설정 템플릿. ASG 스케일링 정책: Target Tracking(목표값 추적, 가장 권장), Step Scaling, Scheduled. User Data: 인스턴스 최초 시작 시 자동 실행 스크립트.

### AWS에서 왜 중요한가

Scale Out/In 기준 70%/30%를 나누는 이유: 인스턴스 생성에 수 분이 걸리므로 미리 늘리고(70%), Scale In은 보수적으로 해서(30%) 잦은 증감을 막기 위함.

### 연관 개념

`Launch Template` · `ALB/ELB` · `CloudWatch` · `컨테이너 & 가상화`

---

## ECS / Fargate

**🔵 AWS 서비스** · Phase 17

> AWS의 컨테이너 오케스트레이션. Fargate는 서버 관리 없이 컨테이너를 실행하는 서버리스 방식.

### 상세 설명

클러스터: 컨테이너가 실행되는 인프라 그룹. 태스크 정의: 컨테이너 실행 명세(이미지, CPU/메모리, 환경변수, 포트). 태스크: 실행 중인 컨테이너 인스턴스. 서비스: 지정된 수의 태스크를 항상 유지하며 ALB와 연동.

### 예시 / 코드

```
계층 구조:
클러스터 (인프라 그룹)
└── 서비스 (태스크 유지 관리자)
    └── 태스크 (실행 중인 인스턴스)
        └── 컨테이너 (실제 앱)

비유:
태스크 정의 = Dockerfile (어떻게 실행)
서비스      = pm2 (몇 개 유지)
태스크      = 실행 중인 서버
```

### AWS에서 왜 중요한가

ECS 서비스에 ALB Target Group 연결 시: 서비스가 태스크 생성/삭제 시 자동으로 Target Group에 등록/해제. IP가 매번 바뀌는 Fargate 태스크를 수동 등록할 필요 없다.

### 연관 개념

`컨테이너 & 가상화` · `ECR` · `IAM` · `ALB/ELB` · `CloudWatch`

---

## RDS

**🔵 AWS 서비스** · Phase 9

> AWS 관리형 관계형 DB. 백업, 패치, 멀티AZ 이중화를 AWS가 처리.

### 상세 설명

Multi-AZ: 프라이머리 + 스탠바이 DB를 다른 AZ에 동기식 복제. 장애 시 자동 페일오버(1-2분). Read Replica: 비동기 복제, 읽기 분산. Aurora: MySQL/PG 호환이지만 AWS 자체 엔진, 최대 15개 Read Replica, 스토리지 자동 확장.

### AWS에서 왜 중요한가

Database Insights 활성화 → 쿼리별 대기시간, CPU, I/O 분포 시각화. 슬로우 쿼리 로그 → N초 이상 걸린 쿼리를 CloudWatch에 적재해 분석. 두 가지 모두 운영 기본 설정.

### 연관 개념

`Security Group` · `Secrets Manager` · `CloudWatch` · `Parameter Group` · `스냅샷`

---

## ElastiCache

**🔵 AWS 서비스** · Phase 10

> AWS 관리형 In-memory 캐시(Redis/Memcached). DB까지 가지 않고 메모리에서 바로 응답.

### 상세 설명

Cluster Mode Disabled: 단순한 Primary + Replica 구조. Cluster Mode Enabled: 데이터를 여러 샤드에 분산, 수평 확장 가능. MemoryDB와의 차이: ElastiCache는 순수 캐시(재시작 시 소실 가능), MemoryDB는 영속적 저장.

### AWS에서 왜 중요한가

로드밸런서 환경에서 세션을 서버 메모리에 저장하면 요청이 다른 서버로 가면 세션이 없는 문제가 생긴다. ElastiCache에 세션을 저장하면 모든 서버에서 공유 가능.

### 연관 개념

`캐시` · `RDS` · `로드밸런싱 알고리즘` · `Security Group`

---

## Secrets Manager

**🔵 AWS 서비스** · Phase 11

> DB 비밀번호, API 키 등 민감 정보를 암호화해 중앙 관리하는 서비스.

### 상세 설명

앱이 런타임에 API로 가져오므로 코드/환경변수에 노출 없음. 자동 로테이션: 주기적으로 비밀번호 자동 변경 + RDS에도 적용. Parameter Store와 비교: PS는 설정값 저장, 무료 티어 있음. SM은 자동 로테이션, 크로스 계정 공유, 더 비쌈.

### AWS에서 왜 중요한가

ECS Task Definition에서 SM ARN 참조 시: ECS 에이전트가 태스크 시작 시 SM에서 값을 가져와 환경변수로 주입. 값이 바뀌어도 재배포하면 새 값이 자동 적용.

### 연관 개념

`IAM` · `RDS` · `ECS / Fargate` · `Lambda`

---

## S3

**🔵 AWS 서비스** · Phase 15-16

> 무한 확장, 11 9's 내구성의 오브젝트 스토리지. 정적 웹사이트, 백업, 로그 등 다목적.

### 상세 설명

스토리지 클래스: Standard, Intelligent-Tiering, Standard-IA, Glacier. Presigned URL: 비공개 객체에 시간 제한 접근 허용. S3 이벤트: 파일 업로드 시 Lambda 트리거 가능. OAC(Origin Access Control): CloudFront에서만 S3 접근 허용.

### AWS에서 왜 중요한가

정적 웹호스팅에서 S3 직접 노출의 문제: HTTP만 지원(커스텀 도메인 HTTPS 불가), 리전 단일(멀리 있으면 느림), 데이터 전송 비용 높음. CloudFront를 앞에 두면 이 세 가지가 모두 해결.

### 연관 개념

`CloudFront` · `IAM` · `Lambda` · `Presigned URL`

---

## CloudFront

**🔵 AWS 서비스** · Phase 15-16

> AWS의 CDN. 전 세계 엣지 서버에 캐시해 사용자와 가까운 곳에서 응답.

### 상세 설명

Cache Invalidation: 엣지 캐시 무효화(파일 수정 후 즉시 반영). Lambda@Edge: 엣지에서 코드 실행(Viewer Request/Response, Origin Request/Response). CF Functions: 더 가볍고 저렴하지만 네트워크 호출 불가.

### AWS에서 왜 중요한가

커스텀 에러 페이지 status 200으로 치환하는 이유: SPA에서 /login, /dashboard는 S3에 실제 파일이 없어 403/404. 200으로 바꿔 index.html을 반환하면 프론트엔드 라우터가 경로를 처리.

### 연관 개념

`CDN 원리` · `S3` · `ACM` · `Lambda@Edge` · `Route53`

---

## CloudWatch

**🔵 AWS 서비스** · Phase 22-23

> AWS 리소스의 메트릭, 로그, 이벤트 수집 + 알람 설정. AWS 통합 모니터링 서비스.

### 상세 설명

기본 EC2 메트릭: CPU, 네트워크 등(메모리는 없음). CloudWatch Agent로 메모리, 디스크 수집. Logs Insights: SQL 유사 문법으로 로그 쿼리. 알람 → SNS → Lambda → Slack 연동이 표준 패턴.

### 예시 / 코드

```
# 메모리 수집을 위해 Agent 설치 필요
# EC2 내부에서:
amazon-cloudwatch-agent-config-wizard
# → 메모리, 디스크 사용량 수집 설정
# 이후 CloudWatch에서 CWAgent 네임스페이스로 확인
```

### AWS에서 왜 중요한가

EC2 메모리가 기본 CloudWatch에 없는 이유: AWS는 인스턴스 외부(하이퍼바이저)에서 메트릭 수집. 메모리는 OS 내부 정보라 볼 수 없어 Agent를 EC2 안에 설치해야 한다.

### 연관 개념

`SNS` · `Lambda` · `ASG` · `RDS` · `ECS / Fargate`

---

## SSM (Session Manager)

**🔵 AWS 서비스** · Phase 8

> SSH 없이 EC2에 접속하는 방법. 22번 포트 불필요, IAM 권한으로 접근 제어.

### 상세 설명

EC2에 SSM Agent + IAM Role(AmazonSSMManagedInstanceCore) 연결. 인스턴스가 HTTPS(443)로 AWS API에 아웃바운드 연결하는 방식이라 인바운드 포트를 열 필요 없음. 포트 포워딩도 가능.

### AWS에서 왜 중요한가

SSH 대신 SSM을 쓰는 이유: SSH는 22번 포트를 열어야 해 공격 면적이 늘어난다. SSM은 인바운드를 열 필요 없어 더 안전. 접근 로그도 CloudTrail에 자동 기록.

### 연관 개념

`IAM` · `Security Group` · `포트`

---

## WAF

**🔵 AWS 서비스** · Phase 21

> HTTP 요청 내용을 분석해 SQL Injection, XSS 등 웹 공격을 차단하는 L7 방화벽.

### 상세 설명

Web ACL에 규칙 정의. AWS 관리형 규칙 그룹(Common Rule Set 등) 구독 시 AWS가 패턴 자동 업데이트. Rate Limiting: IP당 N회 초과 시 차단. Geo-Blocking: 특정 국가 차단. ALB, CloudFront, API Gateway에 연결 가능.

### AWS에서 왜 중요한가

Security Group으로 막을 수 없는 것: 443 포트가 열려있어도 그 안의 SQL Injection은 통과. WAF는 HTTP 페이로드를 파싱해 'SELECT * FROM' 패턴을 차단. 두 계층이 서로 다른 역할을 한다.

### 연관 개념

`OSI 7계층` · `ALB/ELB` · `CloudFront` · `Security Group`

---

## CDK

**🔵 AWS 서비스** · Phase 26

> TypeScript/Python 등으로 AWS 인프라를 정의하는 IaC 프레임워크. CloudFormation 생성.

### 상세 설명

Construct: CDK 기본 빌딩 블록(L1 CF 1:1, L2 관용구 포함, L3 패턴). Stack: 배포 단위. cdk synth: CF 템플릿 확인. cdk diff: 배포 전 변경 미리보기. cdk deploy: 실제 적용. Cross-stack 참조로 모듈화 가능.

### 예시 / 코드

```
npx cdk init app --language typescript
npx cdk synth    # CloudFormation 템플릿 출력
npx cdk diff     # 현재 배포와 코드 차이 비교
npx cdk deploy   # AWS에 실제 반영
npx cdk destroy  # 스택 리소스 전체 삭제
```

### AWS에서 왜 중요한가

CloudFormation vs CDK: CF는 JSON/YAML 선언형. CDK는 실제 프로그래밍 언어라 반복문, 조건문, 함수 추상화 가능. 20개 서브넷 → CF는 20번 복붙, CDK는 for 루프 한 줄.

### 연관 개념

`IAM` · `VPC` · `ECS / Fargate` · `S3`

---

## EC2

**🔵 AWS 서비스** · Phase 3-4, 5-6, 14

> AWS의 가상 서버 서비스. OS·CPU·메모리·스토리지를 선택해 수 분 만에 서버를 생성·삭제할 수 있다.

### 상세 설명

인스턴스 타입: t3.micro(범용/저렴), m5.large(범용 균형), c5.large(CPU 집약), r5.large(메모리 집약) 등. 요금 모델: On-Demand(초 단위 과금), Reserved(1~3년 약정, 최대 72% 할인), Spot(잉여 용량, 최대 90% 저렴하지만 중단 가능). Public Subnet에 두면 공인 IP 자동 배정(재시작 시 변경). Elastic IP로 고정.

### 비유

물리 서버를 빌리는 것과 같지만, 필요 없으면 몇 초 만에 없앨 수 있고 사용한 시간만큼만 비용을 낸다.

### AWS에서 왜 중요한가

Bastion Host는 Public Subnet의 EC2. 앱 서버는 Private Subnet의 EC2. 같은 EC2라도 어느 서브넷에 배치하느냐에 따라 외부 노출 여부가 결정된다. AMI로 이미지를 만들어 ASG로 동일 환경 서버를 자동 확장한다.

### 연관 개념

`AMI & Auto Scaling` · `Security Group` · `Elastic IP` · `EBS` · `SSM`

---

## Elastic IP

**🔵 AWS 서비스** · Phase 5-6, 4

> EC2 인스턴스에 연결하는 고정 공인 IP. 인스턴스를 재시작해도 IP가 바뀌지 않는다.

### 상세 설명

기본 공인 IP는 인스턴스 중지/시작 시 변경된다. EIP는 명시적으로 해제하기 전까지 계정에 고정. 연결되지 않은 EIP에는 비용이 발생하므로 사용하지 않는 것은 즉시 해제해야 한다. NAT Gateway도 EIP를 사용한다.

### AWS에서 왜 중요한가

Bastion Host에 EIP를 붙이는 이유: IP가 바뀌면 SSH 접속 명령, Security Group 허용 IP, Route53 A 레코드를 매번 수정해야 한다. EIP로 고정하면 한 번만 설정하면 된다. 온보딩 정리 체크리스트에 '연결되지 않은 EIP 삭제'가 있는 이유도 비용 때문.

### 연관 개념

`EC2` · `NAT Gateway` · `Route53`

---

## Security Group

**🔵 AWS 서비스** · Phase 2, 3-4, 5-6, 9, 10, 12, 17

> EC2·RDS 등 인스턴스 레벨의 방화벽. 인바운드/아웃바운드 규칙으로 트래픽을 제어한다.

### 상세 설명

Stateful(상태 유지): 인바운드를 허용하면 그 응답(아웃바운드)은 자동 허용. 규칙은 허용(Allow)만 가능하며 거부(Deny) 규칙 없음. 소스로 다른 Security Group ID를 지정할 수 있다 → 특정 역할의 리소스만 허용하는 핵심 패턴. 기본적으로 모든 인바운드 차단, 모든 아웃바운드 허용.

### 예시 / 코드

```
예시 구성:
Bastion SG  → 인바운드: SSH(22) from 내 IP만
Private SG  → 인바운드: SSH(22) from Bastion SG
                         HTTP(3000) from ALB SG
ALB SG      → 인바운드: HTTP(80), HTTPS(443) from 0.0.0.0/0
RDS SG      → 인바운드: MySQL(3306) from Private SG
```

### AWS에서 왜 중요한가

SG를 소스로 지정하는 이유: IP가 아닌 역할 기반으로 접근을 제어. ASG로 인스턴스가 늘어나도 규칙을 수정할 필요 없다. 반면 NACL은 IP/CIDR 기반이라 동적 환경에서 관리가 어렵다.

### 연관 개념

`NACL` · `VPC` · `EC2` · `ALB/ELB` · `RDS` · `ElastiCache`

---

## Network ACL (NACL)

**🔵 AWS 서비스** · Phase 2

> 서브넷 레벨의 방화벽. Stateless(상태 비유지) 방식으로 인바운드와 아웃바운드를 각각 명시해야 한다.

### 상세 설명

Security Group과의 차이: SG는 인스턴스 레벨·Stateful·Allow만, NACL은 서브넷 레벨·Stateless·Allow+Deny 가능. 규칙은 번호 순서대로 평가되며 먼저 매칭된 규칙이 적용된다. 기본 NACL은 모든 트래픽 허용. 커스텀 NACL은 기본 모두 차단.

### 예시 / 코드

```
인바운드 규칙 예시:
100  HTTP(80)   0.0.0.0/0  ALLOW
110  HTTPS(443) 0.0.0.0/0  ALLOW
120  TCP임시포트(1024-65535) 0.0.0.0/0 ALLOW  ← 필수!
*    ALL        0.0.0.0/0  DENY

아웃바운드도 동일하게 설정 필요 (Stateless이므로)
```

### AWS에서 왜 중요한가

아웃바운드 '모든 트래픽'을 허용해야 하는 이유: HTTP 요청 응답 시 클라이언트의 임시 포트(1024-65535 범위)로 나간다. Stateless라 이 아웃바운드 응답도 명시적으로 허용해야 한다. SG는 Stateful이라 이 문제가 없다.

### 연관 개념

`Security Group` · `VPC` · `포트` · `CIDR`

---

## Internet Gateway

**🔵 AWS 서비스** · Phase 2

> VPC와 인터넷을 연결하는 게이트웨이. Public Subnet의 리소스가 인터넷과 직접 통신하려면 필수.

### 상세 설명

VPC에 하나만 연결 가능. 수평 확장되고 가용성이 높아 별도 관리 불필요. 연결 후 Public Subnet의 라우팅 테이블에 '0.0.0.0/0 → IGW' 규칙을 추가해야 실제로 트래픽이 흐른다. IGW만 있어도 인스턴스에 공인 IP(또는 EIP)가 있어야 인터넷 통신 가능.

### 예시 / 코드

```
라우팅 테이블 설정:
Public Subnet 라우팅 테이블:
  10.0.0.0/16 → local  (VPC 내부 통신)
  0.0.0.0/0   → igw-xxx  ← 이게 있어야 인터넷 가능

Private Subnet 라우팅 테이블:
  10.0.0.0/16 → local
  0.0.0.0/0   → nat-xxx  (NAT GW 추가 후)
```

### AWS에서 왜 중요한가

IGW를 연결하지 않으면 Public Subnet도 인터넷이 안 된다. Public/Private의 차이는 서브넷 설정이 아니라 라우팅 테이블에 IGW 경로가 있느냐 없느냐로 결정된다.

### 연관 개념

`VPC` · `NAT Gateway` · `라우팅 테이블` · `CIDR`

---

## NAT Gateway

**🔵 AWS 서비스** · Phase 4, 25

> Private Subnet의 인스턴스가 인터넷으로 나갈 수 있게 해주는 단방향 게이트웨이.

### 상세 설명

Public Subnet에 위치하며 Elastic IP를 사용한다. Private → 외부는 가능하지만 외부 → Private는 여전히 불가(단방향). 가용성을 위해 AZ마다 하나씩 만드는 것이 권장. 시간당 + 데이터 전송량으로 과금되어 비용이 상당히 든다.

### 예시 / 코드

```
비용 구조 (서울 리전 기준):
NAT GW 가동 비용: ~$0.059/시간 = ~$43/월
데이터 처리 비용: $0.059/GB
→ AZ당 하나이므로 멀티AZ면 2배
→ 온보딩 후 반드시 삭제 필요
```

### AWS에서 왜 중요한가

Phase 4에서 Private Instance의 ping이 성공하는 이유. Lambda를 VPC에 넣을 때 NAT GW의 Elastic IP가 Lambda의 외부 IP가 된다 → 외부 API의 IP 화이트리스트에 고정 IP 등록 가능.

### 연관 개념

`NAT (Network Address Translation)` · `Elastic IP` · `Internet Gateway` · `VPC` · `Lambda`

---

## EBS (Elastic Block Store)

**🔵 AWS 서비스** · Phase 13

> EC2에 연결하는 네트워크 기반 블록 스토리지. EC2의 하드디스크 역할을 하는 서비스.

### 상세 설명

볼륨 타입: gp3(범용 SSD, 기본값), io2(고성능 SSD, DB용), st1(처리량 최적화 HDD), sc1(Cold HDD). 콘솔에서 볼륨 크기를 늘릴 수 있지만 OS에 자동 반영되지 않아 파일시스템 확장 명령이 필요. 스냅샷: S3에 백업 저장, 다른 AZ/리전으로 복사 가능.

### 예시 / 코드

```
# EBS 크기를 콘솔에서 늘린 후 OS 반영 절차:
# 1. 파티션 확인
lsblk

# 2. 파티션 확장 (파티션이 있는 경우)
sudo growpart /dev/xvda 1

# 3. 파일시스템 확장
sudo resize2fs /dev/xvda1  # ext4
# 또는
sudo xfs_growfs /         # XFS (Amazon Linux 2 기본)

# 4. 확인
df -h
```

### AWS에서 왜 중요한가

콘솔에서 EBS 크기를 늘려도 OS에 자동 반영이 안 되는 이유: EBS는 블록 스토리지라 용량만 늘어나고, 파티션과 파일시스템은 OS가 직접 관리한다. 두 단계(파티션 확장 + 파일시스템 확장)를 모두 해야 df -h에 반영된다.

### 연관 개념

`EC2` · `스냅샷`

---

## ECR (Elastic Container Registry)

**🔵 AWS 서비스** · Phase 17

> AWS의 Docker 이미지 저장소(Private Registry). Docker Hub의 사설(private) 버전.

### 상세 설명

이미지를 ECR에 푸시하면 ECS, Lambda 등 AWS 서비스에서 IAM 인증으로 가져올 수 있다. 이미지 스캔: 취약점 자동 스캔 기능 지원. 수명 주기 정책: 오래된 이미지를 자동 삭제해 스토리지 비용 관리. Private이라 외부에서는 접근 불가.

### 예시 / 코드

```
# ECR에 이미지 푸시 절차:
# 1. ECR 로그인
aws ecr get-login-password --region ap-northeast-2 | \
  docker login --username AWS \
  --password-stdin 123456789.dkr.ecr.ap-northeast-2.amazonaws.com

# 2. 이미지 빌드 & 태그
docker build -t my-app .
docker tag my-app:latest 123456789.dkr.ecr.ap-northeast-2.amazonaws.com/my-app:latest

# 3. 푸시
docker push 123456789.dkr.ecr.ap-northeast-2.amazonaws.com/my-app:latest
```

### AWS에서 왜 중요한가

ECS Task Definition에서 ECR 이미지 URI를 참조하면, ECS가 배포 시 ECR에서 이미지를 pull한다. IAM Role로 인증하므로 별도 로그인 없이 자동으로 동작.

### 연관 개념

`ECS / Fargate` · `컨테이너 & 가상화` · `IAM`

---

## CodeDeploy

**🔵 AWS 서비스** · Phase 18

> EC2, ECS, Lambda에 코드를 자동 배포하는 서비스. 롤링·블루/그린 등 다양한 배포 전략 지원.

### 상세 설명

배포 전략: In-place(기존 인스턴스 교체), Blue/Green(새 환경 생성 후 트래픽 전환). appspec.yml: 파일 복사 위치, 배포 훅(BeforeInstall, AfterInstall, ApplicationStart 등) 정의. ECS Blue/Green: CodeDeploy가 새 태스크셋 생성 → 테스트 트래픽 → 전체 전환 → 구버전 삭제 순서로 진행.

### 예시 / 코드

```
# appspec.yml 예시 (EC2)
version: 0.0
os: linux
files:
  - source: /
    destination: /var/www/app
hooks:
  AfterInstall:
    - location: scripts/install_dependencies.sh
      timeout: 300
  ApplicationStart:
    - location: scripts/start_server.sh
      timeout: 300
```

### AWS에서 왜 중요한가

Blue/Green 배포가 롤링보다 안전한 이유: 구버전(Blue)이 계속 트래픽을 받는 동안 신버전(Green)을 충분히 테스트할 수 있다. 문제 발생 시 ALB 가중치만 되돌리면 즉시 롤백. 롤링은 이미 교체된 인스턴스를 되돌리는 작업이 복잡하다.

### 연관 개념

`ECS / Fargate` · `AMI & Auto Scaling` · `ALB/ELB`

---

## Lambda

**🔵 AWS 서비스** · Phase 22-23, 25, 16

> 서버 관리 없이 코드만 올리면 실행되는 서버리스 함수 서비스. 실행 시간(ms) × 요청 수로 과금.

### 상세 설명

Cold Start: 오래 실행 안 된 Lambda는 컨테이너를 새로 시작해 첫 요청이 느리다. Provisioned Concurrency로 완화 가능. 실행 시간 최대 15분. Lambda@Edge는 CloudFront 엣지에서 실행(us-east-1 배포 필요). VPC 연결 시 Private 리소스 접근 가능.

### 예시 / 코드

```
# Lambda 기본 핸들러 구조 (Node.js)
exports.handler = async (event) => {
  console.log('Event:', JSON.stringify(event));
  
  // SNS 트리거 예시 (CloudWatch 알람 → SNS → Lambda)
  const message = JSON.parse(event.Records[0].Sns.Message);
  
  // Slack Webhook 호출
  await fetch(process.env.SLACK_WEBHOOK_URL, {
    method: 'POST',
    body: JSON.stringify({ text: `알람: ${message.AlarmName}` })
  });
  
  return { statusCode: 200 };
};
```

### AWS에서 왜 중요한가

Lambda를 VPC Private Subnet에 넣는 이유: 기본 Lambda는 AWS 공용 VPC에서 실행돼 Private RDS, ElastiCache에 접근 불가. VPC에 연결하면 가능해지고 NAT GW를 통해 외부 API 호출 시 고정 IP도 사용할 수 있다.

### 연관 개념

`SNS` · `CloudWatch` · `ECR` · `IAM` · `NAT Gateway` · `Lambda@Edge`

---

## Lambda@Edge

**🔵 AWS 서비스** · Phase 16

> CloudFront 엣지 서버에서 실행되는 Lambda. 전 세계 사용자와 가까운 곳에서 요청/응답 가공.

### 상세 설명

us-east-1 리전에서만 배포 가능(CloudFront가 글로벌 서비스이기 때문). 트리거 4종: Viewer Request(캐시 전, 모든 요청), Origin Request(캐시 미스 시 오리진 접근 전), Origin Response(오리진 응답 후), Viewer Response(클라이언트에 응답 전). CloudFront Functions과 비교: CF Functions은 초경량(JS만, 1ms 이하)이지만 네트워크 호출 불가. Lambda@Edge는 무겁지만 DB 조회, 외부 API 호출 등 복잡한 로직 가능.

### 예시 / 코드

```
// Basic Auth 예시 (Viewer Request)
exports.handler = async (event) => {
  const request = event.Records[0].cf.request;
  const headers = request.headers;
  const auth = headers.authorization;
  
  if (!auth || auth[0].value !== 'Basic ' + btoa('user:password')) {
    return {
      status: '401',
      headers: { 'www-authenticate': [{ value: 'Basic' }] }
    };
  }
  return request; // 통과
};
```

### AWS에서 왜 중요한가

Viewer Request vs Origin Request 선택 기준: 인증처럼 모든 요청에 적용해야 하면 Viewer Request. 오리진 요청 헤더 수정처럼 캐시 미스 시에만 실행해도 되면 Origin Request(실행 횟수가 적어 비용 절감).

### 연관 개념

`CloudFront` · `Lambda` · `ACM`

---

## SNS (Simple Notification Service)

**🔵 AWS 서비스** · Phase 22-23

> 메시지를 여러 구독자에게 동시에 전달하는 Pub/Sub 서비스. 알람·이벤트 전파의 허브 역할.

### 상세 설명

Topic을 만들고 구독자(Lambda, SQS, HTTP endpoint, 이메일, SMS 등)를 연결한다. 발행자가 Topic에 메시지를 보내면 모든 구독자에게 동시 전달(fan-out). SQS와의 차이: SNS는 실시간 Push 방식, SQS는 메시지를 큐에 저장해 소비자가 Pull하는 방식.

### 예시 / 코드

```
CloudWatch 알람 → SNS → Lambda 연동 흐름:
1. CloudWatch 알람 생성 (CPU > 70%)
2. 알람 액션: SNS Topic ARN 설정
3. SNS Topic에 Lambda 구독
4. Lambda에서 Slack Webhook 호출

→ 알람 발생 시 Slack 메시지 자동 전송
```

### AWS에서 왜 중요한가

알람을 Lambda에 직접 연결하지 않고 SNS를 중간에 두는 이유: SNS Topic 하나에 Lambda(Slack), 이메일, SMS를 동시에 구독시킬 수 있다. 나중에 알림 채널을 추가/제거할 때 CloudWatch 알람을 수정할 필요 없이 SNS 구독만 변경하면 된다.

### 연관 개념

`CloudWatch` · `Lambda` · `SQS`

---

## SES (Simple Email Service)

**🔵 AWS 서비스** · Phase 24

> AWS의 이메일 발송 서비스. 대량 발송, 트랜잭션 이메일, 이메일 수신 처리까지 지원.

### 상세 설명

도메인 인증: Route53에 DKIM 레코드 추가로 자동 인증. 이메일 인증성 3요소: SPF(발송 서버 인가), DKIM(이메일 서명/변조 방지), DMARC(SPF/DKIM 실패 시 처리 정책). 샌드박스 모드: 처음에는 인증된 이메일로만 발송 가능. 프로덕션 액세스 신청 후 제한 해제.

### 예시 / 코드

```
DNS 레코드 설정:
DKIM  → CNAME: xxx._domainkey.classumsandbox.com
SPF   → TXT:   'v=spf1 include:amazonses.com ~all'
DMARC → TXT:   'v=DMARC1; p=quarantine; rua=mailto:dmarc@domain.com'
MX    → MX:    inbound-smtp.ap-northeast-2.amazonaws.com

※ MXToolbox에서 설정 검증 가능
```

### AWS에서 왜 중요한가

DKIM이 필요한 이유: 이메일 내용이 전송 도중 변조되지 않았음을 수신 서버가 확인할 수 있다. SPF는 '이 도메인에서 발송한 것이 맞다', DKIM은 '내용이 변조되지 않았다', DMARC는 '둘 다 실패하면 어떻게 처리하라'. 세 가지 모두 스팸 메일로 분류되지 않기 위한 필수 설정.

### 연관 개념

`Route53` · `IAM`

---

## VPC Peering & Transit Gateway

**🔵 AWS 서비스** · Phase 20

> 서로 다른 VPC 간 프라이빗 네트워크 연결. Peering은 1:1, Transit GW는 N:N 허브 방식.

### 상세 설명

VPC Peering: 두 VPC 간 직접 연결. 인터넷을 거치지 않고 AWS 내부 망으로 통신. CIDR이 겹치면 사용 불가. 트랜짓 라우팅 불가(A-B 피어링, B-C 피어링이 있어도 A-C 직접 통신 불가). Transit Gateway: 여러 VPC와 온프레미스를 하나의 허브로 연결. VPC 수가 많을수록 Peering보다 관리가 단순해진다.

### 예시 / 코드

```
VPC Peering 설정 순서:
1. VPC-A에서 Peering Connection 생성 (대상: VPC-B)
2. VPC-B에서 요청 수락
3. VPC-A 라우팅 테이블: 10.1.0.0/16 → pcx-xxx
4. VPC-B 라우팅 테이블: 10.0.0.0/16 → pcx-xxx
5. 양쪽 Security Group에서 상대 CIDR 허용

※ 라우팅은 단방향 → 양쪽 모두 설정 필수
```

### AWS에서 왜 중요한가

양쪽 라우팅 테이블을 모두 수정해야 하는 이유: A→B 트래픽 경로와 B→A 응답 경로가 각각 독립적인 라우팅 결정이다. 한쪽만 설정하면 요청은 가도 응답이 못 돌아온다.

### 연관 개념

`VPC` · `CIDR` · `Security Group` · `라우팅 테이블`

---

## CloudFormation

**🔵 AWS 서비스** · Phase 26

> JSON/YAML로 AWS 인프라를 선언하고 스택으로 관리하는 AWS 네이티브 IaC 서비스.

### 상세 설명

CDK가 내부적으로 CloudFormation 템플릿을 생성해 실행한다. 스택: 함께 배포되는 리소스 묶음. Change Set: 스택 업데이트 전 변경 사항 미리 확인. Drift Detection: 콘솔에서 수동 변경된 리소스를 감지.

### 예시 / 코드

```
# CloudFormation 템플릿 예시 (YAML)
Resources:
  MyBucket:
    Type: AWS::S3::Bucket
    Properties:
      BucketName: my-unique-bucket-name
      VersioningConfiguration:
        Status: Enabled

Outputs:
  BucketArn:
    Value: !GetAtt MyBucket.Arn
```

### AWS에서 왜 중요한가

CDK를 쓰더라도 CloudFormation을 이해해야 하는 이유: CDK 배포 오류는 CloudFormation 스택 이벤트에서 확인한다. cdk diff의 출력이 결국 CloudFormation Change Set이다. 디버깅 시 콘솔의 CloudFormation 탭을 반드시 보게 된다.

### 연관 개념

`CDK` · `IAM` · `VPC`

---

## Prometheus & Grafana

**🔵 AWS 서비스** · Phase 23

> 오픈소스 모니터링 스택. Prometheus가 메트릭을 수집하고, Grafana가 대시보드로 시각화한다.

### 상세 설명

Prometheus: Pull 방식으로 타겟(Node Exporter 등)에서 주기적으로 메트릭 수집. PromQL로 쿼리. Node Exporter: EC2에 설치해 CPU, 메모리, 디스크, 네트워크 메트릭을 Prometheus에 노출. Grafana: Prometheus, CloudWatch 등 다양한 데이터소스 연결. 대시보드 ID 1860(Node Exporter Full)은 커뮤니티 표준 대시보드.

### 예시 / 코드

```
# Prometheus 설정 (prometheus.yml)
global:
  scrape_interval: 15s

scrape_configs:
  - job_name: 'node'
    static_configs:
      - targets: ['localhost:9100']  # Node Exporter
  
  - job_name: 'app'
    static_configs:
      - targets: ['10.0.2.x:3000']  # Express 앱 메트릭 엔드포인트
```

### AWS에서 왜 중요한가

CloudWatch와 Prometheus/Grafana를 병행하는 이유: CloudWatch는 AWS 리소스 메트릭에 최적화, Prometheus는 앱 레벨 커스텀 메트릭에 유연하다. Grafana는 두 소스를 하나의 대시보드에서 통합해서 볼 수 있다.

### 연관 개념

`CloudWatch` · `EC2` · `ECS / Fargate`

---

## Parameter Store

**🔵 AWS 서비스** · Phase 11

> 설정값과 비밀 정보를 계층적으로 저장하는 서비스. Secrets Manager보다 단순하고 저렴하다.

### 상세 설명

Standard tier는 무료, Advanced는 유료. /app/prod/db-host 같은 계층 구조로 환경별 설정 관리에 적합. SecureString 타입으로 KMS 암호화 가능. Secrets Manager와 비교: PS는 자동 로테이션·크로스 계정 공유 없음. 패스워드는 SM, 일반 설정은 PS 사용이 일반적.

### 예시 / 코드

```
# CLI로 파라미터 조회
aws ssm get-parameter \
  --name '/app/prod/db-host' \
  --with-decryption

# Node.js SDK
const ssm = new SSMClient({});
const param = await ssm.send(new GetParameterCommand({
  Name: '/app/prod/db-host',
  WithDecryption: true
}));
console.log(param.Parameter.Value);
```

### AWS에서 왜 중요한가

Parameter Store vs Secrets Manager 선택 기준: DB 비밀번호처럼 자동 로테이션이 필요하거나 보안 감사 요구사항이 있으면 Secrets Manager. API 엔드포인트, 기능 플래그 등 단순 설정값은 Parameter Store로 비용 절감.

### 연관 개념

`Secrets Manager` · `IAM` · `Lambda` · `ECS / Fargate`

---

---

*총 47개 개념 · CS 기초 14개 · AWS 서비스 33개*
