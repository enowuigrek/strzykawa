import React from 'react';
import { Link } from 'react-router-dom';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import { CoffeeOverlay } from './CoffeeOverlay';
import { getCoffeeTheme } from '../../constants/festive';
import coffeePlaceholder from '../../assets/coffee-placeholder.jpg';

// Świąteczne płatki śniegu na kaflu (lewy %, rozmiar px, czas trwania s, opóźnienie s)
const CARD_SNOWFLAKES = [
    { left: 8, size: 4, dur: 7, delay: 0 },
    { left: 18, size: 3, dur: 9, delay: 1.8 },
    { left: 30, size: 5, dur: 6.5, delay: 0.6 },
    { left: 42, size: 3, dur: 8.5, delay: 2.4 },
    { left: 55, size: 4, dur: 7.5, delay: 1.1 },
    { left: 67, size: 3, dur: 9.5, delay: 3 },
    { left: 78, size: 5, dur: 6.8, delay: 0.3 },
    { left: 88, size: 3, dur: 8, delay: 2 },
];

// Urodzinowe konfetti na kaflu (kolory urodzinowe, rozmiar px, czas, opóźnienie)
const CARD_CONFETTI = [
    { left: 10, size: 6, dur: 6.5, delay: 0, color: '#F2A900' },
    { left: 20, size: 5, dur: 8, delay: 1.4, color: '#E4405F' },
    { left: 32, size: 7, dur: 6, delay: 0.5, color: '#4FB0C6' },
    { left: 44, size: 5, dur: 7.8, delay: 2.1, color: '#ffffff' },
    { left: 56, size: 6, dur: 6.8, delay: 0.9, color: '#8E7CC3' },
    { left: 68, size: 5, dur: 8.4, delay: 2.6, color: '#F2A900' },
    { left: 80, size: 7, dur: 6.2, delay: 0.3, color: '#E4405F' },
    { left: 90, size: 5, dur: 7.4, delay: 1.7, color: '#4FB0C6' },
];

