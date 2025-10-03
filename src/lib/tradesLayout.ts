export const defaultLayouts = {
    lg: [
        {
            w: 10,
            h: 2,
            x: 0,
            y: 0,
            i: "token-info",
            minW: 10,
            minH: 2,
        },
        {
            w: 10,
            h: 17.4,
            x: 0,
            y: 2,
            i: "chart",
            minW: 10,
            minH: 17.4,
        }, // under token-info
        {
            w: 3,
            h: 19.3,
            x: 10,
            y: 0,
            i: "orderbook",
            minW: 3,
            minH: 19.3,
        }, // right side

        {
            w: 3,
            h: 19.3,
            x: 13,
            y: 0,
            i: "buy-sell",
            minW: 1,
            minH: 19.3,
        }, // rightmost

        {
            w: 13,
            h: 7,
            x: 0,
            y: 19.4,
            i: "trade-activity",
            minW: 4,
            minH: 7,
        },
        {
            w: 3,
            h: 7,
            x: 13,
            y: 19.3,
            i: "account-equity",
            minW: 1,
            minH: 2,
        }, // bottom right
    ],
    md: [
        { i: "token-info", x: 0, y: 0, w: 3, h: 3 },
        { i: "chart", x: 0, y: 3, w: 3, h: 7 },
        { i: "orderbook", x: 3, y: 0, w: 1, h: 10 },
        { i: "buy-sell", x: 4, y: 0, w: 1, h: 10 },
        { i: "trade-activity", x: 0, y: 10, w: 4, h: 3 },
        { i: "account-equity", x: 4, y: 10, w: 1, h: 2 },
    ],
    sm: [
        { i: "token-info", x: 0, y: 0, w: 2, h: 2 },
        { i: "chart", x: 0, y: 2, w: 2, h: 6 },
        { i: "orderbook", x: 0, y: 8, w: 1, h: 6 },
        { i: "buy-sell", x: 1, y: 8, w: 1, h: 6 },
        { i: "trade-activity", x: 0, y: 14, w: 2, h: 2 },
        { i: "account-equity", x: 1, y: 14, w: 1, h: 2 },
    ],
};
