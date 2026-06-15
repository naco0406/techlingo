import type { Lesson } from '@/types/quiz';

export const infraLessons: Lesson[] = [
  /* ── Lesson 1: VPC와 네트워크 설계 ──────────────────────────── */
  {
    id: 'vpc-network',
    title: 'VPC와 네트워크 설계',
    description: 'VPC, CIDR, 서브넷, Internet Gateway로 AWS 네트워크 기초 다지기',
    categoryId: 'infra',
    order: 1,
    xpReward: 25,
    questions: [
      {
        id: 'vpc-1',
        type: 'multiple-choice',
        question: 'CIDR 표기법 10.0.0.0/24가 나타내는 IP 주소 범위는?',
        options: [
          '10.0.0.0 ~ 10.0.0.255 (256개)',
          '10.0.0.0 ~ 10.0.255.255 (65,536개)',
          '10.0.0.0 ~ 10.255.255.255 (약 1,600만 개)',
          '10.0.0.0 하나만',
        ],
        correctIndex: 0,
        explanation:
          '/24는 앞 24비트가 네트워크 주소이므로 나머지 8비트(2⁸ = 256개)만큼 IP를 사용할 수 있습니다. /16은 65,536개, /32는 IP 하나입니다.',
      },
      {
        id: 'vpc-2',
        type: 'true-false',
        question:
          'Public Subnet과 Private Subnet의 차이는 서브넷 이름이 아니라, 라우팅 테이블에 Internet Gateway 경로가 있느냐로 결정된다.',
        correctAnswer: true,
        explanation:
          '서브넷 자체에 "공개/비공개" 속성은 없습니다. 라우팅 테이블에 0.0.0.0/0 → IGW 경로가 있으면 Public, 없으면 Private입니다. IGW 없이는 공인 IP가 있어도 인터넷 통신이 불가합니다.',
      },
      {
        id: 'vpc-3',
        type: 'fill-in-blank',
        question:
          'VPC 라우팅 테이블에서 "모든 외부 트래픽"을 Internet Gateway로 보내는 규칙의 대상 CIDR은?',
        codeTemplate:
          'Public Subnet 라우팅 테이블:\n  10.0.0.0/16 → local\n  ___ → igw-abc123',
        options: ['10.0.0.0/16', '0.0.0.0/0', '192.168.0.0/24', '10.0.1.0/24'],
        correctOption: '0.0.0.0/0',
        explanation:
          '0.0.0.0/0은 "모든 IP 주소"를 의미합니다. VPC 내부(10.0.0.0/16 → local)에 해당하지 않는 모든 트래픽을 IGW로 보내는 규칙입니다.',
      },
      {
        id: 'vpc-4',
        type: 'multiple-choice',
        question: 'ALB를 생성할 때 최소 2개의 서브넷을 선택해야 하는 이유는?',
        options: [
          '트래픽을 더 빠르게 처리하기 위해',
          '하나의 AZ에 장애가 생겨도 서비스를 유지하기 위해',
          'AWS 정책상 무조건 2개 이상이어야 하므로',
          '비용 절감을 위해',
        ],
        correctIndex: 1,
        explanation:
          'ALB는 고가용성을 위해 여러 AZ에 걸쳐야 합니다. 서브넷 하나 = AZ 하나이므로, 하나의 AZ 데이터센터에 장애가 발생하면 나머지 AZ에서 트래픽을 처리할 수 있습니다.',
      },
      {
        id: 'vpc-5',
        type: 'true-false',
        question:
          'Internet Gateway를 VPC에 연결하면 VPC 내 모든 인스턴스가 자동으로 인터넷에 접근할 수 있다.',
        correctAnswer: false,
        explanation:
          'IGW를 연결한 후에도 해당 서브넷의 라우팅 테이블에 0.0.0.0/0 → IGW 규칙을 추가해야 하고, 인스턴스에 공인 IP(또는 Elastic IP)도 있어야 합니다.',
      },
      {
        id: 'vpc-6',
        type: 'multiple-choice',
        question: 'VPC 설계 시 서브넷 CIDR이 서로 겹치면 안 되는 이유는?',
        options: [
          'AWS 콘솔에서 오류가 발생하므로',
          '라우팅이 모호해져 패킷이 올바른 서브넷으로 전달되지 않으므로',
          '보안 그룹이 정상 작동하지 않으므로',
          '비용이 두 배로 과금되므로',
        ],
        correctIndex: 1,
        explanation:
          'CIDR이 겹치면 라우터가 패킷을 어떤 서브넷으로 보낼지 결정할 수 없습니다. VPC Peering에서도 두 VPC의 CIDR이 겹치면 연결 자체가 불가능합니다.',
      },
      {
        id: 'vpc-7',
        type: 'fill-in-blank',
        question:
          '다음 VPC 구성에서 Private Subnet A의 CIDR 블록으로 적절한 것은?',
        codeTemplate:
          'VPC: 10.0.0.0/16\n├── Public  Subnet A: 10.0.1.0/24\n├── Public  Subnet B: 10.0.3.0/24\n└── Private Subnet A: ___',
        options: ['10.0.1.0/24', '10.0.2.0/24', '192.168.0.0/24', '10.1.0.0/24'],
        correctOption: '10.0.2.0/24',
        explanation:
          'VPC CIDR(10.0.0.0/16) 안에 포함되어야 하며, 기존 서브넷(10.0.1.0/24, 10.0.3.0/24)과 겹치지 않아야 합니다. 192.168.0.0/24와 10.1.0.0/24는 VPC 범위 밖입니다.',
      },
    ],
  },

  /* ── Lesson 2: 보안 그룹과 방화벽 ──────────────────────────── */
  {
    id: 'security-firewall',
    title: '보안 그룹과 방화벽',
    description: 'Security Group, NACL, 포트, OSI 계층별 보안의 차이 이해하기',
    categoryId: 'infra',
    order: 2,
    xpReward: 25,
    questions: [
      {
        id: 'sec-1',
        type: 'multiple-choice',
        question: 'Security Group과 NACL의 핵심 차이점으로 올바른 것은?',
        options: [
          'SG는 서브넷 레벨, NACL은 인스턴스 레벨에서 동작한다',
          'SG는 Stateful이라 응답을 자동 허용하지만, NACL은 Stateless라 양방향 규칙을 각각 설정해야 한다',
          'SG는 Deny 규칙을 지원하지만 NACL은 Allow만 지원한다',
          'SG와 NACL은 동일한 기능이지만 적용 범위만 다르다',
        ],
        correctIndex: 1,
        explanation:
          'SG는 인스턴스 레벨·Stateful·Allow만 가능. NACL은 서브넷 레벨·Stateless·Allow+Deny 모두 가능. Stateful/Stateless 차이가 실무에서 가장 중요합니다.',
      },
      {
        id: 'sec-2',
        type: 'true-false',
        question:
          'NACL에서 아웃바운드 "모든 트래픽"을 허용해야 하는 이유는 HTTP 응답이 클라이언트의 임시 포트(ephemeral port)로 나가기 때문이다.',
        correctAnswer: true,
        explanation:
          'HTTP 응답은 클라이언트가 자동 할당받은 임시 포트(Linux 기준 32768-60999)로 나갑니다. 이 번호를 미리 알 수 없으므로 NACL에서는 전체 범위를 열어야 합니다. SG는 Stateful이라 이 문제가 없습니다.',
      },
      {
        id: 'sec-3',
        type: 'fill-in-blank',
        question: 'SSH 접속에 사용되는 기본 포트 번호는?',
        codeTemplate:
          'Bastion SG 인바운드 규칙:\n  프로토콜: TCP\n  포트: ___\n  소스: 관리자 IP',
        options: ['22', '80', '443', '3306'],
        correctOption: '22',
        explanation:
          'SSH는 TCP 22번 포트를 사용합니다. HTTP는 80, HTTPS는 443, MySQL은 3306번입니다. Bastion Host에는 SSH(22)만 최소한으로 열어야 합니다.',
      },
      {
        id: 'sec-4',
        type: 'multiple-choice',
        question:
          'Security Group에서 소스로 다른 SG의 ID를 지정하는 이유는?',
        options: [
          'IP 주소를 외울 필요가 없어서',
          'Auto Scaling으로 인스턴스가 늘어나도 IP가 아닌 역할 기반으로 접근을 제어할 수 있어서',
          'AWS에서 권장하는 방식이라서',
          'NACL에서는 SG를 지정할 수 없어서',
        ],
        correctIndex: 1,
        explanation:
          'IP 기반 규칙은 ASG로 인스턴스가 늘어날 때마다 수정이 필요합니다. SG를 소스로 지정하면 해당 SG가 연결된 모든 인스턴스가 자동으로 허용됩니다. 역할 기반 접근 제어의 핵심 패턴입니다.',
      },
      {
        id: 'sec-5',
        type: 'true-false',
        question:
          'Security Group은 허용(Allow) 규칙만 설정할 수 있고, 거부(Deny) 규칙은 설정할 수 없다.',
        correctAnswer: true,
        explanation:
          'SG는 화이트리스트 방식으로, 명시적으로 허용한 트래픽만 통과시킵니다. 특정 IP를 차단하려면 NACL의 Deny 규칙을 사용해야 합니다.',
      },
      {
        id: 'sec-6',
        type: 'multiple-choice',
        question:
          'WAF가 Security Group으로는 막을 수 없는 공격을 차단할 수 있는 이유는?',
        options: [
          'WAF가 더 비싸기 때문',
          'SG는 L3/L4(IP, 포트) 레벨이지만, WAF는 L7(HTTP 내용)을 분석할 수 있기 때문',
          'WAF가 더 빠르기 때문',
          'SG는 인바운드만 보지만 WAF는 아웃바운드도 보기 때문',
        ],
        correctIndex: 1,
        explanation:
          '443 포트가 열려 있으면 SG는 그 안의 SQL Injection 패턴을 볼 수 없습니다. WAF는 HTTP 페이로드를 파싱해 악성 패턴을 차단합니다. OSI 계층이 다른 서비스가 서로 다른 역할을 하는 대표적인 예입니다.',
      },
      {
        id: 'sec-7',
        type: 'fill-in-blank',
        question: '다음 NACL 규칙에서 빈칸에 들어갈 포트 범위는?',
        codeTemplate:
          'NACL 인바운드 규칙:\n  100  HTTP(80)    ALLOW\n  110  HTTPS(443)  ALLOW\n  120  TCP(___) ALLOW  ← 응답 수신용\n  *    ALL         DENY',
        options: ['22', '80-443', '1024-65535', '3000-3999'],
        correctOption: '1024-65535',
        explanation:
          '임시 포트(ephemeral port) 범위인 1024-65535를 열어야 합니다. NACL은 Stateless라 클라이언트의 응답 포트도 명시적으로 허용해야 합니다.',
      },
    ],
  },

  /* ── Lesson 3: EC2와 서버 관리 ──────────────────────────────── */
  {
    id: 'ec2-server',
    title: 'EC2와 서버 관리',
    description: 'EC2, EBS, Elastic IP, SSM으로 서버를 안전하고 효율적으로 운영하기',
    categoryId: 'infra',
    order: 3,
    xpReward: 25,
    questions: [
      {
        id: 'ec2-1',
        type: 'multiple-choice',
        question:
          'SSH 대신 SSM(Session Manager)으로 EC2에 접속하는 가장 큰 보안상 이점은?',
        options: [
          '접속 속도가 더 빠르다',
          '22번 포트를 열지 않아도 되어 공격 면적이 줄어든다',
          '비밀번호 없이 접속할 수 있다',
          '여러 명이 동시에 접속할 수 있다',
        ],
        correctIndex: 1,
        explanation:
          'SSH는 인바운드 22번 포트를 열어야 해 공격 면적이 늘어납니다. SSM은 EC2가 HTTPS(443)로 AWS API에 아웃바운드 연결하는 방식이라 인바운드 포트를 열 필요가 없고, 접근 로그도 CloudTrail에 자동 기록됩니다.',
      },
      {
        id: 'ec2-2',
        type: 'true-false',
        question:
          'EC2 인스턴스를 중지(Stop)했다가 다시 시작(Start)하면 기본 공인 IP가 변경된다.',
        correctAnswer: true,
        explanation:
          '기본 공인 IP는 인스턴스 중지/시작 시 변경됩니다. IP를 고정하려면 Elastic IP를 연결해야 합니다. Private IP는 중지/시작 시에도 유지됩니다.',
      },
      {
        id: 'ec2-3',
        type: 'fill-in-blank',
        question:
          'EBS 볼륨 크기를 AWS 콘솔에서 늘린 후 OS에서 ext4 파일시스템을 확장하는 명령은?',
        codeTemplate:
          '# 파티션 확장 후\nsudo ___ /dev/xvda1  # ext4 파일시스템',
        options: ['resize2fs', 'mkfs', 'fdisk', 'mount'],
        correctOption: 'resize2fs',
        explanation:
          'EBS는 블록 스토리지라 콘솔에서 용량만 늘어나고, 파일시스템은 OS가 직접 관리합니다. ext4는 resize2fs, XFS는 xfs_growfs 명령으로 확장해야 df -h에 반영됩니다.',
      },
      {
        id: 'ec2-4',
        type: 'multiple-choice',
        question: 'Bastion Host에 Elastic IP를 붙이는 가장 실용적인 이유는?',
        options: [
          '성능이 향상된다',
          'IP가 고정되어 SSH 명령, SG 허용 IP, Route53 레코드를 매번 수정할 필요가 없다',
          'Elastic IP는 무료이므로',
          'AWS 정책상 반드시 필요하다',
        ],
        correctIndex: 1,
        explanation:
          'IP가 변경되면 SSH 접속 명령, Security Group의 허용 IP, Route53 A 레코드를 매번 수정해야 합니다. EIP로 고정하면 한 번만 설정하면 됩니다. 단, 연결되지 않은 EIP에는 비용이 발생합니다.',
      },
      {
        id: 'ec2-5',
        type: 'true-false',
        question: 'EC2에 연결되지 않은 Elastic IP는 비용이 발생하지 않는다.',
        correctAnswer: false,
        explanation:
          '연결되지 않은 EIP에는 비용이 발생합니다. IPv4 주소가 한정된 자원이므로 사용하지 않는 IP 점유에 과금합니다. 사용하지 않는 EIP는 즉시 해제해야 합니다.',
      },
      {
        id: 'ec2-6',
        type: 'multiple-choice',
        question:
          'Node.js pm2 클러스터 모드가 하나의 워커 crash 후에도 서비스를 유지할 수 있는 이유는?',
        options: [
          '스레드가 메모리를 공유해서 다른 스레드가 대신 처리한다',
          '각 워커가 독립 프로세스(독립 메모리)라 하나가 죽어도 다른 프로세스에 영향이 없다',
          'pm2가 자동으로 코드를 수정해 오류를 방지한다',
          'Node.js의 이벤트 루프가 오류를 자동 복구한다',
        ],
        correctIndex: 1,
        explanation:
          'pm2 클러스터 모드는 여러 프로세스를 fork합니다. 프로세스는 독립 메모리를 가지므로 하나가 crash해도 다른 프로세스에 영향이 없습니다. pm2 마스터가 새 워커를 fork하는 동안 나머지 워커가 요청을 처리합니다.',
      },
      {
        id: 'ec2-7',
        type: 'fill-in-blank',
        question: 'CPU 집약적 작업에 최적화된 EC2 인스턴스 패밀리는?',
        codeTemplate:
          '인스턴스 타입 선택:\n  t3 → 범용/저렴\n  m5 → 범용 균형\n  ___ → CPU 집약\n  r5 → 메모리 집약',
        options: ['c5', 'd5', 'g5', 'p5'],
        correctOption: 'c5',
        explanation:
          'c는 Compute optimized의 약자로 CPU 집약적 작업에 최적화되어 있습니다. r은 RAM(메모리), t는 범용 버스트, m은 균형입니다.',
      },
    ],
  },

  /* ── Lesson 4: DNS와 HTTPS ─────────────────────────────────── */
  {
    id: 'dns-https',
    title: 'DNS와 HTTPS',
    description: 'DNS 동작 원리, Route53, ACM 인증서, TLS 오프로딩까지',
    categoryId: 'infra',
    order: 4,
    xpReward: 30,
    questions: [
      {
        id: 'dns-1',
        type: 'multiple-choice',
        question:
          'DNS 조회 시 "google.com의 IP가 뭐야?"라는 질문에 최종적으로 답을 주는 서버는?',
        options: [
          'Root Name Server',
          'TLD Name Server (.com 담당)',
          'Authoritative Name Server (google.com 담당)',
          'ISP Recursive Resolver',
        ],
        correctIndex: 2,
        explanation:
          'DNS는 계층적으로 동작합니다. Recursive Resolver → Root NS → TLD NS → Authoritative NS(최종 IP 반환) 순서입니다. 마치 도서관 사서가 점점 더 전문화된 사서에게 물어보는 것과 같습니다.',
      },
      {
        id: 'dns-2',
        type: 'true-false',
        question:
          'CloudFront용 ACM 인증서는 ALB가 있는 리전이 아니라 반드시 us-east-1에서 생성해야 한다.',
        correctAnswer: true,
        explanation:
          'CloudFront는 글로벌 서비스이므로 설정을 us-east-1에서 관리합니다. ACM 인증서도 us-east-1에서 만들어야 합니다. ALB용 인증서는 ALB가 있는 리전에서 만들면 됩니다.',
      },
      {
        id: 'dns-3',
        type: 'fill-in-blank',
        question: '도메인을 IPv4 주소로 직접 매핑하는 DNS 레코드 타입은?',
        codeTemplate:
          'Route53 레코드 설정:\n  레코드 이름: api.example.com\n  타입: ___\n  값: 52.78.100.1',
        options: ['A', 'CNAME', 'MX', 'TXT'],
        correctOption: 'A',
        explanation:
          'A 레코드는 도메인을 IPv4 주소로 매핑합니다. CNAME은 도메인→다른 도메인, MX는 메일 서버, TXT는 텍스트(SPF, DKIM 등) 용도입니다.',
      },
      {
        id: 'dns-4',
        type: 'multiple-choice',
        question:
          'Route53에서 루트 도메인(example.com)에 ALB를 연결할 때 CNAME 대신 Alias 레코드를 사용하는 이유는?',
        options: [
          'Alias가 더 빠르기 때문',
          'RFC 표준상 CNAME은 루트 도메인에 사용할 수 없기 때문',
          'Alias는 무료이고 CNAME은 유료이기 때문',
          'CNAME은 AWS 서비스에 연결할 수 없기 때문',
        ],
        correctIndex: 1,
        explanation:
          'CNAME은 RFC 표준에 따라 루트 도메인(example.com)에 사용할 수 없습니다. Alias는 AWS 전용 확장으로 루트 도메인에도 사용 가능하며, ALB의 IP가 변경되면 자동으로 추적합니다.',
      },
      {
        id: 'dns-5',
        type: 'true-false',
        question:
          'TLS 오프로딩을 사용하면 ALB가 TLS를 처리하므로 앱 서버 코드에 HTTPS 로직이 필요 없다.',
        correctAnswer: true,
        explanation:
          'ALB에서 HTTPS(443)를 받아 복호화하고 백엔드에는 HTTP(80 또는 3000)로 전달합니다. 인증서 관리도 ALB + ACM에서 자동 처리하므로 앱 서버를 늘려도 인증서 추가 작업이 불필요합니다.',
      },
      {
        id: 'dns-6',
        type: 'multiple-choice',
        question:
          'EC2 키 페어에서 AWS가 공개키를 인스턴스에, .pem(개인키)을 사용자에게 주는 원리는?',
        options: [
          '공개키가 더 안전하므로',
          '개인키를 가진 사람만 "공개키의 주인"임을 증명할 수 있는 비대칭 암호화 원리',
          'AWS가 개인키를 백업해두기 위해',
          '공개키는 용량이 커서 서버에 두는 것이 효율적이므로',
        ],
        correctIndex: 1,
        explanation:
          '비대칭 암호화에서 공개키는 자물쇠, 개인키는 열쇠입니다. 누구나 공개키로 암호화할 수 있지만 개인키로만 복호화할 수 있습니다. SSH 접속 시 .pem으로 "이 서버의 주인"임을 증명합니다. 개인키를 잃으면 접속 불가입니다.',
      },
      {
        id: 'dns-7',
        type: 'fill-in-blank',
        question: 'HTTPS가 사용하는 기본 포트 번호는?',
        codeTemplate:
          'ALB 리스너 설정:\n  HTTP  → 포트 80\n  HTTPS → 포트 ___',
        options: ['443', '8080', '3000', '22'],
        correctOption: '443',
        explanation:
          'HTTPS는 443번 포트를 사용합니다. ALB에서 HTTPS(443)를 받아 TLS 처리 후 백엔드에는 HTTP로 전달하는 것이 TLS 오프로딩 패턴입니다.',
      },
    ],
  },

  /* ── Lesson 5: 로드밸런싱과 고가용성 ───────────────────────── */
  {
    id: 'load-balancing',
    title: '로드밸런싱과 고가용성',
    description: 'ALB/NLB, 스케일링 전략, AMI, Auto Scaling Group 마스터하기',
    categoryId: 'infra',
    order: 5,
    xpReward: 30,
    questions: [
      {
        id: 'lb-1',
        type: 'multiple-choice',
        question:
          'URL 경로 기반으로 /api/*는 백엔드로, /static/*은 S3로 라우팅해야 할 때 적합한 로드밸런서는?',
        options: [
          'NLB (Network Load Balancer)',
          'ALB (Application Load Balancer)',
          'CLB (Classic Load Balancer)',
          'Gateway Load Balancer',
        ],
        correctIndex: 1,
        explanation:
          'ALB는 L7(HTTP) 로드밸런서로 URL 경로, 호스트 헤더, HTTP 메서드 기반 라우팅이 가능합니다. NLB는 L4(TCP/UDP)라 HTTP 내용을 볼 수 없습니다.',
      },
      {
        id: 'lb-2',
        type: 'true-false',
        question:
          '로드밸런서 환경에서 세션을 서버 메모리에 저장하면, 요청이 다른 서버로 가면 세션이 없는 문제가 생긴다.',
        correctAnswer: true,
        explanation:
          'Round Robin 등의 알고리즘은 요청을 여러 서버에 분산하므로, 같은 사용자의 연속 요청이 다른 서버로 갈 수 있습니다. 세션을 Redis(ElastiCache)에 저장하면 모든 서버에서 공유할 수 있습니다.',
      },
      {
        id: 'lb-3',
        type: 'fill-in-blank',
        question:
          'ASG에서 CPU 사용률 목표값을 설정해 자동 조절하는 스케일링 정책은?',
        codeTemplate:
          'ASG 스케일링 정책:\n  정책 유형: ___\n  대상 메트릭: CPUUtilization\n  목표값: 70%',
        options: ['Target Tracking', 'Step Scaling', 'Simple Scaling', 'Scheduled'],
        correctOption: 'Target Tracking',
        explanation:
          'Target Tracking은 목표값(예: CPU 70%)을 설정하면 ASG가 자동으로 인스턴스를 조절해 목표를 유지합니다. AWS에서 가장 권장하는 정책입니다.',
      },
      {
        id: 'lb-4',
        type: 'multiple-choice',
        question:
          'ASG에서 Scale Out 임계값을 70%, Scale In을 30%로 비대칭 설정하는 이유는?',
        options: [
          '서버 비용을 절약하기 위해',
          '인스턴스 생성에 수 분이 걸리므로 미리 늘리고, 잦은 증감(thrashing)을 방지하기 위해',
          'AWS 권장 기본값이므로',
          'CPU가 70% 이상이면 서버가 다운되기 때문',
        ],
        correctIndex: 1,
        explanation:
          'Scale Out을 빠르게(70%) 하는 이유는 인스턴스 생성에 수 분이 걸리기 때문입니다. Scale In은 보수적(30%)으로 해서 트래픽 변동 시 인스턴스가 오락가락하는 것을 방지합니다.',
      },
      {
        id: 'lb-5',
        type: 'true-false',
        question:
          'AMI(Amazon Machine Image)에는 애플리케이션 코드뿐 아니라 OS, 설치된 소프트웨어, 설정까지 모두 포함된다.',
        correctAnswer: true,
        explanation:
          'AMI는 EC2 인스턴스의 완전한 스냅샷입니다. OS, 패키지, 설정 모두 포함되어 ASG로 동일 환경 서버를 자동 확장할 수 있습니다. Docker 이미지와 달리 OS 전체를 포함합니다.',
      },
      {
        id: 'lb-6',
        type: 'multiple-choice',
        question: 'ALB Target Group의 헬스체크가 중요한 이유는?',
        options: [
          '서버 성능을 측정하기 위해',
          '비정상 인스턴스를 자동 제외하고 정상 인스턴스로만 트래픽을 보내기 위해',
          '서버 로그를 수집하기 위해',
          '인스턴스를 자동으로 재시작하기 위해',
        ],
        correctIndex: 1,
        explanation:
          '헬스체크는 주기적으로 인스턴스 상태를 확인합니다. 비정상이면 트래픽을 보내지 않습니다. ECS 서비스와 연동 시 태스크 생성/삭제 시 자동으로 Target Group에 등록/해제됩니다.',
      },
      {
        id: 'lb-7',
        type: 'fill-in-blank',
        question:
          'ECS 서비스에서 태스크 수를 항상 유지하는 역할은 무엇과 비유할 수 있나요?',
        codeTemplate:
          'ECS 계층 구조:\n  태스크 정의 = Dockerfile (어떻게 실행)\n  서비스      = ___ (몇 개 유지)\n  태스크      = 실행 중인 서버',
        options: ['pm2', 'nginx', 'docker', 'kubernetes'],
        correctOption: 'pm2',
        explanation:
          'ECS 서비스는 지정된 수의 태스크를 항상 유지합니다. pm2가 Node.js 프로세스를 지정 수만큼 유지하는 것과 같습니다. 태스크가 죽으면 서비스가 자동으로 새 태스크를 시작합니다.',
      },
    ],
  },

  /* ── Lesson 6: IAM과 접근 제어 ─────────────────────────────── */
  {
    id: 'iam-access',
    title: 'IAM과 접근 제어',
    description: 'IAM Role/Policy, Secrets Manager, Parameter Store로 안전하게 권한 관리하기',
    categoryId: 'infra',
    order: 6,
    xpReward: 30,
    questions: [
      {
        id: 'iam-1',
        type: 'multiple-choice',
        question:
          'EC2에 IAM Role을 붙이는 것이 코드에 AWS_ACCESS_KEY_ID를 직접 쓰는 것보다 안전한 이유는?',
        options: [
          'IAM Role이 더 빠르기 때문',
          'Role은 STS를 통해 임시 자격증명을 발급해 영구 키 노출 위험이 없기 때문',
          'Role은 무료이고 Access Key는 유료이기 때문',
          'Role은 더 많은 권한을 줄 수 있기 때문',
        ],
        correctIndex: 1,
        explanation:
          '코드에 Access Key를 쓰면 GitHub 유출 위험이 있습니다. IAM Role은 EC2 메타데이터 서버(169.254.169.254)에서 자동으로 임시 키를 받아 SDK가 투명하게 사용합니다.',
      },
      {
        id: 'iam-2',
        type: 'true-false',
        question:
          'IAM Role은 STS를 통해 임시 자격증명을 발급하므로, 영구적인 키가 존재하지 않는다.',
        correctAnswer: true,
        explanation:
          'IAM Role은 영구 키 없이 STS(Security Token Service)를 통해 시간 제한이 있는 임시 자격증명을 발급합니다. 최소 권한 원칙(Principle of Least Privilege)과 함께 AWS 보안의 핵심입니다.',
      },
      {
        id: 'iam-3',
        type: 'fill-in-blank',
        question: '다음 IAM Policy에서 S3 버킷 읽기만 허용하는 Action은?',
        codeTemplate:
          '{\n  "Effect": "Allow",\n  "Action": ["___"],\n  "Resource": "arn:aws:s3:::my-bucket/*"\n}',
        options: ['s3:GetObject', 's3:PutObject', 's3:DeleteObject', 's3:*'],
        correctOption: 's3:GetObject',
        explanation:
          's3:GetObject는 객체 읽기 권한입니다. 최소 권한 원칙에 따라 필요한 Action만 명시합니다. s3:*는 모든 S3 작업을 허용하므로 위험합니다.',
      },
      {
        id: 'iam-4',
        type: 'multiple-choice',
        question:
          'Secrets Manager와 Parameter Store의 핵심 차이점으로 올바른 것은?',
        options: [
          'Secrets Manager는 무료이고 Parameter Store는 유료이다',
          'Secrets Manager는 자동 로테이션과 크로스 계정 공유를 지원하지만 Parameter Store는 지원하지 않는다',
          'Parameter Store가 더 보안이 좋다',
          '두 서비스는 완전히 동일한 기능을 제공한다',
        ],
        correctIndex: 1,
        explanation:
          'DB 비밀번호처럼 자동 로테이션이 필요하면 Secrets Manager, 단순 설정값은 Parameter Store(무료 티어 있음)로 비용을 절감합니다.',
      },
      {
        id: 'iam-5',
        type: 'true-false',
        question:
          'ECS Task Definition에서 Secrets Manager ARN을 참조하면, 값이 변경되어도 재배포만 하면 새 값이 자동 적용된다.',
        correctAnswer: true,
        explanation:
          'ECS 에이전트가 태스크 시작 시 SM에서 값을 가져와 환경변수로 주입합니다. SM에서 값을 변경한 후 서비스를 재배포하면 새 태스크가 최신 값을 받습니다.',
      },
      {
        id: 'iam-6',
        type: 'multiple-choice',
        question:
          'Parameter Store에서 환경별 설정을 관리하기에 적합한 구조는?',
        options: [
          '모든 설정을 하나의 키에 JSON으로 저장',
          '/app/prod/db-host, /app/dev/db-host처럼 계층적 경로로 구분',
          '환경별로 다른 AWS 계정을 사용',
          '설정 파일을 S3에 업로드',
        ],
        correctIndex: 1,
        explanation:
          'Parameter Store는 계층 구조를 지원합니다. 환경별로 경로를 나누면 IAM 정책으로 환경별 접근 권한을 세밀하게 제어할 수 있습니다.',
      },
      {
        id: 'iam-7',
        type: 'fill-in-blank',
        question: 'WAF가 동작하는 OSI 계층은?',
        codeTemplate:
          '보안 서비스별 동작 계층:\n  Security Group → L3/L4 (IP, 포트)\n  WAF           → ___ (HTTP 내용 분석)',
        options: ['L2', 'L4', 'L7', 'L1'],
        correctOption: 'L7',
        explanation:
          'WAF는 L7(응용 계층)에서 HTTP 요청 내용을 분석합니다. SQL Injection, XSS 같은 패턴을 감지해 차단합니다. SG(L3/L4)와 WAF(L7)는 서로 다른 계층에서 보완적으로 동작합니다.',
      },
    ],
  },

  /* ── Lesson 7: 컨테이너와 배포 ─────────────────────────────── */
  {
    id: 'container-deploy',
    title: '컨테이너와 배포',
    description: 'Docker, ECS/Fargate, ECR, Blue/Green 배포 전략 이해하기',
    categoryId: 'infra',
    order: 7,
    xpReward: 30,
    questions: [
      {
        id: 'ctn-1',
        type: 'multiple-choice',
        question: '컨테이너와 VM(가상머신)의 핵심 차이점은?',
        options: [
          '컨테이너는 OS 커널을 공유해 경량이고, VM은 OS 전체를 포함해 무겁다',
          'VM이 컨테이너보다 더 가볍다',
          '컨테이너는 윈도우에서만 동작한다',
          'VM과 컨테이너는 동일한 기술이다',
        ],
        correctIndex: 0,
        explanation:
          'VM은 OS 전체를 포함해 수 GB, 부팅 수 분. 컨테이너는 OS 커널을 공유하고 프로세스 격리만 해 수십 MB, 부팅 수 초입니다. VM은 건물 전체 임대, 컨테이너는 사무실 임대로 비유할 수 있습니다.',
      },
      {
        id: 'ctn-2',
        type: 'true-false',
        question:
          'Docker 이미지에는 Node.js 버전, 패키지, OS 라이브러리가 모두 포함되어 "내 PC에서는 되는데" 문제를 해결한다.',
        correctAnswer: true,
        explanation:
          'Docker 이미지는 불변 레이어로 앱 실행에 필요한 모든 것을 포함합니다. EC2 AMI와 달리 OS 전체가 아닌 앱+라이브러리만 포함하므로 훨씬 가볍습니다.',
      },
      {
        id: 'ctn-3',
        type: 'fill-in-blank',
        question:
          'ECS의 계층 구조에서 실행 중인 컨테이너 인스턴스를 가리키는 단위는?',
        codeTemplate:
          'ECS 계층:\n  클러스터 (인프라 그룹)\n  └── 서비스 (태스크 유지)\n      └── ___ (실행 중인 인스턴스)\n          └── 컨테이너',
        options: ['태스크', '파드', '노드', '워커'],
        correctOption: '태스크',
        explanation:
          '태스크 정의(Task Definition)가 실행 명세이고, 태스크(Task)는 그 정의로 실행된 인스턴스입니다. 서비스가 지정 수의 태스크를 항상 유지하며 ALB와 연동합니다.',
      },
      {
        id: 'ctn-4',
        type: 'multiple-choice',
        question:
          'Fargate를 사용하면 EC2 기반 ECS와 비교해 어떤 관리 부담이 줄어드나요?',
        options: [
          '컨테이너 이미지 빌드',
          '서버(인스턴스)의 프로비저닝과 관리',
          '애플리케이션 코드 작성',
          'IAM 권한 설정',
        ],
        correctIndex: 1,
        explanation:
          'Fargate는 서버리스 컨테이너 실행 방식입니다. EC2 기반 ECS는 인스턴스의 OS 패치, 용량 관리를 직접 해야 하지만, Fargate는 인프라를 AWS가 관리합니다.',
      },
      {
        id: 'ctn-5',
        type: 'true-false',
        question:
          'ECR(Elastic Container Registry)의 이미지는 기본적으로 외부에서 접근할 수 없는 Private Registry이다.',
        correctAnswer: true,
        explanation:
          'ECR은 Docker Hub의 사설 버전입니다. IAM 인증으로만 접근할 수 있어 ECS에서 이미지를 pull할 때 별도 로그인 없이 IAM Role로 자동 인증됩니다.',
      },
      {
        id: 'ctn-6',
        type: 'multiple-choice',
        question: 'Blue/Green 배포가 Rolling 배포보다 안전한 이유는?',
        options: [
          'Blue/Green이 더 빠르기 때문',
          '구버전이 트래픽을 받는 동안 신버전을 충분히 테스트할 수 있고, 문제 시 즉시 롤백이 가능하기 때문',
          'Rolling 배포는 AWS에서 지원하지 않기 때문',
          'Blue/Green이 비용이 더 저렴하기 때문',
        ],
        correctIndex: 1,
        explanation:
          'Blue/Green에서는 구버전이 트래픽을 받으면서 신버전을 완전히 준비하고 테스트합니다. 문제 시 ALB 가중치만 되돌리면 즉시 롤백됩니다. Rolling은 교체된 인스턴스를 되돌리는 작업이 복잡합니다.',
      },
      {
        id: 'ctn-7',
        type: 'fill-in-blank',
        question:
          'ECR에 Docker 이미지를 푸시하기 전에 먼저 실행해야 하는 인증 명령은?',
        codeTemplate:
          'aws ecr ___ --region ap-northeast-2 | \\\n  docker login --username AWS --password-stdin \\\n  123456789.dkr.ecr.ap-northeast-2.amazonaws.com',
        options: [
          'get-login-password',
          'create-repository',
          'describe-images',
          'put-image',
        ],
        correctOption: 'get-login-password',
        explanation:
          'aws ecr get-login-password로 임시 인증 토큰을 받아 docker login에 전달합니다. CI/CD 파이프라인에서는 이 과정을 자동화합니다.',
      },
    ],
  },

  /* ── Lesson 8: 스토리지와 CDN ──────────────────────────────── */
  {
    id: 'storage-cdn',
    title: '스토리지와 CDN',
    description: 'S3, CloudFront, CDN 원리, Lambda@Edge로 콘텐츠 빠르고 안전하게 전달하기',
    categoryId: 'infra',
    order: 8,
    xpReward: 30,
    questions: [
      {
        id: 'cdn-1',
        type: 'multiple-choice',
        question:
          'S3 앞에 CloudFront를 두는 것이 권장되는 이유로 올바르지 않은 것은?',
        options: [
          '전 세계 엣지에서 빠르게 응답할 수 있다',
          'S3를 퍼블릭으로 노출하지 않아도 된다',
          '데이터 전송 비용이 S3 직접 전송보다 저렴하다',
          'S3의 저장 용량이 늘어난다',
        ],
        correctIndex: 3,
        explanation:
          'CloudFront는 속도(엣지 응답), 보안(OAC), 비용(전송 비용 절감), HTTPS를 제공합니다. S3의 저장 용량은 이미 무한 확장되므로 CloudFront와 무관합니다.',
      },
      {
        id: 'cdn-2',
        type: 'true-false',
        question:
          'S3는 자체적으로 커스텀 도메인 HTTPS를 지원하므로 CloudFront가 필수는 아니다.',
        correctAnswer: false,
        explanation:
          'S3 정적 웹호스팅은 HTTP만 지원합니다. 커스텀 도메인 HTTPS는 CloudFront + ACM 인증서가 필요합니다. S3 직접 노출은 HTTP만, 단일 리전, 높은 전송 비용이라는 세 가지 문제가 있습니다.',
      },
      {
        id: 'cdn-3',
        type: 'fill-in-blank',
        question:
          'CloudFront에서 SPA의 /login 경로가 S3에서 403을 반환할 때, 프론트엔드 라우터가 처리하도록 변환하는 HTTP 응답코드는?',
        codeTemplate:
          'CloudFront 커스텀 에러 응답:\n  HTTP 에러코드: 403\n  응답 페이지: /index.html\n  HTTP 응답코드: ___',
        options: ['200', '301', '404', '500'],
        correctOption: '200',
        explanation:
          'SPA에서 /login, /dashboard는 S3에 실제 파일이 없어 403/404가 반환됩니다. 200으로 바꿔 index.html을 반환하면 React Router 같은 프론트엔드 라우터가 경로를 처리합니다.',
      },
      {
        id: 'cdn-4',
        type: 'multiple-choice',
        question:
          'Lambda@Edge와 CloudFront Functions의 가장 핵심적인 차이점은?',
        options: [
          'Lambda@Edge가 더 저렴하다',
          'CF Functions은 네트워크 호출이 불가하지만, Lambda@Edge는 DB 조회나 외부 API 호출이 가능하다',
          'Lambda@Edge는 JavaScript만 지원한다',
          'CF Functions가 더 느리다',
        ],
        correctIndex: 1,
        explanation:
          'CF Functions은 초경량(JS만, 1ms 이하)이지만 네트워크 호출이 불가합니다. Lambda@Edge는 무겁지만 복잡한 로직이 가능합니다. 간단한 헤더 조작은 CF Functions, 복잡한 로직은 Lambda@Edge를 선택합니다.',
      },
      {
        id: 'cdn-5',
        type: 'true-false',
        question:
          'CDN은 오리진의 콘텐츠를 전 세계 엣지 서버에 캐시해 사용자와 가까운 곳에서 응답한다.',
        correctAnswer: true,
        explanation:
          'CDN의 핵심 원리입니다. 서울 사용자는 서울 엣지에서 응답받습니다. Cache-Control 헤더로 캐시 시간을 제어하며, 캐시 히트 시 오리진에 요청이 가지 않아 비용과 지연 모두 감소합니다.',
      },
      {
        id: 'cdn-6',
        type: 'multiple-choice',
        question: 'OAC(Origin Access Control)의 역할은?',
        options: [
          'CloudFront 캐시를 자동 무효화한다',
          'CloudFront에서만 S3에 접근할 수 있도록 제한한다',
          'S3 버킷의 버전 관리를 활성화한다',
          'CloudFront의 로그를 S3에 저장한다',
        ],
        correctIndex: 1,
        explanation:
          'OAC를 설정하면 S3를 퍼블릭으로 열지 않아도 CloudFront가 콘텐츠를 가져올 수 있습니다. S3 직접 접근을 차단하고 반드시 CloudFront를 통해서만 접근하도록 강제하는 보안 패턴입니다.',
      },
      {
        id: 'cdn-7',
        type: 'fill-in-blank',
        question: '비공개 S3 객체에 시간 제한 접근을 허용하는 URL 타입은?',
        codeTemplate:
          'const url = s3.getSignedUrl("getObject", {\n  Bucket: "my-bucket",\n  Key: "secret.pdf",\n  Expires: 3600\n});\n// 이 URL 타입은: ___ URL',
        options: ['Presigned', 'Public', 'Redirect', 'Proxy'],
        correctOption: 'Presigned',
        explanation:
          'Presigned URL은 비공개 S3 객체에 시간 제한 접근을 허용합니다. 만료 시간이 지나면 접근할 수 없습니다. 파일 다운로드나 업로드 링크 생성에 주로 사용됩니다.',
      },
    ],
  },

  /* ── Lesson 9: 데이터베이스와 캐시 ─────────────────────────── */
  {
    id: 'database-cache',
    title: '데이터베이스와 캐시',
    description: 'RDS, ElastiCache, 캐시 패턴, NAT Gateway로 데이터 계층 설계하기',
    categoryId: 'infra',
    order: 9,
    xpReward: 30,
    questions: [
      {
        id: 'db-1',
        type: 'multiple-choice',
        question: 'RDS Multi-AZ 구성의 주된 목적은?',
        options: [
          '읽기 성능을 분산하기 위해',
          '프라이머리 DB 장애 시 자동 페일오버해 서비스를 유지하기 위해',
          '데이터를 여러 리전에 복제하기 위해',
          '비용을 절감하기 위해',
        ],
        correctIndex: 1,
        explanation:
          'Multi-AZ는 다른 AZ에 동기식 복제 스탠바이를 둬 장애 시 1-2분 내에 자동 페일오버합니다. 읽기 분산은 Read Replica입니다. Multi-AZ = 가용성, Read Replica = 성능입니다.',
      },
      {
        id: 'db-2',
        type: 'true-false',
        question:
          'ElastiCache는 순수 캐시 서비스이므로 인스턴스 재시작 시 데이터가 소실될 수 있다.',
        correctAnswer: true,
        explanation:
          'ElastiCache는 캐시 목적의 인메모리 서비스로 재시작 시 데이터가 소실될 수 있습니다. 영속적 저장이 필요하면 MemoryDB를 사용합니다.',
      },
      {
        id: 'db-3',
        type: 'fill-in-blank',
        question: 'Cache-Aside 패턴에서 캐시 미스 시의 흐름을 완성하세요.',
        codeTemplate:
          '1. 앱 → 캐시 확인\n2. 캐시 미스!\n3. 앱 → ___ 조회\n4. 결과를 캐시에 저장\n5. 결과 반환',
        options: ['DB', 'S3', 'Lambda', 'CloudFront'],
        correctOption: 'DB',
        explanation:
          'Cache-Aside: 캐시 확인 → 미스 시 DB 조회 → 캐시 저장(TTL 설정). 읽기가 많고 자주 안 바뀌는 데이터에 효과적입니다. 캐시는 책상 위 자주 쓰는 서류, DB는 파일 캐비닛에 비유할 수 있습니다.',
      },
      {
        id: 'db-4',
        type: 'multiple-choice',
        question:
          'Private Subnet의 인스턴스가 인터넷 API를 호출하되 외부 접속은 차단하려면?',
        options: [
          'Internet Gateway',
          'NAT Gateway',
          'VPN',
          'Direct Connect',
        ],
        correctIndex: 1,
        explanation:
          'NAT Gateway는 Private Subnet에서 인터넷으로의 아웃바운드만 허용하는 단방향 게이트웨이입니다. 회사 공유기가 사설 IP를 공인 IP로 변환하는 것과 동일한 원리입니다.',
      },
      {
        id: 'db-5',
        type: 'true-false',
        question:
          'NAT Gateway는 외부에서 Private Subnet으로의 인바운드 접속도 허용한다.',
        correctAnswer: false,
        explanation:
          'NAT Gateway는 단방향입니다. Private → 외부는 가능하지만 외부 → Private은 불가합니다. Lambda를 VPC에 넣으면 NAT GW의 Elastic IP가 Lambda의 아웃바운드 IP가 됩니다.',
      },
      {
        id: 'db-6',
        type: 'multiple-choice',
        question: 'RDS Read Replica와 Multi-AZ Standby의 차이점은?',
        options: [
          'Read Replica는 동기식, Standby는 비동기식 복제이다',
          'Read Replica는 읽기 분산이 가능하고, Standby는 읽기 불가하며 장애 시에만 승격된다',
          '두 가지는 동일한 기능이다',
          'Standby는 다른 리전에만 만들 수 있다',
        ],
        correctIndex: 1,
        explanation:
          'Multi-AZ Standby는 동기식 복제로 장애 시 자동 페일오버(가용성). Read Replica는 비동기식 복제로 읽기 분산(성능). Aurora는 최대 15개 Read Replica를 지원합니다.',
      },
      {
        id: 'db-7',
        type: 'fill-in-blank',
        question:
          '로드밸런서 환경에서 세션을 모든 서버가 공유하도록 저장하는 서비스는?',
        codeTemplate:
          '문제: 서버 A에 로그인 → 서버 B로 요청 → 세션 없음\n해결: 세션을 ___(Redis)에 저장',
        options: ['ElastiCache', 'RDS', 'S3', 'DynamoDB'],
        correctOption: 'ElastiCache',
        explanation:
          'ElastiCache(Redis)에 세션을 저장하면 모든 서버에서 공유할 수 있어 로드밸런서가 어느 서버로 요청을 보내도 세션이 유지됩니다.',
      },
    ],
  },

  /* ── Lesson 10: 서버리스 컴퓨팅 ────────────────────────────── */
  {
    id: 'serverless',
    title: '서버리스 컴퓨팅',
    description: 'Lambda, SNS, SES로 서버 없이 이벤트 기반 아키텍처 구축하기',
    categoryId: 'infra',
    order: 10,
    xpReward: 30,
    questions: [
      {
        id: 'svl-1',
        type: 'multiple-choice',
        question: 'Lambda의 Cold Start가 발생하는 이유는?',
        options: [
          'Lambda 함수 코드에 버그가 있어서',
          '오래 실행되지 않은 Lambda는 컨테이너가 제거되어 새로 시작해야 하기 때문',
          'Lambda의 메모리 설정이 부족해서',
          'AWS 리전에 장애가 있어서',
        ],
        correctIndex: 1,
        explanation:
          'Lambda는 요청 시 컨테이너를 생성해 코드를 실행합니다. 일정 시간 호출이 없으면 컨테이너가 제거되고 다음 요청 시 새로 시작하므로 첫 응답이 느립니다. Provisioned Concurrency로 완화할 수 있습니다.',
      },
      {
        id: 'svl-2',
        type: 'true-false',
        question: 'Lambda 함수의 최대 실행 시간은 5분이다.',
        correctAnswer: false,
        explanation:
          'Lambda의 최대 실행 시간은 15분(900초)입니다. 15분을 초과하는 작업은 ECS Fargate나 Step Functions로 분리해야 합니다.',
      },
      {
        id: 'svl-3',
        type: 'fill-in-blank',
        question:
          'Lambda를 VPC Private Subnet에 넣었을 때, 외부 API 호출 시 사용되는 고정 IP는 어디서 오나요?',
        codeTemplate:
          'Lambda (Private Subnet)\n  → ___ (Public Subnet)\n  → 인터넷\n\n외부 API에 이 IP를 화이트리스트 등록',
        options: ['NAT Gateway', 'Internet Gateway', 'ALB', 'CloudFront'],
        correctOption: 'NAT Gateway',
        explanation:
          'VPC 내 Lambda가 외부 API를 호출할 때 NAT Gateway의 Elastic IP가 아웃바운드 IP가 됩니다. 기본 Lambda는 AWS 공용 VPC에서 실행돼 Private RDS에 접근 불가합니다.',
      },
      {
        id: 'svl-4',
        type: 'multiple-choice',
        question:
          'CloudWatch 알람을 Lambda에 직접 연결하지 않고 SNS Topic을 중간에 두는 이유는?',
        options: [
          'SNS가 더 빠르기 때문',
          'Topic에 Lambda, 이메일, SMS 등 여러 구독자를 동시에 연결할 수 있고 채널 변경 시 알람 수정이 불필요하기 때문',
          'Lambda가 직접 연결을 지원하지 않기 때문',
          'SNS가 무료이기 때문',
        ],
        correctIndex: 1,
        explanation:
          'SNS는 Pub/Sub 패턴의 허브입니다. Topic에 여러 구독자를 연결하면 알림 채널을 추가/제거할 때 CloudWatch 알람을 수정할 필요 없이 SNS 구독만 변경하면 됩니다.',
      },
      {
        id: 'svl-5',
        type: 'true-false',
        question:
          'SNS는 SQS처럼 메시지를 큐에 저장하고 소비자가 Pull하는 방식이다.',
        correctAnswer: false,
        explanation:
          'SNS는 실시간 Push 방식(Pub/Sub)으로 모든 구독자에게 동시에 메시지를 전달합니다. SQS는 큐에 저장하고 소비자가 Pull하는 방식입니다.',
      },
      {
        id: 'svl-6',
        type: 'multiple-choice',
        question: 'SES에서 DKIM 레코드를 설정하는 이유는?',
        options: [
          '이메일 발송 속도를 높이기 위해',
          '이메일 내용이 전송 중 변조되지 않았음을 수신 서버가 검증하기 위해',
          '이메일 첨부파일 크기를 늘리기 위해',
          '이메일 수신 기능을 활성화하기 위해',
        ],
        correctIndex: 1,
        explanation:
          'SPF는 "발송 서버가 맞다", DKIM은 "내용이 변조되지 않았다", DMARC는 "둘 다 실패 시 처리 방법"을 정의합니다. 세 가지 모두 스팸 분류를 방지하는 필수 설정입니다.',
      },
      {
        id: 'svl-7',
        type: 'fill-in-blank',
        question: 'Lambda@Edge를 배포해야 하는 AWS 리전은?',
        codeTemplate:
          'Lambda@Edge 배포:\n  리전: ___\n  이유: CloudFront가 글로벌 서비스이므로\n  트리거: Viewer Request / Origin Request',
        options: ['us-east-1', 'ap-northeast-2', 'eu-west-1', 'us-west-2'],
        correctOption: 'us-east-1',
        explanation:
          'CloudFront는 글로벌 서비스이므로 설정을 us-east-1에서 관리합니다. Lambda@Edge도 us-east-1에서만 배포 가능하며, 배포 후 전 세계 엣지로 자동 복제됩니다.',
      },
    ],
  },

  /* ── Lesson 11: 모니터링과 알림 ────────────────────────────── */
  {
    id: 'monitoring',
    title: '모니터링과 알림',
    description: 'CloudWatch, Prometheus, Grafana로 인프라와 앱을 통합 모니터링하기',
    categoryId: 'infra',
    order: 11,
    xpReward: 25,
    questions: [
      {
        id: 'mon-1',
        type: 'multiple-choice',
        question:
          'EC2의 메모리 사용량이 기본 CloudWatch 메트릭에 포함되지 않는 이유는?',
        options: [
          '메모리 모니터링은 유료 기능이라서',
          'AWS는 하이퍼바이저(인스턴스 외부)에서 메트릭을 수집하는데 메모리는 OS 내부 정보라 볼 수 없기 때문',
          '메모리 사용량은 중요하지 않기 때문',
          'EC2가 메모리를 사용하지 않기 때문',
        ],
        correctIndex: 1,
        explanation:
          'CPU, 네트워크는 하이퍼바이저에서 수집 가능하지만, 메모리와 디스크는 OS 내부 정보입니다. CloudWatch Agent를 EC2에 설치해야 CWAgent 네임스페이스에서 메모리 메트릭을 확인할 수 있습니다.',
      },
      {
        id: 'mon-2',
        type: 'true-false',
        question:
          'Prometheus는 대상(Target)에서 주기적으로 메트릭을 가져오는 Pull 방식으로 동작한다.',
        correctAnswer: true,
        explanation:
          'Prometheus는 Pull 방식으로 Node Exporter 등의 타겟에서 주기적으로(예: 15초) 메트릭을 수집합니다. PromQL로 쿼리하며 Grafana에 연결해 시각화합니다.',
      },
      {
        id: 'mon-3',
        type: 'fill-in-blank',
        question:
          'CloudWatch 알람 → Slack 알림의 표준 파이프라인을 완성하세요.',
        codeTemplate:
          'CloudWatch 알람 (CPU > 70%)\n  → ___ Topic\n  → Lambda\n  → Slack Webhook',
        options: ['SNS', 'SQS', 'EventBridge', 'CloudTrail'],
        correctOption: 'SNS',
        explanation:
          'CloudWatch 알람 → SNS → Lambda → Slack Webhook이 AWS 모니터링 알림의 표준 패턴입니다. SNS를 중간에 두면 다양한 채널을 쉽게 추가할 수 있습니다.',
      },
      {
        id: 'mon-4',
        type: 'multiple-choice',
        question:
          'CloudWatch와 Prometheus/Grafana를 병행하는 이유는?',
        options: [
          '비용 절감을 위해',
          'CloudWatch는 AWS 리소스 메트릭에, Prometheus는 앱 레벨 커스텀 메트릭에 각각 최적화되어 있기 때문',
          'CloudWatch가 곧 서비스 종료 예정이라서',
          'Prometheus가 AWS 공식 서비스이므로',
        ],
        correctIndex: 1,
        explanation:
          'CloudWatch는 EC2, RDS 등 AWS 리소스 메트릭을 자동 수집합니다. Prometheus는 앱 레벨 커스텀 메트릭에 유연합니다. Grafana는 두 소스를 하나의 대시보드에서 통합해 볼 수 있습니다.',
      },
      {
        id: 'mon-5',
        type: 'true-false',
        question:
          'CloudWatch Agent는 EC2 인스턴스 외부에서 설치 없이 자동으로 메모리 메트릭을 수집한다.',
        correctAnswer: false,
        explanation:
          'CloudWatch Agent는 반드시 EC2 내부에 설치해야 합니다. 메모리, 디스크 사용량은 OS 내부 정보이므로 외부에서 수집할 수 없습니다.',
      },
      {
        id: 'mon-6',
        type: 'multiple-choice',
        question:
          'Grafana에서 Node Exporter 대시보드로 가장 널리 사용되는 커뮤니티 대시보드 ID는?',
        options: ['1234', '1860', '9999', '3000'],
        correctIndex: 1,
        explanation:
          'Dashboard ID 1860은 "Node Exporter Full" 커뮤니티 표준 대시보드입니다. CPU, 메모리, 디스크, 네트워크 등 모든 시스템 메트릭을 한눈에 볼 수 있습니다.',
      },
      {
        id: 'mon-7',
        type: 'fill-in-blank',
        question: 'Prometheus 설정에서 Node Exporter의 기본 포트는?',
        codeTemplate:
          "scrape_configs:\n  - job_name: 'node'\n    static_configs:\n      - targets: ['localhost:___']",
        options: ['9100', '3000', '8080', '443'],
        correctOption: '9100',
        explanation:
          'Node Exporter는 기본적으로 9100번 포트에서 메트릭을 노출합니다. Prometheus가 이 포트에 주기적으로 접근해 시스템 메트릭을 수집합니다.',
      },
    ],
  },

  /* ── Lesson 12: IaC와 네트워크 고급 ────────────────────────── */
  {
    id: 'iac-advanced',
    title: 'IaC와 네트워크 고급',
    description: 'CDK, CloudFormation으로 인프라를 코드화하고 VPC Peering으로 네트워크 확장하기',
    categoryId: 'infra',
    order: 12,
    xpReward: 35,
    questions: [
      {
        id: 'iac-1',
        type: 'multiple-choice',
        question: 'CDK가 CloudFormation보다 유리한 핵심 이유는?',
        options: [
          'CDK가 더 빠르게 배포된다',
          '프로그래밍 언어를 사용해 반복문, 조건문, 함수 추상화가 가능하다',
          'CDK는 CloudFormation을 사용하지 않는다',
          'CDK는 무료이고 CF는 유료이다',
        ],
        correctIndex: 1,
        explanation:
          'CloudFormation은 JSON/YAML 선언형이라 20개 서브넷을 만들려면 20번 복붙합니다. CDK는 TypeScript 등으로 for 루프 한 줄이면 됩니다. 내부적으로 CDK가 CF 템플릿을 생성해 실행합니다.',
      },
      {
        id: 'iac-2',
        type: 'true-false',
        question:
          'VPC Peering은 A-B 연결, B-C 연결이 있으면 A-C도 자동으로 통신할 수 있다 (트랜짓 라우팅).',
        correctAnswer: false,
        explanation:
          'VPC Peering은 트랜짓 라우팅을 지원하지 않습니다. A-B, B-C 피어링이 있어도 A-C 직접 통신은 불가합니다. 허브 방식 연결이 필요하면 Transit Gateway를 사용합니다.',
      },
      {
        id: 'iac-3',
        type: 'fill-in-blank',
        question:
          'CDK에서 배포 전에 현재 배포와 코드의 차이를 미리 확인하는 명령은?',
        codeTemplate:
          'npx cdk synth    # CF 템플릿 출력\nnpx cdk ___      # 변경사항 미리보기\nnpx cdk deploy   # 실제 배포',
        options: ['diff', 'plan', 'preview', 'check'],
        correctOption: 'diff',
        explanation:
          'cdk diff는 현재 배포된 인프라와 코드의 차이를 보여줍니다. CloudFormation Change Set과 같은 역할입니다. 배포 전에 반드시 확인해 의도하지 않은 변경을 방지합니다.',
      },
      {
        id: 'iac-4',
        type: 'multiple-choice',
        question:
          'VPC Peering에서 두 VPC의 CIDR이 겹치면 안 되는 이유는?',
        options: [
          'AWS 정책상 허용하지 않기 때문',
          '라우팅이 모호해져 패킷이 어떤 VPC로 가야 할지 결정할 수 없기 때문',
          '비용이 두 배로 과금되기 때문',
          '보안 그룹이 작동하지 않기 때문',
        ],
        correctIndex: 1,
        explanation:
          'VPC-A와 VPC-B가 같은 CIDR이면 라우팅 테이블에서 트래픽을 로컬로 보낼지 피어링으로 보낼지 결정할 수 없습니다. VPC 설계 시 CIDR 충돌을 피하는 것이 기본입니다.',
      },
      {
        id: 'iac-5',
        type: 'true-false',
        question:
          'CDK가 내부적으로 CloudFormation 템플릿을 생성하므로, CDK 배포 오류는 CloudFormation 스택 이벤트에서 확인해야 한다.',
        correctAnswer: true,
        explanation:
          'CDK → CF 템플릿 생성 → AWS에 배포하는 흐름입니다. 배포 오류 시 CloudFormation 콘솔에서 스택 이벤트를 확인해야 정확한 에러 메시지를 볼 수 있습니다.',
      },
      {
        id: 'iac-6',
        type: 'multiple-choice',
        question:
          'VPC가 5개 이상일 때 Transit Gateway가 VPC Peering보다 관리가 쉬운 이유는?',
        options: [
          'Transit Gateway가 더 빠르기 때문',
          'Peering은 N:N 연결이 필요해 연결 수가 급증하지만, Transit GW는 하나의 허브로 모든 VPC를 연결하기 때문',
          'Peering은 AWS에서 더 이상 지원하지 않기 때문',
          'Transit Gateway가 무료이기 때문',
        ],
        correctIndex: 1,
        explanation:
          'VPC 5개를 모두 연결하려면 Peering은 10개(5C2) 연결이 필요합니다. Transit Gateway는 각 VPC가 허브 하나에만 연결하면 되므로 5개입니다. VPC가 늘수록 차이가 커집니다.',
      },
      {
        id: 'iac-7',
        type: 'fill-in-blank',
        question:
          'VPC Peering에서 한쪽 라우팅만 설정하면 발생하는 문제를 완성하세요.',
        codeTemplate:
          'VPC-A → VPC-B 설정:\n  A 라우팅: 10.1.0.0/16 → pcx-xxx  ✓\n  B 라우팅: (미설정)            ✗\n\nA→B 요청은 도착하지만\nB→A ___이/가 못 돌아옴',
        options: ['응답', '요청', '패킷', '헤더'],
        correctOption: '응답',
        explanation:
          'A→B 트래픽과 B→A 응답은 각각 독립적인 라우팅 결정입니다. B의 라우팅 테이블에 A의 CIDR → Peering 경로가 없으면 응답이 돌아오지 않습니다.',
      },
    ],
  },
];
