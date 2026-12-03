import React from 'react';
import { Link } from 'react-router-dom';
import { COUNTRY_COLORS, DEFAULT_COUNTRY_COLOR } from '../../constants/colors.js';

// Kraje z na tyle ciemnym tłem, że wymagają białego tekstu
const LIGHT_TEXT_COUNTRIES = new Set(['Uganda']);

/**
 * Helper: Kapitalizuje pierwszy wyraz w liście
 */
const capitalizeFirst = (items) => {
    if (!items || items.length === 0) return '';
    const capitalized = items.map((item, index) =>
        index === 0 ? item.charAt(0).toUpperCase() + item.slice(1) : item
    );
    return capitalized.join(', ');
};

/**
 * CoffeeOverlay - Style jak na naklejce z nagłówkiem kraju
 */
export function CoffeeOverlay({ coffee, isOpen }) {
    const origin = coffee?.origin?.[0] || {};
    const country = origin.country || '';

    // Check if it's a blend - either multiple origins OR comma-separated countries in one origin
    const countries = country.includes(',')
        ? country.split(',').map(c => c.trim())
        : [country];
    const isBlend = countries.length > 1 || coffee?.origin?.length > 1;

    // Determine background color/gradient based on blend status
    let backgroundStyle;
    if (isBlend && countries.length > 1) {
        // Blend with comma-separated countries: horizontal gradient
        // Kolory z krajów mają pierwszeństwo nad themeColor (każdy kraj swój kolor).
        const color1 = COUNTRY_COLORS[countries[0]] || coffee.themeColor || DEFAULT_COUNTRY_COLOR;
        const color2 = COUNTRY_COLORS[countries[1]] || coffee.themeColor || DEFAULT_COUNTRY_COLOR;

        backgroundStyle = `
            linear-gradient(to top, rgba(0,0,0,0.08), transparent 40%, rgba(0,0,0,0.05)),
            linear-gradient(to right, ${color1}, ${color2})
        `;
    } else if (isBlend && coffee?.origin?.length > 1) {
        // Blend with multiple origin objects: horizontal gradient
        const country1 = coffee.origin[0]?.country || '';
        const country2 = coffee.origin[1]?.country || '';
        const color1 = COUNTRY_COLORS[country1] || coffee.themeColor || DEFAULT_COUNTRY_COLOR;
        const color2 = COUNTRY_COLORS[country2] || coffee.themeColor || DEFAULT_COUNTRY_COLOR;

        backgroundStyle = `
            linear-gradient(to top, rgba(0,0,0,0.08), transparent 40%, rgba(0,0,0,0.05)),
            linear-gradient(to right, ${color1}, ${color2})
        `;
    } else {
        // Single origin: solid color, fully opaque
        const bgColor = coffee.themeColor || COUNTRY_COLORS[country] || DEFAULT_COUNTRY_COLOR;
        backgroundStyle = bgColor;
    }

    const textClass = LIGHT_TEXT_COUNTRIES.has(country) ? 'text-white' : 'text-black';

    // IF: Jeśli nazwa zaczyna się od kraju, usuń kraj z nazwy
    let displayName = coffee.name;
    if (country && coffee.name.startsWith(country)) {
        displayName = coffee.name.replace(country, '').trim();
    }

    // Prepare details - BEZ kraju (będzie w nagłówku)
    const details = [];

    if (origin.region) {
        details.push({ label: 'Region', value: origin.region });
    }

    if (origin.processing) {
        details.push({ label: 'Obróbka', value: origin.processing });
    }

    if (origin.variety && origin.variety.length > 0) {
        details.push({ label: 'Odmiana', value: origin.variety.join(', ') });
    }

    if (coffee.tastingNotes && coffee.tastingNotes.length > 0) {
        details.push({ label: 'Profil smakowy', value: capitalizeFirst(coffee.tastingNotes), highlight: true });
    }

    return (
        <Link
            to={`/kawy/${coffee.shopifyHandle || coffee.id}`}
            className={`
                absolute inset-0
                backdrop-blur-md
                transition-all duration-300 ease-out
                block
                ${isOpen ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0 pointer-events-none'} z-20
            `}
            style={{
                background: backgroundStyle
            }}
        >
            <div className="h-full overflow-y-auto p-3 flex flex-col items-center">
                {/* Nagłówek z krajem - jak na naklejce */}
                {country && (
                    <div className="text-center mb-3 mt-1">
                        <h3 className={`text-2xl font-bold ${textClass} uppercase tracking-wide`}>
                            {country}
                        </h3>
                        <p className={`text-lg ${textClass}`}>
                            {displayName}
                        </p>
                    </div>
                )}

                {/* Details jak na naklejce */}
                {details.length > 0 ? (
                    <div className="space-y-1 w-full max-w-xs">
                        {details.map((detail, index) => (
                            <div
                                key={index}
                                className="flex items-start gap-2"
                            >
                                <dt className={`text-base ${textClass} font-bold shrink-0`}>
                                    {detail.label}:
                                </dt>
                                <dd className={`text-base ${textClass} ${detail.highlight ? 'font-bold' : ''}`}>
                                    {detail.value}
                                </dd>
                            </div>
                        ))}
                    </div>
                ) : (
                    <p className={`text-base ${textClass} opacity-70 text-center mt-2`}>
                        Brak dodatkowych szczegółów
                    </p>
                )}
            </div>
        </Link>
    );
}