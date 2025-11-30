// engine.ts
import { Chess, Move, Square, Piece } from "chess.js";

// --- Constants & PST Tables ---
const PAWN_VALUE = 100;
const KNIGHT_VALUE = 320;
const BISHOP_VALUE = 330;
const ROOK_VALUE = 500;
const QUEEN_VALUE = 900;
const KING_VALUE = 20000;

const MST_PAWN = [
    [0, 0, 0, 0, 0, 0, 0, 0],
    [50, 50, 50, 50, 50, 50, 50, 50],
    [10, 10, 20, 30, 30, 20, 10, 10],
    [5, 5, 10, 25, 25, 10, 5, 5],
    [0, 0, 0, 20, 20, 0, 0, 0],
    [5, -5, -10, 0, 0, -10, -5, 5],
    [5, 10, 10, -20, -20, 10, 10, 5],
    [0, 0, 0, 0, 0, 0, 0, 0]
];

const MST_KNIGHT = [
    [-50, -40, -30, -30, -30, -30, -40, -50],
    [-40, -20, 0, 0, 0, 0, -20, -40],
    [-30, 0, 10, 15, 15, 10, 0, -30],
    [-30, 5, 15, 20, 20, 15, 5, -30],
    [-30, 0, 15, 20, 20, 15, 0, -30],
    [-30, 5, 10, 15, 15, 10, 5, -30],
    [-40, -20, 0, 5, 5, 0, -20, -40],
    [-50, -40, -30, -30, -30, -30, -40, -50]
];

const MST_BISHOP = [
    [-20, -10, -10, -10, -10, -10, -10, -20],
    [-10, 0, 0, 0, 0, 0, 0, -10],
    [-10, 0, 5, 10, 10, 5, 0, -10],
    [-10, 5, 5, 10, 10, 5, 5, -10],
    [-10, 0, 10, 10, 10, 10, 0, -10],
    [-10, 10, 10, 10, 10, 10, 10, -10],
    [-10, 5, 0, 0, 0, 0, 5, -10],
    [-20, -10, -10, -10, -10, -10, -10, -20]
];

const MST_ROOK = [
    [0, 0, 0, 0, 0, 0, 0, 0],
    [5, 10, 10, 10, 10, 10, 10, 5],
    [-5, 0, 0, 0, 0, 0, 0, -5],
    [-5, 0, 0, 0, 0, 0, 0, -5],
    [-5, 0, 0, 0, 0, 0, 0, -5],
    [-5, 0, 0, 0, 0, 0, 0, -5],
    [-5, 0, 0, 0, 0, 0, 0, -5],
    [0, 0, 0, 5, 5, 0, 0, 0]
];

const MST_QUEEN = [
    [-20, -10, -10, -5, -5, -10, -10, -20],
    [-10, 0, 0, 0, 0, 0, 0, -10],
    [-10, 0, 5, 5, 5, 5, 0, -10],
    [-5, 0, 5, 5, 5, 5, 0, -5],
    [0, 0, 5, 5, 5, 5, 0, 0],
    [-10, 5, 5, 5, 5, 5, 0, -10],
    [-10, 0, 5, 0, 0, 0, 0, -10],
    [-20, -10, -10, -5, -5, -10, -10, -20]
];

const MST_KING_MID = [
    [-30, -40, -40, -50, -50, -40, -40, -30],
    [-30, -40, -40, -50, -50, -40, -40, -30],
    [-30, -40, -40, -50, -50, -40, -40, -30],
    [-30, -40, -40, -50, -50, -40, -40, -30],
    [-20, -30, -30, -40, -40, -30, -30, -20],
    [-10, -20, -20, -20, -20, -20, -20, -10],
    [20, 20, 0, 0, 0, 0, 20, 20],
    [20, 30, 10, 0, 0, 10, 30, 20]
];

const MST_KING_END = [
    [-50, -40, -30, -20, -20, -30, -40, -50],
    [-30, -20, -10, 0, 0, -10, -20, -30],
    [-30, -10, 20, 30, 30, 20, -10, -30],
    [-30, -10, 30, 40, 40, 30, -10, -30],
    [-30, -10, 30, 40, 40, 30, -10, -30],
    [-30, -10, 20, 30, 30, 20, -10, -30],
    [-30, -30, 0, 0, 0, 0, -30, -30],
    [-50, -30, -30, -30, -30, -30, -30, -50]
];

// --- Evaluation ---
function getPieceValue(piece: Piece, row: number, col: number, isEndgame: boolean): number {
    if (!piece) return 0;

    let value = 0;
    let table: number[][] = [];
    const r = piece.color === 'w' ? row : 7 - row;

    switch (piece.type) {
        case 'p': value = PAWN_VALUE; table = MST_PAWN; break;
        case 'n': value = KNIGHT_VALUE; table = MST_KNIGHT; break;
        case 'b': value = BISHOP_VALUE; table = MST_BISHOP; break;
        case 'r': value = ROOK_VALUE; table = MST_ROOK; break;
        case 'q': value = QUEEN_VALUE; table = MST_QUEEN; break;
        case 'k': value = KING_VALUE; table = isEndgame ? MST_KING_END : MST_KING_MID; break;
    }

    return value + table[r][col];
}

