export const splitPurchases = (purchases, now) => {
    const isUpcoming = (purchase) => new Date(purchase.startTime) > now;
    return {
        upcoming: purchases.filter(isUpcoming).reverse(),
        past: purchases.filter((purchase) => !isUpcoming(purchase)),
    };
};
