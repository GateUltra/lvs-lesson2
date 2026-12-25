const Course={
 "roles": {
  "en": [
   "en-US-AndrewNeural",
   "en-GB-ThomasNeural"
  ],
  "gb": [
   "en-GB-RyanNeural",
   "en-GB-ThomasNeural"
  ],
  "us": [
   "en-US-AndrewNeural",
   "en-US-BrianNeural"
  ],
  "ind": [
   "en-IN-PrabhatNeural",
   "en-IN-PrabhatNeural"
  ],
  "zh": [
   "zh-CN-YunxiNeural",
   "zh-CN-YunjianNeural"
  ]
 },
 "order": [
  "desk",
  "trace",
  "same",
  "scope",
  "pair",
  "ids",
  "pins",
  "model",
  "input",
  "hunt",
  "fans",
  "out",
  "rails",
  "supply",
  "four",
  "union",
  "lift",
  "bipart",
  "edge",
  "triple",
  "wire",
  "six",
  "file",
  "walk",
  "dedup",
  "count",
  "redraw",
  "invariant",
  "degree",
  "swap",
  "repair",
  "diff",
  "parallel",
  "limits",
  "audit",
  "gold",
  "conclude"
 ],
 "lines": {
  "desk": {
   "id": "desk",
   "role": 0,
   "en": "Two engineers have handed us drawings of the same inverter. One fits on a postcard. The other sprawls across the desk.",
   "zh": "两位工程师拿来了同一个反相器的图。一张只有明信片大，另一张却铺满了桌面。",
   "enT": [
    0.0,
    6.655125,
    7.065125
   ],
   "gbT": [
    0.0,
    7.545333333333334,
    7.955333333333333
   ],
   "usT": [
    0.0,
    6.655125,
    7.065125
   ],
   "indT": [
    0.0,
    8.037333333333333,
    8.447333333333333
   ],
   "zhT": [
    0.0,
    6.18925,
    6.59925
   ]
  },
  "trace": {
   "id": "trace",
   "role": 0,
   "en": "Follow the copper from the input. It splits, takes two turns, and ends at two different transistors. How many nets did you just follow?",
   "zh": "从输入沿着铜线追踪。它分了岔，拐了弯，最后接到两个晶体管。你刚刚经过了几个网络？",
   "enT": [
    7.065125,
    14.861916666666668,
    15.151916666666667
   ],
   "gbT": [
    7.955333333333333,
    16.398791666666668,
    16.688791666666667
   ],
   "usT": [
    7.065125,
    14.861916666666668,
    15.151916666666667
   ],
   "indT": [
    8.447333333333333,
    17.036875,
    17.326875
   ],
   "zhT": [
    6.59925,
    13.932291666666666,
    14.222291666666667
   ]
  },
  "same": {
   "id": "same",
   "role": 0,
   "en": "Only one. We could straighten every bend and still reach the same two pins. Let's record exactly what those pins touch.",
   "zh": "只有一个。把弯线全部拉直，仍能到达同样的两个引脚。我们把它们的连接记下来。",
   "enT": [
    15.151916666666667,
    21.92716666666667,
    22.217166666666667
   ],
   "gbT": [
    16.688791666666667,
    24.417041666666666,
    24.707041666666665
   ],
   "usT": [
    15.151916666666667,
    21.92716666666667,
    22.217166666666667
   ],
   "indT": [
    17.326875,
    25.539625,
    25.829625
   ],
   "zhT": [
    14.222291666666667,
    21.035541666666667,
    21.325541666666666
   ]
  },
  "scope": {
   "id": "scope",
   "role": 0,
   "en": "Layout versus schematic, or LVS, needs a reference. We'll build it from the schematic first. The layout can wait.",
   "zh": "版图与原理图对比，简称 LVS，需要一份基准。今天先从原理图建立基准，版图稍后再看。",
   "enT": [
    22.217166666666667,
    29.440458333333332,
    29.850458333333332
   ],
   "gbT": [
    24.707041666666665,
    33.040875,
    33.450875
   ],
   "usT": [
    22.217166666666667,
    29.440458333333332,
    29.850458333333332
   ],
   "indT": [
    25.829625,
    34.215041666666664,
    34.62504166666667
   ],
   "zhT": [
    21.325541666666666,
    29.385083333333334,
    29.795083333333334
   ]
  },
  "pair": {
   "id": "pair",
   "role": 0,
   "en": "Here is the entire circuit from the course file. The transistor at the top is a P MOS. Look for the little circle at its gate.",
   "zh": "这是课程样例中的完整电路。上面是 P 沟道晶体管，注意它栅极上的小圆圈。",
   "enT": [
    29.850458333333332,
    36.84166666666667,
    37.13166666666667
   ],
   "gbT": [
    33.450875,
    41.81270833333333,
    42.10270833333333
   ],
   "usT": [
    29.850458333333332,
    36.84166666666667,
    37.13166666666667
   ],
   "indT": [
    34.62504166666667,
    43.155541666666664,
    43.445541666666664
   ],
   "zhT": [
    29.795083333333334,
    35.795291666666664,
    36.08529166666667
   ]
  },
  "ids": {
   "id": "ids",
   "role": 0,
   "en": "Its name is mp1. Down below sits mn1, our N MOS. Give each device its own node, even if the symbols look alike.",
   "zh": "它叫 mp1。下方的 N 沟道晶体管叫 mn1。即使符号相近，每个器件也要有自己的节点。",
   "enT": [
    37.13166666666667,
    45.057375,
    45.347375
   ],
   "gbT": [
    42.10270833333333,
    50.69275,
    50.98275
   ],
   "usT": [
    37.13166666666667,
    45.057375,
    45.347375
   ],
   "indT": [
    43.445541666666664,
    52.90154166666667,
    53.191541666666666
   ],
   "zhT": [
    36.08529166666667,
    44.46895833333333,
    44.75895833333333
   ]
  },
  "pins": {
   "id": "pins",
   "role": 0,
   "en": "This example records three pins per transistor. G is the gate, D the drain, and S the source. Watch where each label lands.",
   "zh": "本例中每个晶体管记录三个引脚。G 是栅极，D 是漏极，S 是源极。看清它们分别在哪儿。",
   "enT": [
    45.347375,
    53.126875,
    53.416875
   ],
   "gbT": [
    50.98275,
    59.97725,
    60.26725
   ],
   "usT": [
    45.347375,
    53.126875,
    53.416875
   ],
   "indT": [
    53.191541666666666,
    62.188291666666665,
    62.478291666666664
   ],
   "zhT": [
    44.75895833333333,
    52.772958333333335,
    53.062958333333334
   ]
  },
  "model": {
   "id": "model",
   "role": 0,
   "en": "The source is at the top on one device and at the bottom on the other. Always read the pin label before tracing a wire.",
   "zh": "一个器件的源极在上方，另一个在下方。追线之前，先读引脚标记。",
   "enT": [
    53.416875,
    59.746875,
    60.036875
   ],
   "gbT": [
    60.26725,
    66.750875,
    67.040875
   ],
   "usT": [
    53.416875,
    59.746875,
    60.036875
   ],
   "indT": [
    62.478291666666664,
    70.41020833333333,
    70.70020833333334
   ],
   "zhT": [
    53.062958333333334,
    59.16025,
    59.45025
   ]
  },
  "input": {
   "id": "input",
   "role": 0,
   "en": "Start at the input port, a. At this junction, the two branches still belong to a single continuous conductor.",
   "zh": "从输入端口 a 出发。经过这个连接点，两条分支仍属于同一条连续导线。",
   "enT": [
    60.036875,
    66.43895833333333,
    66.72895833333334
   ],
   "gbT": [
    67.040875,
    73.75858333333333,
    74.04858333333334
   ],
   "usT": [
    60.036875,
    66.43895833333333,
    66.72895833333334
   ],
   "indT": [
    70.70020833333334,
    77.77108333333334,
    78.06108333333333
   ],
   "zhT": [
    59.45025,
    65.50066666666666,
    65.79066666666667
   ]
  },
  "hunt": {
   "id": "hunt",
   "role": 0,
   "en": "Your turn. Touch both pins reached by a. Stop at each gate. Don't cross through the transistor to the other side.",
   "zh": "轮到你了。点出输入 a 能到达的两个引脚。走到栅极就停，不能穿过晶体管。",
   "enT": [
    66.72895833333334,
    73.224875,
    73.634875
   ],
   "gbT": [
    74.04858333333334,
    81.32945833333333,
    81.73945833333333
   ],
   "usT": [
    66.72895833333334,
    73.224875,
    73.634875
   ],
   "indT": [
    78.06108333333333,
    86.07358333333333,
    86.48358333333333
   ],
   "zhT": [
    65.79066666666667,
    72.6735,
    73.0835
   ]
  },
  "fans": {
   "id": "fans",
   "role": 0,
   "en": "The upper gate and the lower gate share a. On the page we drew three wire segments. In memory we only need one net name.",
   "zh": "上下两个栅极共用 a。纸上画了三段线，存储时只要一个网络名。",
   "enT": [
    73.634875,
    80.67054166666667,
    80.96054166666667
   ],
   "gbT": [
    81.73945833333333,
    89.82075,
    90.11075
   ],
   "usT": [
    73.634875,
    80.67054166666667,
    80.96054166666667
   ],
   "indT": [
    86.48358333333333,
    94.97804166666667,
    95.26804166666666
   ],
   "zhT": [
    73.0835,
    79.01183333333333,
    79.30183333333333
   ]
  },
  "out": {
   "id": "out",
   "role": 0,
   "en": "Move across to the output, y. Trace it back from the right. The two drains meet here, on a second net.",
   "zh": "现在移到输出 y，从右侧往回找。两个漏极在这里汇合，构成第二个网络。",
   "enT": [
    80.96054166666667,
    86.97958333333334,
    87.26958333333333
   ],
   "gbT": [
    90.11075,
    96.32883333333334,
    96.61883333333333
   ],
   "usT": [
    80.96054166666667,
    86.97958333333334,
    87.26958333333333
   ],
   "indT": [
    95.26804166666666,
    101.85654166666667,
    102.14654166666666
   ],
   "zhT": [
    79.30183333333333,
    85.11433333333333,
    85.40433333333333
   ]
  },
  "rails": {
   "id": "rails",
   "role": 0,
   "en": "Have we finished? Imagine taking the inverter off its power supply. Two important connections would disappear from our record.",
   "zh": "这就完了吗？想象把反相器的供电撤走。记录里就少了两条重要的连接。",
   "enT": [
    87.26958333333333,
    93.874125,
    94.164125
   ],
   "gbT": [
    96.61883333333333,
    104.37508333333334,
    104.66508333333333
   ],
   "usT": [
    87.26958333333333,
    93.874125,
    94.164125
   ],
   "indT": [
    102.14654166666666,
    110.394125,
    110.684125
   ],
   "zhT": [
    85.40433333333333,
    91.38845833333333,
    91.67845833333334
   ]
  },
  "supply": {
   "id": "supply",
   "role": 0,
   "en": "Complete the two source connections yourself. Pick a source pin, then tap its supply rail. Use the schematic as your guide.",
   "zh": "请补上两个源极的连接。先选一个源极，再点它对应的供电网络。可以对照左边的原理图。",
   "enT": [
    94.164125,
    101.042375,
    101.452375
   ],
   "gbT": [
    104.66508333333333,
    112.74925,
    113.15925
   ],
   "usT": [
    94.164125,
    101.042375,
    101.452375
   ],
   "indT": [
    110.684125,
    118.86775,
    119.27775
   ],
   "zhT": [
    91.67845833333334,
    98.8235,
    99.2335
   ]
  },
  "four": {
   "id": "four",
   "role": 0,
   "en": "The P device goes up to VDD. The N device goes down to VSS. Counting input and output as well, we have four nets.",
   "zh": "上面的 P 管接 VDD，下面的 N 管接 VSS。加上输入和输出，一共有四个网络。",
   "enT": [
    101.452375,
    109.41008333333333,
    109.70008333333334
   ],
   "gbT": [
    113.15925,
    121.06075,
    121.35075
   ],
   "usT": [
    101.452375,
    109.41008333333333,
    109.70008333333334
   ],
   "indT": [
    119.27775,
    127.70708333333333,
    127.99708333333334
   ],
   "zhT": [
    99.2335,
    106.64866666666667,
    106.93866666666666
   ]
  },
  "union": {
   "id": "union",
   "role": 0,
   "en": "When reading the file, collect the port names and all the names on the pins. Keep each distinct name once. A set does just that.",
   "zh": "读取文件时，收集端口名和引脚上的网络名。相同的名称只留一次，用集合就能做到。",
   "enT": [
    109.70008333333334,
    116.72733333333333,
    117.01733333333334
   ],
   "gbT": [
    121.35075,
    129.43775,
    129.72775
   ],
   "usT": [
    109.70008333333334,
    116.72733333333333,
    117.01733333333334
   ],
   "indT": [
    127.99708333333334,
    136.9565,
    137.2465
   ],
   "zhT": [
    106.93866666666666,
    114.27725,
    114.56725
   ]
  },
  "lift": {
   "id": "lift",
   "role": 0,
   "en": "Now lift the two devices off the drawing. Keep their names. Pull the four nets to the other side and keep the pins attached.",
   "zh": "现在把两个器件从图纸上提起来，保留器件名。四个网络移到另一边，引脚连接也跟过去。",
   "enT": [
    117.01733333333334,
    123.557625,
    123.847625
   ],
   "gbT": [
    129.72775,
    137.459,
    137.749
   ],
   "usT": [
    117.01733333333334,
    123.557625,
    123.847625
   ],
   "indT": [
    137.2465,
    145.32783333333333,
    145.61783333333332
   ],
   "zhT": [
    114.56725,
    121.55408333333334,
    121.84408333333333
   ]
  },
  "bipart": {
   "id": "bipart",
   "role": 0,
   "en": "We call this a bipartite graph. A square represents a device. A circle represents a net. Every edge runs between those two groups.",
   "zh": "这叫二分图。方块代表器件，圆圈代表网络。每条边都跨在这两组节点之间。",
   "enT": [
    123.847625,
    132.04320833333333,
    132.33320833333335
   ],
   "gbT": [
    137.749,
    147.5265,
    147.8165
   ],
   "usT": [
    123.847625,
    132.04320833333333,
    132.33320833333335
   ],
   "indT": [
    145.61783333333332,
    155.03429166666666,
    155.32429166666665
   ],
   "zhT": [
    121.84408333333333,
    128.71845833333333,
    129.00845833333332
   ]
  },
  "edge": {
   "id": "edge",
   "role": 0,
   "en": "Read this edge aloud. Device mn1, pin G, net a. Those three fields tell us precisely which terminal belongs to which net.",
   "zh": "把这条边读出来。器件 mn1，引脚 G，网络 a。三个字段就能说清哪个端子接到了哪里。",
   "enT": [
    132.33320833333335,
    140.62658333333334,
    140.91658333333334
   ],
   "gbT": [
    147.8165,
    156.86316666666667,
    157.15316666666666
   ],
   "usT": [
    132.33320833333335,
    140.62658333333334,
    140.91658333333334
   ],
   "indT": [
    155.32429166666665,
    164.64729166666666,
    164.93729166666665
   ],
   "zhT": [
    129.00845833333332,
    137.03354166666668,
    137.32354166666667
   ]
  },
  "triple": {
   "id": "triple",
   "role": 0,
   "en": "Stay with mn1. Its drain takes us to y, and its source takes us to VSS. That's three edges on one transistor.",
   "zh": "继续看 mn1。它的漏极接 y，源极接 VSS。一个晶体管已经贡献了三条边。",
   "enT": [
    140.91658333333334,
    147.92891666666668,
    148.21891666666667
   ],
   "gbT": [
    157.15316666666666,
    165.42504166666666,
    165.71504166666668
   ],
   "usT": [
    140.91658333333334,
    147.92891666666668,
    148.21891666666667
   ],
   "indT": [
    164.93729166666665,
    173.61975,
    173.90975
   ],
   "zhT": [
    137.32354166666667,
    145.0525,
    145.3425
   ]
  },
  "wire": {
   "id": "wire",
   "role": 0,
   "en": "I've left two gaps in the graph. Connect the two drains. Can a single output node accept both edges?",
   "zh": "我在图上留了两处空缺。请把两个漏极接好。同一个输出节点能接收两条边吗？",
   "enT": [
    148.21891666666667,
    153.93766666666667,
    154.34766666666667
   ],
   "gbT": [
    165.71504166666668,
    172.757625,
    173.167625
   ],
   "usT": [
    148.21891666666667,
    153.93766666666667,
    154.34766666666667
   ],
   "indT": [
    173.90975,
    180.895125,
    181.305125
   ],
   "zhT": [
    145.3425,
    151.62108333333333,
    152.03108333333333
   ]
  },
  "six": {
   "id": "six",
   "role": 0,
   "en": "Yes. Both drains end at y. Two devices with three recorded pins each give six edges. A shared net still gets one edge per pin.",
   "zh": "可以。两个漏极都接 y。两个器件，每个记录三个引脚，所以共有六条边。共用网络时，每个引脚仍各算一条。",
   "enT": [
    154.34766666666667,
    162.53441666666666,
    162.82441666666668
   ],
   "gbT": [
    173.167625,
    182.77416666666667,
    183.06416666666667
   ],
   "usT": [
    154.34766666666667,
    162.53441666666666,
    162.82441666666668
   ],
   "indT": [
    181.305125,
    190.957375,
    191.247375
   ],
   "zhT": [
    152.03108333333333,
    162.20554166666668,
    162.49554166666667
   ]
  },
  "file": {
   "id": "file",
   "role": 0,
   "en": "Let's try the same operation on the actual input. Open the schematic section of tiny L V S. Leave the layout section closed.",
   "zh": "在原始输入上再做一遍。打开样例文件里的原理图这一段，暂时收起版图数据。",
   "enT": [
    162.82441666666668,
    170.27745833333333,
    170.56745833333332
   ],
   "gbT": [
    183.06416666666667,
    190.56466666666665,
    190.85466666666667
   ],
   "usT": [
    162.82441666666668,
    170.27745833333333,
    170.56745833333332
   ],
   "indT": [
    191.247375,
    199.37779166666667,
    199.66779166666666
   ],
   "zhT": [
    162.49554166666667,
    168.6985,
    168.9885
   ]
  },
  "walk": {
   "id": "walk",
   "role": 0,
   "en": "For each device, read its identifier and type. Then walk through its pin table. Every entry gives you one labelled edge.",
   "zh": "依次读出器件的编号和类型，再遍历它的引脚表。表里的每一项都生成一条带引脚标记的边。",
   "enT": [
    170.56745833333332,
    177.34791666666666,
    177.63791666666665
   ],
   "gbT": [
    190.85466666666667,
    198.91970833333335,
    199.20970833333334
   ],
   "usT": [
    170.56745833333332,
    177.34791666666666,
    177.63791666666665
   ],
   "indT": [
    199.66779166666666,
    208.27725,
    208.56725
   ],
   "zhT": [
    168.9885,
    175.78404166666667,
    176.07404166666666
   ]
  },
  "dedup": {
   "id": "dedup",
   "role": 0,
   "en": "Here comes a again. The set already contains that name, so reuse the circle. We still append a fresh edge for this gate.",
   "zh": "又遇到了 a。集合里已有这个名字，所以复用原来的圆圈。这个栅极仍要新增一条边。",
   "enT": [
    177.63791666666665,
    184.41975,
    184.70975
   ],
   "gbT": [
    199.20970833333334,
    207.10708333333332,
    207.39708333333334
   ],
   "usT": [
    177.63791666666665,
    184.41975,
    184.70975
   ],
   "indT": [
    208.56725,
    216.976,
    217.266
   ],
   "zhT": [
    176.07404166666666,
    183.42941666666667,
    183.71941666666666
   ]
  },
  "count": {
   "id": "count",
   "role": 0,
   "en": "Check the result from the net side. Two gate connections, two drain connections, and one at each supply. They add up to six.",
   "zh": "从网络一侧反过来验算。输入连两个栅极，输出连两个漏极，电源和地各连一个引脚。合计六条边。",
   "enT": [
    184.70975,
    191.79095833333332,
    192.08095833333334
   ],
   "gbT": [
    207.39708333333334,
    215.56995833333335,
    215.85995833333334
   ],
   "usT": [
    184.70975,
    191.79095833333332,
    192.08095833333334
   ],
   "indT": [
    217.266,
    225.35191666666665,
    225.64191666666667
   ],
   "zhT": [
    183.71941666666666,
    192.47229166666668,
    192.76229166666667
   ]
  },
  "redraw": {
   "id": "redraw",
   "role": 1,
   "en": "May I borrow your diagram? I'll slide the devices apart and carry the output all the way around the back. Watch the edge list.",
   "zh": "借你的图一用。我把两个器件拉开，输出线绕到后面。请盯着右侧的连接清单。",
   "enT": [
    192.08095833333334,
    199.98829166666667,
    200.39829166666667
   ],
   "gbT": [
    215.85995833333334,
    223.76729166666667,
    224.17729166666666
   ],
   "usT": [
    192.08095833333334,
    198.72216666666668,
    199.13216666666668
   ],
   "indT": [
    225.64191666666667,
    234.01945833333335,
    234.42945833333334
   ],
   "zhT": [
    192.76229166666667,
    199.50579166666665,
    199.91579166666668
   ]
  },
  "invariant": {
   "id": "invariant",
   "role": 1,
   "en": "Not a single row changed. A bend, a longer line, even a different order on the page leaves the same labelled connections.",
   "zh": "一行都没变。拐弯、延长走线，甚至改变纸上的排列顺序，都保留着同样的引脚连接。",
   "enT": [
    200.39829166666667,
    207.59879166666667,
    207.88879166666666
   ],
   "gbT": [
    224.17729166666666,
    231.37779166666667,
    231.66779166666666
   ],
   "usT": [
    199.13216666666668,
    205.60904166666666,
    205.89904166666668
   ],
   "indT": [
    234.42945833333334,
    241.95216666666667,
    242.24216666666666
   ],
   "zhT": [
    199.91579166666668,
    207.92420833333333,
    208.21420833333335
   ]
  },
  "degree": {
   "id": "degree",
   "role": 1,
   "en": "Here is another quick test. Count the edges arriving at each circle. That number is its degree. The two signal nets both have degree two.",
   "zh": "还有一种快速检查。数一数每个圆圈上接了几条边，这个数叫作度。两个信号网络的度都是二。",
   "enT": [
    207.88879166666666,
    217.39579166666667,
    217.68579166666666
   ],
   "gbT": [
    231.66779166666666,
    241.17479166666666,
    241.46479166666666
   ],
   "usT": [
    205.89904166666668,
    213.28454166666666,
    213.57454166666668
   ],
   "indT": [
    242.24216666666666,
    252.14075,
    252.43075
   ],
   "zhT": [
    208.21420833333335,
    216.39558333333332,
    216.68558333333334
   ]
  },
  "swap": {
   "id": "swap",
   "role": 1,
   "en": "Now I'll quietly exchange the gate and drain connections on the lower device. Everything still adds up. Would you sign this drawing?",
   "zh": "现在，我悄悄调换下管的栅极和漏极连接。所有总数都对得上。你愿意签字放行吗？",
   "enT": [
    217.68579166666666,
    225.83483333333334,
    226.12483333333333
   ],
   "gbT": [
    241.46479166666666,
    249.61383333333333,
    249.90383333333332
   ],
   "usT": [
    213.57454166666668,
    220.2575,
    220.5475
   ],
   "indT": [
    252.43075,
    260.95533333333333,
    261.24533333333335
   ],
   "zhT": [
    216.68558333333334,
    224.256375,
    224.546375
   ]
  },
  "repair": {
   "id": "repair",
   "role": 1,
   "en": "Put the lower device right. Select each suspect pin and reconnect it to the net specified in the reference. You have two connections to repair.",
   "zh": "请修好下管。选中有疑问的引脚，按基准重新连接网络。一共有两处连接需要修复。",
   "enT": [
    226.12483333333333,
    234.81158333333335,
    235.22158333333334
   ],
   "gbT": [
    249.90383333333332,
    258.5905833333333,
    259.00058333333334
   ],
   "usT": [
    220.5475,
    227.93729166666665,
    228.34729166666668
   ],
   "indT": [
    261.24533333333335,
    270.21454166666666,
    270.6245416666667
   ],
   "zhT": [
    224.546375,
    232.26133333333334,
    232.67133333333334
   ]
  },
  "diff": {
   "id": "diff",
   "role": 1,
   "en": "Look closely at the gate. It belongs to a. The drain belongs to y. We needed the pin labels to tell these two drawings apart.",
   "zh": "看清栅极，它应该接 a。漏极应该接 y。要分清这两张图，引脚标记是关键。",
   "enT": [
    235.22158333333334,
    244.647375,
    244.937375
   ],
   "gbT": [
    259.00058333333334,
    268.426375,
    268.716375
   ],
   "usT": [
    228.34729166666668,
    235.35558333333333,
    235.64558333333332
   ],
   "indT": [
    270.6245416666667,
    279.80025,
    280.09025
   ],
   "zhT": [
    232.67133333333334,
    239.40008333333333,
    239.69008333333332
   ]
  },
  "parallel": {
   "id": "parallel",
   "role": 1,
   "en": "In another design two pins might even land on the very same net. If we kept only the two endpoints, we'd lose a pin record.",
   "zh": "在其他设计里，同一器件的两个引脚甚至可能接到同一网络。只保留两个端点，就会漏掉一个引脚记录。",
   "enT": [
    244.937375,
    252.49804166666667,
    252.78804166666666
   ],
   "gbT": [
    268.716375,
    276.27704166666666,
    276.5670416666667
   ],
   "usT": [
    235.64558333333332,
    242.25883333333334,
    242.54883333333333
   ],
   "indT": [
    280.09025,
    288.13725,
    288.42725
   ],
   "zhT": [
    239.69008333333332,
    248.31858333333332,
    248.60858333333334
   ]
  },
  "limits": {
   "id": "limits",
   "role": 1,
   "en": "Our input names just three pins per device. Other models may include a body terminal. Always build from the pin records you actually have.",
   "zh": "本例每个器件只列了三个引脚。其他模型可能还包含体端。建图时，要以实际的引脚记录为准。",
   "enT": [
    252.78804166666666,
    262.00391666666667,
    262.2939166666667
   ],
   "gbT": [
    276.5670416666667,
    285.78291666666667,
    286.0729166666667
   ],
   "usT": [
    242.54883333333333,
    250.03225,
    250.32225
   ],
   "indT": [
    288.42725,
    297.775625,
    298.065625
   ],
   "zhT": [
    248.60858333333334,
    257.184625,
    257.474625
   ]
  },
  "audit": {
   "id": "audit",
   "role": 0,
   "en": "Let's hand over a graph somebody else can check. List the device types, name all four nets, and keep those six pin records together.",
   "zh": "现在交出一份别人也能复查的图。写出器件类型，列全四个网络，保留六条引脚记录。",
   "enT": [
    262.2939166666667,
    269.3685,
    269.6585
   ],
   "gbT": [
    286.0729166666667,
    293.8975,
    294.1875
   ],
   "usT": [
    250.32225,
    257.39683333333335,
    257.6868333333333
   ],
   "indT": [
    298.065625,
    306.88895833333333,
    307.17895833333336
   ],
   "zhT": [
    257.474625,
    264.63958333333335,
    264.9295833333333
   ]
  },
  "gold": {
   "id": "gold",
   "role": 0,
   "en": "Compare it with the course example. Two devices, four nets, six edges. For a final check, trace the row for the upper source back to the drawing.",
   "zh": "和课程样例核对一下。两个器件，四个网络，六条边。最后把上管源极这一行追溯回原理图。",
   "enT": [
    269.6585,
    277.9019166666667,
    278.19191666666666
   ],
   "gbT": [
    294.1875,
    303.0984583333333,
    303.38845833333335
   ],
   "usT": [
    257.6868333333333,
    265.93025,
    266.22025
   ],
   "indT": [
    307.17895833333336,
    316.7717083333333,
    317.06170833333334
   ],
   "zhT": [
    264.9295833333333,
    273.42745833333333,
    273.71745833333335
   ]
  },
  "conclude": {
   "id": "conclude",
   "role": 0,
   "en": "You now have the schematic half of an LVS check. In the lab, you'll get a much less obvious fault. Start with the pin that looks perfectly ordinary.",
   "zh": "你已经建好了 LVS 的原理图基准。实验室里还有一个更隐蔽的故障。就从看起来再普通不过的引脚查起吧。",
   "enT": [
    278.19191666666666,
    286.43691666666666,
    286.8469166666667
   ],
   "gbT": [
    303.38845833333335,
    312.62191666666666,
    313.0319166666667
   ],
   "usT": [
    266.22025,
    274.46525,
    274.87525
   ],
   "indT": [
    317.06170833333334,
    326.903,
    327.313
   ],
   "zhT": [
    273.71745833333335,
    282.069125,
    282.479125
   ]
  },
  "qgate": {
   "id": "qgate",
   "role": 0,
   "en": "Trace the input back to the two transistor pins. Tap both ends of that fork.",
   "zh": "沿输入的分岔追到晶体管。点出分岔末端的两个引脚。"
  },
  "qrail": {
   "id": "qrail",
   "role": 0,
   "en": "Wire each source to its own supply. Read the label beside the source first.",
   "zh": "给两个源极接上各自的供电网络。先看源极旁边的标签。"
  },
  "qdrain": {
   "id": "qdrain",
   "role": 0,
   "en": "Both drains need a destination. Connect one at a time to the net on the right.",
   "zh": "两个漏极都需要去处。依次把它们接到右边的网络。"
  },
  "qfix": {
   "id": "qfix",
   "role": 1,
   "en": "Compare the lower transistor with the reference. Put the gate and drain back on the correct nets.",
   "zh": "对照基准看下管。把栅极和漏极接回正确的网络。"
  },
  "qreport": {
   "id": "qreport",
   "role": 0,
   "en": "Rebuild all six edges. Then open the report and inspect any pin you like.",
   "zh": "重建全部六条边，再打开报告，随便挑一个引脚核查。"
  },
  "gateok": {
   "id": "gateok",
   "role": 0,
   "en": "Exactly. One input net, two gate pins. The branch point hasn't added a net.",
   "zh": "对了。一个输入网络，两个栅极。分岔处没有增加网络。"
  },
  "railok": {
   "id": "railok",
   "role": 0,
   "en": "Good. Both supplies are present. Neither one can be omitted from the reference.",
   "zh": "很好。供电和地都齐了。基准里两者都要有。"
  },
  "drainok": {
   "id": "drainok",
   "role": 0,
   "en": "There it is. Two distinct edges end at a single output node.",
   "zh": "看到了吧。两条不同的边，共用同一个输出节点。"
  },
  "fixok": {
   "id": "fixok",
   "role": 1,
   "en": "Now every pin agrees. Notice that the totals never moved.",
   "zh": "现在每个引脚都对上了。注意，前后总数完全没有变化。"
  },
  "reportok": {
   "id": "reportok",
   "role": 0,
   "en": "Six labelled connections verified. You can save the graph and inspect the original input.",
   "zh": "六条连接已核对。现在可以保存连接图，查看原始输入。"
  },
  "gatebad": {
   "id": "gatebad",
   "role": 0,
   "en": "Stop at a terminal marked G. Tap an accidental selection again to clear it.",
   "zh": "走到标着 G 的端子就停。误选的引脚再点一次就能取消。"
  },
  "railbad": {
   "id": "railbad",
   "role": 0,
   "en": "Look at the source on the P transistor. Its wire rises to the positive supply.",
   "zh": "看看 P 管的源极。它的导线向上通到正电源。"
  },
  "drainbad": {
   "id": "drainbad",
   "role": 0,
   "en": "Trace both terminals marked D. Their branches meet at the output, y.",
   "zh": "沿着标有 D 的两个端子追踪。两条支路汇合在输出 y。"
  },
  "fixbad": {
   "id": "fixbad",
   "role": 1,
   "en": "Trace the input to the lower gate. Its other signal pin must reach the output.",
   "zh": "从输入找到下管的栅极。另一个信号引脚要通到输出。"
  },
  "reportbad": {
   "id": "reportbad",
   "role": 0,
   "en": "Compare the rows in order. Start with the gates, then the drains, then check each source separately.",
   "zh": "按行核对。先看两个栅极，再看两个漏极，最后分别检查源极。"
  },
  "blank": {
   "id": "blank",
   "role": 0,
   "en": "I can still see an open terminal. Select it, then select a net to finish that edge.",
   "zh": "还有端子悬空。先点端子，再点网络，就能补上这条边。"
  },
  "gate": {
   "id": "gate",
   "role": 1,
   "en": "One report says every total matches. Your next job is to find out what the totals missed.",
   "zh": "报告显示所有计数都匹配。接下来的任务，是找出计数漏掉的问题。"
  },
  "first": {
   "id": "first",
   "role": 0,
   "en": "Six pins are waiting. Use the drawing to rebuild the inverter, one edge at a time.",
   "zh": "六个引脚正在等你。对照图纸，一条边一条边地重建反相器。"
  },
  "first1": {
   "id": "first1",
   "role": 0,
   "en": "Follow both gates to the input and both drains to the output.",
   "zh": "两个栅极都追到输入，两个漏极都追到输出。"
  },
  "first2": {
   "id": "first2",
   "role": 0,
   "en": "The two sources split. Take the P source high and the N source low.",
   "zh": "两个源极要分开。P 管的源极接高电位，N 管的源极接低电位。"
  },
  "firstok": {
   "id": "firstok",
   "role": 0,
   "en": "The reference is complete. Keep an eye on the middle net in the next circuit.",
   "zh": "基准图完成了。下一个电路里，要特别留意中间网络。"
  },
  "both": {
   "id": "both",
   "role": 1,
   "en": "Two inverters in a row. Two drains have changed places. Put them right without disturbing the other pins.",
   "zh": "两个反相器前后串联。两个漏极接反了。请只修正这两处。"
  },
  "both1": {
   "id": "both1",
   "role": 1,
   "en": "Trace the first stage output. It must feed both gates of the second stage.",
   "zh": "先追踪第一级输出。它要接到第二级的两个栅极。"
  },
  "both2": {
   "id": "both2",
   "role": 1,
   "en": "Check the P drain in stage one and the N drain in stage two. The first belongs to the middle net.",
   "zh": "检查第一级 P 管和第二级 N 管的漏极。前者应接到中间网络。"
  },
  "bothbad": {
   "id": "bothbad",
   "role": 1,
   "en": "Compare the stage numbers. Both drains in stage one belong to the middle net. Both in stage two go to the output.",
   "zh": "核对级数。第一级两个漏极都接中间网络，第二级两个漏极都接输出。"
  },
  "bothok": {
   "id": "bothok",
   "role": 1,
   "en": "Both stages agree with the reference now. The next report hides more than one swap.",
   "zh": "现在两级都与基准一致。下一份报告里藏着不止一对错接。"
  },
  "fabopen": {
   "id": "fabopen",
   "role": 1,
   "en": "Open the night shift ticket. Six devices, eighteen pin records. Even the net degrees look right.",
   "zh": "打开夜班工单。六个器件，十八条引脚记录。连网络的度数都看起来正确。"
  },
  "bench": {
   "id": "bench",
   "role": 1,
   "en": "Start with an internal net. Probe the output inverter's gates, then bind the two anonymous net names.",
   "zh": "先看内部网络。探查输出反相器的两个栅极，再绑定两个匿名网络。"
  },
  "bind": {
   "id": "bind",
   "role": 1,
   "en": "One internal net feeds both output gates. The other joins the two N devices in the stack. Which is which?",
   "zh": "一个内部网络接输出级的两个栅极，另一个串接两只 N 管。分清它们。"
  },
  "alias": {
   "id": "alias",
   "role": 1,
   "en": "Recheck the aliases. The two output gates are reliable witnesses. They share the first stage output.",
   "zh": "请复核别名。输出级的两个栅极是可靠线索，它们共用第一级输出。"
  },
  "look": {
   "id": "look",
   "role": 1,
   "en": "Select a row to probe its expected and observed connections together. Is the pin role correct?",
   "zh": "点选一行，同时追踪预期连接和实际连接。引脚的角色对得上吗？"
  },
  "pairhint": {
   "id": "pairhint",
   "role": 1,
   "en": "The two input groups are balanced, but the N gates may be on the opposite inputs. Compare them with the P gates.",
   "zh": "两组输入的数目相等，但 N 管的栅极可能接反了。请对照 P 管的栅极。"
  },
  "stack": {
   "id": "stack",
   "role": 1,
   "en": "The upper P drains must meet. Now inspect the drain at the bottom of the N stack.",
   "zh": "上方两个 P 管的漏极必须汇合。接着检查串联支路下方 N 管的漏极。"
  },
  "pinbad": {
   "id": "pinbad",
   "role": 1,
   "en": "The highlighted row still disagrees. Use the reference net and its binding to choose the correct extracted name.",
   "zh": "高亮行仍不一致。根据基准网络和绑定关系，选择正确的提取网络名。"
  },
  "budget": {
   "id": "budget",
   "role": 1,
   "en": "That revision touches more than four pins. Restore any good pins you changed, or undo your last edit.",
   "zh": "修订涉及的引脚超过四个。请还原误改的正确引脚，或撤销上一步。"
  },
  "ready": {
   "id": "ready",
   "role": 1,
   "en": "The counts look fine. Now run a comparison on all eighteen pin records.",
   "zh": "计数看起来没问题。现在对全部十八条引脚记录运行比对。"
  },
  "review": {
   "id": "review",
   "role": 1,
   "en": "Every labelled edge agrees. Review the four changes against the original before you sign.",
   "zh": "每一条带标记的边都对上了。签字前，请对照原始记录复核四处修改。"
  },
  "sign": {
   "id": "sign",
   "role": 1,
   "en": "The revision is recorded. You caught the fault that a simple count would have missed.",
   "zh": "修订已归档。你找到了单靠计数会漏掉的故障。"
  },
  "stale": {
   "id": "stale",
   "role": 1,
   "en": "The connections changed after the last run. Compare again to refresh the report.",
   "zh": "上次检查后连接发生了变化。请再次运行比对，更新报告。"
  }
 },
 "layout": {
  "schematic": {
   "ports": {
    "a": "input",
    "y": "output",
    "vdd": "power",
    "vss": "ground"
   },
   "devices": [
    {
     "id": "mn1",
     "type": "nmos",
     "pins": {
      "G": "a",
      "D": "y",
      "S": "vss"
     }
    },
    {
     "id": "mp1",
     "type": "pmos",
     "pins": {
      "G": "a",
      "D": "y",
      "S": "vdd"
     }
    }
   ]
  },
  "layout": {
   "layers": [
    "DIFF",
    "POLY",
    "M1",
    "NPLUS",
    "PPLUS"
   ],
   "shapes": [
    {
     "id": "ndiff",
     "layer": "DIFF",
     "x0": 2,
     "y0": 2,
     "x1": 10,
     "y1": 6
    },
    {
     "id": "pdiff",
     "layer": "DIFF",
     "x0": 2,
     "y0": 10,
     "x1": 10,
     "y1": 14
    },
    {
     "id": "poly",
     "layer": "POLY",
     "x0": 5,
     "y0": 1,
     "x1": 7,
     "y1": 15
    },
    {
     "id": "nplus",
     "layer": "NPLUS",
     "x0": 2,
     "y0": 2,
     "x1": 10,
     "y1": 6
    },
    {
     "id": "pplus",
     "layer": "PPLUS",
     "x0": 2,
     "y0": 10,
     "x1": 10,
     "y1": 14
    },
    {
     "id": "m1_a",
     "layer": "M1",
     "x0": 5,
     "y0": 7,
     "x1": 7,
     "y1": 9
    },
    {
     "id": "m1_y",
     "layer": "M1",
     "x0": 8,
     "y0": 4,
     "x1": 14,
     "y1": 12
    },
    {
     "id": "m1_vss",
     "layer": "M1",
     "x0": 0,
     "y0": 2,
     "x1": 3,
     "y1": 6
    },
    {
     "id": "m1_vdd",
     "layer": "M1",
     "x0": 0,
     "y0": 10,
     "x1": 3,
     "y1": 14
    }
   ],
   "devices": [
    {
     "id": "X0",
     "type": "nmos",
     "pins": {
      "G": "net_a",
      "D": "net_y",
      "S": "net_vss"
     },
     "from_shapes": [
      "ndiff",
      "poly",
      "nplus"
     ]
    },
    {
     "id": "X1",
     "type": "pmos",
     "pins": {
      "G": "net_a",
      "D": "net_y",
      "S": "net_vdd"
     },
     "from_shapes": [
      "pdiff",
      "poly",
      "pplus"
     ]
    }
   ],
   "nets": {
    "net_a": {
     "shapes": [
      "poly",
      "m1_a"
     ],
     "port": "a"
    },
    "net_y": {
     "shapes": [
      "m1_y"
     ],
     "port": "y"
    },
    "net_vss": {
     "shapes": [
      "m1_vss",
      "ndiff"
     ],
     "port": "vss"
    },
    "net_vdd": {
     "shapes": [
      "m1_vdd",
      "pdiff"
     ],
     "port": "vdd"
    }
   }
  },
  "binding": {
   "devices": {
    "X0": "mn1",
    "X1": "mp1"
   },
   "nets": {
    "net_a": "a",
    "net_y": "y",
    "net_vss": "vss",
    "net_vdd": "vdd"
   }
  }
 },
 "sources": [
  {
   "url": "https://github.com/yongfu-li/eda-learning/tree/main/courses/learn_lvs/module01-01-schematic-graph"
  },
  {
   "url": "https://github.com/yongfu-li/eda-learning/blob/main/courses/learn_lvs/common/tiny_lvs.json"
  }
 ],
 "feedback": {
  "en": "en",
  "gb": "gb",
  "us": "us",
  "ind": "ind",
  "zh": "zh"
 }
};
