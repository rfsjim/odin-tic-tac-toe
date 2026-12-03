const { ticTacToe } = require('../js/ticTacToe');

test('empty board has no winner', () => {
    ticTacToe.gameInit();
    
    expect(ticTacToe.isWinner()).toBe(false);
});

test.each([
    { 
        name: 'top row',
        moves: [['O', 0, 0], ['O', 0, 1], ['O', 0, 2]],
    },
    {
        name: 'middle row',
        moves: [['X', 1, 0], ['X', 1, 1], ['X', 1, 2]],
    },
    {
        name: 'bottom row',
        moves: [['X', 2, 0], ['X', 2, 1], ['X', 2, 2]],
    },
    {
        name: 'bottom row with unrelated markers',
        moves: [
            ['O', 0, 0], ['O', 0, 1],
            ['X', 2, 0], ['X', 2, 1], ['X', 2, 2]
        ],
    },
    {
        name: 'top row on a full board',
        moves: [
            ['X', 0, 0], ['X', 0, 1], ['X', 0, 2],
            ['O', 1, 0], ['O', 1, 1], ['X', 1, 2],
            ['X', 2, 0], ['O', 2, 1], ['O', 2, 2], 
        ],
    },
    {
        name: 'left column',
        moves: [['O', 0 ,0], ['O', 1, 0], ['O', 2, 0]],
    },
    {
        name: 'middle column',
        moves: [['X', 0, 1], ['X', 1, 1], ['X', 2, 1]],
    },
    {
        name: 'right column',
        moves: [['X', 0, 2], ['X', 1, 2], ['X', 2, 2]]
    },
    {
        name: 'right column with unrelated markers',
        moves: [
            ['O', 0, 1], ['O', 1, 1],
            ['X', 0, 2], ['X', 1, 2], ['X', 2, 2],
        ],
    },
    {
        name: 'left column with unrelated markers',
        moves: [
            ['O', 0, 0], ['X', 0, 1],
            ['O', 1, 0], ['X', 1, 2],
            ['O', 2, 0],
        ],
    },
    {
        name: 'left to right diagonal',
        moves: [['O', 0, 0], ['O', 1, 1], ['O', 2, 2]],
    },
    {
        name: 'right to left diagonal',
        moves: [['X', 0, 2], ['X', 1, 1], ['X', 2, 0]]
    },
    {
        name: 'left to right diagonal with full board',
        moves: [
            ['O', 0, 0], ['X', 0, 1], ['O', 0, 2],
            ['O', 1, 0], ['O', 1, 1], ['X', 1, 2],
            ['X', 2, 0], ['X', 2, 1], ['O', 2, 2],
        ],
    },
])('detects a win in the $name', ({ moves }) => {
    ticTacToe.gameInit();

    for (const [marker, row, col] of moves) {
        ticTacToe.placeMarker(marker, row, col);
    }

    expect(ticTacToe.isWinner()).toBe(true);
});

test.each([
    {
        name: 'left to right diagonal',
        moves: [['O', 0, 0], ['O', 1, 1], ['X', 2, 2]],   
    },
    {
        name: 'right to left diagonal',
        moves: [['X', 0, 2], ['X', 1, 1], ['O', 2, 0]],
    },
    {
        name: 'right column',
        moves: [['O', 0, 2], ['X', 1, 2], ['X', 2, 2]],
    },
    {
        name: 'top row',
        moves: [['O', 0, 0], ['X', 0, 1], ['O', 0, 2]],
    },
])('incomplete $name lines do not constitute a win', ({ moves }) => {
    ticTacToe.gameInit();

    for (const [marker, row, col] of moves) {
        ticTacToe.placeMarker(marker, row, col);
    }

    expect(ticTacToe.isWinner()).toBe(false);
});

