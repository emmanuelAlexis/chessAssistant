"use client";

import { useState, useEffect, useRef } from "react";
import { Chess, Square } from "chess.js";
import ChessBoard from "@/components/ChessBoard";
import DarkModeToggle from "@/components/DarkModeToggle";
import { getBestMove } from "@/lib/chessEngine";
import { motion, AnimatePresence } from "framer-motion";
import { FaChess, FaRobot, FaHistory, FaRedo } from "react-icons/fa";

export default function Home() {
  const [game, setGame] = useState<Chess>(new Chess());
  const [playerColor, setPlayerColor] = useState<"white" | "black" | null>(null);
  const [suggestedMove, setSuggestedMove] = useState<{ from: Square; to: Square; san: string } | null>(null);
  const [isCalculating, setIsCalculating] = useState(false);
  const [moveHistory, setMoveHistory] = useState<string[]>([]);
  const [manualMove, setManualMove] = useState("");
  const [gameStatus, setGameStatus] = useState("");
  const lastMoveCountRef = useRef(0);

  // Removed useStockfish hook

  useEffect(() => {
    updateGameStatus();

    // Auto-suggest after opponent's move
    const currentMoveCount = game.history().length;
    const isPlayerTurn =
      (playerColor === "white" && game.turn() === "w") ||
      (playerColor === "black" && game.turn() === "b");

    // Only calculate if it's player's turn and a new move was made
    if (
      playerColor &&
      isPlayerTurn &&
      currentMoveCount > 0 &&
      !game.isGameOver()
    ) {
      calculateBestMove();
    }

    lastMoveCountRef.current = currentMoveCount;
  }, [game, playerColor]);

  const updateGameStatus = () => {
    if (game.isCheckmate()) {
      setGameStatus("Échec et mat ! " + (game.turn() === "w" ? "Les noirs" : "Les blancs") + " gagnent !");
    } else if (game.isDraw()) {
      setGameStatus("Match nul !");
    } else if (game.isCheck()) {
      setGameStatus("Échec !");
    } else {
      setGameStatus("");
    }
  };

  const handleColorSelect = (color: "white" | "black") => {
    setPlayerColor(color);
    const newGame = new Chess();
    setGame(newGame);
    setMoveHistory([]);
    setSuggestedMove(null);
    setGameStatus("");
    lastMoveCountRef.current = 0;
  };

  const handleMove = (from: Square, to: Square) => {
    try {
      const gameCopy = new Chess(game.fen());
      const move = gameCopy.move({ from, to, promotion: "q" });

      if (move) {
        setMoveHistory([...moveHistory, move.san]);
        setGame(gameCopy);
        setSuggestedMove(null);
      }
    } catch (error) {
      console.error("Invalid move:", error);
    }
  };

  const handleManualMoveSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const gameCopy = new Chess(game.fen());
      const move = gameCopy.move(manualMove);

      if (move) {
        setMoveHistory([...moveHistory, move.san]);
        setGame(gameCopy);
        setManualMove("");
        setSuggestedMove(null);
      }
    } catch (error) {
      alert("Coup invalide ! Utilisez la notation algébrique (ex: e4, Nf3, O-O)");
    }
  };

  const calculateBestMove = async () => {
    if (!playerColor || game.isGameOver()) return;

    setIsCalculating(true);
    try {
      // Use a new Chess instance for calculation to avoid mutating state
      const gameCopy = new Chess(game.fen());
      const bestMove = await getBestMove(gameCopy, 4); // Depth 4 is strong for JS

      if (bestMove) {
        setSuggestedMove(bestMove);
      }
    } catch (error) {
      console.error("Error calculating best move:", error);
    } finally {
      setIsCalculating(false);
    }
  };

  const resetGame = () => {
    const newGame = new Chess();
    setGame(newGame);
    setMoveHistory([]);
    setSuggestedMove(null);
    setGameStatus("");
    lastMoveCountRef.current = 0;
  };


  if (!playerColor) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 dark:from-gray-900 dark:via-purple-950 dark:to-indigo-950 flex items-center w-full justify-center p-4">
        <DarkModeToggle variants="fixed" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-2xl w-full"
        >
          <div className="text-center mb-12">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200 }}
              className="inline-block mb-6"
            >
              <FaChess className="text-8xl text-amber-400 drop-shadow-2xl" />
            </motion.div>
            <h1 className="text-6xl font-bold text-white mb-4 drop-shadow-lg">
              ChessAssist
            </h1>
            <p className="text-xl text-purple-200 mb-2">
              Votre assistant d'échecs intelligent
            </p>
            <p className="text-sm text-purple-300/80">
              Propulsé par l'IA • Analyse en temps réel
            </p>
          </div>

          <div className="bg-white/10 dark:bg-black/20 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/20">
            <h2 className="text-2xl font-semibold text-white mb-6 text-center">
              Choisissez votre couleur
            </h2>

            <div className="grid grid-cols-2 gap-6">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleColorSelect("white")}
                className="group relative overflow-hidden bg-gradient-to-br from-gray-100 to-gray-300 hover:from-white hover:to-gray-200 rounded-2xl p-8 shadow-xl transition-all duration-300"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="relative z-10">
                  <div className="text-7xl mb-4 text-center">♔</div>
                  <p className="text-2xl font-bold text-gray-800 text-center">Blanc</p>
                </div>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleColorSelect("black")}
                className="group relative overflow-hidden bg-gradient-to-br from-gray-800 to-gray-950 hover:from-gray-700 hover:to-gray-900 rounded-2xl p-8 shadow-xl transition-all duration-300"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="relative z-10">
                  <div className="text-7xl mb-4 text-center">♚</div>
                  <p className="text-2xl font-bold text-white text-center">Noir</p>
                </div>
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 dark:from-black dark:via-purple-950 dark:to-black p-4 md:p-8">
      <DarkModeToggle variants="fixed" />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-2 flex items-center justify-center gap-3">
            <FaChess className="text-amber-400" />
            ChessAssist
          </h1>
          <p className="text-purple-300">
            Jouant avec les {playerColor === "white" ? "blancs" : "noirs"}
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Chess Board */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="lg:col-span-2"
          >
            <ChessBoard
              game={game}
              playerColor={playerColor}
              onMove={handleMove}
              suggestedMove={suggestedMove}
            />

            {gameStatus && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4 p-4 bg-amber-500/20 border border-amber-500/50 rounded-xl text-center"
              >
                <p className="text-xl font-bold text-amber-300">{gameStatus}</p>
              </motion.div>
            )}
          </motion.div>

          {/* Control Panel */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            {/* AI Suggestion */}
            <div className="bg-white/10 dark:bg-black/30 backdrop-blur-xl rounded-2xl p-6 shadow-xl border border-white/20">
              <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                <FaRobot className="text-green-400" />
                Assistant IA
              </h3>

              {isCalculating && (
                <div className="mb-4 p-3 bg-blue-500/20 border border-blue-500/50 rounded-xl flex items-center gap-3">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-blue-400" />
                  <span className="text-blue-300 text-sm">Analyse en cours...</span>
                </div>
              )}

              <AnimatePresence>
                {suggestedMove && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="p-4 bg-green-500/20 border border-green-500/50 rounded-xl"
                  >
                    <p className="text-sm text-green-300 mb-1">Meilleur coup suggéré :</p>
                    <p className="text-3xl font-bold text-green-400 mb-1">{suggestedMove.san}</p>
                    <p className="text-xs text-green-300/70">
                      {suggestedMove.from} → {suggestedMove.to}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

              {!suggestedMove && !isCalculating && (
                <div className="p-4 bg-white/5 rounded-xl text-center">
                  <p className="text-white/50 text-sm">
                    La suggestion apparaîtra automatiquement après le coup adverse
                  </p>
                </div>
              )}
            </div>

            {/* Manual Move Input */}
            <div className="bg-white/10 dark:bg-black/30 backdrop-blur-xl rounded-2xl p-6 shadow-xl border border-white/20">
              <h3 className="text-xl font-semibold text-white mb-4">
                Entrer un coup adverse
              </h3>

              <form onSubmit={handleManualMoveSubmit} className="space-y-3">
                <input
                  type="text"
                  value={manualMove}
                  onChange={(e) => setManualMove(e.target.value)}
                  placeholder="ex: e4, Nf3, O-O"
                  className="w-full bg-white/10 border border-white/30 rounded-xl px-4 py-3 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700 text-white font-bold py-3 px-6 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl"
                >
                  Valider le coup
                </button>
              </form>
            </div>

            {/* Move History */}
            <div className="bg-white/10 dark:bg-black/30 backdrop-blur-xl rounded-2xl p-6 shadow-xl border border-white/20">
              <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                <FaHistory className="text-blue-400" />
                Historique ({moveHistory.length} coups)
              </h3>

              <div className="max-h-48 overflow-y-auto space-y-2 mb-4">
                {moveHistory.length === 0 ? (
                  <p className="text-white/50 text-sm text-center py-4">
                    Aucun coup joué
                  </p>
                ) : (
                  <div className="grid grid-cols-2 gap-2">
                    {moveHistory.map((move, index) => (
                      <div
                        key={index}
                        className="bg-white/5 rounded-lg px-3 py-2 text-sm"
                      >
                        <span className="text-white/50">{Math.floor(index / 2) + 1}.</span>
                        <span className="text-white ml-2 font-mono">{move}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <button
                onClick={resetGame}
                className="w-full bg-gradient-to-r from-red-500 to-orange-600 hover:from-red-600 hover:to-orange-700 text-white font-bold py-3 px-6 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
              >
                <FaRedo />
                Nouvelle partie
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
