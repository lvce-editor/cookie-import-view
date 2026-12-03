import type { ElectronMessagePortRpcClient } from '@lvce-editor/rpc'

type CommandMap = NonNullable<Parameters<typeof ElectronMessagePortRpcClient.create>[0]['commandMap']>

export const commandMapRef: CommandMap = {}
