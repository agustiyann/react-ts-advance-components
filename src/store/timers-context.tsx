import { createContext, useContext, useReducer, type PropsWithChildren } from "react";

export type Timer = {
  name: string;
  duration: number;
}

type TimersState = {
  isRunning: boolean;
  timers: Timer[]
}

const initialState: TimersState = {
  isRunning: true,
  timers: []
}

type TimersContextValue = TimersState & {
  addTimer: (timerData: Timer) => void,
  startTimers: () => void,
  stopTimers: () => void
};

export const TimersContext = createContext<TimersContextValue | null>(null);

// custom hooks
export function useTimersContext() {
  const timerCtx = useContext(TimersContext)

  if (timerCtx === null) {
    throw new Error('TimerContext is null - that should not be the case!')
  }

  return timerCtx;
}

type TimersContextProviderProps = PropsWithChildren

type StartTimersAction = {
  type: 'START_TIMER'
}

type StopTimersAction = {
  type: 'STOP_TIMER'
}

type AddTimersAction = {
  type: 'ADD_TIMER',
  payload: Timer
}

type Action = StartTimersAction | StopTimersAction | AddTimersAction

function timersReducer(state: TimersState, action: Action): TimersState {
  if (action.type == 'START_TIMER') {
    return {
      ...state,
      isRunning: true
    }
  }
  if (action.type == 'STOP_TIMER') {
    return {
      ...state,
      isRunning: false
    }
  }
  if (action.type == 'ADD_TIMER') {
    return {
      ...state,
      timers: [
        ...state.timers,
        {
          name: action.payload.name,
          duration: action.payload.duration
        }
      ]
    }
  }

  return state
}

export default function TimersContextProvider({ children }: TimersContextProviderProps) {
  const [timersState, dispatch] = useReducer(timersReducer, initialState)

  const ctx: TimersContextValue = {
    timers: timersState.timers,
    isRunning: timersState.isRunning,
    addTimer(timerData) {
      dispatch({ type: 'ADD_TIMER', payload: timerData })
    },
    startTimers() {
      dispatch({ type: 'START_TIMER' })
    },
    stopTimers() {
      dispatch({ type: 'STOP_TIMER' })
    },
  }
  return <TimersContext.Provider value={ctx}>{children}</TimersContext.Provider>
}