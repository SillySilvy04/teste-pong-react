import type { GameStateModel } from "../../models/GameStateModel";
import type { PaddleModel } from "../../models/PaddleModel";

export const GameActionTypes = {
    START_GAME: "START_GAME",
    SCORE_PLAYER: "SCORE_PLAYER",
    MOVE_PADDLE: "MOVE_PADDLE",
    DRAW: "DRAW",
    RESET_BALL: "RESET_BALL",
} as const;

export type GameActionWithoutPayload = {
    type: typeof GameActionTypes.START_GAME;
} | {
    type: typeof GameActionTypes.RESET_BALL;
}

export type GameActionWithPayload = {
    type: typeof GameActionTypes.SCORE_PLAYER;
    payload: { player: PaddleModel;
        playerNumber: 1 | 2;
    };
} | {
    type: typeof GameActionTypes.MOVE_PADDLE;
    payload: { player: PaddleModel;
    direction: 'UP' | 'DOWN';
    playerNumber: 1 | 2;
    };
} | {
    type: typeof GameActionTypes.DRAW;
    payload: GameStateModel;
}

export  type GameActionModel = GameActionWithoutPayload | GameActionWithPayload;

export type GameActionType = (typeof GameActionTypes)[keyof typeof GameActionTypes];