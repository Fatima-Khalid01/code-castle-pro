// Go track. names and colours are shared by every track (the islands).
const CHAMBERS = [
 {name:"Memory Shore", color:[0.2,0.8,1.0],
  lesson:"A variable is a named box that holds a value.\n:= creates a new box, = changes what is inside.\nExample: n := 2, then n = n + 3 makes n equal 5.\nLike normal math, * happens before +.",
  code:(a,b)=>`x := ${a}\nx = x + ${b}*2\nprintln(x)`,
  hint:"Multiplication happens before addition.", solve:(a,b)=>a+b*2},
 {name:"Elemental Garden", color:[0.3,1.0,0.4],
  lesson:"Every value has a type. int means a whole number.\nDividing two ints gives an int, so the fraction is dropped.\nExample: 7 / 2 gives 3, not 3.5.",
  code:(a,b)=>`var power int = ${a*10}\nvar parts int = ${b}\nprintln(power / parts)`,
  hint:"Throw away everything after the decimal point.", solve:(a,b)=>Math.floor(a*10/b)},
 {name:"Gate of Decisions", color:[1.0,0.8,0.2],
  lesson:"if checks a condition. When it is true the first block runs,\notherwise the else block runs. Only one of them runs.\nExample: with a = 1 and b = 4, a > b is false.",
  code:(a,b)=>`a, b := ${a}, ${b}\nif a > b {\n    println(a - b)\n} else {\n    println(a + b)\n}`,
  hint:"Check a > b first.", solve:(a,b)=>a>b?a-b:a+b},
 {name:"Endless Maze", color:[0.8,0.4,1.0],
  lesson:"for repeats a block. i starts at 1 and i++ adds 1 after each round.\nsum += i adds i to sum. continue jumps to the next round.\nLoops are Go's only repeat keyword: there is no while.",
  code:(a,b)=>`sum := 0\nfor i := 1; i <= ${a+5}; i++ {\n    if i == ${b} {\n        continue\n    }\n    sum += i\n}\nprintln(sum)`,
  hint:"Add 1 up to the limit, then remove the skipped number.", solve:(a,b)=>(a+5)*(a+6)/2-b},
 {name:"Function Temple", color:[1.0,0.45,0.2],
  lesson:"A function takes inputs and gives back results.\nGo can return two results at once: p, s := mix(2, 3)\ngives p the first one and s the second.",
  code:(a,b)=>`func mix(x, y int) (int, int) {\n    return x * y, x + y\n}\n\np, s := mix(${a}, ${b})\nprintln(p - s)`,
  hint:"Work out p and s separately.", solve:(a,b)=>a*b-(a+b)},
 {name:"Crystal Library", color:[0.3,0.5,1.0],
  lesson:"A slice is a list. The first item is s[0].\nappend adds an item at the end. len(s) is the number of items.\nExample: in []int{4, 5}, s[1] is 5.",
  code:(a,b)=>`s := []int{${a}, ${b}, ${a+b}}\ns = append(s, len(s))\nprintln(s[3]*s[0] + s[2])`,
  hint:"len(s) is read before the new item is added.", solve:(a,b)=>4*a+b},
 {name:"Ancient Kingdom", color:[1.0,0.3,0.6],
  lesson:"A struct groups values. A method is a function on that struct.\n(x Box) receives a copy, so changes are lost.\n(x *Box) receives the original, so changes stay.",
  code:(a,b)=>`type Box struct{ n int }\nfunc (x Box) Try()  { x.n += 100 }\nfunc (x *Box) Add() { x.n += ${b} }\n\nbox := Box{n: ${a}}\nbox.Try()\nbox.Add()\nprintln(box.n)`,
  hint:"Try() only touches a copy.", solve:(a,b)=>a+b},
 {name:"Final Realm", color:[0.9,0.95,1.0],
  lesson:"A closure is a function that remembers the variables around it.\nThe counter below keeps its own c between calls.\nEach call to f() changes the same c.",
  code:(a,b)=>`func counter() func() int {\n    c := ${a}\n    return func() int {\n        c += ${b}\n        return c\n    }\n}\n\nf := counter()\nf()\nf()\nprintln(f())`,
  hint:"f is called three times. c grows each time.", solve:(a,b)=>a+3*b},
];

