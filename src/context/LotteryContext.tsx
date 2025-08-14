import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { LotteryEvent, LotteryResult, Bet, User } from '../types/lottery';

// สถานะของระบบ
interface LotteryState {
  currentUser: User | null;
  selectedEvent: LotteryEvent | null;
  results: LotteryResult[];
  bets: Bet[];
  isLoading: boolean;
  error: string | null;
}

// การกระทำที่สามารถทำได้
type LotteryAction =
  | { type: 'SET_CURRENT_USER'; payload: User }
  | { type: 'SET_SELECTED_EVENT'; payload: LotteryEvent }
  | { type: 'ADD_RESULT'; payload: LotteryResult }
  | { type: 'ADD_BET'; payload: Bet }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string | null }
  | { type: 'CLEAR_ERROR' }
  | { type: 'RESET_STATE' };

// สถานะเริ่มต้น
const initialState: LotteryState = {
  currentUser: null,
  selectedEvent: null,
  results: [],
  bets: [],
  isLoading: false,
  error: null
};

// Reducer function
const lotteryReducer = (state: LotteryState, action: LotteryAction): LotteryState => {
  switch (action.type) {
    case 'SET_CURRENT_USER':
      return { ...state, currentUser: action.payload };
    
    case 'SET_SELECTED_EVENT':
      return { ...state, selectedEvent: action.payload };
    
    case 'ADD_RESULT':
      return { 
        ...state, 
        results: [action.payload, ...state.results] 
      };
    
    case 'ADD_BET':
      return { 
        ...state, 
        bets: [action.payload, ...state.bets] 
      };
    
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    
    case 'SET_ERROR':
      return { ...state, error: action.payload };
    
    case 'CLEAR_ERROR':
      return { ...state, error: null };
    
    case 'RESET_STATE':
      return initialState;
    
    default:
      return state;
  }
};

// Context interface
interface LotteryContextType {
  state: LotteryState;
  dispatch: React.Dispatch<LotteryAction>;
  setCurrentUser: (user: User) => void;
  setSelectedEvent: (event: LotteryEvent) => void;
  addResult: (result: LotteryResult) => void;
  addBet: (bet: Bet) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  clearError: () => void;
  resetState: () => void;
}

// สร้าง Context
const LotteryContext = createContext<LotteryContextType | undefined>(undefined);

// Provider component
interface LotteryProviderProps {
  children: ReactNode;
}

export const LotteryProvider: React.FC<LotteryProviderProps> = ({ children }) => {
  const [state, dispatch] = useReducer(lotteryReducer, initialState);

  // Helper functions
  const setCurrentUser = (user: User) => {
    dispatch({ type: 'SET_CURRENT_USER', payload: user });
  };

  const setSelectedEvent = (event: LotteryEvent) => {
    dispatch({ type: 'SET_SELECTED_EVENT', payload: event });
  };

  const addResult = (result: LotteryResult) => {
    dispatch({ type: 'ADD_RESULT', payload: result });
  };

  const addBet = (bet: Bet) => {
    dispatch({ type: 'ADD_BET', payload: bet });
  };

  const setLoading = (loading: boolean) => {
    dispatch({ type: 'SET_LOADING', payload: loading });
  };

  const setError = (error: string | null) => {
    dispatch({ type: 'SET_ERROR', payload: error });
  };

  const clearError = () => {
    dispatch({ type: 'CLEAR_ERROR' });
  };

  const resetState = () => {
    dispatch({ type: 'RESET_STATE' });
  };

  const value: LotteryContextType = {
    state,
    dispatch,
    setCurrentUser,
    setSelectedEvent,
    addResult,
    addBet,
    setLoading,
    setError,
    clearError,
    resetState
  };

  return (
    <LotteryContext.Provider value={value}>
      {children}
    </LotteryContext.Provider>
  );
};

// Custom hook สำหรับการใช้ Context
export const useLotteryContext = (): LotteryContextType => {
  const context = useContext(LotteryContext);
  if (context === undefined) {
    throw new Error('useLotteryContext must be used within a LotteryProvider');
  }
  return context;
};
