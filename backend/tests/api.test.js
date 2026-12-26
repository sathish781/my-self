import { describe, it, expect, vi, beforeEach } from 'vitest';
import request from 'supertest';
import app from '../app';
import { escapeHtml } from '../controllers/messageController';

describe('Backend API Integration & Security Tests', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('GET /api/health returns 200 and service status', async () => {
    const res = await request(app).get('/api/health');
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('ok');
    expect(typeof res.body.uptimeSeconds).toBe('number');
  });

  it('GET /api/projects/likes and POST /api/projects/like manage likes safely', async () => {
    const initial = await request(app).get('/api/projects/likes');
    expect(initial.status).toBe(200);
    expect(initial.body.success).toBe(true);
    const before = initial.body.data['Smart Traffic Finder'];

    const liked = await request(app)
      .post('/api/projects/like')
      .send({ title: 'Smart Traffic Finder' });
    expect(liked.status).toBe(200);
    expect(liked.body.likes).toBe(before + 1);

    const invalid = await request(app)
      .post('/api/projects/like')
      .send({ title: '__proto__' });
    expect(invalid.status).toBe(400);
  });

  it('POST /api/ai-chat responds to portfolio queries and validates input', async () => {
    const bad = await request(app).post('/api/ai-chat').send({});
    expect(bad.status).toBe(400);

    const good = await request(app)
      .post('/api/ai-chat')
      .send({ message: 'What are Sathish projects?' });
    expect(good.status).toBe(200);
    expect(good.body.success).toBe(true);
    expect(good.body.reply.length).toBeGreaterThan(10);
  });

  it('POST /api/messages rejects invalid input and honeypot spam', async () => {
    const spam = await request(app).post('/api/messages').send({
      name: 'Bot',
      email: 'bot@example.com',
      subject: 'Spam',
      message: 'Spam message content',
      honeypot: 'http://spam.example'
    });
    expect(spam.status).toBe(400);

    const badEmail = await request(app).post('/api/messages').send({
      name: 'Sathish',
      email: 'not-an-email',
      subject: 'Hello',
      message: 'Testing invalid email'
    });
    expect(badEmail.status).toBe(400);
  });

  it('escapeHtml prevents XSS injection in email templates', () => {
    const escaped = escapeHtml('<script>alert("xss")</script>');
    expect(escaped).toBe('&lt;script&gt;alert(&quot;xss&quot;)&lt;/script&gt;');
  });

  it('GET /api/messages returns paginated response', async () => {
    const res = await request(app).get('/api/messages?page=1&limit=10');
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.page).toBe(1);
    expect(Array.isArray(res.body.data)).toBe(true);
  });

  it('returns 404 for unknown API endpoints', async () => {
    const res = await request(app).get('/api/unknown-route');
    expect(res.status).toBe(404);
    expect(res.body.success).toBe(false);
  });
});
