
import { describe, it, expect } from 'vitest'
import request from 'supertest'
import app from '../src/app.js'

describe('Health API', () => {
  it('should return HTTP 200', async () => {
    const response = await request(app)
      .get('/api/health')

    expect(response.status).toBe(200)
  })

  it('should return the correct health status', async () => {
    const response = await request(app)
      .get('/api/health')

    expect(response.body.status).toBe('ok')
    expect(response.body.service)
      .toBe('supportflow-backend')
  })

  it('should return a JSON response', async () => {
    const response = await request(app)
      .get('/api/health')

    expect(response.headers['content-type'])
      .toMatch(/application\/json/)
  })

  it('should return 404 for an unknown route', async () => {
    const response = await request(app)
      .get('/api/unknown')

    expect(response.status).toBe(404)
  })
})
