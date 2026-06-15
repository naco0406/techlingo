import type { Category, Lesson } from '@/types/quiz';
import { infraLessons } from './infra-lessons';

export const curriculum: Category[] = [
  {
    id: 'basic-cs',
    title: 'Basic CS',
    description: '자료구조, 알고리즘, 운영체제, 네트워크',
    icon: 'code',
    color: 'primary',
    lessons: [
      /* ── Lesson 1: 빅오 표기법 ──────────────────────────────── */
      {
        id: 'big-o',
        title: '빅오 표기법',
        description: '알고리즘의 시간 복잡도를 이해하고 비교하기',
        categoryId: 'basic-cs',
        order: 1,
        xpReward: 20,
        questions: [
          {
            id: 'big-o-1',
            type: 'multiple-choice',
            question: 'O(1)은 어떤 의미인가요?',
            options: [
              '입력 크기에 관계없이 일정한 시간',
              '입력 크기에 비례하는 시간',
              '입력의 제곱에 비례하는 시간',
              '로그에 비례하는 시간',
            ],
            correctIndex: 0,
            explanation: 'O(1)은 상수 시간으로, 입력이 아무리 커져도 실행 시간이 변하지 않습니다.',
          },
          {
            id: 'big-o-2',
            type: 'true-false',
            question: 'O(n log n)은 O(n²)보다 느리다.',
            correctAnswer: false,
            explanation: 'n log n은 n²보다 빠릅니다. 예: n=1000일 때 n log n ≈ 10,000, n² = 1,000,000.',
          },
          {
            id: 'big-o-3',
            type: 'multiple-choice',
            question: '다음 중 가장 빠른 시간 복잡도는?',
            options: ['O(n²)', 'O(n log n)', 'O(n)', 'O(log n)'],
            correctIndex: 3,
            explanation: 'O(log n) < O(n) < O(n log n) < O(n²) 순서로 빠릅니다.',
          },
          {
            id: 'big-o-4',
            type: 'fill-in-blank',
            question: '이중 for문의 시간 복잡도를 빅오로 표현하면?',
            codeTemplate: 'for (i=0; i<n; i++)\n  for (j=0; j<n; j++)\n    // → O(___)',
            options: ['n', 'n²', 'log n', '2n'],
            correctOption: 'n²',
            explanation: '바깥 루프 n번 × 안쪽 루프 n번 = n² 반복입니다.',
          },
          {
            id: 'big-o-5',
            type: 'true-false',
            question: 'O(n) + O(n²)를 빅오로 단순화하면 O(n²)이다.',
            correctAnswer: true,
            explanation: '빅오 표기법은 가장 높은 차수의 항만 남기므로 O(n + n²) = O(n²)입니다.',
          },
          {
            id: 'big-o-6',
            type: 'multiple-choice',
            question: '이진 탐색(Binary Search)의 시간 복잡도는?',
            options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'],
            correctIndex: 1,
            explanation: '이진 탐색은 매 단계마다 탐색 범위를 절반으로 줄여 O(log n)입니다.',
          },
        ],
      },

      /* ── Lesson 2: 배열과 연결 리스트 ───────────────────────── */
      {
        id: 'array-linked-list',
        title: '배열과 연결 리스트',
        description: '두 기본 자료구조의 차이점과 활용법',
        categoryId: 'basic-cs',
        order: 2,
        xpReward: 20,
        questions: [
          {
            id: 'arr-1',
            type: 'multiple-choice',
            question: '배열에서 인덱스로 요소에 접근하는 시간 복잡도는?',
            options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'],
            correctIndex: 0,
            explanation: '배열은 연속된 메모리를 사용하므로 인덱스 계산으로 바로 접근 가능합니다.',
          },
          {
            id: 'arr-2',
            type: 'true-false',
            question: '연결 리스트의 맨 앞에 삽입하는 것은 O(n)이다.',
            correctAnswer: false,
            explanation: '연결 리스트 맨 앞 삽입은 head 포인터만 변경하면 되므로 O(1)입니다.',
          },
          {
            id: 'arr-3',
            type: 'fill-in-blank',
            question: 'JavaScript에서 배열 끝에 요소를 추가하는 메서드는?',
            codeTemplate: 'const arr = [1, 2];\narr.___(3);\n// arr = [1, 2, 3]',
            options: ['push', 'pop', 'shift', 'unshift'],
            correctOption: 'push',
            explanation: 'push()는 배열 끝에 요소를 추가합니다. pop()은 제거입니다.',
          },
          {
            id: 'arr-4',
            type: 'multiple-choice',
            question: '배열 중간에 요소를 삽입할 때 시간 복잡도는?',
            options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'],
            correctIndex: 2,
            explanation: '중간 삽입 시 뒤의 요소들을 전부 한 칸씩 밀어야 하므로 O(n)입니다.',
          },
          {
            id: 'arr-5',
            type: 'true-false',
            question: '연결 리스트는 인덱스로 O(1) 접근이 가능하다.',
            correctAnswer: false,
            explanation: '연결 리스트는 순차 접근만 가능합니다. n번째 요소까지 O(n)이 걸립니다.',
          },
        ],
      },

      /* ── Lesson 3: 스택과 큐 ────────────────────────────────── */
      {
        id: 'stack-queue',
        title: '스택과 큐',
        description: 'LIFO와 FIFO 자료구조의 원리와 활용',
        categoryId: 'basic-cs',
        order: 3,
        xpReward: 25,
        questions: [
          {
            id: 'sq-1',
            type: 'multiple-choice',
            question: '스택(Stack)의 특성은?',
            options: ['FIFO (선입선출)', 'LIFO (후입선출)', 'Random Access', 'Priority 기반'],
            correctIndex: 1,
            explanation: '스택은 Last In First Out — 마지막에 넣은 것이 먼저 나옵니다.',
          },
          {
            id: 'sq-2',
            type: 'true-false',
            question: '브라우저의 "뒤로가기" 기능은 큐(Queue)로 구현한다.',
            correctAnswer: false,
            explanation: '뒤로가기는 가장 최근 페이지부터 되돌아가므로 스택(LIFO)으로 구현합니다.',
          },
          {
            id: 'sq-3',
            type: 'fill-in-blank',
            question: '큐에서 요소를 추가하는 연산의 이름은?',
            codeTemplate: 'queue.___(element);\n// 큐의 뒤쪽에 추가',
            options: ['enqueue', 'dequeue', 'push', 'peek'],
            correctOption: 'enqueue',
            explanation: 'enqueue는 큐의 뒤쪽에 추가, dequeue는 앞쪽에서 제거합니다.',
          },
          {
            id: 'sq-4',
            type: 'multiple-choice',
            question: '재귀 함수 호출 시 사용되는 메모리 영역은?',
            options: ['힙(Heap)', '콜 스택(Call Stack)', '큐(Queue)', '레지스터'],
            correctIndex: 1,
            explanation: '함수 호출마다 콜 스택에 프레임이 쌓이고, 반환 시 제거됩니다.',
          },
          {
            id: 'sq-5',
            type: 'true-false',
            question: '프린터 대기열은 큐(Queue)로 구현하는 것이 적절하다.',
            correctAnswer: true,
            explanation: '먼저 요청한 인쇄가 먼저 처리되어야 하므로 FIFO 구조인 큐가 적합합니다.',
          },
          {
            id: 'sq-6',
            type: 'fill-in-blank',
            question: '스택에서 요소를 제거하지 않고 맨 위를 확인하는 연산은?',
            codeTemplate: 'const top = stack.___();\n// 제거하지 않고 확인만',
            options: ['peek', 'pop', 'push', 'top'],
            correctOption: 'peek',
            explanation: 'peek은 스택 최상단을 확인만 하고, pop은 제거까지 합니다.',
          },
          {
            id: 'sq-7',
            type: 'multiple-choice',
            question: '다음 중 큐(Queue)를 활용하는 대표적인 예시는?',
            options: ['Ctrl+Z 실행취소', 'BFS 너비 우선 탐색', 'DFS 깊이 우선 탐색', '재귀 호출'],
            correctIndex: 1,
            explanation: 'BFS는 큐를 사용하여 같은 레벨의 노드를 먼저 탐색합니다.',
          },
        ],
      },

      /* ── Lesson 4: 해시 테이블 ──────────────────────────────── */
      {
        id: 'hash-table',
        title: '해시 테이블',
        description: '해시 함수, 충돌 해결, 활용 사례',
        categoryId: 'basic-cs',
        order: 4,
        xpReward: 25,
        questions: [
          {
            id: 'ht-1',
            type: 'multiple-choice',
            question: '해시 테이블에서 키로 값을 찾는 평균 시간 복잡도는?',
            options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'],
            correctIndex: 0,
            explanation: '해시 함수로 인덱스를 직접 계산하므로 평균 O(1)에 접근 가능합니다.',
          },
          {
            id: 'ht-2',
            type: 'true-false',
            question: '해시 충돌(collision)은 절대 발생하지 않도록 설계해야 한다.',
            correctAnswer: false,
            explanation: '충돌은 불가피합니다. 체이닝이나 오픈 어드레싱으로 "해결"하는 것이 핵심입니다.',
          },
          {
            id: 'ht-3',
            type: 'fill-in-blank',
            question: '해시 테이블에서 키를 인덱스로 변환하는 함수는?',
            codeTemplate: 'index = ___(key) % table_size',
            options: ['hash', 'sort', 'search', 'encode'],
            correctOption: 'hash',
            explanation: '해시 함수(hash function)는 키를 고정 크기의 정수값으로 변환합니다.',
          },
          {
            id: 'ht-4',
            type: 'multiple-choice',
            question: '해시 충돌을 해결하는 "체이닝(Chaining)" 방식은?',
            options: [
              '같은 인덱스에 연결 리스트로 저장',
              '다음 빈 슬롯을 찾아 저장',
              '테이블 크기를 2배로 늘림',
              '충돌 시 기존 값을 덮어씀',
            ],
            correctIndex: 0,
            explanation: '체이닝은 같은 버킷에 연결 리스트를 두어 여러 값을 저장합니다.',
          },
          {
            id: 'ht-5',
            type: 'multiple-choice',
            question: 'JavaScript에서 해시 테이블 역할을 하는 것은?',
            options: ['Array', 'Object / Map', 'Set', 'WeakRef'],
            correctIndex: 1,
            explanation: 'JS의 Object와 Map은 내부적으로 해시 테이블 기반으로 키-값을 저장합니다.',
          },
          {
            id: 'ht-6',
            type: 'true-false',
            question: '해시 테이블의 최악의 경우 탐색 시간은 O(n)이다.',
            correctAnswer: true,
            explanation: '모든 키가 같은 버킷에 충돌하면 연결 리스트 순회와 같아져 O(n)이 됩니다.',
          },
        ],
      },

      /* ── Lesson 5: HTTP와 네트워크 기초 ─────────────────────── */
      {
        id: 'http-network',
        title: 'HTTP와 네트워크 기초',
        description: 'HTTP 프로토콜, 상태 코드, HTTPS의 이해',
        categoryId: 'basic-cs',
        order: 5,
        xpReward: 30,
        questions: [
          {
            id: 'net-1',
            type: 'multiple-choice',
            question: 'HTTP 상태 코드 404는 무엇을 의미하나요?',
            options: ['서버 에러', '리소스를 찾을 수 없음', '인증 필요', '리다이렉트'],
            correctIndex: 1,
            explanation: '404 Not Found는 요청한 리소스가 서버에 존재하지 않음을 의미합니다.',
          },
          {
            id: 'net-2',
            type: 'true-false',
            question: 'HTTPS는 HTTP에 SSL/TLS 암호화를 추가한 것이다.',
            correctAnswer: true,
            explanation: 'HTTPS = HTTP + SSL/TLS. 데이터를 암호화하여 도청과 변조를 방지합니다.',
          },
          {
            id: 'net-3',
            type: 'fill-in-blank',
            question: 'HTTP에서 데이터를 서버에 전송할 때 주로 사용하는 메서드는?',
            codeTemplate: 'fetch("/api/users", {\n  method: "___",\n  body: JSON.stringify(data)\n})',
            options: ['GET', 'POST', 'DELETE', 'HEAD'],
            correctOption: 'POST',
            explanation: 'POST는 서버에 새 데이터를 전송(생성)할 때 사용하는 HTTP 메서드입니다.',
          },
          {
            id: 'net-4',
            type: 'multiple-choice',
            question: 'REST API에서 리소스를 삭제할 때 사용하는 HTTP 메서드는?',
            options: ['GET', 'POST', 'PUT', 'DELETE'],
            correctIndex: 3,
            explanation: 'DELETE 메서드는 지정된 리소스를 삭제합니다. CRUD의 D에 해당합니다.',
          },
          {
            id: 'net-5',
            type: 'true-false',
            question: 'TCP는 비연결형 프로토콜이다.',
            correctAnswer: false,
            explanation: 'TCP는 연결형(3-way handshake). 비연결형은 UDP입니다.',
          },
          {
            id: 'net-6',
            type: 'multiple-choice',
            question: 'HTTP 상태 코드 범위 2xx는 무엇을 의미하나요?',
            options: ['리다이렉트', '클라이언트 에러', '성공', '서버 에러'],
            correctIndex: 2,
            explanation: '2xx는 성공, 3xx 리다이렉트, 4xx 클라이언트 에러, 5xx 서버 에러입니다.',
          },
          {
            id: 'net-7',
            type: 'fill-in-blank',
            question: 'DNS가 하는 역할은?',
            codeTemplate: '사용자 입력: www.example.com\nDNS 변환 → ___\n// IP 주소로 변환',
            options: ['93.184.216.34', 'index.html', 'port 443', 'cookie'],
            correctOption: '93.184.216.34',
            explanation: 'DNS는 도메인 이름을 IP 주소로 변환하는 시스템입니다.',
          },
          {
            id: 'net-8',
            type: 'true-false',
            question: 'GET 요청은 body를 포함할 수 있다.',
            correctAnswer: false,
            explanation: 'HTTP 스펙상 GET 요청은 body를 포함하지 않는 것이 원칙입니다.',
          },
        ],
      },
    ],
  },

  /* ── 다른 카테고리 (잠금 상태, 문제 없이 구조만) ───────────── */
  {
    id: 'frontend',
    title: 'Frontend',
    description: 'HTML/CSS, JavaScript, React, 브라우저 동작',
    icon: 'globe',
    color: 'warning',
    lessons: [],
  },
  {
    id: 'backend',
    title: 'Backend',
    description: 'API 설계, 데이터베이스, 인증, 서버',
    icon: 'server',
    color: 'success',
    lessons: [],
  },
  {
    id: 'infra',
    title: 'Infra',
    description: '클라우드, CI/CD, 컨테이너, 모니터링',
    icon: 'database',
    color: 'danger',
    lessons: infraLessons,
  },
];

export function getCategoryById(id: string): Category | undefined {
  return curriculum.find((c) => c.id === id);
}

export function getLessonById(categoryId: string, lessonId: string): { category: Category; lesson: Lesson } | undefined {
  const category = getCategoryById(categoryId);
  if (!category) return undefined;
  const lesson = category.lessons.find((l) => l.id === lessonId);
  if (!lesson) return undefined;
  return { category, lesson };
}