// Python track: same islands, different language.
const PY = [
 {lesson:"A variable is a name for a value. No keyword needed: x = 2 creates it.\nx = x + 3 reads x, adds 3 and stores the result again.\n* happens before +, as in maths.",
  code:(a,b)=>`x = ${a}\nx = x + ${b} * 2\nprint(x)`, hint:"Multiplication happens before addition.", solve:(a,b)=>a+b*2},
 {lesson:"Python has int and float. / gives a float (7 / 2 is 3.5).\n// divides and drops the fraction (7 // 2 is 3).",
  code:(a,b)=>`power = ${a*10}\nparts = ${b}\nprint(power // parts)`, hint:"// throws away everything after the decimal point.", solve:(a,b)=>Math.floor(a*10/b)},
 {lesson:"if runs a block when the condition is true. else runs otherwise.\nIndentation is the syntax: the indented lines belong to the if.",
  code:(a,b)=>`a, b = ${a}, ${b}\nif a > b:\n    print(a - b)\nelse:\n    print(a + b)`, hint:"Check a > b first.", solve:(a,b)=>a>b?a-b:a+b},
 {lesson:"for ... in range(1, n) visits 1 up to n-1 (the end is not included).\ncontinue skips the rest of one round.",
  code:(a,b)=>`total = 0\nfor i in range(1, ${a+6}):\n    if i == ${b}:\n        continue\n    total += i\nprint(total)`, hint:"range(1, N) stops before N. Add 1 up to N-1, then remove the skipped number.", solve:(a,b)=>(a+5)*(a+6)/2-b},
 {lesson:"def makes a function. return gives results back.\nPython can return several values at once: p, s = mix(2, 3).",
  code:(a,b)=>`def mix(x, y):\n    return x * y, x + y\n\np, s = mix(${a}, ${b})\nprint(p - s)`, hint:"Work out p and s separately.", solve:(a,b)=>a*b-(a+b)},
 {lesson:"A list is an ordered, growable collection. The first item is s[0].\nappend adds to the end. len(s) counts the items.",
  code:(a,b)=>`s = [${a}, ${b}, ${a+b}]\ns.append(len(s))\nprint(s[3] * s[0] + s[2])`, hint:"len(s) is read before the new item is added, so it is 3.", solve:(a,b)=>4*a+b},
 {lesson:"A class bundles data and methods. self is the object itself.\nself.n = ... changes the object. A plain n = ... only makes a local name that disappears.",
  code:(a,b)=>`class Box:\n    def __init__(self, n):\n        self.n = n\n    def try_it(self):\n        n = self.n + 100\n    def add(self):\n        self.n += ${b}\n\nbox = Box(${a})\nbox.try_it()\nbox.add()\nprint(box.n)`, hint:"try_it never assigns to self.n.", solve:(a,b)=>a+b},
 {lesson:"A closure is a function that remembers variables around it.\nnonlocal lets the inner function change the outer variable.",
  code:(a,b)=>`def counter():\n    c = ${a}\n    def f():\n        nonlocal c\n        c += ${b}\n        return c\n    return f\n\nf = counter()\nf()\nf()\nprint(f())`, hint:"f is called three times. c grows each time.", solve:(a,b)=>a+3*b},
];