function evaluateBoard(game: Chess): number {
    const board = game.board();
    let score = 0;
    let whiteMaterial = 0;
    let blackMaterial = 0;

    for (let row = 0; row < 8; row++) {
        for (let col = 0; col < 8; col++) {
            const piece = board[row][col];
            if (piece && piece.type !== 'k' && piece.type !== 'p') {
                if (piece.color === 'w') whiteMaterial += getPieceValue(piece, row, col, false);
                else blackMaterial += getPieceValue(piece, row, col, false);
            }
        }
    }

    const isEndgame = whiteMaterial < 1500 && blackMaterial < 1500;

    for (let row = 0; row < 8; row++) {
        for (let col = 0; col < 8; col++) {
            const piece = board[row][col];
            if (piece) {
                const value = getPieceValue(piece, row, col, isEndgame);
                score += piece.color === 'w' ? value : -value;
            }
        }
    }

    return score;
}

// --- Move Ordering ---
function orderMoves(game: Chess, moves: Move[]): Move[] {
    return moves.sort((a, b) => {
        let scoreA = 0;
        let scoreB = 0;

        if (a.captured) scoreA += 10 * getPieceValue({ type: a.captured, color: a.color === 'w' ? 'b' : 'w' } as Piece, 0, 0, false) - getPieceValue({ type: a.piece, color: a.color } as Piece, 0, 0, false);
        if (a.promotion) scoreA += 900;

        if (b.captured) scoreB += 10 * getPieceValue({ type: b.captured, color: b.color === 'w' ? 'b' : 'w' } as Piece, 0, 0, false) - getPieceValue({ type: b.piece, color: b.color } as Piece, 0, 0, false);
        if (b.promotion) scoreB += 900;

        return scoreB - scoreA;
    });
}

// --- Quiescence ---
function quiescence(game: Chess, alpha: number, beta: number, maximizingPlayer: boolean): number {
    const evaluation = evaluateBoard(game);
    if (maximizingPlayer) {
        if (evaluation >= beta) return beta;
        if (evaluation > alpha) alpha = evaluation;
    } else {
        if (evaluation <= alpha) return alpha;
        if (evaluation < beta) beta = evaluation;
    }

    const moves = orderMoves(game, game.moves({ verbose: true }).filter(m => m.captured || m.promotion));

    if (maximizingPlayer) {
        for (const move of moves) {
            game.move(move);
            const score = quiescence(game, alpha, beta, false);
            game.undo();
            if (score >= beta) return beta;
            if (score > alpha) alpha = score;
        }
        return alpha;
    } else {
        for (const move of moves) {
            game.move(move);
            const score = quiescence(game, alpha, beta, true);
            game.undo();
            if (score <= alpha) return alpha;
            if (score < beta) beta = score;
        }
        return beta;
    }
}

// --- Transposition Table ---
type TTEntry = { depth: number; value: number; flag: 'exact' | 'lowerbound' | 'upperbound'; };
const transpositionTable = new Map<string, TTEntry>();
function hashBoard(game: Chess): string { return game.fen(); }

// --- Minimax with TT ---
function minimaxTT(game: Chess, depth: number, alpha: number, beta: number, maximizingPlayer: boolean): number {
    const boardHash = hashBoard(game);
    const ttEntry = transpositionTable.get(boardHash);
    if (ttEntry && ttEntry.depth >= depth) return ttEntry.value;

    if (depth === 0 || game.isGameOver()) return quiescence(game, alpha, beta, maximizingPlayer);

    const moves = orderMoves(game, game.moves({ verbose: true }));
    if (maximizingPlayer) {
        let maxEval = -Infinity;
        for (const move of moves) {
            game.move(move);
            const evalScore = minimaxTT(game, depth - 1, alpha, beta, false);
            game.undo();
            maxEval = Math.max(maxEval, evalScore);
            alpha = Math.max(alpha, evalScore);
            if (beta <= alpha) break;
        }
        transpositionTable.set(boardHash, { depth, value: maxEval, flag: 'exact' });
        return maxEval;
    } else {
        let minEval = Infinity;
        for (const move of moves) {
            game.move(move);
            const evalScore = minimaxTT(game, depth - 1, alpha, beta, true);
            game.undo();
            minEval = Math.min(minEval, evalScore);
            beta = Math.min(beta, evalScore);
            if (beta <= alpha) break;
        }
        transpositionTable.set(boardHash, { depth, value: minEval, flag: 'exact' });
        return minEval;
    }
}

// --- Iterative Deepening Best Move ---
export async function getBestMove(
    game: Chess,
    maxDepth: number = 4
): Promise<{ from: Square; to: Square; san: string } | null> {
    await new Promise(r => setTimeout(r, 10));
    let bestMove: Move | null = null;

    for (let depth = 1; depth <= maxDepth; depth++) {
        const moves = orderMoves(game, game.moves({ verbose: true }));
        const isMaximizing = game.turn() === 'w';
        let alpha = -Infinity;
        let beta = Infinity;
        let currentBest: Move | null = null;

        for (const move of moves) {
            game.move(move);
            const boardHash = hashBoard(game);
            let boardValue: number;

            const ttEntry = transpositionTable.get(boardHash);
            if (ttEntry && ttEntry.depth >= depth) boardValue = ttEntry.value;
            else {
                boardValue = minimaxTT(game, depth - 1, alpha, beta, !isMaximizing);
                transpositionTable.set(boardHash, { depth, value: boardValue, flag: 'exact' });
            }

            game.undo();

            if ((isMaximizing && boardValue > alpha) || (!isMaximizing && boardValue < beta)) {
                currentBest = move;
                if (isMaximizing) alpha = boardValue;
                else beta = boardValue;
            }
        }

        if (currentBest) bestMove = currentBest;
    }

    if (!bestMove) return null;
    return { from: bestMove.from, to: bestMove.to, san: bestMove.san };
}
