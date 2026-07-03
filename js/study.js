/* Study guide content for Ratio & Proportion — 5 levels.
   Plain HTML strings; math uses KaTeX $...$ delimiters. */

const STUDY_GUIDE = {
  "ratio-proportion": {
    1: {
      name: "Ratio Basics",
      html: `
        <h3>What is a ratio?</h3>
        <p>A <strong>ratio</strong> compares two quantities. If a bowl has 8 apples and 12 oranges, the ratio of apples to oranges is $8:12$ (also written $\\frac{8}{12}$ or "8 to 12").</p>
        <h3>Simplifying ratios</h3>
        <p>Divide both parts by their <strong>greatest common factor (GCF)</strong>.</p>
        <div class="example"><span class="ex-label">Example</span>
          Simplify $12:18$. The GCF of 12 and 18 is 6, so $12:18 = \\dfrac{12}{6}:\\dfrac{18}{6} = 2:3$.
        </div>
        <h3>Equivalent ratios</h3>
        <p>Multiply or divide <em>both</em> parts by the same number to make an equivalent ratio: $2:3 = 4:6 = 20:30$.</p>
        <div class="example"><span class="ex-label">Example</span>
          Find $x$ if $3:5 = x:20$. Since $5 \\times 4 = 20$, multiply 3 by 4 too: $x = 12$.
        </div>
        <h3>Watch out</h3>
        <p>Order matters! "Boys to girls" is not the same as "girls to boys". Also check whether the question compares a part to a part, or a part to the <em>whole</em>.</p>`
    },
    2: {
      name: "Rates & Unit Rates",
      html: `
        <h3>Rates</h3>
        <p>A <strong>rate</strong> is a ratio comparing quantities with different units, like miles and hours, or dollars and pounds.</p>
        <h3>Unit rates</h3>
        <p>A <strong>unit rate</strong> tells you the amount for <em>one</em> unit — divide to find it.</p>
        <div class="example"><span class="ex-label">Example</span>
          A car goes 180 miles in 3 hours. Unit rate: $\\dfrac{180 \\text{ mi}}{3 \\text{ h}} = 60$ miles per hour.
        </div>
        <div class="example"><span class="ex-label">Example</span>
          6 notebooks cost \\$9. Unit price: $\\dfrac{\\$9}{6} = \\$1.50$ each.
        </div>
        <h3>Comparing with unit rates (better buy)</h3>
        <p>To compare deals, compute the price per unit for each and pick the smaller one.</p>
        <h3>Complex fractions</h3>
        <p>Rates can involve fractions. Divide by multiplying by the reciprocal.</p>
        <div class="example"><span class="ex-label">Example</span>
          $\\dfrac{3}{4}$ mile in $\\dfrac{1}{8}$ hour: $\\dfrac{3}{4} \\div \\dfrac{1}{8} = \\dfrac{3}{4} \\times 8 = 6$ mph.
        </div>`
    },
    3: {
      name: "Solving Proportions",
      html: `
        <h3>What is a proportion?</h3>
        <p>A <strong>proportion</strong> is an equation saying two ratios are equal: $\\dfrac{a}{b} = \\dfrac{c}{d}$.</p>
        <h3>Cross-multiplication</h3>
        <p>If $\\dfrac{a}{b} = \\dfrac{c}{d}$, then $a \\cdot d = b \\cdot c$. Use this to solve for an unknown.</p>
        <div class="example"><span class="ex-label">Example</span>
          Solve $\\dfrac{x}{12} = \\dfrac{3}{4}$. Cross-multiply: $4x = 36$, so $x = 9$.
        </div>
        <h3>Setting up proportions from word problems</h3>
        <p>Keep the same units in the same positions on both sides.</p>
        <div class="example"><span class="ex-label">Example</span>
          3 cups of rice serve 4 people. How much for 10 people? $\\dfrac{3 \\text{ cups}}{4 \\text{ people}} = \\dfrac{r}{10}$, so $4r = 30$ and $r = 7.5$ cups.
        </div>
        <h3>Checking a proportion</h3>
        <p>Two ratios form a proportion when their cross products are equal: $\\frac{6}{9}$ and $\\frac{10}{15}$ work because $6 \\times 15 = 9 \\times 10 = 90$.</p>`
    },
    4: {
      name: "Proportional Relationships",
      html: `
        <h3>The equation $y = kx$</h3>
        <p>Two quantities are <strong>proportional</strong> when $y = kx$ for some constant $k$, called the <strong>constant of proportionality</strong>. $k$ is the unit rate: $k = \\dfrac{y}{x}$.</p>
        <div class="example"><span class="ex-label">Example</span>
          3 pounds of bananas cost \\$3.60. Then $k = \\dfrac{3.60}{3} = 1.2$, and the equation is $y = 1.2x$.
        </div>
        <h3>Spotting proportional tables</h3>
        <p>A table is proportional if $\\dfrac{y}{x}$ is the <em>same</em> for every row.</p>
        <div class="example"><span class="ex-label">Example</span>
          $x = 2, 4, 6$ with $y = 5, 10, 15$: each ratio is $2.5$ — proportional. $x = 1,2,3$ with $y = 3,5,7$: ratios $3, 2.5, 2.33$ — not proportional.
        </div>
        <h3>Graphs</h3>
        <p>Proportional relationships graph as a <strong>straight line through the origin</strong> $(0, 0)$.</p>
        <h3>Percents as proportions</h3>
        <p>$\\dfrac{\\text{part}}{\\text{whole}} = \\dfrac{\\%}{100}$. A 7.5% tax on \\$24: $24 \\times 0.075 = \\$1.80$.</p>`
    },
    5: {
      name: "Advanced Applications",
      html: `
        <h3>Scale drawings & maps</h3>
        <p>A scale like <em>1 inch : 25 miles</em> means every map inch represents 25 real miles.</p>
        <div class="example"><span class="ex-label">Example</span>
          Cities 3.5 in apart on the map: $3.5 \\times 25 = 87.5$ miles apart in real life.
        </div>
        <h3>Similar figures</h3>
        <p>Similar shapes have the same angles and <strong>proportional sides</strong>. Find the scale factor from one matching pair, then apply it to the rest.</p>
        <div class="example"><span class="ex-label">Example</span>
          Triangles with sides $6, 8, 10$ and shortest side $9$: scale factor $= \\frac{9}{6} = 1.5$, so the longest side is $10 \\times 1.5 = 15$.
        </div>
        <h3>Sharing in a ratio</h3>
        <p>To split a total in a ratio $a:b$: add the parts, divide the total by that sum, then multiply.</p>
        <div class="example"><span class="ex-label">Example</span>
          Share \\$63 in ratio $4:5$. Parts: $4+5=9$. Each part: $63 \\div 9 = \\$7$. Shares: \\$28 and \\$35.
        </div>
        <h3>Indirect measurement (shadows)</h3>
        <p>At the same time of day, $\\dfrac{\\text{height}}{\\text{shadow}}$ is the same for everything.</p>
        <div class="example"><span class="ex-label">Example</span>
          A 5 ft student casts an 8 ft shadow; a tree casts 36 ft: $\\frac{5}{8} = \\frac{h}{36}$, so $h = 22.5$ ft.
        </div>`
    },
    6: {
      name: "Advanced I",
      html: `
        <p>These are AMC 8–style multi-step problems. Expect to combine two or three ideas in one question. The strategies below cover the main tools.</p>
        <h3>Use $k$ for unknown ratio quantities</h3>
        <p>If two amounts are in ratio $3:4$, call them $3k$ and $4k$. When something changes, write the new ratio as an equation and solve for $k$.</p>
        <div class="example"><span class="ex-label">Example</span>
          Boys : girls $= 3:4$; after 4 girls join it is $3:5$. Set $\\dfrac{3k}{4k+4} = \\dfrac{3}{5}$: cross-multiply to get $15k = 12k + 12$, so $k = 4$ and there are $12$ boys.
        </div>
        <h3>Work problems — think in worker-days</h3>
        <p>Total work $=$ workers $\\times$ time. Find how much work ONE unit is, then rescale.</p>
        <div class="example"><span class="ex-label">Example</span>
          3 workers build 2 walls in 5 days $= 15$ worker-days, so 1 wall $= 7.5$ worker-days. 10 walls $= 75$ worker-days; with 5 workers that is $15$ days.
        </div>
        <h3>Average speed is NOT the average of speeds</h3>
        <p>Always compute $\\text{average speed} = \\dfrac{\\text{total distance}}{\\text{total time}}$.</p>
        <h3>Successive percent changes multiply</h3>
        <p>$+20\\%$ then $-20\\%$ means $\\times 1.2 \\times 0.8 = \\times 0.96$ — a $4\\%$ decrease, not zero.</p>
        <h3>Inverse proportion</h3>
        <p>Meshed gears, more workers = less time: when one quantity goes UP the other goes DOWN, the <em>product</em> stays constant (turns $\\times$ teeth, workers $\\times$ days).</p>`
    },
    7: {
      name: "Advanced II",
      html: `
        <p>The hardest set — competition-level problems that mix ratios with algebra, geometry, and rates. Slow down, define variables, and check your answer against the original conditions.</p>
        <h3>Ratios of expressions</h3>
        <p>$(2x - y):(x + y) = 2:3$ becomes the equation $3(2x - y) = 2(x + y)$. Expand, collect terms, and read off $x:y$.</p>
        <h3>Upstream / downstream</h3>
        <p>Against the current: speed $=$ boat $-$ current. With it: boat $+$ current. The current is half the difference of the two measured speeds.</p>
        <div class="example"><span class="ex-label">Example</span>
          24 km up in 3 h (8 km/h), back in 2 h (12 km/h): current $= \\dfrac{12 - 8}{2} = 2$ km/h.
        </div>
        <h3>Combined rates (pipes)</h3>
        <p>Add filling rates, subtract draining rates, all as fractions of the job per hour.</p>
        <div class="example"><span class="ex-label">Example</span>
          $\\dfrac{1}{6} + \\dfrac{1}{4} - \\dfrac{1}{12} = \\dfrac{1}{3}$ tank/hour $\\Rightarrow$ 3 hours to fill.
        </div>
        <h3>Areas of similar figures scale by the square</h3>
        <p>Side ratio $2:3$ $\\Rightarrow$ area ratio $4:9$ (and volume ratio $8:27$).</p>
        <h3>Percent changes are measured from the current value</h3>
        <p>Up $25\\%$ then back to start requires down $20\\%$, because $\\dfrac{25}{125} = 20\\%$.</p>
        <h3>Inverse (square) variation</h3>
        <p>$y = \\dfrac{k}{x^2}$: find $k$ from the given pair first. Doubling $x$ divides $y$ by 4.</p>
        <h3>Mixtures / alligation</h3>
        <p>To hit a target blend price, balance how far each ingredient is from the target: the mixing ratio is the <em>opposite</em> of those distances.</p>`
    }
  },
  "exponents": {
    1: {
      name: "Exponent Basics",
      html: `
        <h3>What an exponent means</h3>
        <p>$b^n$ means multiply the <strong>base</strong> $b$ by itself $n$ times. $3^4 = 3 \\times 3 \\times 3 \\times 3 = 81$.</p>
        <div class="example"><span class="ex-label">Example</span>
          $2^5 = 2 \\times 2 \\times 2 \\times 2 \\times 2 = 32$. Say it "two to the fifth power."
        </div>
        <h3>Squares and cubes</h3>
        <p>$7^2$ is "7 squared" (area of a square) and $5^3$ is "5 cubed" (volume of a cube).</p>
        <h3>Powers of 10</h3>
        <p>The exponent counts the zeros: $10^3 = 1{,}000$, $10^6 = 1{,}000{,}000$.</p>
        <h3>Watch out</h3>
        <p>$3^4 \\ne 3 \\times 4$, and swapping base and exponent changes the value: $2^3 = 8$ but $3^2 = 9$. Also $5^3 - 5^2 = 125 - 25 = 100$ — evaluate each power before adding or subtracting.</p>`
    },
    2: {
      name: "Product & Quotient Rules",
      html: `
        <h3>Multiplying powers: ADD exponents</h3>
        <p>Same base? $b^m \\cdot b^n = b^{m+n}$. Three 2s times four 2s is seven 2s.</p>
        <div class="example"><span class="ex-label">Example</span>
          $2^3 \\cdot 2^4 = 2^7 = 128$. And remember a plain $2$ is $2^1$: $2^3 \\cdot 2 = 2^4$.
        </div>
        <h3>Dividing powers: SUBTRACT exponents</h3>
        <p>$\\dfrac{b^m}{b^n} = b^{m-n}$ — the bottom factors cancel with some of the top ones.</p>
        <div class="example"><span class="ex-label">Example</span>
          $\\dfrac{3^5}{3^3} = 3^2 = 9$.
        </div>
        <h3>Different bases don't combine</h3>
        <p>$a^4 \\cdot b^2 \\cdot a^3 = a^7 b^2$ — only the matching bases merge.</p>`
    },
    3: {
      name: "Power, Zero & Negative Exponents",
      html: `
        <h3>Power of a power: MULTIPLY exponents</h3>
        <p>$(b^m)^n = b^{mn}$. $(2^3)^2$ means $2^3 \\cdot 2^3 = 2^6 = 64$.</p>
        <h3>The zero exponent</h3>
        <p>Any nonzero number to the power 0 is 1: $7^0 = 1$. (Pattern: $2^3 = 8$, $2^2 = 4$, $2^1 = 2$, $2^0 = 1$ — each step divides by 2.)</p>
        <h3>Negative exponents = reciprocals</h3>
        <p>$b^{-n} = \\dfrac{1}{b^n}$. Negative exponents do NOT make numbers negative.</p>
        <div class="example"><span class="ex-label">Example</span>
          $2^{-3} = \\dfrac{1}{2^3} = \\dfrac{1}{8}$, and $5^{-2} = \\dfrac{1}{25}$.
        </div>
        <h3>Combining the rules</h3>
        <div class="example"><span class="ex-label">Example</span>
          $\\dfrac{4^3 \\cdot 4^2}{4^4} = \\dfrac{4^5}{4^4} = 4^1 = 4$.
        </div>`
    },
    4: {
      name: "Scientific Notation",
      html: `
        <h3>The format</h3>
        <p>Scientific notation writes a number as $a \\times 10^n$ where $1 \\le a < 10$. Big numbers get positive exponents, tiny numbers get negative ones.</p>
        <div class="example"><span class="ex-label">Example</span>
          $45{,}000{,}000 = 4.5 \\times 10^7$ (decimal moved 7 places). $0.00061 = 6.1 \\times 10^{-4}$.
        </div>
        <h3>Back to standard form</h3>
        <p>$3.2 \\times 10^4$: move the decimal 4 places right → $32{,}000$.</p>
        <h3>Multiplying and dividing</h3>
        <p>Handle the front numbers and the powers of 10 separately.</p>
        <div class="example"><span class="ex-label">Example</span>
          $(2 \\times 10^3)(3 \\times 10^4) = 6 \\times 10^7$. $\\dfrac{8 \\times 10^6}{4 \\times 10^2} = 2 \\times 10^4$.
        </div>
        <h3>Comparing sizes</h3>
        <p>Compare exponents first — $1.9 \\times 10^6$ beats $9 \\times 10^5$ even though 9 > 1.9.</p>`
    },
    5: {
      name: "Growth & Applications",
      html: `
        <h3>Doubling = powers of 2</h3>
        <p>Something that doubles $n$ times grows by a factor of $2^n$. Start amount $\\times 2^n$ gives the final amount.</p>
        <div class="example"><span class="ex-label">Example</span>
          5 bacteria doubling hourly for 6 hours: $5 \\times 2^6 = 320$. Paper folded 8 times: $2^8 = 256$ layers.
        </div>
        <h3>Comparing magnitudes</h3>
        <p>"How many times larger" means divide: $\\dfrac{10^9}{10^6} = 10^3 = 1000$ times.</p>
        <h3>Landmark: $2^{10} = 1024$</h3>
        <p>Roughly a thousand — the reason computer sizes jump in 1024s.</p>
        <h3>Powers of products</h3>
        <p>The exponent hits every factor inside: $(3x^2)^3 = 27x^6$, not $3x^6$.</p>`
    },
    6: {
      name: "Advanced I",
      html: `
        <p>AMC 8–style problems. The trick is almost always rewriting numbers with a <strong>common base</strong> or spotting a <strong>pattern</strong>.</p>
        <h3>Rewrite with a common base</h3>
        <div class="example"><span class="ex-label">Example</span>
          $4^5 = (2^2)^5 = 2^{10}$ and $9^4 = (3^2)^4 = 3^8$. Solve $2^x = 64$ by writing $64 = 2^6$.
        </div>
        <h3>Comparing giant powers</h3>
        <p>Give both numbers the same exponent, then compare bases.</p>
        <div class="example"><span class="ex-label">Example</span>
          $2^{30} = 8^{10}$ vs $3^{20} = 9^{10}$ — so $3^{20}$ wins.
        </div>
        <h3>Units-digit cycles</h3>
        <p>Units digits of powers repeat in short cycles. Powers of 3: 3, 9, 7, 1, 3, 9, … (length 4). Divide the exponent by the cycle length and use the remainder.</p>
        <h3>Pair 2s with 5s to make 10s</h3>
        <p>$2^{10} \\times 5^{10} = 10^{10}$ — each 2·5 pair makes a factor of 10 (one zero).</p>
        <h3>Sums of powers of 2</h3>
        <p>$1 + 2 + 4 + \\dots + 2^n = 2^{n+1} - 1$ — always one less than the next power.</p>`
    },
    7: {
      name: "Advanced II",
      html: `
        <p>Competition-level exponent work: equations, expressions with variables, and huge numbers tamed by algebra.</p>
        <h3>Exponent equations</h3>
        <p>Get one base on both sides, then set the exponents equal.</p>
        <div class="example"><span class="ex-label">Example</span>
          $4^x = 8^{x-1}$ → $2^{2x} = 2^{3(x-1)}$ → $2x = 3x - 3$ → $x = 3$.
        </div>
        <h3>Substitute without solving</h3>
        <p>If $2^a = 5$, then $2^{a+3} = 2^a \\cdot 2^3 = 40$. You never need $a$ itself.</p>
        <h3>Factor before you panic</h3>
        <div class="example"><span class="ex-label">Example</span>
          $\\dfrac{2^{2026} + 2^{2024}}{2^{2024}} = 2^2 + 1 = 5$ — split the fraction and cancel.
        </div>
        <h3>Negative exponents on fractions flip them</h3>
        <p>$\\left(\\frac{1}{2}\\right)^{-4} = 2^4 = 16$.</p>
        <h3>Roots halve exponents</h3>
        <p>$\\sqrt{2^{10}} = 2^5 = 32$.</p>
        <h3>Counting trailing zeros</h3>
        <p>Each trailing zero is a factor of 10 $= 2 \\times 5$. Count the 2s and 5s — the smaller count wins.</p>`
    }
  },
  "probability": {
    1: {
      name: "Probability Basics",
      html: `
        <h3>The big formula</h3>
        <p>$P(\\text{event}) = \\dfrac{\\text{favorable outcomes}}{\\text{total outcomes}}$, when all outcomes are equally likely.</p>
        <div class="example"><span class="ex-label">Example</span>
          3 red and 5 blue marbles: $P(\\text{red}) = \\dfrac{3}{8}$.
        </div>
        <h3>The probability scale</h3>
        <p>Probabilities run from 0 (impossible) to 1 (certain). $0.5$ = as likely as not; $0.9$ = very likely but not guaranteed.</p>
        <h3>Standard tools</h3>
        <p>Die: 6 faces, each $\\frac{1}{6}$. Coin: $\\frac{1}{2}$ each side. Spinner with equal sections: count sections.</p>
        <div class="example"><span class="ex-label">Example</span>
          Spinner 1–8: $P(\\text{even}) = \\dfrac{4}{8} = \\dfrac{1}{2}$.
        </div>
        <h3>Answering</h3>
        <p>Fractions, decimals, and percents all describe the same probability: $\\frac{1}{4} = 0.25 = 25\\%$.</p>`
    },
    2: {
      name: "Complements & 'Or' Events",
      html: `
        <h3>Complements: NOT happening</h3>
        <p>$P(\\text{not } A) = 1 - P(A)$. The event and its complement cover everything.</p>
        <div class="example"><span class="ex-label">Example</span>
          $P(\\text{rain}) = 0.3$ → $P(\\text{no rain}) = 0.7$. $P(\\text{not a }6) = 1 - \\frac{1}{6} = \\frac{5}{6}$.
        </div>
        <h3>'Or' for events that can't overlap</h3>
        <p>If two events are <strong>mutually exclusive</strong> (no shared outcomes), add: $P(A \\text{ or } B) = P(A) + P(B)$.</p>
        <div class="example"><span class="ex-label">Example</span>
          4 red, 3 green, 5 blue: $P(\\text{red or green}) = \\frac{4}{12} + \\frac{3}{12} = \\frac{7}{12}$.
        </div>
        <h3>All probabilities sum to 1</h3>
        <p>If a spinner has outcomes A, B, C with $P(A)=0.2$ and $P(B)=0.5$, then $P(C) = 0.3$.</p>`
    },
    3: {
      name: "Experimental Probability",
      html: `
        <h3>Experimental vs theoretical</h3>
        <p><strong>Theoretical</strong>: what should happen by counting outcomes. <strong>Experimental</strong>: what actually happened — $\\dfrac{\\text{times it occurred}}{\\text{total trials}}$.</p>
        <div class="example"><span class="ex-label">Example</span>
          32 heads in 50 flips: experimental $P = \\dfrac{32}{50} = 0.64$ (theoretical is 0.5).
        </div>
        <h3>Law of large numbers</h3>
        <p>More trials → experimental results settle toward the theoretical value. Trust 1,000 tosses over 10.</p>
        <h3>Making predictions</h3>
        <p>Expected count $=$ probability $\\times$ number of trials.</p>
        <div class="example"><span class="ex-label">Example</span>
          Rolling a die 300 times: expect $\\frac{1}{6} \\times 300 = 50$ sixes. Defect rate 0.02 in 1,500 items: expect 30.
        </div>`
    },
    4: {
      name: "Compound Events",
      html: `
        <h3>Sample spaces</h3>
        <p>List ALL outcomes of a multi-part experiment. Two coins: HH, HT, TH, TT — four outcomes, and HT ≠ TH.</p>
        <h3>Independent events: MULTIPLY</h3>
        <p>If one event doesn't affect the other, $P(A \\text{ and } B) = P(A) \\times P(B)$.</p>
        <div class="example"><span class="ex-label">Example</span>
          Heads AND a 6: $\\frac{1}{2} \\times \\frac{1}{6} = \\frac{1}{12}$. Both dice show 6: $\\frac{1}{36}$.
        </div>
        <h3>The counting principle</h3>
        <p>Choices multiply: 3 shirts × 4 pants = 12 outfits.</p>
        <h3>Counting within the sample space</h3>
        <div class="example"><span class="ex-label">Example</span>
          Exactly one head in two flips: HT and TH — $\\frac{2}{4} = \\frac{1}{2}$.
        </div>`
    },
    5: {
      name: "Dependent Events & Counting",
      html: `
        <h3>Without replacement = dependent</h3>
        <p>When you don't put the first item back, the second draw's probability changes. Multiply, but UPDATE the numbers.</p>
        <div class="example"><span class="ex-label">Example</span>
          3 red, 2 blue; draw two: $P(\\text{both red}) = \\dfrac{3}{5} \\times \\dfrac{2}{4} = \\dfrac{3}{10}$.
        </div>
        <h3>Permutations (order matters)</h3>
        <p>Arranging 4 books: $4 \\times 3 \\times 2 \\times 1 = 24 = 4!$. A 4-digit code with no repeated digits: $10 \\times 9 \\times 8 \\times 7 = 5040$.</p>
        <h3>Conditional thinking</h3>
        <div class="example"><span class="ex-label">Example</span>
          4 red + 4 blue; a red is drawn and kept out. Now $P(\\text{red}) = \\dfrac{3}{7}$ — always re-count the bag.
        </div>`
    },
    6: {
      name: "Advanced I",
      html: `
        <p>AMC 8–style problems. Two power tools: the <strong>36-outcome grid</strong> for two dice, and the <strong>complement</strong> for "at least one" questions.</p>
        <h3>Two dice: think in 36ths</h3>
        <p>All 36 ordered pairs are equally likely — and (4,6) is different from (6,4).</p>
        <div class="example"><span class="ex-label">Example</span>
          Sum of 7: six pairs → $\\frac{6}{36} = \\frac{1}{6}$ (the most likely sum). Sum of 10: three pairs → $\\frac{1}{12}$.
        </div>
        <h3>"At least one" → use the complement</h3>
        <div class="example"><span class="ex-label">Example</span>
          At least one head in 3 flips: $1 - P(\\text{no heads}) = 1 - \\frac{1}{8} = \\frac{7}{8}$. At least one 6 in two rolls: $1 - \\frac{25}{36} = \\frac{11}{36}$.
        </div>
        <h3>Same/different color draws</h3>
        <p>Compute P(both same) via cases, then take the complement for "different".</p>
        <h3>Symmetry saves work</h3>
        <div class="example"><span class="ex-label">Example</span>
          Second roll greater than the first? Remove the 6 ties; the remaining 30 outcomes split evenly: $\\frac{15}{36} = \\frac{5}{12}$.
        </div>`
    },
    7: {
      name: "Advanced II",
      html: `
        <p>The hardest set: expected value, geometric probability, conditional reasoning, and counting arguments.</p>
        <h3>Expected value</h3>
        <p>Multiply each payoff by its probability. A fair price to play a game equals its expected winnings.</p>
        <div class="example"><span class="ex-label">Example</span>
          Win \\$6 with probability $\\frac{1}{3}$: fair price $= 6 \\times \\frac{1}{3} = \\$2$.
        </div>
        <h3>Geometric probability</h3>
        <p>For random points, probability $=$ favorable area (or length) ÷ total.</p>
        <div class="example"><span class="ex-label">Example</span>
          Circle radius 1 inside a side-4 square: $P = \\frac{\\pi}{16}$. Point on $[0,10]$ closer to 3 than 7: everything left of 5, so $\\frac{1}{2}$.
        </div>
        <h3>Conditional probability (updated information)</h3>
        <div class="example"><span class="ex-label">Example</span>
          Two children, at least one boy: outcomes BB, BG, GB remain, so $P(\\text{both boys}) = \\frac{1}{3}$ — not $\\frac{1}{2}$!
        </div>
        <h3>Count with the multiplication principle</h3>
        <div class="example"><span class="ex-label">Example</span>
          All 3 dice different: $\\frac{6}{6} \\cdot \\frac{5}{6} \\cdot \\frac{4}{6} = \\frac{5}{9}$. Random 3-digit number, all digits distinct: $\\frac{9 \\cdot 9 \\cdot 8}{900} = 0.72$.
        </div>
        <h3>Symmetry</h3>
        <p>In a random arrangement of A, B, C, D each letter is equally likely to be first: $P(A \\text{ first}) = \\frac{1}{4}$.</p>`
    }
  }
};
