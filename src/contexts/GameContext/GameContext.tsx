import { createContext } from "react";
import { initialGameState } from "./initialGameState";
import type { GameStateModel } from "../../models/GameStateModel";
import type { GameActionModel } from "./gameAction";

type GameContextProps = {
  gameState: GameStateModel;
  dispatch: React.Dispatch<GameActionModel>;
};

const initialContextValue: GameContextProps = {
  gameState: initialGameState,
  dispatch: () => {},
};

export const GameContext = createContext<GameContextProps>(initialContextValue);
