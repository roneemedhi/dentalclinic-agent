import assert from "node:assert";
// WCAG AA contrast for the semantic text pairs used in both themes.
function lum(hex) {
  const c = hex.replace('#','').match(/../g).map((v) => { v = parseInt(v,16)/255;
    return v <= 0.03928 ? v/12.92 : Math.pow((v+0.055)/1.055, 2.4); });
  return 0.2126*c[0] + 0.7152*c[1] + 0.0722*c[2];
}
function ratio(a,b) { const x=lum(a), y=lum(b); return (Math.max(x,y)+0.05)/(Math.min(x,y)+0.05); }
const pairs = [
  ["#10222b", "#ecfeff"],
  ["#10222b", "#ffffff"],
  ["#33565f", "#ecfeff"],
  ["#33565f", "#ffffff"],
  ["#075e75", "#ecfeff"],
  ["#075e75", "#ffffff"],
  ["#ffffff", "#075e75"],
  ["#eef2f7", "#06202a"],
  ["#eef2f7", "#0a2e3d"],
  ["#bfe3ec", "#06202a"],
  ["#bfe3ec", "#0a2e3d"],
  ["#67e8f9", "#06202a"],
  ["#67e8f9", "#0a2e3d"],
  ["#06202a", "#67e8f9"]
];
for (const [fg,bg] of pairs) assert.ok(ratio(fg,bg) >= 4.5, `${fg} on ${bg} = ${ratio(fg,bg).toFixed(2)}`);
console.log("dentalclinic-agent theme contrast tests passed");
