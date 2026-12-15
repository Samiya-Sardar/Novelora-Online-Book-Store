const getStorageKey = (userId) => `novelora_moved_from_wishlist_${userId}`;

export const markMovedFromWishlist = (userId, bookId) => {
    if (!userId || !bookId) return;
    try {
        const key = getStorageKey(userId);
        const existing = JSON.parse(localStorage.getItem(key) || "[]");
        const numId = Number(bookId);
        if (!existing.includes(numId)) {
            localStorage.setItem(key, JSON.stringify([...existing, numId]));
        }
    } catch {
        // ignore storage errors
    }
};

export const consumeMovedFromWishlist = (userId, bookId) => {
    if (!userId || !bookId) return false;
    try {
        const key = getStorageKey(userId);
        const existing = JSON.parse(localStorage.getItem(key) || "[]");
        const numId = Number(bookId);
        if (!existing.includes(numId)) return false;
        const updated = existing.filter((id) => Number(id) !== numId);
        localStorage.setItem(key, JSON.stringify(updated));
        return true;
    } catch {
        return false;
    }
};
