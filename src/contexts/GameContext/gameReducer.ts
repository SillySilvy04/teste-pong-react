import type { GameStateModel } from "../../models/GameStateModel";
import {GameActionTypes, type GameActionModel } from "./gameAction";

export const gameReducer = (state: GameStateModel, action: GameActionModel): GameStateModel => {

    switch (action.type) {
        
        case GameActionTypes.DRAW: {
            const { ball, player1, player2 } = action.payload;
            return {
                ...state,
                ball,
                player1,
                player2,
            }
        }

        default:
            return state;
    }

}