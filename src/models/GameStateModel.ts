import type { PaddleModel } from "./PaddleModel";
import type { BallModel } from "./BallModel";


export type GameStateModel = {
    player1: PaddleModel;
    player2: PaddleModel;
    ball: BallModel;
    status: 'START' | 'PLAYING' | 'PAUSED' | 'GAME_OVER';
}