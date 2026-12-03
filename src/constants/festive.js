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

// Kawy świąteczne — po handle (stabilne) lub po nazwie.
const FESTIVE_HANDLES = ['swiateczny-blend'];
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
