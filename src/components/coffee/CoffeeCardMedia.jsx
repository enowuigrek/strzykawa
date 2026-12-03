import React from 'react';
import { Link } from 'react-router-dom';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import { CoffeeOverlay } from './CoffeeOverlay';
import { getCoffeeTheme } from '../../constants/festive';
import { FestiveLayer } from './FestiveLayer';
import coffeePlaceholder from '../../assets/coffee-placeholder.jpg';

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

            {/* Świąteczna/urodzinowa oprawa kafla (za plakietkami, nad zdjęciem) */}
            <FestiveLayer theme={theme} />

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