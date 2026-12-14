
import { describe, it, expect } from 'vitest'
import { handler } from '../src/lambda.js'

describe('Lambda Handler', () => {
  it('should handle a health check event', async () => {
    const event = {
      version: '2.0',
      routeKey: '$default',
      rawPath: '/api/health',
      rawQueryString: '',
      headers: {
        host: 'localhost'
      },
      requestContext: {
        domainName: 'localhost',
        stage: '$default',
        http: {
          method: 'GET',
          path: '/api/health',
          protocol: 'HTTP/1.1',
          sourceIp: '127.0.0.1',
          userAgent: 'vitest'
        }
      },
      isBase64Encoded: false
    }

    const response = await handler(event, {})

    expect(response.statusCode).toBe(200)

    const body = JSON.parse(response.body)

    expect(body.status).toBe('ok')
    expect(body.service).toBe('supportflow-backend')
  })
})
