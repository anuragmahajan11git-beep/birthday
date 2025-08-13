'use client';
import { useState, useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';
import './light.css';

export default function LightPage() {
    const [lightOn, setLightOn] = useState(false);
    const canvasRef = useRef(null);
    const [isPlaying, setIsPlaying] = useState(true);
    const audioRef = useRef(null);

    const handleClick = () => {
        setLightOn(true);
        launchConfetti();
    };

    const launchConfetti = () => {
        const duration = 4 * 1000;
        const end = Date.now() + duration;

        (function frame() {
            confetti({
                particleCount: 7,
                angle: 60,
                spread: 70,
                origin: { x: 0 },
            });
            confetti({
                particleCount: 7,
                angle: 120,
                spread: 70,
                origin: { x: 1 },
            });

            if (Date.now() < end) {
                requestAnimationFrame(frame);
            }
        })();
    };
    // Toggle music
    const toggleMusic = () => {
        if (audioRef.current) {
            if (isPlaying) {
                audioRef.current.pause();
            } else {
                audioRef.current.play();
            }
            setIsPlaying(!isPlaying);
        }
    };

    return (
        <div className={`light-page ${lightOn ? 'light-on' : 'dark-mode'}`}>
            {!lightOn && (
                <>
                    <h1 className="light-heading">Light Up My Life</h1>
                    <button className="light-button" onClick={handleClick}>
                        Turn the Lights On ✨
                    </button>
                </>
            )}

            {lightOn && (
                <>
                    <div className="banner">Happy Birthday Aastha ❤️</div>
                    <div className="letter-card">
                        <h2>My cute little baby,</h2>
                        <p>
                            Wishing you the happiest year of your life!
                            May this year bring lots of happiness into your life, 
                            and may all your wishes—from trips to jobs—come true.
                        </p>
                        <p>
                            You are just amazing, and I truly adore the way you handle every situation. I wish I could celebrate your birthday in person, but whenever we meet, we’ll celebrate <b>Chapter 21</b> of your life in style
                        </p>
                        <p>
                           I really love you, cutie beauty 💖 
                        </p>
                        
                        
                        <p>– Your Annudi 💕</p>
                        
                        <p className="bottom-wish">🎂✨Lots of love and happy birthday again, cutie🎉</p>

                    </div>
                </>
            )}

            <canvas ref={canvasRef} className="confetti-canvas"></canvas>
            {/* 🔊 Music Toggle Button - show only after light is on */}
            {lightOn && (
                <div className="absolute top-4 right-4 z-20">
                    <button
                        onClick={toggleMusic}
                        className="text-pink-600 bg-white/80 hover:bg-white shadow-md rounded-full p-3 transition-all"
                        title={isPlaying ? "Pause Music" : "Play Music"}
                    >
                        {isPlaying ? '🔊' : '🔇'}
                    </button>
                </div>
            )}
            <audio ref={audioRef} loop>
                <source src="/light/chand_si_mehbooba.mp3" type="audio/mpeg" />
            </audio>
        </div>
    );
}