test.each([
    {
        name: 'top row dip',
        moves: [['X', 0, 0], ['X', 0, 2], ['X', 1, 1]],
    },
    {
        name: 'left dip',
        moves: [['O', 0, 0], ['O', 1, 1], ['O', 2, 0]],
    },
    {
        name: 'stars',
        moves: [
            ['X', 0, 1],
            ['X', 1, 0], ['X', 1, 2],
            ['X', 2, 1],
        ],
    },
    {
        name: 'box points',
        moves: [
            ['O', 0, 0], ['O', 0, 2],
            ['O', 2, 0], ['O', 2, 2],
        ],
    },
])('markers scattered as $name across different cells do not constitute a win or stalemate', ({ moves }) => {
    ticTacToe.gameInit();

    for (const [marker, row, col] of moves) {
        ticTacToe.placeMarker(marker, row, col);
    }

    expect(ticTacToe.isWinner()).toBe(false);
    expect(ticTacToe.isStalemate()).toBe(false);
});

test.each([
    {
        name: 'the pinwheel',
        moves: [
            ['X', 0, 0], ['O', 0, 1], ['O', 0, 2],
            ['O', 1, 0], ['X', 1, 1], ['X', 1, 2],
            ['X', 2, 0], ['X', 2, 1], ['O', 2, 2],
        ],
    },
    {
        name: 'the cup',
        moves: [
            ['X', 0, 0], ['X', 0, 1], ['O', 0, 2],
            ['O', 1, 0], ['O', 1, 1], ['X', 1, 2],
            ['X', 2, 0], ['O', 2, 1], ['X', 2, 2],  
        ],
    },
    {
        name: 'the arrowhead',
        moves: [
            ['X', 0, 0], ['X', 0, 1], ['O', 0, 2],
            ['O', 1, 0], ['O', 1, 1], ['X', 1, 2],
            ['X', 2, 0], ['X', 2, 1], ['O', 2, 2],
        ],
    },
])('a completed draw $name does not constitute a win and stalemate is detected', ({ moves }) => {
    ticTacToe.gameInit();

    for (const [marker, row, col] of moves) {
        ticTacToe.placeMarker(marker, row, col);
    }

    expect(ticTacToe.isWinner()).toBe(false);
    expect(ticTacToe.isStalemate()).toBe(true);
});

test.each([
    {
        name: 'left right diagonal',
        moves: [['O', 0, 0], ['O', 1, 1], ['O', 2, 2]],
    },
    {
        name: 'right left diagonal',
        moves: [['X', 0, 2], ['X', 1, 1], ['X', 2, 0]],
    },
    {
        name: 'top row on a full board',
        moves: [
            ['X', 0, 0], ['X', 0, 1], ['X', 0, 2],
            ['O', 1, 0], ['O', 1, 1], ['X', 1, 2],
            ['X', 2, 0], ['O', 2, 1], ['O', 2, 2], 
        ],
    },
])('a winning board $name is not a stalemate', ({ moves}) => {
    ticTacToe.gameInit();

    for (const [marker, row, col] of moves) {
        ticTacToe.placeMarker(marker, row, col);
    }

    expect(ticTacToe.isStalemate()).toBe(false);
    expect(ticTacToe.isWinner()).toBe(true);
});

// TODO: The controller will have better ways to test the internal function at a later date.
test.skip.each([
    {
        currentMarker: 'O',
        expectedMarker: 'X',
    },
    {
        currentMarker: 'X',
        expectedMarker: 'O',
    },
])(
    'Player marker $currentMarker toggles to $expectedMarker', ({ currentMarker, expectedMarker }) => {
        expect(ticTacToe.determineNextMarker(currentMarker)).toBe(expectedMarker);
    }
);

test.each([
    'fred',
    'X',
    'O',
])(
    'Player View retrieving an unregistered player %p throws an error',
    marker => {
        expect(() => ticTacToe.createPlayerView(marker)).toThrow('Invalid marker');
    }
);

test('Player view exposes the correct player properties', () => {
    ticTacToe.newPlayer('Floss');
    const frozenFloss = ticTacToe.createPlayerView('O');

    expect(frozenFloss.name).toBe('Floss');
    expect(frozenFloss.marker).toBe('O');
    expect(frozenFloss.score).toBe(0);
});