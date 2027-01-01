// One entry per PATTERNS index: "Concept|How to crack it"
export default `State and transition|Say what dp[i] means in one sentence, list the last choices, set base cases.
Take or skip|best[i] = max(skip i, take i + best compatible earlier state).
Prefix/suffix with greedy|Precompute the best left and right of each split, then join them.
Grid DP|dp[r][c] from the cells that can enter it; fill in dependency order.
Extra dimensions|Add only what affects the future (count used, last choice, remainder).
Knapsack|dp over reachable sums; iterate sums downward for 0/1 items.
Subsequence DP|dp by ending element or by prefix pair; optimise LIS with a sorted array.
String DP|dp over positions (i, j); decide what to do with the next character.
Interval DP|Solve short ranges first; try each split point or the two ends.
Bitmask DP|The mask is the set used; add one unused item per transition.
Tree DP|DFS; compute node states (chosen or not) from children, merging one at a time.
DP on graphs|Topological order or memoised DFS; cycles mean compress or add state.
Digit DP|State is position, tight flag, started flag and the property tracked.
DP with data structures|Write the slow transition, then get its range max or sum from a tree.
DP with binary search|Find the last compatible state by binary search on a sorted key.
Counting DP|Make cases disjoint; multiply by binomials; work modulo p.
DP optimisation|Check for convex lines, monotone split point, matrix power or probability states.
Basic greedy|Find the choice that is never worse, and test it on small cases.
Exchange argument|Compare two neighbours in either order to derive the sort key.
Interval greedy|Sort by right end (choose) or left end (cover) and sweep.
Greedy with regret|Take greedily into a heap; undo the worst choice when a limit breaks.
Maths observation|Brute force small inputs, find the formula or invariant, then prove it.
Advanced greedy|Find a lower bound on the answer, then a construction that meets it.
Prefix sums and search|Sort or prefix-sum, then lower_bound for each query.
Search the answer|If x works then larger x works: write check(x) and binary search.
Search with greedy check|Binary search x; check it in one greedy pass.
Ternary and interactive search|Halve the candidates with each evaluation or query.
Two pointers|Move the pointer that cannot lead to a better answer.
Sliding window|Grow right, shrink left while invalid, keep counts incrementally.
Sort then two pointers|Sorting makes the valid partner move in one direction.
BFS and DFS|Model states as nodes; visit each once.
Cycles and bipartiteness|Colour nodes during DFS, or use Kahn's topological sort.
Shortest paths|Dijkstra for non-negative weights, deque for 0/1, many sources at once.
DSU and spanning trees|Merge components; sort edges for Kruskal.
Bridges, SCC and matching|Use low-link values, condense components, or augmenting paths.
Subtree sizes|One DFS gives sizes and depths; count each edge's contribution.
Diameter and LCA|Farthest node twice gives the diameter; dist uses the LCA depth.
Euler tour and lifting|Flatten subtrees into ranges; jump ancestors by powers of two.
Rerooting and decomposition|Solve one root, then update the answer across each edge.
Monotonic stack and queue|Pop elements that can never be the answer again.
Heaps, sets and maps|Keep the needed minimum, maximum or frequency up to date.
Fenwick and segment tree|Define what a node stores and how two children merge.
Offline and sparse table|Sort queries, or merge the smaller set into the larger.
GCD and LCM|gcd(a,b)=gcd(b,a-b); enumerate divisors of the key value.
Primes and sieve|Factorise with smallest prime factors; treat each prime separately.
Combinatorics|Count each object once; precompute factorials and inverses.
Probability|Use linearity of expectation; sum each item's chance.
Game theory|Classify small states as win or lose, then find the pattern or Grundy value.
Frequency manipulation|Count occurrences; order usually does not matter.
Prefix function and hashing|Compare substrings in constant time or reuse matched borders.
Tries and palindromes|Share prefixes in a trie; use Manacher for palindrome radii.
Array constructions|Build small answers by hand and repeat the pattern.
Permutation constructions|Think in cycles, pairs, reversals or alternating ends.
Graph constructions|Start from a star or chain and adjust to meet the limits.
Parity and invariants|Find what no operation changes; build when it allows.
Interactive|Plan queries within the limit, flush, and halve the possibilities.
XOR properties|x^x=0; solve bit by bit; use prefix XOR.
Bitwise greedy|Fix bits from high to low and test feasibility.
XOR basis and SOS|Insert into a linear basis, or sum over submasks.
DP + binary search|Search the answer, or search for the previous state inside the DP.
DP + data structures|Derive the DP first, then speed up its transition.
Greedy + data structures|Settle the greedy order, then pick a structure to serve it.
Graphs + DP|Build the state graph, then DP in a valid order.
Trees + DSU|Process nodes by value and merge neighbours.
Binary search + greedy|Fix the answer and greedily verify it.
Maths + construction|Derive the necessary condition, then construct to match.
Bitmasks + graphs|Put the visited set or keys in the node state.
Binary search + structures|Answer each check with prefix queries.
Two pointers + greedy|Sort, then match from both ends.
Number theory + counting|Count by divisor or prime, then combine.
Geometry and implementation|Use integer cross products and list edge cases first.
Unlabelled contest problem|Read limits, brute force small cases, then pick the technique.`.split("\n").map((s) => s.split("|"));