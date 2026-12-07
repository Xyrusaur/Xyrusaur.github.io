import { expect, test } from 'bun:test'
import worker, { type Env } from '../src/worker/index'

test('the worker passes the request to the asset binding', async () => {
  let seen = ''
  const env: Env = {
    ASSETS: {
      async fetch(request) {
        seen = request.url
        return new Response('asset response', { status: 200 })
      },
    },
  }

  const response = await worker.fetch(new Request('https://example.test/projects'), env)
  expect(response.status).toBe(200)
  expect(await response.text()).toBe('asset response')
  expect(seen).toBe('https://example.test/projects')
})