// Java track.
const JV = [
 {lesson:"A variable has a type and a name: int x = 2; stores a whole number.\nx = x + 3 reads x, adds 3 and stores the result again.\n* happens before +, as in maths.",
  code:(a,b)=>`int x = ${a};\nx = x + ${b} * 2;\nSystem.out.println(x);`, hint:"Multiplication happens before addition.", solve:(a,b)=>a+b*2},
 {lesson:"int is a whole-number type. Dividing two ints gives an int,\nso the fraction is dropped. 7 / 2 is 3, not 3.5.",
  code:(a,b)=>`int power = ${a*10};\nint parts = ${b};\nSystem.out.println(power / parts);`, hint:"Throw away everything after the decimal point.", solve:(a,b)=>Math.floor(a*10/b)},
 {lesson:"if runs a block when the condition is true, else runs otherwise.\nBraces { } mark the blocks. Only one block runs.",
  code:(a,b)=>`int a = ${a}, b = ${b};\nif (a > b) {\n    System.out.println(a - b);\n} else {\n    System.out.println(a + b);\n}`, hint:"Check a > b first.", solve:(a,b)=>a>b?a-b:a+b},
 {lesson:"for (init; condition; step) repeats a block.\ncontinue skips the rest of one round.",
  code:(a,b)=>`int sum = 0;\nfor (int i = 1; i <= ${a+5}; i++) {\n    if (i == ${b}) {\n        continue;\n    }\n    sum += i;\n}\nSystem.out.println(sum);`, hint:"Add 1 up to the limit, then remove the skipped number.", solve:(a,b)=>(a+5)*(a+6)/2-b},
 {lesson:"A method takes inputs and returns one result with return.\nThe type before the name (int) is the type of the result.",
  code:(a,b)=>`static int mix(int x, int y) {\n    return x * y - (x + y);\n}\n\nSystem.out.println(mix(${a}, ${b}));`, hint:"Work out x * y and x + y separately.", solve:(a,b)=>a*b-(a+b)},
 {lesson:"An ArrayList is a growable list. The first item is get(0).\nadd puts an item at the end. size() counts the items.",
  code:(a,b)=>`ArrayList<Integer> s = new ArrayList<>(List.of(${a}, ${b}, ${a+b}));\ns.add(s.size());\nSystem.out.println(s.get(3) * s.get(0) + s.get(2));`, hint:"size() is read before the new item is added, so it is 3.", solve:(a,b)=>4*a+b},
 {lesson:"A class bundles data and methods. this is the object itself.\nthis.n = ... changes the object. A plain int n = ... only makes a local variable that disappears.",
  code:(a,b)=>`class Box {\n    int n;\n    Box(int n) { this.n = n; }\n    void tryIt() { int n = this.n + 100; }\n    void add() { this.n += ${b}; }\n}\n\nBox box = new Box(${a});\nbox.tryIt();\nbox.add();\nSystem.out.println(box.n);`, hint:"tryIt never assigns to this.n.", solve:(a,b)=>a+b},
 {lesson:"A lambda is a small function that can use variables around it.\nJava only lets it change a variable through an array or object,\nso c[0] is the shared counter.",
  code:(a,b)=>`int[] c = { ${a} };\nRunnable f = () -> c[0] += ${b};\nf.run();\nf.run();\nf.run();\nSystem.out.println(c[0]);`, hint:"f runs three times. c[0] grows each time.", solve:(a,b)=>a+3*b},
];

