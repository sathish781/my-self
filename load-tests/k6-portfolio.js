import http from 'k6/http';
import { check, sleep } from 'k6';

/**
 * Staged Load Test for Sathish Kumar Portfolio (100 -> 250 -> 500 -> 1000 VUs)
 * Usage:
 *   k6 run -e BASE_URL=https://your-backend.onrender.com load-tests/k6-portfolio.js
 */
const BASE_URL = __ENV.BASE_URL || 'http://localhost:5000';

export const options = {
  stages: [
    // Stage 1: 100 Concurrent Virtual Users
    { duration: '30s', target: 100 },
    { duration: '1m', target: 100 },
    // Stage 2: 250 Concurrent Virtual Users
    { duration: '30s', target: 250 },
    { duration: '1m', target: 250 },
    // Stage 3: 500 Concurrent Virtual Users
    { duration: '30s', target: 500 },
    { duration: '1m', target: 500 },
    // Stage 4: 1,000 Concurrent Virtual Users
    { duration: '45s', target: 1000 },
    { duration: '1m30s', target: 1000 },
    // Ramp-down
    { duration: '30s', target: 0 },
  ],
  thresholds: {
    http_req_failed: ['rate<0.01'],
    http_req_duration: ['p(95)<500', 'p(99)<1000'],
  },
};

export default function () {
  // 1. Health check
  const healthRes = http.get(`${BASE_URL}/api/health`);
  check(healthRes, {
    'health status 200': (r) => r.status === 200,
  });

  sleep(1);

  // 2. Fetch project likes
  const likesRes = http.get(`${BASE_URL}/api/projects/likes`);
  check(likesRes, {
    'likes status 200': (r) => r.status === 200,
  });

  sleep(1.5);

  // 3. Occasional AI chat query (20% of visitors)
  if (Math.random() < 0.2) {
    const aiRes = http.post(
      `${BASE_URL}/api/ai-chat`,
      JSON.stringify({ message: 'What are Sathish skills?' }),
      { headers: { 'Content-Type': 'application/json' } }
    );
    check(aiRes, {
      'ai-chat status 200 or 429': (r) => r.status === 200 || r.status === 429,
    });
  }

  sleep(1.5);
}
