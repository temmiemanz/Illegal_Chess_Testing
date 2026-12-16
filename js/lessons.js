(function (root) {
  "use strict";
  const E = root.ICEngine;
  const OF = E.OF, ABS = E.ABS, FLAG = E.FLAG;
  const piece = t => (m, g) => ABS(g.sq[m.from]) === t;
  const to = (f, r) => m => m.to === OF(f, r);
  const df = m => Math.abs(E.FILE(m.to) - E.FILE(m.from)), dr = m => Math.abs(E.RANK(m.to) - E.RANK(m.from));
  root.ICLessons = [
    {
      name: "Pawn", art: "wp", steps: [
        { text: "Pawns march forward only. On the first move you may go one square or two.", fen: "7k/8/8/8/8/8/3PP3/K7 w - - 0 1", accept: piece(1) },
        { text: "Pawns capture diagonally, never straight ahead. Take the black pawn.", fen: "7k/8/8/4p3/3P4/8/8/K7 w - - 0 1", accept: to(4, 4) },
        { text: "En passant: a pawn that just skipped two squares past yours can be taken as if it moved one. Capture it.", fen: "7k/8/8/3pP3/8/8/8/K7 w - d6 0 1", accept: m => m.flag === FLAG.EnPassant },
        { text: "Reach the last rank and the pawn promotes. Push it and become a queen!", fen: "7k/1P6/8/8/8/8/8/K7 w - - 0 1", accept: m => m.flag === FLAG.Promotion }
      ]
    },
    {
      name: "Knight", art: "wn", steps: [
        { text: "Knights move in an L and leap over anything in the way. Hop out of the pawns.", fen: "7k/8/8/2ppp3/2pNp3/2ppp3/8/K7 w - - 0 1", accept: piece(2) },
        { text: "A knight captures where it lands. Take the black knight with an L-jump.", fen: "7k/8/8/3n4/1N6/8/8/K7 w - - 0 1", accept: to(3, 4) }
      ]
    },
    {
      name: "Bishop", art: "wb", steps: [
        { text: "Bishops glide along diagonals and never leave their color. Slide it across.", fen: "7k/8/8/8/3B4/8/8/K7 w - - 0 1", accept: piece(3) },
        { text: "It captures anything on its diagonal. Take the black pawn.", fen: "7k/6p1/8/8/3B4/8/8/K7 w - - 0 1", accept: to(6, 6) }
      ]
    },
    {
      name: "Rook", art: "wr", steps: [
        { text: "Rooks slide in straight lines along ranks and files. Move it far.", fen: "7k/8/8/8/3R4/8/8/K7 w - - 0 1", accept: piece(4) },
        { text: "A rook captures down its line. Take the black pawn.", fen: "7k/8/8/3p4/3R4/8/8/K7 w - - 0 1", accept: to(3, 4) }
      ]
    },
    {
      name: "Queen", art: "wq", steps: [
        { text: "The queen is rook and bishop in one: any line, any distance. Move her.", fen: "7k/8/8/8/3Q4/8/8/K7 w - - 0 1", accept: piece(5) },
        { text: "She strikes from across the board. Take the black pawn.", fen: "7k/8/8/8/3Q2p1/8/8/K7 w - - 0 1", accept: to(6, 3) }
      ]
    },
    {
      name: "King", art: "wk", steps: [
        { text: "The king moves one square in any direction. Step it forward.", fen: "k7/8/8/8/4K3/8/8/8 w - - 0 1", accept: (m, g) => ABS(g.sq[m.from]) === 6 },
        { text: "Castling tucks the king to safety beside a rook. It is the king's only two-square move. Castle kingside.", fen: "4k3/8/8/8/8/8/8/4K2R w K - 0 1", accept: m => m.flag === FLAG.CastleKing },
        { text: "The king can grab an undefended piece next to it. Take the pawn.", fen: "7k/8/8/8/3Kp3/8/8/8 w - - 0 1", accept: to(4, 3) },
        { text: "Lose the king and you lose. Check means it is attacked and must escape. Checkmate means it cannot. Keep it safe out there!" }
      ]
    }
  ];
  const n = s => OF(s.charCodeAt(0) - 97, s.charCodeAt(1) - 49);
  const pwIs = id => a => a.pw === id;
  const kmove = (m, g) => !m.pw && ABS(g.sq[m.from]) === 6;
  const pmove = (m, g) => !m.pw && ABS(g.sq[m.from]) === 1;
  const L = (id, piece, name, steps) => ({ name, pw: id, art: "w" + piece, steps });
  const S = (id, load, rest) => Object.assign({ load, accept: pwIs(id) }, rest);
  const HOW = "Tap your piece, press its power under the board, then follow the highlights.";
  root.ICLessons = root.ICLessons.concat([
    L("spearhead", "p", "Spearhead", [
      S("spearhead", { p: ["spearhead"] }, { text: "Spearhead: your pawn pokes the enemy in front of it and jumps into that square. " + HOW, fen: "4k3/8/8/4p3/4P3/8/8/4K3 w - - 0 1", hint: ["e4", "e5"] }),
      { text: "It cannot take queens or kings. You get 2 uses, then it rests for 4 turns." }
    ]),
    L("hypergamy", "p", "Hypergamy", [
      S("hypergamy", { p: ["hypergamy"] }, { text: "Hypergamy: the enemy in front of your pawn just dies. Your pawn stays where it is. " + HOW, fen: "4k3/8/8/4n3/4P3/8/8/4K3 w - - 0 1", hint: ["e4", "e5"] }),
      { text: "Not queens or kings. 2 uses, 4 turn rest. Evil Hypergamy." }
    ]),
    L("advance", "k", "Advance", [
      S("advance", { k: ["advance"] }, { text: "Advance: every pawn you have steps forward one square, all at once. Use it from your king. " + HOW, fen: "4k3/8/8/8/8/8/PPP2P2/4K3 w - - 0 1", hint: ["e1", "e1"] }),
      { text: "A pawn that reaches the last rank becomes a queen. 2 uses, 4 turn rest." }
    ]),
    L("decree", "k", "Royal Decree", [
      S("decree", { k: ["decree"] }, { text: "Royal Decree: shove an enemy piece next to your king one square away from it. Pick the black pawn. " + HOW, fen: "4k3/8/8/8/8/3pK3/8/8 w - - 0 1", hint: ["e3", "d3"] }),
      { text: "The square behind it must be empty. It never works on kings. 2 uses, 4 turn rest." }
    ]),
    L("guard", "r", "Royal Guard", [
      S("guard", { r: ["guard"] }, { text: "Royal Guard: your rook jumps to an empty square right next to your king. " + HOW, fen: "4k3/8/8/8/8/8/8/R3K3 w - - 0 1", hint: ["a1", "a1"] }),
      { text: "Great for blocking checks fast. 2 uses, 3 turn rest." }
    ]),
    L("ricochet", "b", "Ricochet", [
      S("ricochet", { b: ["ricochet"] }, { text: "Ricochet: the bishop slides to the wall, bounces, and lands after the bounce. It can take the first enemy it hits. " + HOW, fen: "4k3/8/8/8/3B4/8/8/4K3 w - - 0 1", hint: ["d4", "d4"] }),
      { text: "Kings cannot be taken. 2 uses, 3 turn rest." }
    ]),
    L("trample", "n", "Trample", [
      S("trample", { n: ["trample"] }, { text: "Trample: your knight jumps like normal, but it crushes every enemy pawn around where it lands. " + HOW, fen: "4k3/8/8/8/8/3p4/8/1N2K3 w - - 0 1", hint: ["b1", "c3"] }),
      { text: "Only 1 use per game, so pick the moment." }
    ]),
    L("cannon", "r", "Cannon", [
      S("cannon", { r: ["cannon"] }, { text: "Cannon: your rook jumps over exactly one piece and captures the next enemy behind it. " + HOW, fen: "4k3/8/8/8/R3p1p1/8/8/4K3 w - - 0 1", hint: ["a4", "g4"] }),
      { text: "Kings cannot be taken. 2 uses, 4 turn rest." }
    ]),
    L("airdrop", "b", "Airdrop", [
      S("airdrop", { b: ["airdrop"] }, { text: "Airdrop: pick 2 empty squares. After your 2nd turn from now, a bishop lands on each. " + HOW, fen: "4k3/8/8/8/8/8/8/2B1K3 w - - 0 1", hint: ["c1", "c1"] }),
      { text: "If someone stands on a square when the bishop lands, that bishop is lost. 1 use per game." }
    ]),
    L("hydra", "p", "Hydra", [
      { text: "Hydra is always on. When a pawn of yours is taken, it grows back on its starting square. Move your king to f2 and watch.", fen: "4k3/8/8/8/3p4/4P3/8/4K3 w - - 0 1", load: { p: ["hydra"] }, accept: (m, g) => !m.pw && m.to === n("f2") && ABS(g.sq[m.from]) === 6, reply: { mv: ["d4", "e3"] }, hint: ["e1", "f2"] },
      { text: "It works 3 times a game. Taken or erased, the pawn comes back if its square is empty." }
    ]),
    L("vampirism", "q", "Vampirism", [
      { text: "Vampirism is always on. When your queen takes a knight or bigger, or two pawns, one used charge comes back. Hypergamy is used up here. Take the knight with your queen.", fen: "4k3/8/8/3n4/8/8/3Q4/4K3 w - - 0 1", load: { q: ["vampirism"], p: ["hypergamy"] }, setup: (g, ps) => { ps.uses[0].hypergamy = 1; ps.cd[0].hypergamy = 0; }, accept: (m, g) => !m.pw && m.to === n("d5") && ABS(g.sq[m.from]) === 5, hint: ["d2", "d5"] },
      { text: "Your queen's own powers come back first, even one-use ones like Hollow Purple. Other powers need 2 or more uses." }
    ]),
    L("guilt", "b", "Guilt", [
      { text: "Guilt is always on. Whatever takes your bishop cannot move for 2 turns. Move your king to f2 and watch the black rook.", fen: "4k3/8/8/8/3r4/8/8/3BK3 w - - 0 1", load: { b: ["guilt"] }, accept: (m, g) => !m.pw && m.to === n("f2") && ABS(g.sq[m.from]) === 6, reply: { mv: ["d4", "d1"] }, hint: ["e1", "f2"] },
      { text: "Kings are not affected. A frozen piece cannot move but can still be taken." }
    ]),
    L("purple", "q", "Hollow Purple", [
      S("purple", { q: ["purple"] }, { text: "Hollow Purple: your queen fires a beam 3 squares wide to the edge of the board. It erases everything in it, even your own pieces. " + HOW + " Tap where the line ends, then Confirm.", fen: "3r2k1/pppppppp/8/8/3p4/8/PPPP4/R2QK2R w KQ - 0 1", hint: ["d1", "d8"] }),
      { text: "If a king is anywhere in the beam, you cannot fire that way. Solid things block their lane. After it fires, your queen is spent and turns into a rook. 1 use per game." }
    ]),
    L("timestop", "k", "The World", [
      S("timestop", { k: ["timestop"] }, { text: "The World: the whole world freezes. Every piece, even yours, cannot move. Only your king can. " + HOW, fen: "4k3/8/8/8/3p4/8/8/R2QK2R w KQ - 0 1", reply: { pass: true }, hint: ["e1", "e1"] }),
      { text: "Time is stopped. Black skips its turn. Walk your king one step.", accept: kmove, reply: { pass: true } },
      { text: "Black is frozen again, so you move again. Keep walking!", accept: kmove, reply: { pass: true } },
      { text: "One more king step. You get 5 free king moves in a real game.", accept: kmove },
      { text: "That was 3 of your 5 free moves. Then time starts again. 1 use per game." }
    ]),
    L("thorns", "p", "Thorns", [
      { text: "Thorns is always on. When a pawn or knight takes one of your pawns, that piece dies too. Move your king to f2 and watch the black pawn.", fen: "4k3/8/8/3p4/4P3/8/8/4K3 w - - 0 1", load: { p: ["thorns"] }, accept: (m, g) => !m.pw && m.to === n("f2") && ABS(g.sq[m.from]) === 6, reply: { mv: ["d5", "e4"] }, hint: ["e1", "f2"] },
      { text: "Bishops, rooks and bigger pieces are safe to take your pawn. 2 times a game." }
    ]),
    L("tower", "r", "Tower", [
      S("tower", { r: ["tower"] }, { text: "Tower: your rook becomes one corner of a 2x2 tower. " + HOW + " Then tap the opposite corner.", fen: "4k3/8/8/8/8/8/8/R3K3 w - - 0 1", hint: ["a1", "b2"] }),
      { text: "The tower cannot move or be taken, and it blocks lines. The number is how many turns until it goes back to normal. All four squares must be empty. 1 use per game." }
    ]),
    L("confession", "b", "Confession", [
      S("confession", { b: ["confession"] }, { text: "Confession: pick an enemy piece you can capture. For 3 turns you can hover it to see its powers. Tap the black pawn. " + HOW, fen: "4k3/8/8/3p4/4B3/8/8/4K3 w - - 0 1", setup: (g, ps) => { ps.load[1].p = ["hydra", "thorns"]; }, hint: ["e4", "d5"] }),
      { text: "Now hover (or tap) the black pawn to read its powers. You see the powers, never how many uses are left. This does not use your turn. 2 uses per game." }
    ]),
    L("elephant", "n", "Elephant", [
      S("elephant", { n: ["elephant"] }, { text: "Elephant: a 2x2 elephant appears on the closest free spot next to your knight. " + HOW, fen: "4k3/8/8/8/3N4/8/8/4K3 w - - 0 1", reply: { mv: ["e8", "e7"] }, hint: ["d4", "d4"] }),
      { text: "It wanders on its own after every Black move, for 12 moves. It cannot take or be taken, and it blocks lines. 1 use per game." }
    ]),
    L("mahoraga", "q", "Summon Mahoraga", [
      S("mahoraga", { q: ["mahoraga"] }, { text: "Summon Mahoraga: your queen is replaced by Mahoraga. " + HOW, fen: "4k3/8/8/8/8/1p6/8/Q3K3 w - - 0 1", reply: { mv: ["e8", "e7"] }, hint: ["a1", "a1"] }),
      { text: "After every Black move it hunts the weakest piece in sight, then the closest, of either team. It walks around pieces if it can and takes them if it must. It cannot be taken. 1 use per game." }
    ]),
    L("snail", "q", "Immortal Snail", [
      S("snail", { q: ["snail"] }, { text: "Immortal Snail: a snail appears on a free middle square. " + HOW, fen: "4k3/8/3p4/8/8/8/8/Q3K3 w - - 0 1", reply: { mv: ["e8", "e7"] }, hint: ["a1", "d5"] }),
      { text: "It crawls after the nearest weakest enemy piece (never a queen or king) and dies when it takes it. It cannot be taken. 1 use per game." }
    ]),
    L("bankai", "p", "Bankai", [
      S("bankai", { p: ["bankai"] }, { text: "Bankai: a pawn that has moved at least twice slides like a queen for one move. " + HOW, fen: "4k3/8/8/8/4P3/8/8/4K3 w - - 0 1", setup: (g, ps) => { ps.pw[n("e4")] = { m: 3, f: 4 }; }, hint: ["e4", "e4"] }),
      { text: "It cannot land on its own back rank. Reach the last rank and it promotes. 2 uses per game." }
    ])
  ]);
  const PW = () => root.ICPowers;
  const two = (id, x, y) => a => a.pw === id && ((a.to === n(x) && a.to2 === n(y)) || (a.to === n(y) && a.to2 === n(x)));
  const plain = (m, g) => !m.pw;
  root.ICLessons = root.ICLessons.concat([
    L("doublehop", "n", "Double Hop", [
      S("doublehop", { n: ["doublehop"] }, { text: "Double Hop: your knight jumps twice in one move. The first hop cannot capture, the second can. " + HOW + " Take the pawn.", fen: "4k3/8/8/8/3p4/8/8/N3K3 w - - 0 1", hint: ["a1", "d4"] }),
      { text: "The first landing square must be empty. 2 uses per game, then it rests for 3 turns." }
    ]),
    L("boogie", "n", "Boogie Woogie", [
      S("boogie", { n: ["boogie"] }, { text: "Boogie Woogie: your knight swaps places with any piece within 2 squares, yours or theirs. " + HOW + " Swap with the black pawn.", fen: "4k3/8/8/8/3N4/4p3/8/4K3 w - - 0 1", hint: ["d4", "e3"] }),
      { text: "It cannot swap with towers, elephants or other creatures. A pawn cannot be swapped onto the first or last rank. 2 uses per game, then it rests for 3 turns." }
    ]),
    L("thehand", "r", "The Hand", [
      S("thehand", { r: ["thehand"] }, { text: "The Hand: your rook pulls a piece in a straight line right next to it. Kings too. " + HOW + " Pull the black king.", fen: "k7/8/8/8/8/8/8/R3K3 w - - 0 1", hint: ["a1", "a8"] }),
      { text: "Now it is next to your rook, ready to be taken. 2 uses per game, then it rests for 3 turns." }
    ]),
    L("ichimonji", "r", "Ichimonji", [
      S("ichimonji", { r: ["ichimonji"] }, { text: "Ichimonji: pick any enemy you could capture. It becomes a pawn with no powers and cannot move for 1 turn. " + HOW + " Tap the queen.", fen: "4k3/8/8/3q4/3R4/8/8/4K3 w - - 0 1", hint: ["d4", "d5"] }),
      { text: "Kings cannot be targeted. It does not work on the first or last rank. 2 uses per game, then it rests for 3 turns." }
    ]),
    L("idletransfig", "r", "Idle Transfiguration", [
      S("idletransfig", { r: ["idletransfig"] }, { text: "Idle Transfiguration: touch an enemy next to your rook. It becomes a random pawn, knight, bishop or rook of YOUR color, with no powers. " + HOW + " Tap the queen.", fen: "4k3/8/8/8/8/8/3q4/3RK3 w - - 0 1", setup: (g, ps) => { ps.rs = 7; }, hint: ["d1", "d2"] }),
      { text: "It never makes a queen and never touches kings. 1 use per game." }
    ]),
    L("mantis", "n", "Mantis Blades", [
      S("mantis", { n: ["mantis"] }, { text: "Mantis Blades: your knight jumps like normal, and the enemy pieces beside the landing square are cut down. " + HOW + " Land on d5.", fen: "4k3/8/8/2p1p3/8/4N3/8/7K w - - 0 1", hint: ["e3", "d5"] }),
      { text: "It cuts left and right of the landing square. Queens and kings survive. 1 use per game." }
    ]),
    L("kingcrimson", "k", "Epitaph", [
      S("kingcrimson", { k: ["kingcrimson"] }, { text: "Epitaph: for 3 turns a speech bubble tells you the strongest bot's best move, and it shows in red on the board. " + HOW, fen: "4k3/8/8/8/8/8/4P3/4K3 w - - 0 1", hint: ["e1", "e1"] }),
      { text: "It is free: it does not use your turn. Now make any move.", accept: plain },
      { text: "In a real game Epitaph talks in a speech bubble and marks the best move or power in red. Tap Do it for me to play it for you. If the best turn has many moves, like The World or Sandevistan, it shows all of them and counts them as one turn. 1 use per game." }
    ]),
    L("pplt", "b", "Private Pure Love Train", [
      S("pplt", { b: ["pplt"] }, { text: "Private Pure Love Train: a gamble. 50% nothing, 38% a random piece is fully recharged, or this power comes back, 12% JACKPOT. This one is rigged to hit the jackpot. " + HOW, fen: "4k3/8/8/8/8/8/8/2B1K3 w - - 0 1", setup: (g, ps) => { ps.rs = 4; }, reply: { mv: ["e8", "e7"] }, hint: ["c1", "c1"] }),
      { text: "Jackpot: your bishop moves like a queen and cannot be captured for 3 turns. Move it like a queen!", accept: (m, g) => !m.pw && ABS(g.sq[m.from]) === 5 },
      { text: "1 use per game, unless a small win gives it back." }
    ]),
    L("stickyfingers", "b", "Sticky Fingers", [
      S("stickyfingers", { b: ["stickyfingers"] }, { text: "Sticky Fingers: pick any 2 empty squares. They become a zipper that lasts all game. Tap d2 and a6, then Confirm. " + HOW, fen: "r3k3/8/8/8/8/8/8/2B1K3 w - - 0 1", accept: two("stickyfingers", "d2", "a6"), reply: { mv: ["e8", "e7"] }, hint: ["d2", "a6"] }),
      { text: "Step onto one zipper square and you come out of the other. An enemy standing there is captured. Step on d2.", accept: (m, g) => !m.pw && m.to === n("d2"), hint: ["c1", "d2"] },
      { text: "Only one zipper pair exists at a time. A new pair from either player replaces it. Your own piece on the exit blocks the move. 1 use per game." }
    ]),
    L("almighty", "k", "The Almighty", [
      S("almighty", { k: ["almighty"] }, { text: "The Almighty: undo the enemy's last action, even a power. They cannot repeat it. Black just moved a pawn. " + HOW, fen: "4k3/p7/8/8/8/8/4P3/4K3 b - - 0 1", setup: (g, ps) => { const P = PW(), m = P.legalMoves(g, ps).find(x => x.from === n("a7") && x.to === n("a5")); P.playMove(g, ps, m); }, reply: { mv: ["a7", "a6"] }, hint: ["e1", "e1"] }),
      { text: "The board went back, and Black could not play a5 again. Charges, cooldowns and creatures all went back too. 1 use per game." }
    ]),
    L("heavensdoor", "k", "Heaven's Door", [
      S("heavensdoor", { k: ["heavensdoor"] }, { text: "Heaven's Door: on their next turn YOU move one of their pieces. " + HOW, fen: "3qk3/8/8/8/R7/8/8/4K3 w - - 0 1", hint: ["e1", "e1"] }),
      { text: "It is their turn, but you choose. Move the black queen to a5.", fen: "3qk3/8/8/8/R7/8/8/4K3 b - - 0 1", setup: (g, ps) => { ps.ctl = { w: true }; }, accept: (m, g) => !m.pw && m.to === n("a5") && ABS(g.sq[m.from]) === 5, hint: ["d8", "a5"] },
      { text: "Now take it with the rook.", accept: (m, g) => !m.pw && m.to === n("a5"), hint: ["a4", "a5"] },
      { text: "One plain move only, no powers. Then play goes back to normal. 1 use per game." }
    ]),
    L("sandevistan", "p", "Sandevistan", [
      S("sandevistan", { p: ["sandevistan"] }, { text: "Sandevistan: time stops for everyone but this pawn. Every other piece and power is frozen, and black skips its turns. " + HOW, fen: "k7/8/8/8/4P3/8/8/4K3 w - - 0 1", reply: { pass: true }, hint: ["e4", "e4"] }),
      { text: "Time is stopped. Move your pawn forward.", accept: pmove, reply: { pass: true } },
      { text: "Black skipped again. Keep running!", accept: pmove, reply: { pass: true } },
      { text: "Two more moves. Black is still frozen.", accept: pmove, reply: { pass: true } },
      { text: "Last move. Reach the last rank and promote.", accept: pmove },
      { text: "You get up to 4 pawn moves. If the pawn does not reach the last rank, it dies and your other pawn powers burn out for good. It is best from rank 4 or higher. 1 use per game." }
    ]),
    L("netrunning", "b", "Netrunning", [
      S("netrunning", { b: ["netrunning"] }, { text: "Netrunning: hack an enemy in line of sight (not a king or queen). For 2 turns it is yours, and a strong AI moves it after your turn. Then it dies. " + HOW + " Tap the rook.", fen: "4k3/8/8/8/3r4/8/1B6/4K3 w - - 0 1", hint: ["b2", "d4"] }),
      { text: "The hacked piece keeps the enemy's powers and charges. 1 use per game." }
    ]),
    L("kyoka", "b", "Kyoka Suigetsu", [
      S("kyoka", { b: ["kyoka"] }, { text: "Kyoka Suigetsu: for 3 turns the enemy sees all your pieces as pawns. The real rules still apply, and bots are fooled too. " + HOW, fen: "4k3/8/8/8/8/8/8/2B1K3 w - - 0 1", hint: ["c1", "c1"] }),
      { text: "Use it to hide a bishop line or a strong piece. 1 use per game." }
    ]),
    L("kerenzikov", "n", "Kerenzikov", [
      { text: "Kerenzikov is a passive. When a piece captures your knight, the knight dodges and the attacker dies. Kings cannot be dodged. Make a king move and watch the black queen take the knight.", load: { n: ["kerenzikov"] }, fen: "4k3/8/8/q2N4/8/8/8/7K w - - 0 1", accept: kmove, reply: { mv: ["a5", "d5"] } },
      { text: "The queen died and your knight stayed. It works once per game." }
    ])
  ]);
})(window);
