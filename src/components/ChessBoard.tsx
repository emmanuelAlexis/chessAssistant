"use client";

import { Chess, Square } from "chess.js";
import { useEffect, useState } from "react";

interface ChessBoardProps {
    game: Chess;
    playerColor: "white" | "black";
    onMove: (from: Square, to: Square) => void;
    suggestedMove?: { from: Square; to: Square } | null;
}

const PIECE_SYMBOLS: { [key: string]: string } = {
    p: "♟",
    n: "♞",
    b: "♝",
    r: "♜",
    q: "♛",
    k: "♚",
    P: "♙",
    N: "♘",
    B: "♗",
    R: "♖",
    Q: "♕",
    K: "♔",
};

export default function ChessBoard({
    game,
    playerColor,
    onMove,
    suggestedMove,
}: ChessBoardProps) {
    const [selectedSquare, setSelectedSquare] = useState<Square | null>(null);
    const [possibleMoves, setPossibleMoves] = useState<Square[]>([]);

    const board = game.board();

    const handleSquareClick = (square: Square) => {
        if (selectedSquare) {
            // Try to make a move
            const moves = game.moves({ square: selectedSquare, verbose: true });
            const move = moves.find((m) => m.to === square);

            if (move) {
                onMove(selectedSquare, square);
                setSelectedSquare(null);
                setPossibleMoves([]);
            } else {
                // Select new square - allow any piece to be selected
                const piece = game.get(square);
                if (piece) {
                    setSelectedSquare(square);
                    const newMoves = game
                        .moves({ square, verbose: true })
                        .map((m) => m.to);
                    setPossibleMoves(newMoves);
                } else {
                    setSelectedSquare(null);
                    setPossibleMoves([]);
                }
            }
        } else {
            // Select a square - allow any piece to be selected
            const piece = game.get(square);
            if (piece) {
                setSelectedSquare(square);
                const newMoves = game
                    .moves({ square, verbose: true })
                    .map((m) => m.to);
                setPossibleMoves(newMoves);
            }
        }
    };

    const getSquareColor = (row: number, col: number) => {
        const isLight = (row + col) % 2 === 0;
        return isLight
            ? "bg-amber-100 dark:bg-amber-200/20"
            : "bg-amber-800 dark:bg-amber-900/40";
    };

    const getSquareName = (row: number, col: number): Square => {
        const fileIndex = playerColor === "white" ? col : 7 - col;
        const file = String.fromCharCode(97 + fileIndex); // a-h
        const rank = playerColor === "white" ? 8 - row : row + 1;
        return `${file}${rank}` as Square;
    };

    const renderSquare = (row: number, col: number) => {
        const square = getSquareName(row, col);

        // Adjust indices for board lookup based on orientation
        const boardRow = playerColor === "white" ? row : 7 - row;
        const boardCol = playerColor === "white" ? col : 7 - col;

        const piece = board[boardRow][boardCol];
        const isSelected = selectedSquare === square;
        const isPossibleMove = possibleMoves.includes(square);
        const isSuggestedFrom = suggestedMove?.from === square;
        const isSuggestedTo = suggestedMove?.to === square;

        return (
            <div
                key={square}
                onClick={() => handleSquareClick(square)}
                className={`
          aspect-square flex items-center justify-center cursor-pointer
          relative transition-all duration-200 hover:brightness-110
          ${getSquareColor(row, col)}
          ${isSelected ? "ring-4 ring-blue-500 ring-inset z-10" : ""}
          ${isSuggestedFrom ? "ring-4 ring-green-500 ring-inset animate-pulse" : ""}
          ${isSuggestedTo ? "ring-4 ring-green-400 ring-inset animate-pulse" : ""}
        `}
            >
                {piece && (
                    <span
                        className={`
              text-5xl md:text-6xl lg:text-7xl select-none
              ${piece.color === "w" ? "text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]" : "text-gray-900 dark:text-gray-800 drop-shadow-[0_2px_4px_rgba(255,255,255,0.3)]"}
              transition-transform hover:scale-110
            `}
                    >
                        {PIECE_SYMBOLS[piece.type.toUpperCase()]}
                    </span>
                )}
                {isPossibleMove && (
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-4 h-4 bg-green-500/60 rounded-full animate-pulse" />
                    </div>
                )}
                {/* Square labels */}
                {col === 0 && (
                    <span className="absolute left-1 top-1 text-xs font-bold opacity-50">
                        {playerColor === "white" ? 8 - row : row + 1}
                    </span>
                )}
                {row === 7 && (
                    <span className="absolute right-1 bottom-1 text-xs font-bold opacity-50">
                        {String.fromCharCode(97 + (playerColor === "white" ? col : 7 - col))}
                    </span>
                )}
            </div>
        );
    };

    return (
        <div className="w-full max-w-2xl mx-auto">
            <div className="grid grid-cols-8 gap-0 border-4 border-amber-900 dark:border-amber-700 rounded-lg overflow-hidden shadow-2xl">
                {Array.from({ length: 8 }).map((_, row) =>
                    Array.from({ length: 8 }).map((_, col) => renderSquare(row, col))
                )}
            </div>
        </div>
    );
}