export function CoffeeCardMedia({ coffee, overlayOpen, onToggleOverlay }) {

    const getRoastTypeDisplay = (roastType) => {
        const mapping = { Filter: 'Przelew', Espresso: 'Espresso' };
        return mapping[roastType] || roastType || '';
    };

    const isUnavailable = !coffee.availableForSale;
    const isOnSale = coffee.variants?.some(v => v.compareAtPrice && v.compareAtPrice > v.price);
    // NOWOŚĆ ustępuje PROMO — nigdy dwie czerwone naklejki w tym samym rogu
    const isNew = coffee.isNew && !isOnSale;
    // Motyw kafla (śnieg/konfetti + poświata) — tylko gdy kawa dostępna
    const theme = !isUnavailable ? getCoffeeTheme(coffee) : null;

    return (
        <div className="relative h-64 overflow-hidden">
            {/* Zdjęcie - klikalny link */}
            <Link
                to={`/kawy/${coffee.shopifyHandle || coffee.id}`}
                className="absolute inset-0 z-10 block"
            >
                <img
                    src={coffee.image || coffeePlaceholder}
                    alt={`Opakowanie kawy ${coffee.name}`}
                    className={`w-full h-full object-cover md:transition-transform md:duration-500 md:hover:scale-[1.15] ${
                        isUnavailable ? 'opacity-40 grayscale' : ''
                    }`}

                    loading="lazy"
                />
            </Link>

            {/* Świąteczna oprawa: mroźna poświata + śnieg na kaflu (za plakietkami, nad zdjęciem) */}
            {theme === 'festive' && (
                <div className="absolute inset-0 z-[12] overflow-hidden pointer-events-none" aria-hidden="true">
                    <div className="festive-glow absolute inset-0 ring-2 ring-sky-100/40 shadow-[inset_0_0_60px_18px_rgba(191,219,254,0.6)]" />
                    {CARD_SNOWFLAKES.map((f, i) => (
                        <span
                            key={i}
                            className="festive-snowflake"
                            style={{
                                left: `${f.left}%`,
                                width: `${f.size}px`,
                                height: `${f.size}px`,
                                opacity: 0.85,
                                animationDuration: `${f.dur}s`,
                                animationDelay: `${f.delay}s`,
                            }}
                        />
                    ))}
                </div>
            )}

            {/* Urodzinowa oprawa: ciepła poświata + konfetti na kaflu */}
            {theme === 'birthday' && (
                <div className="absolute inset-0 z-[12] overflow-hidden pointer-events-none" aria-hidden="true">
                    <div className="festive-glow absolute inset-0 ring-2 ring-amber-200/40 shadow-[inset_0_0_50px_12px_rgba(242,169,0,0.28)]" />
                    {CARD_CONFETTI.map((c, i) => (
                        <span
                            key={i}
                            className="festive-confetti"
                            style={{
                                left: `${c.left}%`,
                                width: `${c.size}px`,
                                height: `${c.size}px`,
                                backgroundColor: c.color,
                                animationDuration: `${c.dur}s`,
                                animationDelay: `${c.delay}s`,
                            }}
                        />
                    ))}
                </div>
            )}

            {/* Overlay niedostępności */}
            {isUnavailable && (
                <div className="absolute inset-0 z-15 bg-primary-dark/40 backdrop-blur-[2px] flex items-center justify-center pointer-events-none">
                    <div className="bg-danger text-white px-6 py-3 font-bold text-lg tracking-wide shadow-lg">
                        NIEDOSTĘPNE
                    </div>
                </div>
            )}

            {/* PROMO - ukośna wstążka w prawym górnym rogu (kształt odróżnia od okrągłej NOWOŚCI) */}
            {/* Wrapper z własnym overflow-hidden przycina wstążkę do rogu - końce nie wystają poza kartę */}
            {isOnSale && (
                <div
                    className="absolute top-0 right-0 z-20 w-[90px] h-[90px] overflow-hidden pointer-events-none"
                    aria-label="Produkt w promocji"
                >
                    <div
                        className="absolute top-[16px] right-[-34px] w-[130px] rotate-45
                            bg-danger text-white text-center text-[10px] font-bold uppercase tracking-wider
                            py-1 shadow-md"
                    >
                        PROMO
                    </div>
                </div>
            )}

            {/* Naklejka NOWOŚĆ - top-right gdy produkt opublikowany < 30 dni temu */}
            {isNew && (
                <div
                    className="absolute top-2 right-2 z-20 flex items-center justify-center
                        w-14 h-14 rounded-full text-[11px] font-bold shadow-lg transform -rotate-12
                        bg-danger text-white pointer-events-none"
                    aria-label="Nowość"
                >
                    <span className="rotate-12 uppercase tracking-wide whitespace-nowrap leading-none">NOWOŚĆ</span>
                </div>
            )}

            {/* Naklejka roast type - FADE OUT gdy overlay open */}
            {getRoastTypeDisplay(coffee.roastType) && (
                <div
                    className={`
                        absolute top-2 left-2 z-20 flex items-center justify-center
                        w-14 h-14 rounded-full text-[11px] font-bold
                        shadow-lg transform rotate-12
                        transition-opacity duration-300
                        pointer-events-none
                        ${coffee.roastType === 'Filter'
                        ? 'bg-badge-blue text-white'
                        : 'bg-badge-orange text-white'}
                    `}
                    aria-label={getRoastTypeDisplay(coffee.roastType)}
                >
                    <span className="-rotate-12 uppercase tracking-wide">
                        {getRoastTypeDisplay(coffee.roastType)}
                    </span>
                </div>
            )}

            <button
                onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    onToggleOverlay();
                }}
                className={`
                    absolute bottom-3 right-3 w-8 h-8 rounded-full
                    flex items-center justify-center z-30
                    bg-black/50 text-white
                    shadow-lg
                    transition-all duration-300
                    hover:bg-black/70
                    ${overlayOpen ? 'opacity-30' : ''}
                `}
                aria-pressed={overlayOpen}
                aria-label={`${overlayOpen ? 'Ukryj' : 'Pokaż'} szczegóły kawy ${coffee.name}`}
            >
                {overlayOpen ? (
                    <FaEyeSlash className="w-3.5 h-3.5 text-white" />
                ) : (
                    <FaEye className="w-3.5 h-3.5 text-white" />
                )}
            </button>

            {/* Slide-up overlay (klikalny gdy open) - z-40 */}
            <CoffeeOverlay coffee={coffee} isOpen={overlayOpen} />
        </div>
    );
}