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
 * @param {boolean} [glow=true] - czy rysować poświatę/ramkę (kafel: tak; strona kawy: nie)
 * @param {string} [className='z-[12]'] - klasy warstwy (np. z-index) — na stronie kawy
 *        warstwa leci pod tekstem/przyciskami, więc niżej niż treść (np. 'z-[5]')
 * @param {number} [repeat=1] - ile razy powielić cząsteczki (większa sekcja = gęstszy
 *        efekt). Kafel: 1 (8 cząsteczek). Strona kawy: więcej, bo sekcja jest wysoka.
 * @param {number} [durationScale=1] - mnożnik czasu spadania. Animujemy `top` w % wysokości
 *        rodzica, więc w wysokiej sekcji (strona kawy) ten sam czas = większa prędkość w px.
 *        Zwiększ (>1), żeby spowolnić opad na wyższych kontenerach.
 */
export function FestiveLayer({
    theme,
    glow = true,
    className = 'z-[12]',
    repeat = 1,
    durationScale = 1,
}) {
    if (theme !== 'festive' && theme !== 'birthday') return null;

    const isFestive = theme === 'festive';
    const glowCls = isFestive
        ? 'ring-2 ring-sky-100/40 shadow-[inset_0_0_60px_18px_rgba(191,219,254,0.6)]'
        : 'ring-2 ring-amber-200/40 shadow-[inset_0_0_50px_12px_rgba(242,169,0,0.28)]';
    const base = isFestive ? SNOWFLAKES : CONFETTI;
    const particleClass = isFestive ? 'festive-snowflake' : 'festive-confetti';

    // Powielenie z przesunięciem w poziomie i czasie — żeby kolejne „warstwy"
    // nie tworzyły pionowych linii, tylko równomierny, naturalny opad.
    const particles = [];
    for (let r = 0; r < Math.max(1, repeat); r++) {
        base.forEach((p) => {
            particles.push({
                ...p,
                left: (p.left + r * 31) % 100,
                delay: (p.delay + r * 2.3) * durationScale,
                dur: (p.dur + r * 0.6) * durationScale,
            });
        });
    }

    return (
        <div
            className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}
            aria-hidden="true"
        >
            {glow && <div className={`festive-glow absolute inset-0 ${glowCls}`} />}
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
