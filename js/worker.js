importScripts("variants.js?v=30", "engine.js?v=30", "bot.js?v=30", "powers.js?v=30");
const E = self.ICEngine, B = self.ICBot, P = self.ICPowers;
let bot = new B.Bot(3);
self.onmessage = function (e) {
  const { fen, level, gen, analyze, ms, id, kc } = e.data;
  let ps = e.data.ps;
  if (analyze) {
    const gs = new E.State().loadFen(fen);
    self.postMessage({ analysis: bot.analyze(gs, ms || 450, 8), id });
    return;
  }
  const g = new E.State().loadFen(fen);
  if (ps) {
    ps = P.unpackPs(ps);
    self.postMessage({ move: P.botTurn(g, ps, level), gen, kc: !!kc });
    return;
  }
  bot.level = level;
  self.postMessage({ move: bot.choose(g), gen });
};