// Step 2 of every chamber: write the missing piece of code. Spaces and a final ; are ignored.
const WRITE = {
 go: [
  {task:"Make the code add 6 to x, so it prints 10.", code:"x := 4\nx ____ 6\nprintln(x)", answers:["+="], hint:"A short way to write x = x + 6."},
  {task:"Fill in the type for a whole number.", code:"var n ____ = 5", answers:["int"], hint:"Three letters. It is the type from the lesson."},
  {task:"Run the block when score is 50 or more.", code:"if score ____ 50 {\n    println(\"pass\")\n}", answers:[">="], hint:"Greater than, or equal to."},
  {task:"Make the loop run 3 times: add 1 to i after each round.", code:"for i := 0; i < 3; ____ {\n    println(i)\n}", answers:["i++","i+=1","i=i+1"], hint:"Go has the short form i++."},
  {task:"The function returns a whole number. Fill in the result type.", code:"func twice(n int) ____ {\n    return n * 2\n}", answers:["int"], hint:"It returns n * 2, which is a whole number."},
  {task:"Add 4 to the end of the slice.", code:"s := []int{1, 2, 3}\ns = ____(s, 4)", answers:["append"], hint:"The built-in word from the lesson."},
  {task:"Make Add change the ORIGINAL box. Write the receiver type.", code:"func (x ____) Add() {\n    x.n += 1\n}", answers:["*Box"], hint:"A star before the name means pointer."},
  {task:"counter returns a function that returns an int. Write the result type.", code:"func counter() ____ {\n    c := 0\n    return func() int { c++; return c }\n}", answers:["func()int"], hint:"func, then (), then the result type."},
 ],
 python: [
  {task:"Make the code add 6 to x, so it prints 10.", code:"x = 4\nx ____ 6\nprint(x)", answers:["+="], hint:"A short way to write x = x + 6."},
  {task:"Divide and drop the fraction, so it prints 3.", code:"print(7 ____ 2)", answers:["//"], hint:"Two slashes."},
  {task:"Run the block when score is 50 or more.", code:"if score ____ 50:\n    print(\"pass\")", answers:[">="], hint:"Greater than, or equal to."},
  {task:"Repeat 3 times (i = 0, 1, 2). Fill in the function.", code:"for i in ____(3):\n    print(i)", answers:["range"], hint:"The function from the lesson."},
  {task:"Give the result back from the function.", code:"def twice(n):\n    ____ n * 2", answers:["return"], hint:"The keyword that sends a value back."},
  {task:"Add 4 to the end of the list.", code:"s = [1, 2, 3]\ns.____(4)", answers:["append"], hint:"The method from the lesson."},
  {task:"The first parameter of a method is the object itself.", code:"class Box:\n    def __init__(____, n):\n        self.n = n", answers:["self"], hint:"Four letters."},
  {task:"Let the inner function change c.", code:"def counter():\n    c = 0\n    def f():\n        ____ c\n        c += 1\n        return c\n    return f", answers:["nonlocal"], hint:"The keyword from the lesson."},
 ],
 java: [
  {task:"Make the code add 6 to x, so it prints 10.", code:"int x = 4;\nx ____ 6;\nSystem.out.println(x);", answers:["+="], hint:"A short way to write x = x + 6."},
  {task:"Fill in the type for a whole number.", code:"____ n = 5;", answers:["int"], hint:"Three letters."},
  {task:"Run the block when score is 50 or more.", code:"if (score ____ 50) {\n    System.out.println(\"pass\");\n}", answers:[">="], hint:"Greater than, or equal to."},
  {task:"Make the loop run 3 times: add 1 to i after each round.", code:"for (int i = 0; i < 3; ____) {\n    System.out.println(i);\n}", answers:["i++","i+=1","i=i+1"], hint:"Java has the short form i++."},
  {task:"The method returns a whole number. Fill in the result type.", code:"static ____ twice(int n) {\n    return n * 2;\n}", answers:["int"], hint:"It returns n * 2, a whole number."},
  {task:"Add 4 to the end of the list.", code:"ArrayList<Integer> s = new ArrayList<>();\ns.____(4);", answers:["add"], hint:"Three letters."},
  {task:"Inside the constructor, point at the object itself.", code:"Box(int n) {\n    ____.n = n;\n}", answers:["this"], hint:"The word from the lesson."},
  {task:"Write the arrow that separates the lambda inputs from its body.", code:"Runnable f = () ____ c[0]++;", answers:["->"], hint:"A dash and a greater-than sign."},
 ],
};

// The Guardian in the great hall asks these three chapters again, with new numbers.
const BOSS = [2, 3, 5];
const TRACKS = { go: CHAMBERS, python: PY, java: JV };
