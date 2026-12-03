import { EventExpression } from '@lvce-editor/constants'
import * as DomEventListenerFunctions from '../DomEventListenerFunctions/DomEventListenerFunctions.ts'

export interface RenderedEventListener {
  readonly name: number
  readonly params: readonly string[]
}

export const renderEventListeners = (): readonly RenderedEventListener[] => [
  {
    name: DomEventListenerFunctions.HandleClick,
    params: ['handleClick', EventExpression.TargetName],
  },
]
