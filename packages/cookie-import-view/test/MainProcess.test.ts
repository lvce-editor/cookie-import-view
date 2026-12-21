/* eslint-disable jest/no-restricted-jest-methods */
import { expect, jest, test } from '@jest/globals'

const invoke = jest.fn<(method: string, ...args: readonly unknown[]) => Promise<unknown>>()
const invokeAndTransfer = jest.fn<(...args: readonly unknown[]) => Promise<void>>()
const state: { send: ((port: MessagePort) => Promise<void>) | undefined } = { send: undefined }
const create = jest.fn(async (options: { readonly send: (port: MessagePort) => Promise<void> }) => {
  const { send } = options
  state.send = send
  return { invoke }
})

jest.unstable_mockModule('@lvce-editor/rpc', () => ({ LazyTransferMessagePortRpcParent: { create } }))
jest.unstable_mockModule('@lvce-editor/rpc-registry', () => ({ RendererWorker: { invokeAndTransfer } }))

const MainProcess = await import('../src/parts/MainProcess/MainProcess.ts')

test('adds cookies over a lazily transferred main-process port', async () => {
  const cookies = [
    {
      expirationDate: 1,
      httpOnly: true,
      name: 'session',
      path: '/',
      sameSite: 'lax' as const,
      secure: true,
      url: 'https://example.com',
      value: 'sample',
    },
  ]
  invoke.mockResolvedValue({ added: 1, failed: 0 })

  await expect(MainProcess.addCookies(cookies)).resolves.toStrictEqual({ added: 1, failed: 0 })
  expect(invoke).toHaveBeenCalledWith('ElectronWebContentsView.addCookies', cookies)

  const port = {} as MessagePort
  const { send } = state
  await send?.(port)
  expect(invokeAndTransfer).toHaveBeenCalledWith(
    'SendMessagePortToMainProcess.sendMessagePortToMainProcess',
    port,
    'HandleElectronMessagePort.handleElectronMessagePort',
    0,
  )
})
