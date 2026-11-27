export function parseProductPrice(value: string): number | null {
    const input = value.trim();
    if (!/^\d+(?:[,.]\d{1,2})?$/.test(input)) return null;

    const price = Number(input.replace(",", "."));
    return price <= 9999999999.99 ? price : null;
}
