import type { GameStateModel } from "../../models/GameStateModel";

export const initialGameState: GameStateModel = {
    player1: {
        x: 10,
        y: 100,
        width: 10,
        height: 100,
        score: 0,
        speed: 0,
    },
    player2: {
        x: 480,
        y: 100,
        width: 10,
        height: 100,
        score: 0,
        speed: 0,
    },
    ball: {
        x: 250,
        y: 150,
        radius: 10,
        velocityX: 5,
        velocityY: 5,
    },
    status: 'START',
};