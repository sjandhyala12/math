/* Random question generators for Ratio & Proportion, by level (1–5).
   Each generator returns a question object in the same shape as questions.json:
   { id, type: "mc"|"numeric", prompt, choices?, answer, hint, explanation } */

const Gen = (() => {
  const ri = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
  const pick = (arr) => arr[ri(0, arr.length - 1)];
  const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
  const round2 = (n) => Math.round(n * 100) / 100;
  let uid = 0;
  const nid = (lv) => `gen-l${lv}-${Date.now().toString(36)}-${uid++}`;

  /** Simplified fraction n/d → {answer (decimal), answerDisplay (latex)} */
  function fr(n, d) {
    const g = gcd(n, d);
    const sn = n / g, sd = d / g;
    return {
      answer: Math.round((n / d) * 10000) / 10000,
      answerDisplay: sd === 1 ? String(sn) : `\\dfrac{${sn}}{${sd}}`
    };
  }

  // Shuffle choices, track correct index
  function mcShuffle(correct, wrongs) {
    const all = [correct, ...wrongs];
    for (let i = all.length - 1; i > 0; i--) {
      const j = ri(0, i);
      [all[i], all[j]] = [all[j], all[i]];
    }
    return { choices: all, answer: all.indexOf(correct) };
  }

  /* ---------- Level 1: Ratio basics ---------- */
  function level1() {
    const kind = pick(["simplify", "equivalent", "context"]);
    if (kind === "simplify") {
      const f = ri(2, 6);
      let a = ri(2, 9), b = ri(2, 9);
      const g = gcd(a, b); a /= g; b /= g;
      if (a === b) b += 1;
      const A = a * f, B = b * f;
      const { choices, answer } = mcShuffle(`$${a}:${b}$`, [`$${b}:${a}$`, `$${a * 2}:${b * 3}$`, `$${A}:${b}$`]);
      return {
        id: nid(1), type: "mc",
        prompt: `Simplify the ratio $${A}:${B}$.`,
        choices, answer,
        hint: `Divide both numbers by their greatest common factor (${f}).`,
        explanation: `The GCF of ${A} and ${B} is ${f}. $${A} \\div ${f} = ${a}$ and $${B} \\div ${f} = ${b}$, so the ratio is $${a}:${b}$.`
      };
    }
    if (kind === "equivalent") {
      let a = ri(2, 8), b = ri(3, 9);
      const g = gcd(a, b); a /= g; b /= g;
      const m = ri(3, 8);
      return {
        id: nid(1), type: "numeric",
        prompt: `Fill in the missing value: $${a}:${b} = x:${b * m}$`,
        answer: a * m,
        hint: `How did ${b} become ${b * m}? Do the same to ${a}.`,
        explanation: `${b} was multiplied by ${m}, so multiply ${a} by ${m} too: $${a} \\times ${m} = ${a * m}$.`
      };
    }
    // context: part-to-part from a whole
    const boys = ri(8, 16), girls = ri(8, 16);
    const total = boys + girls;
    const g = gcd(boys, girls);
    return {
      id: nid(1), type: "mc",
      prompt: `A class has ${total} students. ${girls} are girls. What is the ratio of boys to girls in simplest form?`,
      ...mcShuffle(`$${boys / g}:${girls / g}$`, [`$${girls / g}:${boys / g}$`, `$${boys}:${total}$`, `$${girls / g}:${total / g}$`]),
      hint: `First find the number of boys: ${total} − ${girls}.`,
      explanation: `Boys $= ${total} - ${girls} = ${boys}$. Boys to girls is $${boys}:${girls}$, which simplifies to $${boys / g}:${girls / g}$ (divide both by ${g}).`
    };
  }

  /* ---------- Level 2: Rates & unit rates ---------- */
  function level2() {
    const kind = pick(["speed", "price", "scale-rate"]);
    if (kind === "speed") {
      const h = ri(2, 6), mph = ri(35, 75);
      return {
        id: nid(2), type: "numeric",
        prompt: `A car travels ${h * mph} miles in ${h} hours. What is its speed in miles per hour?`,
        answer: mph,
        hint: "Unit rate = total miles ÷ total hours.",
        explanation: `Speed $= \\dfrac{${h * mph} \\text{ mi}}{${h} \\text{ h}} = ${mph}$ miles per hour.`
      };
    }
    if (kind === "price") {
      const n = pick([4, 5, 6, 8, 10]);
      const unit = pick([0.75, 1.25, 1.5, 2.25, 2.5, 3.5]);
      const total = round2(n * unit);
      return {
        id: nid(2), type: "numeric",
        prompt: `${n} markers cost \\$${total.toFixed(2)}. What is the cost of ONE marker, in dollars?`,
        answer: unit,
        hint: "Divide the total cost by the number of markers.",
        explanation: `Unit price $= \\$${total.toFixed(2)} \\div ${n} = \\$${unit.toFixed(2)}$ per marker.`
      };
    }
    // rate then apply
    const per = ri(6, 14), t1 = ri(3, 6), t2 = ri(7, 12);
    return {
      id: nid(2), type: "numeric",
      prompt: `A machine fills ${per * t1} bottles in ${t1} minutes. At this rate, how many bottles does it fill in ${t2} minutes?`,
      answer: per * t2,
      hint: "Find bottles per minute first.",
      explanation: `Rate $= ${per * t1} \\div ${t1} = ${per}$ bottles per minute. In ${t2} minutes: $${per} \\times ${t2} = ${per * t2}$ bottles.`
    };
  }

  /* ---------- Level 3: Solving proportions ---------- */
  function level3() {
    const kind = pick(["solve", "solve2", "word"]);
    if (kind === "solve") {
      const b = pick([4, 5, 6, 8]), c = ri(2, 7), m = ri(2, 5);
      const x = c * m, d = b * m; // x/b = (c*m)/(b*m) -> x = c*m? Set: x/d = c/b, x = c*m
      return {
        id: nid(3), type: "numeric",
        prompt: `Solve for $x$: $\\dfrac{x}{${d}} = \\dfrac{${c}}{${b}}$`,
        answer: x,
        hint: `Cross-multiply: $${b}x = ${c} \\times ${d}$.`,
        explanation: `Cross-multiplying: $${b}x = ${c} \\times ${d} = ${c * d}$, so $x = ${c * d} \\div ${b} = ${x}$.`
      };
    }
    if (kind === "solve2") {
      const a = ri(2, 6), m = ri(2, 5), n2 = ri(3, 8);
      // a/n = (a*m)/(n*m)
      return {
        id: nid(3), type: "numeric",
        prompt: `Solve for $n$: $\\dfrac{${a}}{n} = \\dfrac{${a * m}}{${n2 * m}}$`,
        answer: n2,
        hint: `Cross-multiply: $${a} \\times ${n2 * m} = ${a * m}n$.`,
        explanation: `$${a} \\times ${n2 * m} = ${a * n2 * m}$, so $n = ${a * n2 * m} \\div ${a * m} = ${n2}$.`
      };
    }
    const lbs1 = ri(2, 4), perLb = pick([1.5, 2, 2.5, 3, 3.5]), lbs2 = ri(5, 9);
    const cost1 = round2(lbs1 * perLb), cost2 = round2(lbs2 * perLb);
    return {
      id: nid(3), type: "numeric",
      prompt: `If ${lbs1} pounds of grapes cost \\$${cost1.toFixed(2)}, how many dollars do ${lbs2} pounds cost?`,
      answer: cost2,
      hint: `Set up $\\frac{${cost1.toFixed(2)}}{${lbs1}} = \\frac{c}{${lbs2}}$, or find the price per pound.`,
      explanation: `Price per pound $= ${cost1.toFixed(2)} \\div ${lbs1} = \\$${perLb.toFixed(2)}$. For ${lbs2} pounds: $${perLb.toFixed(2)} \\times ${lbs2} = \\$${cost2.toFixed(2)}$.`
    };
  }

  /* ---------- Level 4: Proportional relationships ---------- */
  function level4() {
    const kind = pick(["k-from-eq", "find-y", "percent"]);
    if (kind === "k-from-eq") {
      const k = pick([2.5, 3.5, 4.5, 0.5, 1.5, 6]);
      const x1 = ri(2, 6);
      return {
        id: nid(4), type: "numeric",
        prompt: `$y$ is proportional to $x$: $y = ${k}x$. What is $y$ when $x = ${x1}$?`,
        answer: round2(k * x1),
        hint: `Substitute $x = ${x1}$ into the equation.`,
        explanation: `$y = ${k} \\times ${x1} = ${round2(k * x1)}$.`
      };
    }
    if (kind === "find-y") {
      const k = pick([1.5, 2, 2.5, 3, 3.5, 4]);
      const x1 = pick([4, 6, 8]), x2 = ri(9, 14);
      return {
        id: nid(4), type: "numeric",
        prompt: `$y$ is proportional to $x$, and $y = ${round2(k * x1)}$ when $x = ${x1}$. What is $y$ when $x = ${x2}$?`,
        answer: round2(k * x2),
        hint: `First find $k = y \\div x$, then use $y = kx$.`,
        explanation: `$k = ${round2(k * x1)} \\div ${x1} = ${k}$. Then $y = ${k} \\times ${x2} = ${round2(k * x2)}$.`
      };
    }
    const price = pick([20, 24, 30, 40, 50, 60]);
    const pct = pick([5, 8, 10, 15, 20, 25]);
    return {
      id: nid(4), type: "numeric",
      prompt: `A \\$${price} item is discounted ${pct}%. How many dollars is the discount?`,
      answer: round2(price * pct / 100),
      hint: `${pct}% means ${pct} per 100. Multiply $${price} \\times ${pct / 100}$.`,
      explanation: `Discount $= ${price} \\times \\dfrac{${pct}}{100} = \\$${round2(price * pct / 100).toFixed(2)}$.`
    };
  }

  /* ---------- Level 5: Advanced applications ---------- */
  function level5() {
    const kind = pick(["map", "similar", "share", "shadow"]);
    if (kind === "map") {
      const scale = pick([10, 15, 20, 25, 50]);
      const inches = pick([2.5, 3, 3.5, 4, 4.5]);
      return {
        id: nid(5), type: "numeric",
        prompt: `A map has a scale of 1 inch : ${scale} miles. Two towns are ${inches} inches apart on the map. How many miles apart are they?`,
        answer: round2(inches * scale),
        hint: "Multiply the map distance by the scale factor.",
        explanation: `Each inch is ${scale} miles: $${inches} \\times ${scale} = ${round2(inches * scale)}$ miles.`
      };
    }
    if (kind === "similar") {
      const base = pick([[3, 4, 5], [6, 8, 10], [5, 12, 13]]);
      const sf = pick([1.5, 2, 2.5, 3]);
      const newShort = round2(base[0] * sf);
      return {
        id: nid(5), type: "numeric",
        prompt: `Two triangles are similar. The first has sides ${base[0]}, ${base[1]}, ${base[2]}. The shortest side of the second is ${newShort}. What is its LONGEST side?`,
        answer: round2(base[2] * sf),
        hint: `Find the scale factor from ${base[0]} to ${newShort} first.`,
        explanation: `Scale factor $= ${newShort} \\div ${base[0]} = ${sf}$. Longest side $= ${base[2]} \\times ${sf} = ${round2(base[2] * sf)}$.`
      };
    }
    if (kind === "share") {
      let a = ri(2, 5), b = ri(3, 7);
      if (a === b) b += 1;
      const g = gcd(a, b); a /= g; b /= g;
      const part = ri(4, 9);
      const total = (a + b) * part;
      return {
        id: nid(5), type: "numeric",
        prompt: `Two friends share \\$${total} in the ratio $${a}:${b}$. How many dollars does the friend with the LARGER share get?`,
        answer: Math.max(a, b) * part,
        hint: `The ratio $${a}:${b}$ means ${a + b} equal parts in total.`,
        explanation: `Total parts $= ${a} + ${b} = ${a + b}$. Each part $= ${total} \\div ${a + b} = \\$${part}$. Larger share $= ${Math.max(a, b)} \\times ${part} = \\$${Math.max(a, b) * part}$.`
      };
    }
    const h1 = ri(4, 6), s1 = ri(6, 10), s2 = pick([18, 24, 30, 36]);
    const h2 = round2(h1 * s2 / s1);
    return {
      id: nid(5), type: "numeric",
      prompt: `A ${h1} ft tall student casts a ${s1} ft shadow. At the same time a flagpole casts a ${s2} ft shadow. How tall is the flagpole, in feet?`,
      answer: h2,
      hint: `Set up $\\frac{${h1}}{${s1}} = \\frac{h}{${s2}}$.`,
      explanation: `Height over shadow is constant: $\\frac{${h1}}{${s1}} = \\frac{h}{${s2}}$. Cross-multiply: $${s1}h = ${h1 * s2}$, so $h = ${h2}$ ft.`
    };
  }

  const ratioGens = { 1: level1, 2: level2, 3: level3, 4: level4, 5: level5 };

  /* ================= EXPONENTS ================= */

  function exp1() {
    const kind = pick(["evaluate", "meaning", "ten"]);
    if (kind === "evaluate") {
      const a = ri(2, 6);
      const b = a <= 3 ? ri(2, 4) : ri(2, 3);
      return {
        id: nid(1), type: "numeric",
        prompt: `Evaluate $${a}^{${b}}$.`,
        answer: Math.pow(a, b),
        hint: `Multiply ${a} by itself ${b} times.`,
        explanation: `$${a}^{${b}} = ${Array(b).fill(a).join(" \\times ")} = ${Math.pow(a, b)}$.`
      };
    }
    if (kind === "meaning") {
      const a = ri(2, 7), b = ri(3, 5);
      const correct = `$${Array(b).fill(a).join(" \\times ")}$`;
      return {
        id: nid(1), type: "mc",
        prompt: `What does $${a}^{${b}}$ mean?`,
        ...mcShuffle(correct, [`$${a} \\times ${b}$`, `$${Array(a > 4 ? 3 : a).fill(b).join(" \\times ")}$`, `$${Array(b).fill(a).join(" + ")}$`]),
        hint: "The exponent counts how many copies of the base are multiplied.",
        explanation: `The base ${a} is multiplied ${b} times: ${correct} $= ${Math.pow(a, b)}$.`
      };
    }
    const n = ri(2, 6);
    return {
      id: nid(1), type: "numeric",
      prompt: `Evaluate $10^{${n}}$.`,
      answer: Math.pow(10, n),
      hint: "The exponent counts the zeros.",
      explanation: `$10^{${n}}$ is a 1 followed by ${n} zeros: ${Math.pow(10, n).toLocaleString()}.`
    };
  }

  function exp2() {
    const kind = pick(["product", "quotient", "evalQuot"]);
    const base = ri(2, 7);
    if (kind === "product") {
      const m = ri(2, 6), n = ri(2, 6);
      return {
        id: nid(2), type: "numeric",
        prompt: `$${base}^{${m}} \\cdot ${base}^{${n}} = ${base}^x$. What is $x$?`,
        answer: m + n,
        hint: "Same base multiplied: ADD the exponents.",
        explanation: `$${base}^{${m}} \\cdot ${base}^{${n}} = ${base}^{${m}+${n}} = ${base}^{${m + n}}$, so $x = ${m + n}$.`
      };
    }
    if (kind === "quotient") {
      const n = ri(2, 5), m = n + ri(2, 5);
      return {
        id: nid(2), type: "numeric",
        prompt: `$\\dfrac{${base}^{${m}}}{${base}^{${n}}} = ${base}^x$. What is $x$?`,
        answer: m - n,
        hint: "Same base divided: SUBTRACT the exponents.",
        explanation: `$${base}^{${m}-${n}} = ${base}^{${m - n}}$, so $x = ${m - n}$.`
      };
    }
    const b2 = ri(2, 4), n2 = ri(2, 4), m2 = n2 + 2;
    return {
      id: nid(2), type: "numeric",
      prompt: `Evaluate $\\dfrac{${b2}^{${m2}}}{${b2}^{${n2}}}$.`,
      answer: b2 * b2,
      hint: "Subtract the exponents first, then evaluate.",
      explanation: `$${b2}^{${m2}-${n2}} = ${b2}^2 = ${b2 * b2}$.`
    };
  }

  function exp3() {
    const kind = pick(["power", "zero", "negative"]);
    if (kind === "power") {
      const b = ri(2, 7), m = ri(2, 4), n = ri(2, 4);
      return {
        id: nid(3), type: "numeric",
        prompt: `$(${b}^{${m}})^{${n}} = ${b}^x$. What is $x$?`,
        answer: m * n,
        hint: "Power of a power: MULTIPLY the exponents.",
        explanation: `$(${b}^{${m}})^{${n}} = ${b}^{${m} \\times ${n}} = ${b}^{${m * n}}$, so $x = ${m * n}$.`
      };
    }
    if (kind === "zero") {
      const a = ri(3, 9), c = ri(5, 20);
      return {
        id: nid(3), type: "numeric",
        prompt: `Evaluate $${a}^0 + ${c}$.`,
        answer: c + 1,
        hint: "Any nonzero number to the power 0 equals 1.",
        explanation: `$${a}^0 = 1$, so the total is $1 + ${c} = ${c + 1}$.`
      };
    }
    const base = pick([2, 10]), n = base === 2 ? ri(1, 3) : ri(1, 3);
    const val = Math.pow(base, -n);
    const f = fr(1, Math.pow(base, n));
    return {
      id: nid(3), type: "numeric",
      prompt: `Write $${base}^{-${n}}$ as a fraction or decimal.`,
      answer: f.answer,
      answerDisplay: f.answerDisplay,
      hint: `Negative exponent = reciprocal: $${base}^{-${n}} = \\frac{1}{${base}^{${n}}}$.`,
      explanation: `$${base}^{-${n}} = \\dfrac{1}{${base}^{${n}}} = \\dfrac{1}{${Math.pow(base, n)}} = ${val}$.`
    };
  }

  function exp4() {
    const kind = pick(["toSci", "toStandard", "multiply"]);
    if (kind === "toSci") {
      const a = ri(11, 99) / 10, k = ri(3, 7);
      const standard = (a * Math.pow(10, k)).toLocaleString();
      return {
        id: nid(4), type: "numeric",
        prompt: `Write ${standard} in scientific notation: $${a} \\times 10^x$. What is $x$?`,
        answer: k,
        hint: `Count how many places the decimal moves to turn ${standard} into ${a}.`,
        explanation: `The decimal moves ${k} places: ${standard} $= ${a} \\times 10^{${k}}$, so $x = ${k}$.`
      };
    }
    if (kind === "toStandard") {
      const a = ri(11, 99) / 10, k = ri(2, 4);
      return {
        id: nid(4), type: "numeric",
        prompt: `Write $${a} \\times 10^{${k}}$ in standard form.`,
        answer: a * Math.pow(10, k),
        hint: `Move the decimal point ${k} places to the right.`,
        explanation: `$${a} \\times ${Math.pow(10, k).toLocaleString()} = ${(a * Math.pow(10, k)).toLocaleString()}$.`
      };
    }
    const pairs = [[2, 3], [3, 3], [2, 4], [4, 2], [3, 2]];
    const [a, b] = pick(pairs);
    const m = ri(2, 5), n = ri(2, 5);
    return {
      id: nid(4), type: "numeric",
      prompt: `$(${a} \\times 10^{${m}})(${b} \\times 10^{${n}}) = ${a * b} \\times 10^x$. What is $x$?`,
      answer: m + n,
      hint: "Multiply the front numbers; ADD the powers of 10.",
      explanation: `$${a} \\times ${b} = ${a * b}$ and $10^{${m}} \\cdot 10^{${n}} = 10^{${m + n}}$, so $x = ${m + n}$.`
    };
  }

  function exp5() {
    const kind = pick(["double", "triple", "magnitude"]);
    if (kind === "double") {
      const s = ri(2, 9), h = ri(4, 7);
      return {
        id: nid(5), type: "numeric",
        prompt: `A colony starts with ${s} cells and DOUBLES every hour. How many cells after ${h} hours?`,
        answer: s * Math.pow(2, h),
        hint: `Final amount $= ${s} \\times 2^{${h}}$.`,
        explanation: `$${s} \\times 2^{${h}} = ${s} \\times ${Math.pow(2, h)} = ${s * Math.pow(2, h)}$ cells.`
      };
    }
    if (kind === "triple") {
      const d = ri(2, 4);
      return {
        id: nid(5), type: "numeric",
        prompt: `A population TRIPLES every year. After ${d} years, how many times larger is it than at the start?`,
        answer: Math.pow(3, d),
        hint: `${d} triplings means $3^{${d}}$.`,
        explanation: `$3^{${d}} = ${Math.pow(3, d)}$ times larger.`
      };
    }
    const b = ri(2, 5), a = b + ri(2, 4);
    return {
      id: nid(5), type: "numeric",
      prompt: `How many times larger is $10^{${a}}$ than $10^{${b}}$?`,
      answer: Math.pow(10, a - b),
      hint: `Divide: $\\frac{10^{${a}}}{10^{${b}}} = 10^{${a}-${b}}$.`,
      explanation: `$10^{${a - b}} = ${Math.pow(10, a - b).toLocaleString()}$ times larger.`
    };
  }

  /* ================= PROBABILITY ================= */

  function prob1() {
    const kind = pick(["bag", "die", "spinner"]);
    if (kind === "bag") {
      const r = ri(2, 6), b = ri(2, 6);
      const f = fr(r, r + b);
      return {
        id: nid(1), type: "numeric",
        prompt: `A bag has ${r} red and ${b} blue marbles. What is $P(\\text{red})$? Answer as a fraction or decimal.`,
        answer: f.answer, answerDisplay: f.answerDisplay,
        hint: "Favorable outcomes ÷ total outcomes.",
        explanation: `$P(\\text{red}) = \\dfrac{${r}}{${r + b}}$.`
      };
    }
    if (kind === "die") {
      const k = ri(2, 4);
      const f = fr(6 - k, 6);
      return {
        id: nid(1), type: "numeric",
        prompt: `You roll a fair die. What is $P(\\text{number greater than }${k})$? Answer as a fraction or decimal.`,
        answer: f.answer, answerDisplay: f.answerDisplay,
        hint: `Count the faces greater than ${k}.`,
        explanation: `Faces greater than ${k}: ${Array.from({length: 6 - k}, (_, i) => k + 1 + i).join(", ")} — that's ${6 - k} of 6, so $P = \\dfrac{${6 - k}}{6}$.`
      };
    }
    const n = pick([4, 5, 6, 8, 10]), fCount = ri(1, n - 1);
    const f = fr(fCount, n);
    return {
      id: nid(1), type: "numeric",
      prompt: `A spinner has ${n} equal sections, and ${fCount} of them are green. What is $P(\\text{green})$? Answer as a fraction or decimal.`,
      answer: f.answer, answerDisplay: f.answerDisplay,
      hint: "Green sections ÷ total sections.",
      explanation: `$P(\\text{green}) = \\dfrac{${fCount}}{${n}}$.`
    };
  }

  function prob2() {
    const kind = pick(["complement", "notMultiple", "sumToOne"]);
    if (kind === "complement") {
      const p = ri(1, 19) * 0.05;
      const pr = Math.round(p * 100) / 100;
      return {
        id: nid(2), type: "numeric",
        prompt: `The probability an event happens is $${pr}$. What is the probability it does NOT happen?`,
        answer: Math.round((1 - pr) * 100) / 100,
        hint: "An event and its complement add to 1.",
        explanation: `$1 - ${pr} = ${Math.round((1 - pr) * 100) / 100}$.`
      };
    }
    if (kind === "notMultiple") {
      const N = ri(8, 12), m = pick([2, 3]);
      const c = Math.floor(N / m);
      const f = fr(N - c, N);
      return {
        id: nid(2), type: "numeric",
        prompt: `Cards numbered 1–${N} are shuffled and one is drawn. What is $P(\\text{NOT a multiple of }${m})$? Answer as a fraction or decimal.`,
        answer: f.answer, answerDisplay: f.answerDisplay,
        hint: `First count the multiples of ${m} from 1 to ${N}.`,
        explanation: `There are ${c} multiples of ${m}, so $P(\\text{not}) = \\dfrac{${N} - ${c}}{${N}} = \\dfrac{${N - c}}{${N}}$.`
      };
    }
    const pA = ri(1, 4) / 10, pB = ri(1, Math.floor((1 - pA) * 10) - 1) / 10;
    const pC = Math.round((1 - pA - pB) * 10) / 10;
    return {
      id: nid(2), type: "numeric",
      prompt: `A spinner has three outcomes: A, B, and C. If $P(A) = ${pA}$ and $P(B) = ${pB}$, what is $P(C)$?`,
      answer: pC,
      hint: "All probabilities must add up to 1.",
      explanation: `$P(C) = 1 - ${pA} - ${pB} = ${pC}$.`
    };
  }

  function prob3() {
    const kind = pick(["experimental", "expectDie", "expectRate"]);
    if (kind === "experimental") {
      const T = pick([40, 50, 80, 100, 200]);
      const h = ri(Math.floor(T * 0.2), Math.floor(T * 0.8));
      const f = fr(h, T);
      return {
        id: nid(3), type: "numeric",
        prompt: `A bottle cap is flipped ${T} times and lands top-up ${h} times. What is the EXPERIMENTAL probability of top-up? Answer as a fraction or decimal.`,
        answer: f.answer, answerDisplay: f.answerDisplay,
        hint: "Times it happened ÷ total trials.",
        explanation: `$P = \\dfrac{${h}}{${T}} = ${f.answer}$.`
      };
    }
    if (kind === "expectDie") {
      const R = pick([60, 120, 180, 240, 300, 600]);
      return {
        id: nid(3), type: "numeric",
        prompt: `You roll a fair die ${R} times. About how many 3s should you EXPECT?`,
        answer: R / 6,
        hint: "Multiply the probability by the number of trials.",
        explanation: `$\\dfrac{1}{6} \\times ${R} = ${R / 6}$.`
      };
    }
    const p = pick([0.1, 0.2, 0.25, 0.05]);
    const n = pick([200, 400, 600, 1000]);
    return {
      id: nid(3), type: "numeric",
      prompt: `A machine produces defects with probability $${p}$. In ${n.toLocaleString()} items, about how many defects should you expect?`,
      answer: p * n,
      hint: "Expected count = probability × number of items.",
      explanation: `$${p} \\times ${n} = ${p * n}$ defects expected.`
    };
  }

  function prob4() {
    const kind = pick(["coins", "coinDie", "outfits"]);
    if (kind === "coins") {
      const n = pick([2, 3]);
      const f = fr(1, Math.pow(2, n));
      return {
        id: nid(4), type: "numeric",
        prompt: `You flip ${n} fair coins. What is $P(\\text{all heads})$? Answer as a fraction or decimal.`,
        answer: f.answer, answerDisplay: f.answerDisplay,
        hint: "Independent flips: multiply the probabilities.",
        explanation: `$\\left(\\dfrac{1}{2}\\right)^{${n}} = \\dfrac{1}{${Math.pow(2, n)}}$.`
      };
    }
    if (kind === "coinDie") {
      const k = ri(2, 4);
      const f = fr(k, 12);
      return {
        id: nid(4), type: "numeric",
        prompt: `You flip a coin AND roll a die. What is $P(\\text{heads and a number} \\le ${k})$? Answer as a fraction or decimal.`,
        answer: f.answer, answerDisplay: f.answerDisplay,
        hint: `Multiply: $\\frac{1}{2} \\times \\frac{${k}}{6}$.`,
        explanation: `$\\dfrac{1}{2} \\times \\dfrac{${k}}{6} = \\dfrac{${k}}{12}$.`
      };
    }
    const m = ri(2, 5), n = ri(3, 6);
    return {
      id: nid(4), type: "numeric",
      prompt: `A menu has ${m} sandwiches and ${n} drinks. How many different sandwich-and-drink combos are possible?`,
      answer: m * n,
      hint: "Counting principle: multiply the choices.",
      explanation: `$${m} \\times ${n} = ${m * n}$ combos.`
    };
  }

  function prob5() {
    const kind = pick(["bothRed", "arrange", "secondDraw"]);
    if (kind === "bothRed") {
      const r = ri(2, 5), b = ri(2, 5);
      const f = fr(r * (r - 1), (r + b) * (r + b - 1));
      return {
        id: nid(5), type: "numeric",
        prompt: `A bag has ${r} red and ${b} blue marbles. You draw two WITHOUT replacement. What is $P(\\text{both red})$? Answer as a fraction or decimal.`,
        answer: f.answer, answerDisplay: f.answerDisplay,
        hint: `First draw: $\\frac{${r}}{${r + b}}$. Then update the bag.`,
        explanation: `$\\dfrac{${r}}{${r + b}} \\times \\dfrac{${r - 1}}{${r + b - 1}} = ${f.answerDisplay}$ — the second fraction changes because one red is gone.`
      };
    }
    if (kind === "arrange") {
      const n = ri(3, 5);
      const fact = [1, 1, 2, 6, 24, 120][n];
      return {
        id: nid(5), type: "numeric",
        prompt: `In how many different orders can ${n} trophies be arranged on a shelf?`,
        answer: fact,
        hint: `${n} choices for the first spot, ${n - 1} for the next, …`,
        explanation: `$${Array.from({length: n}, (_, i) => n - i).join(" \\times ")} = ${fact}$ arrangements.`
      };
    }
    const r = ri(3, 6), b = ri(2, 5);
    const f = fr(r - 1, r + b - 1);
    return {
      id: nid(5), type: "numeric",
      prompt: `A bag has ${r} red and ${b} blue marbles. A red marble is drawn and NOT put back. What is $P(\\text{red on the next draw})$? Answer as a fraction or decimal.`,
      answer: f.answer, answerDisplay: f.answerDisplay,
      hint: "Re-count the bag after the first draw.",
      explanation: `Now ${r - 1} red remain out of ${r + b - 1} marbles: $P = \\dfrac{${r - 1}}{${r + b - 1}}$.`
    };
  }

  const byConcept = {
    "ratio-proportion": ratioGens,
    "exponents": { 1: exp1, 2: exp2, 3: exp3, 4: exp4, 5: exp5 },
    "probability": { 1: prob1, 2: prob2, 3: prob3, 4: prob4, 5: prob5 }
  };

  /** Generate n distinct-prompt questions for a concept + level. */
  function generate(concept, level, n) {
    const fn = (byConcept[concept] || {})[level];
    if (!fn) return [];
    const out = [];
    const seen = new Set();
    let guard = 0;
    while (out.length < n && guard < 200) {
      guard++;
      const q = fn();
      if (seen.has(q.prompt)) continue;
      seen.add(q.prompt);
      out.push(q);
    }
    return out;
  }

  return { generate };
})();
