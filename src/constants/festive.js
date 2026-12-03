/**
 * Motywy specjalne na kaflach kaw — ZASZYTE NA SZTYWNO (niespodzianka dla Damiana,
 * bez oznaczania w Shopify).
 *
 * Motywy (oprawa tylko na kaflu danej kawy — bez efektów na całej stronie):
 *   - 'festive'  — świąteczny: śnieg na kaflu + mroźna poświata
 *   - 'birthday' — urodzinowy: konfetti na kaflu + ciepła poświata
 *
 * Jak wyłączyć po sezonie:
 *   - szybko: ustaw FESTIVE_ENABLED = false,
 *   - docelowo: usuń blok motywów z CoffeeCardMedia.jsx.
 *
 * Na przyszłość (do omówienia): zamiast sztywnych list można sterować tagami w Shopify
 * (np. tag `swiateczne`, `urodzinowe`), żeby Damian sam włączał/wyłączał oprawę bez zmian w kodzie.
 */
export const FESTIVE_ENABLED = true;

// Płatki śniegu (świąteczne) — lewy %, rozmiar px, czas trwania s, opóźnienie s.
// Współdzielone przez kafel w siatce i stronę szczegółów kawy (FestiveLayer).
export const SNOWFLAKES = [
    { left: 8, size: 4, dur: 7, delay: 0 },
    { left: 18, size: 3, dur: 9, delay: 1.8 },
    { left: 30, size: 5, dur: 6.5, delay: 0.6 },
    { left: 42, size: 3, dur: 8.5, delay: 2.4 },
    { left: 55, size: 4, dur: 7.5, delay: 1.1 },
    { left: 67, size: 3, dur: 9.5, delay: 3 },
    { left: 78, size: 5, dur: 6.8, delay: 0.3 },
    { left: 88, size: 3, dur: 8, delay: 2 },
];

// Konfetti (urodzinowe) — kolory urodzinowe, rozmiar px, czas, opóźnienie.
export const CONFETTI = [
    { left: 10, size: 6, dur: 6.5, delay: 0, color: '#F2A900' },
    { left: 20, size: 5, dur: 8, delay: 1.4, color: '#E4405F' },
    { left: 32, size: 7, dur: 6, delay: 0.5, color: '#4FB0C6' },
    { left: 44, size: 5, dur: 7.8, delay: 2.1, color: '#ffffff' },
    { left: 56, size: 6, dur: 6.8, delay: 0.9, color: '#8E7CC3' },
    { left: 68, size: 5, dur: 8.4, delay: 2.6, color: '#F2A900' },
    { left: 80, size: 7, dur: 6.2, delay: 0.3, color: '#E4405F' },
    { left: 90, size: 5, dur: 7.4, delay: 1.7, color: '#4FB0C6' },
];

// Kawy świąteczne — po handle (stabilne) lub po nazwie.
const FESTIVE_HANDLES = ['swiateczny-blend', 'kostaryka-1'];
// Kawy urodzinowe — handle nieznany, rozpoznajemy po nazwie (jedyna "decaf").
const BIRTHDAY_HANDLES = [];

/**
 * Zwraca motyw kafla dla danej kawy albo null.
 * @param {object} coffee - zmapowany produkt (z shopifyHandle / name)
 * @returns {('festive'|'birthday'|null)}
 */
export function getCoffeeTheme(coffee) {
    if (!FESTIVE_ENABLED || !coffee) return null;
    const handle = (coffee.shopifyHandle || '').toLowerCase();
    const name = (coffee.name || '').toLowerCase();

    if (FESTIVE_HANDLES.includes(handle) || name.includes('świąteczn') || name.includes('swiateczn')) {
        return 'festive';
    }
    if (BIRTHDAY_HANDLES.includes(handle) || name.includes('decaf')) {
        return 'birthday';
    }
    return null;
}
