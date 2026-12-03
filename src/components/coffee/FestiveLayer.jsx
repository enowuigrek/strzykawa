import React from 'react';
import { SNOWFLAKES, CONFETTI } from '../../constants/festive';

/**
 * FestiveLayer — oprawa kafla/zdjęcia kawy: poświata + spadające cząsteczki.
 * Wspólny komponent dla kafla w siatce (CoffeeCardMedia) i strony kawy (CoffeeDetail).
 *
 * Renderuje się jako warstwa `absolute inset-0` — RODZIC musi być `relative`
 * (lub inny kontekst pozycjonowania) i mieć wysokość. Cząsteczki spadają przez
 * całą wysokość rodzica (animacja na `top` w %, więc dopasowuje się do rozmiaru).
 *
 * @param {('festive'|'birthday'|null)} theme - motyw z getCoffeeTheme()
 */
export function FestiveLayer({ theme }) {
    if (theme !== 'festive' && theme !== 'birthday') return null;

    const isFestive = theme === 'festive';
    const glow = isFestive
        ? 'ring-2 ring-sky-100/40 shadow-[inset_0_0_60px_18px_rgba(191,219,254,0.6)]'
        : 'ring-2 ring-amber-200/40 shadow-[inset_0_0_50px_12px_rgba(242,169,0,0.28)]';
    const particles = isFestive ? SNOWFLAKES : CONFETTI;
    const particleClass = isFestive ? 'festive-snowflake' : 'festive-confetti';

    return (
        <div
            className="absolute inset-0 z-[12] overflow-hidden pointer-events-none"
            aria-hidden="true"
        >
            <div className={`festive-glow absolute inset-0 ${glow}`} />
            {particles.map((p, i) => (
                <span
                    key={i}
                    className={particleClass}
                    style={{
                        left: `${p.left}%`,
                        width: `${p.size}px`,
                        height: `${p.size}px`,
                        animationDuration: `${p.dur}s`,
                        animationDelay: `${p.delay}s`,
                        ...(isFestive ? { opacity: 0.85 } : { backgroundColor: p.color }),
                    }}
                />
            ))}
        </div>
    );
}
