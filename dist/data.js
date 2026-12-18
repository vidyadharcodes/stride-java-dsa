const topics='Java fundamentals|Sorting|Arrays|Hashing|Binary search|Strings|Recursion|Linked lists|Bit manipulation|Greedy algorithms|Sliding window & two pointers|Stacks & queues|Binary trees|Binary search trees|Heaps|Graphs|Dynamic programming|Tries|Advanced strings|Mathematics'.split('|')
// Keep the first 80 storage IDs stable for existing progress and backups.
const original=`Count Digits|count-the-digits-that-divide-a-number|Loops, Modulo|Keep the original number for divisibility tests. Peel digits from a copy using % 10 and / 10.
Reverse a Number|reverse-integer|Loops, Integer arithmetic|Accumulate digits in a long and check Integer.MIN_VALUE and MAX_VALUE before casting.
Palindrome Number|palindrome-number|Conditionals, Digits|Negative numbers fail. Compare the original with its reversed digits.
GCD of Two Numbers|find-greatest-common-divisor-of-array|Basic math, Euclidean algorithm|Find the minimum and maximum first. Replace (a,b) with (b,a % b) until b is zero.
Sort the People|sort-the-people|Sorting, Indices|Sort an Integer[] of indices by decreasing height.
Missing Number|missing-number|Sorting, Array scan|After Arrays.sort, which index first differs from its value?
Merge Sorted Array|merge-sorted-array|Merging, Two pointers|Write the larger remaining element into the last free slot.
Squares of a Sorted Array|squares-of-a-sorted-array|Ordering, Two pointers|Compare absolute values at both ends before filling from the back.
Second Largest Digit in a String|second-largest-digit-in-a-string|Traversal, Distinct values|Keep two distinct maxima initialized to -1.
Remove Duplicates from Sorted Array|remove-duplicates-from-sorted-array|In-place updates|Keep a write index for the next distinct number.
Move Zeroes|move-zeroes|Stable partition|Write nonzero values in order, then fill the suffix.
Best Time to Buy and Sell Stock|best-time-to-buy-and-sell-stock|Running minimum|Compare today's price against the cheapest earlier day.
Contains Duplicate|contains-duplicate|HashSet|What does set.add return when a value already exists?
Two Sum|two-sum|HashMap, Complements|Look up target minus the current number before storing its index.
Majority Element|majority-element|Frequency counting|Use map.merge(x,1,Integer::sum) and watch for a count above n/2.
First Unique Character|first-unique-character-in-a-string|Frequencies|Count characters first, then scan in original order.
Binary Search|binary-search|Sorted arrays|Calculate mid as low + (high-low)/2.
Search Insert Position|search-insert-position|Lower bound|Keep the first index whose value is at least the target.
First Bad Version|first-bad-version|Monotonic predicate|When mid is bad, keep it in the candidate range.
Sqrt(x)|sqrtx|Answer search|Use a long for the square and find the last feasible integer.
Reverse String|reverse-string|char arrays|Swap the outer pair and move inward.
Valid Palindrome|valid-palindrome|Character filtering|Skip punctuation with Character.isLetterOrDigit.
Valid Anagram|valid-anagram|Letter counts|Increment for one string and decrement for the other.
Longest Common Prefix|longest-common-prefix|String scanning|Shorten the prefix until every word starts with it.
Fibonacci Number|fibonacci-number|Base cases|Handle zero and one first. Cache repeated calls in an int array.
Power of Two|power-of-two|Recursive reduction|For positive even inputs, recurse on half the value.
!Subsets|subsets|Backtracking|Branch on including each element. Save new ArrayList<>(path).
!Permutations|permutations|Backtracking|Track used positions and undo each choice on return.
Middle of the Linked List|middle-of-the-linked-list|Fast and slow pointers|Move one reference twice as fast as the other.
Reverse Linked List|reverse-linked-list|Pointer reversal|Save next before redirecting current.next.
Linked List Cycle|linked-list-cycle|Cycle detection|Compare node references after each fast and slow step.
!Remove Nth Node From End|remove-nth-node-from-end-of-list|Dummy node|Maintain a gap of n nodes so the trailing pointer can locate the predecessor.
Single Number|single-number|XOR|Equal pairs cancel under XOR.
Number of 1 Bits|number-of-1-bits|Bit masks|Try clearing the lowest set bit with n & (n-1).
Counting Bits|counting-bits|Bit shifts|Reuse the count at i >> 1 and inspect the low bit.
!Single Number III|single-number-iii|XOR partition|A set bit in the combined XOR separates the two answers.
Assign Cookies|assign-cookies|Greedy matching|Sort both arrays and satisfy the smallest appetite first.
Lemonade Change|lemonade-change|Greedy change|Preserve small bills by spending a ten before three fives.
!Jump Game|jump-game|Reachability|Track the farthest reachable position while scanning.
!Non-overlapping Intervals|non-overlapping-intervals|Interval scheduling|Sort by end with Integer.compare and keep compatible intervals.
Maximum Average Subarray I|maximum-average-subarray-i|Fixed window|Subtract the outgoing value when adding the incoming one.
!Longest Substring Without Repeating Characters|longest-substring-without-repeating-characters|Variable window|Never move the left boundary backward after a duplicate.
!Container With Most Water|container-with-most-water|Two pointers|Which shorter wall limits the current area?
!Max Consecutive Ones III|max-consecutive-ones-iii|Window budget|Shrink while the window has more than k zeros.
Valid Parentheses|valid-parentheses|ArrayDeque|Push opening brackets and match each closer with the top.
Implement Queue Using Stacks|implement-queue-using-stacks|Two stacks|Transfer only when the output stack is empty.
!Min Stack|min-stack|Auxiliary stack|Store the minimum so far at every depth.
!Daily Temperatures|daily-temperatures|Monotonic stack|Store indices of days still waiting for warmer weather.
Binary Tree Inorder Traversal|binary-tree-inorder-traversal|DFS|Visit the left subtree before recording the root.
Maximum Depth of Binary Tree|maximum-depth-of-binary-tree|Recursion|A null node contributes zero depth.
!Binary Tree Level Order Traversal|binary-tree-level-order-traversal|BFS|Snapshot the queue size at the start of a level.
!Lowest Common Ancestor|lowest-common-ancestor-of-a-binary-tree|Postorder|What if the two recursive calls each return a match?
Search in a BST|search-in-a-binary-search-tree|Ordering|Compare with the root to discard one subtree.
!Insert into a BST|insert-into-a-binary-search-tree|Tree insertion|Follow the search path to an empty child.
!Validate Binary Search Tree|validate-binary-search-tree|Bounds|Pass strict long bounds down both branches.
!Kth Smallest Element in a BST|kth-smallest-element-in-a-bst|Inorder|Count visits in ascending order.
Last Stone Weight|last-stone-weight|Max heap|Use PriorityQueue with Comparator.reverseOrder().
!Kth Largest Element in an Array|kth-largest-element-in-an-array|Min heap|Limit the heap to k candidates.
!Top K Frequent Elements|top-k-frequent-elements|Frequency heap|Compare keys using their counts in a HashMap.
!Task Scheduler|task-scheduler|Priority queue|Separate cooling tasks from those available now.
Flood Fill|flood-fill|BFS, Grid|Return early if the new color equals the original.
!Number of Islands|number-of-islands|Connected components|Mark an entire component each time you discover fresh land.
!Rotting Oranges|rotting-oranges|Multi-source BFS|Enqueue all initially rotten cells before processing levels.
!Course Schedule|course-schedule|Topological sorting|Count vertices removed by processing zero indegrees.
Climbing Stairs|climbing-stairs|State transitions|Consider whether the last move covered one or two steps.
!House Robber|house-robber|Take or skip|Compare skipping this house with robbing it plus the best two positions back.
!Coin Change|coin-change|Unbounded DP|Initialize unreachable amounts to amount + 1.
!Longest Common Subsequence|longest-common-subsequence|2D DP|Compare the last characters of two prefixes.
!Implement Trie|implement-trie-prefix-tree|Prefix tree|Distinguish a word ending from a path that merely exists.
!Design Add and Search Words|design-add-and-search-words-data-structure|Wildcard DFS|Branch over existing children when the query contains a dot.
!Replace Words|replace-words|Shortest prefix|Stop at the first terminal node in each word.
*Word Search II|word-search-ii|Trie, Backtracking|Prune paths missing from the trie and restore visited cells on return.
Find the First Occurrence|find-the-index-of-the-first-occurrence-in-a-string|KMP|Precompute proper prefix lengths so a mismatch can reuse previous matches.
Repeated Substring Pattern|repeated-substring-pattern|Periodicity|Check whether the candidate period from the prefix table divides the length.
!Longest Palindromic Substring|longest-palindromic-substring|Center expansion|Try both character and gap centers.
*Shortest Palindrome|shortest-palindrome|Prefix function|Combine the string, a separator and its reverse to find a palindromic prefix.
Add Digits|add-digits|Digital root|Look for a repeating pattern modulo nine. Handle zero separately.
!Count Primes|count-primes|Sieve|Start crossing off multiples at p squared using long arithmetic.
!Pow(x, n)|powx-n|Binary exponentiation|Promote the exponent to long before negating a negative value.
*Max Points on a Line|max-points-on-a-line|GCD, Slopes|For each anchor normalize integer direction pairs by GCD and sign.`.split('\n')
const additions=`Subtract Product and Sum of Digits|subtract-the-product-and-sum-of-digits-of-an-integer|Digit extraction, Loops|Start the product at 1 and the sum at 0. Use the same last digit for both before dividing by 10.
Fizz Buzz|fizz-buzz|Conditionals, ArrayList|Test divisibility by both 3 and 5 before the individual cases. Use Integer.toString for ordinary numbers.
Height Checker|height-checker|Sorting, Array copies|Sort a clone of the heights and compare it with the original array index by index.
!Sort Colors|sort-colors|Three-way partition|Keep boundaries for zeros and twos. After swapping with the right boundary, inspect the incoming color.
Running Sum of 1D Array|running-sum-of-1d-array|Prefix sums|Each new running sum uses the previous running sum and the current value.
!Rotate Array|rotate-array|Array reversal|Reduce k modulo the length. Try reversing the full array and then each of the two blocks.
Intersection of Two Arrays|intersection-of-two-arrays|HashSet, Membership|Store the first array in a set. Removing a matched value prevents duplicate results.
!Group Anagrams|group-anagrams|HashMap, Canonical keys|Use a sorted copy of each word as its key and collect original words with computeIfAbsent.
!Find First and Last Position|find-first-and-last-position-of-element-in-sorted-array|Boundary search|Search twice. When you find a match, continue toward the boundary you still need.
!Search in Rotated Sorted Array|search-in-rotated-sorted-array|Binary search, Sorted halves|At least one half is sorted. Test whether the target lies within its endpoints.
Isomorphic Strings|isomorphic-strings|Character mapping|Check the mapping in both directions so two source characters cannot share a destination.
!Reverse Words in a String|reverse-words-in-a-string|StringBuilder, Whitespace|Scan from the end, skipping spaces, and append one complete word at a time.
!Combinations|combinations|Backtracking, Pruning|Pass the next candidate index into each recursive call. Stop if too few candidates remain.
!Combination Sum|combination-sum|Backtracking, Remaining sum|After choosing a candidate you may reuse its index. Never return to an earlier candidate.
Merge Two Sorted Lists|merge-two-sorted-lists|Dummy head, Pointers|Attach the smaller current node to a tail pointer and advance only that list.
!Add Two Numbers|add-two-numbers|Carry, Node traversal|Treat a missing node as zero and remember a possible final carry after both lists end.
Hamming Distance|hamming-distance|XOR, Set bits|XOR leaves a set bit at every position where the two inputs differ.
!Sum of Two Integers|sum-of-two-integers|XOR, Carry propagation|XOR gives a sum without carries. Shift the common set bits left to form the next carry.
Can Place Flowers|can-place-flowers|Greedy placement|Check both neighbors before planting. Record each placement so the next check sees it.
!Gas Station|gas-station|Greedy reset, Prefix balance|When the tank becomes negative, reconsider the start after that station. Track total fuel separately.
Valid Palindrome II|valid-palindrome-ii|Two pointers, One deletion|At the first mismatch test the two ranges formed by skipping either endpoint.
!Minimum Size Subarray Sum|minimum-size-subarray-sum|Sliding window, Positive sums|As soon as the sum meets the target, shrink from the left while recording shorter valid lengths.
Next Greater Element I|next-greater-element-i|Monotonic stack, HashMap|Scan the second array and resolve smaller waiting values whenever a larger number arrives.
!Evaluate Reverse Polish Notation|evaluate-reverse-polish-notation|ArrayDeque, Operators|The first popped operand is the right operand. Preserve that order for subtraction and division.
Symmetric Tree|symmetric-tree|Mirror recursion|Compare the left child of one subtree with the right child of the other, including null cases.
!Binary Tree Right Side View|binary-tree-right-side-view|Breadth-first traversal|Process levels left to right and record only the final node of each level.
Range Sum of BST|range-sum-of-bst|BST pruning|Skip the left subtree if the current key is at or below the lower limit. Apply the symmetric rule on the right.
!Delete Node in a BST|delete-node-in-a-bst|Inorder successor|For two children, find the minimum in the right subtree and remove that replacement node after copying its key.
Kth Largest Element in a Stream|kth-largest-element-in-a-stream|PriorityQueue, Streaming|Maintain a min heap containing at most k values between calls to add.
!K Closest Points to Origin|k-closest-points-to-origin|Max heap, Distance|Compare squared distances and evict the farthest point whenever the heap exceeds k.
Find if Path Exists in Graph|find-if-path-exists-in-graph|Adjacency list, BFS|Add both directions for each edge and mark a vertex visited when you enqueue it.
!Is Graph Bipartite?|is-graph-bipartite|Graph coloring, BFS|Give neighbors opposite colors. Begin a new traversal at every uncolored vertex.
Min Cost Climbing Stairs|min-cost-climbing-stairs|Rolling DP|To reach a step, compare paying for the previous step with paying for the step two places back.
!Longest Increasing Subsequence|longest-increasing-subsequence|Subsequence DP|Define dp[i] as the best length ending at i. Extend only earlier subsequences with a smaller final value.
!Map Sum Pairs|map-sum-pairs|Prefix sums, Trie|When a key is overwritten, propagate the change in its value along the path instead of adding its full value again.
!Search Suggestions System|search-suggestions-system|Trie, Lexicographic order|Sort the products first and keep up to three suggestions at each prefix node.
!Repeated String Match|repeated-string-match|Pattern matching, Periodicity|Build enough copies to cover the pattern length. Allow one extra copy for a match crossing a boundary.
*Longest Happy Prefix|longest-happy-prefix|KMP, Prefix table|The final prefix table entry gives the longest proper prefix that is also a suffix.
Happy Number|happy-number|Digit squares, Cycle detection|Use a HashSet to spot a repeated sum before reaching 1.
!Factorial Trailing Zeroes|factorial-trailing-zeroes|Prime factors, Division|Count factors of five, including the extra factors from multiples of 25 and higher powers.`.split('\n')
const bank=original.concat(additions).map((s,i)=>{let [title,slug,concept,hint]=s.split('|');return {id:i,title:title.replace(/^[!*]/,''),level:title.startsWith('*')?'Hard':title.startsWith('!')?'Medium':'Easy',topic:topics[i < original.length ? Math.floor(i/4) : Math.floor((i-original.length)/2)],link:'https://leetcode.com/problems/'+slug+'/',concept,hint,status:'Unsolved',date:'',notes:'',saved:false}})

