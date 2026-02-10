import { useReducer } from "react";
import { initialGameState } from "./initialGameState";
import { gameReducer } from "./gameReducer";
import { GameContext } from "./GameContext";

type GameContextProviderProps = {
  children: React.ReactNode;
};

export function GameContextProvider({ children }: GameContextProviderProps) {
  const [gameState, dispatch] = useReducer(
    gameReducer,
    initialGameState,
    () => {
      return initialGameState;
    },
  );

  return (
    <GameContext.Provider value={{ gameState, dispatch }}>
      {children}
    </GameContext.Provider>
  );
}
