/* ============================================================
   ALL THE LESSONS LIVE IN THIS FILE.

   "This week's lesson" changes every Sunday, in the order the
   lessons are listed here.
   To add a lesson: copy a whole lesson { ... }, paste it at the
   end of the list, and change the words. See README.md.

   Each line:   { en: "English", zh: "中文", pic: "🎁" }
     pic   optional small picture, only shown if showPictures is true
     say   optional: what the computer voice should read, if it
           is different from what is written
     quiz  optional: false keeps the line out of the practice game
     audio optional: your own recording, e.g. "audio/christmas/snow.m4a"
   A line with only { title, titleZh } is a small heading.

   For a whole lesson:
     group which part of the home page it is listed under
     weeks optional: Sundays when this must be the week's lesson,
           e.g. ["2027-12-19"]. Good for holidays.
   ============================================================ */

window.SITE = {
  // The Sunday of the first lesson. Lesson 2 is 7 days later, and so on.
  firstSunday: "2026-11-15",
  // true: every lesson can be opened any time.
  // false: a lesson stays hidden until its week comes.
  openAllLessons: true,
  // true: show the small picture (pic) beside each word.
  showPictures: false
};

// The parts of the lesson list on the home page, in order.
window.GROUPS = [
  { title: "Talking with people", titleZh: "与人交流" },
  { title: "Home and family", titleZh: "家和家人" },
  { title: "Food", titleZh: "食物" },
  { title: "Going out", titleZh: "出门" },
  { title: "Hobbies and weather", titleZh: "爱好和天气" },
  { title: "Holidays", titleZh: "节日" },
  { title: "Stories and sounds", titleZh: "故事和发音" }
];

window.LESSONS = [
  {
    id: "introduce-yourself",
    title: "Introduce Yourself",
    titleZh: "自我介绍",
    pic: "👋",
    from: "Class 1",
    group: "Talking with people",
    words: [
      { en: "Son", zh: "儿子", pic: "👦" },
      { en: "Daughter", zh: "女儿", pic: "👧" },
      { en: "Grandson", zh: "孙子", pic: "👦" },
      { en: "Granddaughter", zh: "孙女", pic: "👧" },
      { en: "Child / Kid", zh: "孩子", pic: "🧒", say: "Child. Kid." },
      { en: "Garden", zh: "花园，菜地", pic: "🌻" },
      { en: "Plant", zh: "种植；植物", pic: "🌱" },
      { en: "Province", zh: "省", pic: "🗺️" },
      { en: "Year", zh: "年", pic: "📅" },
      { en: "Yes", zh: "是", pic: "👍" }
    ],
    sentences: [
      { en: "What is your name?", zh: "你的名字是什么？" },
      { en: "My name is Mei.", zh: "我的名字是梅。" },
      { en: "Where are you from?", zh: "你的老家在哪里？" },
      { en: "I am from Shanghai, China.", zh: "我来自中国上海。" },
      { en: "Where do you live?", zh: "你住在哪里？" },
      { en: "I live in Princeton.", zh: "我住在普林斯顿。" },
      { en: "I am sixty-seven years old.", zh: "我六十七岁。" },
      { en: "I am seventy-one years old.", zh: "我七十一岁。" },
      { en: "I am done.", zh: "我做完了。/ 我说完了。" }
    ]
  },

  {
    id: "thanksgiving",
    title: "Thanksgiving",
    titleZh: "感恩节",
    pic: "🦃",
    from: "Class 10",
    group: "Holidays",
    weeks: ["2027-11-21"],
    words: [
      { en: "Thanksgiving feast", zh: "感恩节大餐", pic: "🍽️" },
      { en: "Gathering", zh: "聚会", pic: "👨‍👩‍👧‍👦" },
      { en: "Turkey", zh: "火鸡", pic: "🦃" },
      { en: "Mashed potatoes", zh: "土豆泥", pic: "🥔" },
      { en: "Green beans", zh: "四季豆", pic: "🥗" },
      { en: "Pumpkin", zh: "南瓜", pic: "🎃" },
      { en: "Squash", zh: "南瓜类的蔬菜", pic: "🥒", quiz: false },
      { en: "Corn", zh: "玉米", pic: "🌽" },
      { en: "Cornucopia", zh: "丰饶角（装满蔬菜水果的牛角形篮子）", pic: "🧺" },
      { en: "Apple pie", zh: "苹果派", pic: "🍎" },
      { en: "Pumpkin pie", zh: "南瓜派", pic: "🥧" },
      { en: "Bread", zh: "面包", pic: "🍞" }
    ],
    sentences: [
      { en: "Happy Thanksgiving!", zh: "感恩节快乐！" },
      { en: "I am thankful for my family.", zh: "我感谢我的家人。" },
      { en: "I am grateful for my friends.", zh: "我感激我的朋友。" },
      { en: "I appreciate your help.", zh: "谢谢你的帮助。" }
    ]
  },

  {
    id: "the-extra-chair",
    title: "Story: The Extra Chair",
    titleZh: "短故事：多出来的椅子",
    pic: "🪑",
    from: "Review + Tenses (24-25)",
    group: "Holidays",
    weeks: ["2027-11-14"],
    words: [
      { en: "Smelled", zh: "闻起来（过去）", pic: "👃" },
      { en: "Helped", zh: "帮了忙", pic: "🤝" },
      { en: "Arrived", zh: "到了", pic: "🚪" },
      { en: "Noticed", zh: "注意到", pic: "👀" },
      { en: "Asked", zh: "问了", pic: "💬" },
      { en: "Neighbor", zh: "邻居", pic: "🏘️" },
      { en: "Chair", zh: "椅子", pic: "🪑" },
      { en: "Thankful", zh: "感恩的", pic: "💙" }
    ],
    story: [
      { en: "On Thanksgiving, Jenny's house smelled good.", zh: "感恩节那天，Jenny 家里闻起来很香。" },
      { en: "There was turkey and pie. Jenny was excited!", zh: "有火鸡和派。Jenny 很兴奋！" },
      { en: "She helped set the table with leaves and name cards.", zh: "她帮忙用树叶和名牌布置餐桌。" },
      { en: "Her grandparents arrived and gave her big hugs.", zh: "她的爷爷奶奶到了，给了她大大的拥抱。" },
      { en: "Everyone sat down to eat. Jenny noticed an extra chair at the table.", zh: "大家坐下来吃饭。Jenny 注意到桌边多了一把椅子。" },
      { en: "\"Mom, who is that chair for?\" she asked.", zh: "她问：“妈妈，那把椅子是给谁的？”" },
      { en: "Her mom smiled. \"It's for anyone who needs a friend today.\"", zh: "妈妈笑了：“给今天需要朋友的人。”" },
      { en: "Then, their neighbor Mr. Lewis knocked on the door.", zh: "这时，邻居 Lewis 先生敲了门。" },
      { en: "He looked a little sad, but he was holding a pumpkin pie.", zh: "他看起来有点难过，但是手里拿着一个南瓜派。" },
      { en: "Mr. Lewis sat with them. They all held hands.", zh: "Lewis 先生和他们坐在一起。大家手拉着手。" },
      { en: "Jenny was thankful for her family, friends, and the big table.", zh: "Jenny 感谢她的家人、朋友和这张大桌子。" },
      { en: "She learned the best part wasn't the food.", zh: "她明白了，最好的不是食物。" },
      { en: "It was sharing and making new friends feel welcome.", zh: "而是分享，让新朋友感到温暖。" }
    ]
  },

  {
    id: "greetings",
    title: "Greetings",
    titleZh: "打招呼",
    pic: "😊",
    from: "Class 9",
    group: "Talking with people",
    words: [
      { title: "Say hello", titleZh: "问好" },
      { en: "Hi", zh: "你好", pic: "👋" },
      { en: "Hello", zh: "你好", pic: "🙂" },
      { en: "Good morning", zh: "早上好", pic: "🌅" },
      { en: "What's up?", zh: "最近怎么样？", pic: "🤗" },
      { en: "How's your day?", zh: "你今天过得怎么样？", pic: "☀️" },
      { title: "Answer", titleZh: "回答" },
      { en: "Nothing much.", zh: "没什么特别的。", pic: "😌" },
      { en: "It's been good.", zh: "过得挺好的。", pic: "😄" },
      { en: "It's okay.", zh: "还可以。", pic: "👌", quiz: false },
      { en: "It's alright.", zh: "还行。", pic: "🙂", quiz: false },
      { en: "How about you?", zh: "你呢？", pic: "💬" }
    ],
    sentences: [
      { en: "Good morning! How's your day?", zh: "早上好！你今天过得怎么样？" },
      { en: "It's been good. How about you?", zh: "过得挺好的。你呢？" },
      { en: "Hi! What's up?", zh: "你好！最近怎么样？" },
      { en: "Nothing much. How about you?", zh: "没什么特别的。你呢？" }
    ]
  },

  {
    id: "hello-and-goodbye",
    title: "Hello and Goodbye",
    titleZh: "你好和再见",
    pic: "🤝",
    from: "Daily Expressions (24-25)",
    group: "Talking with people",
    words: [
      { en: "Hello", zh: "你好", pic: "🙂" },
      { en: "Thank you", zh: "谢谢你", pic: "🙏" },
      { en: "You are welcome", zh: "不客气", pic: "😊" },
      { en: "Good morning", zh: "早上好", pic: "🌅" },
      { en: "Good evening", zh: "晚上好", pic: "🌆" },
      { en: "Good night", zh: "晚安", pic: "🌙" },
      { en: "Goodbye / Bye-bye", zh: "再见，拜拜", pic: "👋", say: "Goodbye. Bye-bye." },
      { en: "Yes", zh: "对，是", pic: "👍" },
      { en: "No", zh: "不", pic: "👎" }
    ],
    sentences: [
      { en: "How are you?", zh: "你怎么样？" },
      { en: "I am fine. And you?", zh: "我挺好的。你呢？" },
      { en: "I am also fine.", zh: "我也挺好的。" },
      { en: "Nice to meet you.", zh: "很高兴见到你。" },
      { en: "Nice to meet you too!", zh: "我也很高兴见到你！" },
      { en: "See you soon.", zh: "待会儿见。" },
      { en: "See you later.", zh: "以后见。" },
      { en: "See you tomorrow.", zh: "明天见。" }
    ]
  },

  {
    id: "christmas",
    title: "Christmas",
    titleZh: "圣诞节",
    pic: "🎄",
    from: "Class 13",
    group: "Holidays",
    weeks: ["2027-12-19"],
    words: [
      { en: "Christmas tree", zh: "圣诞树", pic: "🎄" },
      { en: "Pine tree", zh: "松树", pic: "🌲" },
      { en: "Christmas lights", zh: "圣诞灯", pic: "💡" },
      { en: "Santa", zh: "圣诞老人", pic: "🎅" },
      { en: "Gifts / Presents", zh: "礼物", pic: "🎁", say: "Gifts. Presents." },
      { en: "Snow", zh: "雪", pic: "❄️" },
      { en: "Ornaments", zh: "圣诞树上的挂饰", pic: "🔔" },
      { en: "Decorations", zh: "装饰品", pic: "🎀" },
      { en: "Decorate", zh: "装饰，布置", pic: "✨", quiz: false }
    ],
    sentences: [
      { en: "Merry Christmas!", zh: "圣诞节快乐！" },
      { en: "We decorate the Christmas tree.", zh: "我们装饰圣诞树。" },
      { en: "I give gifts to my family.", zh: "我送礼物给家人。" },
      { en: "The children open gifts.", zh: "孩子们打开礼物。" },
      { en: "The Christmas lights are beautiful.", zh: "圣诞灯很漂亮。" }
    ]
  },

  {
    id: "new-year",
    title: "New Year",
    titleZh: "新年",
    pic: "🎆",
    from: "Class 13",
    group: "Holidays",
    weeks: ["2027-12-26"],
    words: [
      { en: "New Year", zh: "新年", pic: "🎊" },
      { en: "Fireworks", zh: "烟花", pic: "🎆" },
      { en: "Midnight", zh: "午夜（晚上十二点）", pic: "🕛" },
      { en: "Celebrate", zh: "庆祝", pic: "🥳" },
      { en: "Holiday", zh: "节日", pic: "📅" }
    ],
    sentences: [
      { en: "Happy New Year!", zh: "新年快乐！" },
      { en: "We celebrate the New Year.", zh: "我们庆祝新年。" },
      { en: "We watch the fireworks.", zh: "我们看烟花。" },
      { en: "The fireworks start at midnight.", zh: "烟花在午夜开始。" }
    ]
  },

  {
    id: "winter-break",
    title: "Winter Break",
    titleZh: "寒假",
    pic: "⛸️",
    from: "Class 14",
    group: "Hobbies and weather",
    words: [
      { en: "Went skiing", zh: "去滑雪了", pic: "⛷️" },
      { en: "Went ice skating", zh: "去溜冰了", pic: "⛸️" },
      { en: "Watched TV shows", zh: "看了电视剧", pic: "📺", say: "Watched T V shows" },
      { en: "Read books", zh: "读了书", pic: "📖", say: "Red books" },
      { en: "Drew", zh: "画了画", pic: "🎨" },
      { en: "Went to parties", zh: "参加了聚会", pic: "🎉" },
      { en: "Studied", zh: "学习了", pic: "📝" },
      { en: "Gave presents", zh: "送了礼物", pic: "🎁" },
      { en: "Celebrated holidays", zh: "庆祝了节日", pic: "🎊" }
    ],
    sentences: [
      { en: "What did you do this winter?", zh: "你这个冬天做了什么？" },
      { en: "I watched TV shows.", zh: "我看了电视剧。", say: "I watched T V shows." },
      { en: "I celebrated the holidays with my family.", zh: "我和家人一起庆祝了节日。" },
      { en: "My granddaughter went ice skating.", zh: "我的孙女去溜冰了。" }
    ]
  },

  {
    id: "everyday-questions",
    title: "Everyday Questions",
    titleZh: "日常用语",
    pic: "💬",
    from: "Class 11 & 12",
    group: "Talking with people",
    words: [
      { en: "Name", zh: "名字", pic: "📛" },
      { en: "Hungry", zh: "饿", pic: "🍜" },
      { en: "Help", zh: "帮助", pic: "🤝" },
      { en: "Phone number", zh: "电话号码", pic: "📞" },
      { en: "Slowly", zh: "慢慢地", pic: "🐢" },
      { en: "Write", zh: "写", pic: "✍️" },
      { en: "Drink", zh: "喝；饮料", pic: "🥤" },
      { en: "Cloudy", zh: "多云", pic: "☁️" }
    ],
    sentences: [
      { en: "How are you?", zh: "你好吗？" },
      { en: "I am good, thank you.", zh: "我很好，谢谢。" },
      { en: "Are you hungry?", zh: "你饿吗？" },
      { en: "Yes, I am hungry.", zh: "是的，我饿了。" },
      { en: "Where is the bathroom?", zh: "厕所在哪里？" },
      { en: "The bathroom is over there.", zh: "厕所在那边。" },
      { en: "Can you help me?", zh: "你可以帮我吗？" },
      { en: "Yes, I can help you.", zh: "可以，我能帮你。" },
      { en: "What is your phone number?", zh: "你的电话号码是多少？" },
      { en: "I don't understand.", zh: "我听不懂。" },
      { en: "Please speak more slowly.", zh: "请再说慢一点。" },
      { en: "Can you write it down?", zh: "你可以把它写下来吗？" },
      { en: "Would you like something to drink?", zh: "你想要喝点什么吗？" },
      { en: "It is cloudy today.", zh: "今天多云。" }
    ]
  },

  {
    id: "family",
    title: "Family",
    titleZh: "家人",
    pic: "👨‍👩‍👧‍👦",
    from: "Class 14 & 15",
    group: "Home and family",
    words: [
      { title: "Close family", titleZh: "直系亲属" },
      { en: "Dad / Father", zh: "爸爸", pic: "👨", say: "Dad. Father." },
      { en: "Mom / Mother", zh: "妈妈", pic: "👩", say: "Mom. Mother." },
      { en: "Husband", zh: "老公，丈夫", pic: "🤵" },
      { en: "Wife", zh: "老婆，妻子", pic: "👰" },
      { en: "Older sister", zh: "姐姐", pic: "👧" },
      { en: "Younger sister", zh: "妹妹", pic: "👧" },
      { en: "Older brother", zh: "哥哥", pic: "👦" },
      { en: "Younger brother", zh: "弟弟", pic: "👦" },
      { en: "Son", zh: "儿子", pic: "👦" },
      { en: "Daughter", zh: "女儿", pic: "👧" },
      { en: "Grandson", zh: "孙子，外孙", pic: "👶" },
      { en: "Granddaughter", zh: "孙女，外孙女", pic: "👶" },
      { en: "Grandpa / Grandfather", zh: "爷爷，姥爷", pic: "👴", say: "Grandpa. Grandfather." },
      { en: "Grandma / Grandmother", zh: "奶奶，姥姥", pic: "👵", say: "Grandma. Grandmother." },
      { title: "Relatives", titleZh: "其他亲戚" },
      { en: "Uncle", zh: "叔叔，伯伯，舅舅", pic: "👨" },
      { en: "Aunt", zh: "姑姑，姨妈", pic: "👩" },
      { en: "Cousin", zh: "表兄弟姐妹，堂兄弟姐妹", pic: "🧑" },
      { en: "Niece", zh: "侄女，外甥女", pic: "👧" },
      { en: "Nephew", zh: "侄子，外甥", pic: "👦" },
      { en: "Daughter-in-law", zh: "儿媳", pic: "👩" },
      { en: "Son-in-law", zh: "女婿", pic: "👨" }
    ],
    sentences: [
      { en: "This is my grandson.", zh: "这是我的孙子。" },
      { en: "This is my granddaughter.", zh: "这是我的孙女。" },
      { en: "I am your grandpa.", zh: "我是你的爷爷。" },
      { en: "I am your grandma.", zh: "我是你的奶奶。" },
      { en: "My brother's son is my nephew.", zh: "我兄弟的儿子是我的侄子。" },
      { en: "My mom's sister is my aunt.", zh: "我妈妈的姐妹是我的姨妈。" },
      { en: "My daughter's husband is my son-in-law.", zh: "我女儿的丈夫是我的女婿。" },
      { en: "My uncle's daughter is my cousin.", zh: "我叔叔的女儿是我的堂姐妹。" }
    ]
  },

  {
    id: "numbers",
    title: "Numbers",
    titleZh: "数字",
    pic: "🔢",
    from: "End of the Year Review",
    group: "Talking with people",
    words: [
      { title: "1 to 10", titleZh: "一到十" },
      { en: "One", zh: "一", pic: "1️⃣" },
      { en: "Two", zh: "二", pic: "2️⃣" },
      { en: "Three", zh: "三", pic: "3️⃣" },
      { en: "Four", zh: "四", pic: "4️⃣" },
      { en: "Five", zh: "五", pic: "5️⃣" },
      { en: "Six", zh: "六", pic: "6️⃣" },
      { en: "Seven", zh: "七", pic: "7️⃣" },
      { en: "Eight", zh: "八", pic: "8️⃣" },
      { en: "Nine", zh: "九", pic: "9️⃣" },
      { en: "Ten", zh: "十", pic: "🔟" },
      { title: "20 to 100", titleZh: "二十到一百" },
      { en: "Twenty", zh: "二十" },
      { en: "Thirty", zh: "三十" },
      { en: "Forty", zh: "四十" },
      { en: "Fifty", zh: "五十" },
      { en: "Sixty", zh: "六十" },
      { en: "Seventy", zh: "七十" },
      { en: "Eighty", zh: "八十" },
      { en: "Ninety", zh: "九十" },
      { en: "One hundred", zh: "一百" }
    ],
    sentences: [
      { en: "How old are you?", zh: "你多大年纪了？" },
      { en: "I am seventy years old.", zh: "我七十岁。" },
      { en: "It is five dollars and ninety-nine cents.", zh: "一共五美元九十九美分。" },
      { en: "I have two grandsons.", zh: "我有两个孙子。" }
    ]
  },

  {
    id: "chinese-new-year",
    title: "Chinese New Year",
    titleZh: "春节",
    pic: "🧧",
    from: "Class 17",
    group: "Holidays",
    weeks: ["2028-01-23"],
    words: [
      { title: "Food", titleZh: "食物" },
      { en: "Noodles", zh: "面条", pic: "🍜" },
      { en: "Dumplings", zh: "饺子", pic: "🥟" },
      { en: "Rice cake", zh: "年糕", pic: "🍡" },
      { en: "Fish", zh: "鱼", pic: "🐟" },
      { en: "Spring rolls", zh: "春卷", pic: "🌯" },
      { en: "Buns", zh: "馒头，包子", pic: "🍞" },
      { title: "Traditions", titleZh: "风俗" },
      { en: "Fireworks", zh: "烟花", pic: "🎆" },
      { en: "Firecrackers", zh: "鞭炮", pic: "🧨" },
      { en: "Family meal", zh: "年夜饭", pic: "🍲" },
      { en: "Family gathering", zh: "家庭团圆", pic: "👨‍👩‍👧‍👦" },
      { en: "Decorations", zh: "装饰品", pic: "🏮" },
      { title: "Verbs", titleZh: "动词" },
      { en: "Eat", zh: "吃", pic: "🥢" },
      { en: "Cook", zh: "做饭", pic: "🍳" },
      { en: "Hang / Put up", zh: "挂，贴", pic: "🏮", say: "Hang. Put up." },
      { en: "Set off", zh: "放（鞭炮）", pic: "🧨" },
      { en: "Watch", zh: "看", pic: "👀" }
    ],
    sentences: [
      { en: "Happy Chinese New Year!", zh: "春节快乐！" },
      { en: "My older brother and I eat dumplings.", zh: "我和哥哥吃饺子。" },
      { en: "My mom makes spring rolls.", zh: "我妈妈做春卷。" },
      { en: "I make rice cakes.", zh: "我做年糕。" },
      { en: "My family hangs Chinese New Year decorations.", zh: "我们家挂春节的装饰。" },
      { en: "I set off firecrackers.", zh: "我放鞭炮。" },
      { en: "My cousin watches fireworks.", zh: "我的表弟看烟花。" }
    ]
  },

  {
    id: "weather",
    title: "The Weather",
    titleZh: "天气",
    pic: "🌤️",
    from: "Class 15 & 16",
    group: "Hobbies and weather",
    words: [
      { title: "What is it like?", titleZh: "天气怎么样" },
      { en: "Sunny", zh: "晴天", pic: "☀️" },
      { en: "Rainy", zh: "下雨天", pic: "🌧️" },
      { en: "Snowy", zh: "下雪天", pic: "🌨️" },
      { en: "Windy", zh: "有风", pic: "🌬️" },
      { en: "Cloudy", zh: "多云", pic: "☁️" },
      { en: "Hot", zh: "热", pic: "🥵" },
      { en: "Cold", zh: "冷", pic: "🥶" },
      { title: "Things in the sky (nouns)", titleZh: "名词" },
      { en: "Sun", zh: "太阳", pic: "🌞" },
      { en: "Rain", zh: "雨", pic: "☔" },
      { en: "Snow", zh: "雪", pic: "❄️" },
      { en: "Wind", zh: "风", pic: "🍃" },
      { en: "Clouds", zh: "云", pic: "☁️" },
      { title: "Useful words", titleZh: "常用词" },
      { en: "Very", zh: "很，特别" },
      { en: "A bit", zh: "有一点" },
      { en: "Today", zh: "今天" },
      { en: "Tomorrow", zh: "明天" }
    ],
    sentences: [
      { en: "How is the weather?", zh: "天气怎么样？" },
      { en: "It is very hot and sunny outside.", zh: "外面很热，太阳很大。" },
      { en: "It is sunny but a bit cold.", zh: "是晴天，但是有一点冷。" },
      { en: "Is it cold today?", zh: "今天冷吗？" },
      { en: "It is raining today.", zh: "今天在下雨。" },
      { en: "Will it snow tomorrow?", zh: "明天会下雪吗？" },
      { en: "It will be sunny and a bit windy tomorrow.", zh: "明天是晴天，有一点风。" }
    ]
  },

  {
    id: "are-you-busy",
    title: "Are You Busy?",
    titleZh: "你忙吗？",
    pic: "📱",
    from: "Daily Expressions (24-25)",
    group: "Talking with people",
    words: [
      { en: "Busy", zh: "忙", pic: "🏃" },
      { en: "Free", zh: "有空", pic: "😌" },
      { en: "Hungry", zh: "饿", pic: "🍜" },
      { en: "Thirsty", zh: "渴", pic: "🥤" },
      { en: "Nothing", zh: "没什么", pic: "🤷" },
      { en: "Me too", zh: "我也是", pic: "🙋" }
    ],
    sentences: [
      { en: "What are you doing?", zh: "你在做什么？" },
      { en: "Are you busy?", zh: "你忙吗？" },
      { en: "Yes, I am busy.", zh: "是的，我很忙。" },
      { en: "Are you free?", zh: "你有空吗？" },
      { en: "Yes, I am free.", zh: "是的，我有空。" },
      { en: "I am hungry.", zh: "我饿了。" },
      { en: "I am thirsty.", zh: "我渴了。" },
      { en: "I miss you.", zh: "我想念你。" }
    ]
  },

  {
    id: "i-dont-understand",
    title: "When You Don't Understand",
    titleZh: "听不懂的时候",
    pic: "🙋",
    from: "Class 3 & 4",
    group: "Talking with people",
    words: [
      { en: "Again", zh: "再一次", pic: "🔁" },
      { en: "Slower", zh: "慢一点", pic: "🐢" },
      { en: "Repeat", zh: "重复", pic: "🔂" },
      { en: "Translate", zh: "翻译", pic: "🔤" },
      { en: "Lost", zh: "迷路了", pic: "🧭" },
      { en: "Excuse me", zh: "打扰一下", pic: "✋" }
    ],
    sentences: [
      { en: "I don't speak much English.", zh: "我不太会说英文。" },
      { en: "I don't understand.", zh: "我听不懂。" },
      { en: "Can you say it again?", zh: "你可以再说一遍吗？" },
      { en: "Can you say it slower?", zh: "你可以说慢一点吗？" },
      { en: "What does this mean?", zh: "这是什么意思？" },
      { en: "How do you say this in English?", zh: "这个用英文怎么说？" },
      { en: "Can you help me?", zh: "你可以帮我吗？" },
      { en: "I need a translator.", zh: "我需要一位翻译。" },
      { en: "I am lost.", zh: "我迷路了。" }
    ]
  },

  {
    id: "where-is-it",
    title: "Where Is It?",
    titleZh: "它在哪里？",
    pic: "📍",
    from: "Class 2 & 3",
    group: "Going out",
    words: [
      { en: "Neighborhood", zh: "街坊，社区", pic: "🏘️" },
      { en: "Next to", zh: "在旁边", pic: "👥" },
      { en: "Near", zh: "在附近", pic: "📍" },
      { en: "Behind", zh: "在后面", pic: "🔙" },
      { en: "In front of", zh: "在前面", pic: "🔜" },
      { en: "Over there", zh: "在那里", pic: "👉" },
      { title: "Four directions", titleZh: "东南西北" },
      { en: "North", zh: "北", pic: "⬆️" },
      { en: "South", zh: "南", pic: "⬇️" },
      { en: "East", zh: "东", pic: "➡️" },
      { en: "West", zh: "西", pic: "⬅️" }
    ],
    sentences: [
      { en: "Excuse me, where is the library?", zh: "打扰一下，图书馆在哪里？" },
      { en: "Do you know where the hospital is?", zh: "你知道医院在哪里吗？" },
      { en: "It is over there.", zh: "它在那里。" },
      { en: "It is next to the mall.", zh: "它在商场旁边。" },
      { en: "It is behind the market.", zh: "它在市场后面。" },
      { en: "Go straight, then take a left.", zh: "直走，然后左转。" },
      { en: "Go straight, then take a right.", zh: "直走，然后右转。" }
    ]
  },

  {
    id: "directions",
    title: "Asking for Directions",
    titleZh: "问路",
    pic: "🧭",
    from: "Class 11 & 12",
    group: "Going out",
    words: [
      { title: "Places", titleZh: "地点" },
      { en: "Hospital", zh: "医院", pic: "🏥" },
      { en: "Mall", zh: "购物中心", pic: "🏬" },
      { en: "Market", zh: "市场", pic: "🏪" },
      { en: "Park", zh: "公园", pic: "🌳" },
      { en: "Library", zh: "图书馆", pic: "📚" },
      { en: "Bathroom", zh: "厕所", pic: "🚻" },
      { en: "Restaurant", zh: "餐馆", pic: "🍽️" },
      { en: "Bus stop", zh: "公交车站", pic: "🚌" },
      { en: "Train station", zh: "火车站", pic: "🚆" },
      { title: "Which way?", titleZh: "怎么走" },
      { en: "Go straight", zh: "直走", pic: "⬆️" },
      { en: "Turn left", zh: "左转", pic: "⬅️" },
      { en: "Turn right", zh: "右转", pic: "➡️" }
    ],
    sentences: [
      { en: "Where is the train station?", zh: "火车站在哪里？" },
      { en: "Go straight, and it is on your left.", zh: "直走，它就在你的左边。" },
      { en: "Turn left at the library.", zh: "在图书馆左转。" },
      { en: "Walk a bit, and it is on your right.", zh: "走一小段路，它就在你的右边。" },
      { en: "It is near the park.", zh: "它在公园附近。" },
      { en: "The market is to the west of the park.", zh: "市场在公园的西边。" }
    ]
  },

  {
    id: "buying-food",
    title: "Buying Food",
    titleZh: "买食物",
    pic: "🍎",
    from: "Class 5",
    group: "Food",
    words: [
      { en: "Apples", zh: "苹果", pic: "🍎" },
      { en: "Pears", zh: "梨", pic: "🍐" },
      { en: "Bananas", zh: "香蕉", pic: "🍌" },
      { en: "Grapes", zh: "葡萄", pic: "🍇" },
      { en: "Oranges", zh: "橙子", pic: "🍊" },
      { en: "Vegetables", zh: "蔬菜", pic: "🥬" },
      { en: "Bread", zh: "面包", pic: "🍞" },
      { en: "Milk", zh: "牛奶", pic: "🥛" },
      { en: "Eggs", zh: "鸡蛋", pic: "🥚" },
      { en: "Meat", zh: "肉", pic: "🥩" },
      { en: "Fish", zh: "鱼", pic: "🐟" }
    ],
    sentences: [
      { en: "Where can I find the bread?", zh: "面包在哪里？" },
      { en: "How much are the apples?", zh: "苹果多少钱？" },
      { en: "Do you have bananas?", zh: "你们有香蕉吗？" },
      { en: "Yes, we do.", zh: "我们有。" },
      { en: "The pears are next to the bananas.", zh: "梨在香蕉旁边。" },
      { en: "How much is this?", zh: "这个多少钱？" },
      { en: "It is five ninety-nine.", zh: "五块九毛九。" },
      { en: "Please sign here.", zh: "请在这里签字。" }
    ]
  },

  {
    id: "at-the-store",
    title: "At the Store",
    titleZh: "在超市付款",
    pic: "🛒",
    from: "Class 11 & 12",
    group: "Food",
    words: [
      { en: "Eggs", zh: "鸡蛋", pic: "🥚" },
      { en: "Bread", zh: "面包", pic: "🍞" },
      { en: "Milk", zh: "牛奶", pic: "🥛" },
      { en: "Check out", zh: "结账", pic: "🛒" },
      { en: "Pay", zh: "付钱", pic: "💵" },
      { en: "Cash", zh: "现金", pic: "💵" },
      { en: "Credit card", zh: "信用卡", pic: "💳" }
    ],
    sentences: [
      { en: "Where are the eggs?", zh: "鸡蛋在哪里？" },
      { en: "Do you have bread?", zh: "你们有面包吗？" },
      { en: "How much is this milk?", zh: "这个牛奶多少钱？" },
      { en: "Can you say that again?", zh: "你可以再说一遍吗？" },
      { en: "I would like to check out.", zh: "我想结账。" },
      { en: "How would you like to pay?", zh: "你想怎么付款？" },
      { en: "I will pay with cash.", zh: "我付现金。" },
      { en: "I will pay with a credit card.", zh: "我用信用卡付款。" }
    ]
  },

  {
    id: "hobbies",
    title: "My Hobbies",
    titleZh: "我的兴趣爱好",
    pic: "🏓",
    from: "Class 8",
    group: "Hobbies and weather",
    words: [
      { en: "Hobby", zh: "兴趣爱好", pic: "💙" },
      { en: "Sport", zh: "运动", pic: "🏅" },
      { en: "Writing", zh: "写作", pic: "✍️" },
      { en: "Shopping", zh: "逛街", pic: "🛍️" },
      { en: "Drawing", zh: "画画", pic: "🎨" },
      { en: "Drinking tea", zh: "喝茶", pic: "🍵" },
      { en: "Watching TV", zh: "看电视", pic: "📺", say: "Watching T V" },
      { en: "Tai chi", zh: "太极拳", pic: "🌿", say: "tie chee" },
      { en: "Ping pong", zh: "乒乓球", pic: "🏓" },
      { en: "Swimming", zh: "游泳", pic: "🏊" },
      { en: "Gardening", zh: "种花种菜", pic: "🌻" },
      { en: "Sewing", zh: "缝纫", pic: "🧵" },
      { en: "Reading", zh: "读书", pic: "📖", say: "reeding" },
      { en: "Cooking", zh: "做饭", pic: "🍳" }
    ],
    sentences: [
      { title: "Ask", titleZh: "问一问" },
      { en: "What do you enjoy doing?", zh: "你喜欢做什么？" },
      { en: "How do you spend your time?", zh: "你平时怎么打发时间？" },
      { en: "Do you play any sports?", zh: "你做什么运动吗？" },
      { en: "What is your favorite hobby?", zh: "你最喜欢的爱好是什么？" },
      { title: "Answer", titleZh: "答一答" },
      { en: "I like to cook.", zh: "我喜欢做饭。" },
      { en: "I spend a lot of time gardening.", zh: "我花很多时间种花种菜。" },
      { en: "I do tai chi every day.", zh: "我每天打太极拳。", say: "I do tie chee every day." },
      { en: "My favorite sport is ping pong.", zh: "我最喜欢的运动是乒乓球。" },
      { en: "How about you?", zh: "那你呢？" }
    ]
  },

  {
    id: "past-now-future",
    title: "Past, Now, Future",
    titleZh: "过去、现在、未来",
    pic: "🕰️",
    from: "Class 8",
    group: "Stories and sounds",
    words: [
      { title: "Past", titleZh: "过去" },
      { en: "Cooked", zh: "做过饭了", pic: "🍳" },
      { en: "Read (past)", zh: "读过了", pic: "📖", say: "red" },
      { en: "Wrote", zh: "写过了", pic: "✍️" },
      { en: "Shopped", zh: "逛过街了", pic: "🛍️" },
      { en: "Drew", zh: "画过了", pic: "🎨" },
      { en: "Drank tea", zh: "喝过茶了", pic: "🍵" },
      { en: "Swam", zh: "游过泳了", pic: "🏊" },
      { title: "Now", titleZh: "现在" },
      { en: "Cooking", zh: "正在做饭", pic: "🍳" },
      { en: "Reading", zh: "正在读", pic: "📖", say: "reeding" },
      { en: "Writing", zh: "正在写", pic: "✍️" },
      { en: "Shopping", zh: "正在逛街", pic: "🛍️" },
      { en: "Drawing", zh: "正在画", pic: "🎨" },
      { en: "Drinking tea", zh: "正在喝茶", pic: "🍵" },
      { en: "Swimming", zh: "正在游泳", pic: "🏊" },
      { title: "Future", titleZh: "未来" },
      { en: "Will cook", zh: "将要做饭", pic: "🍳" },
      { en: "Will read", zh: "将要读", pic: "📖", say: "will reed" },
      { en: "Will write", zh: "将要写", pic: "✍️" },
      { en: "Will shop", zh: "将要逛街", pic: "🛍️" },
      { en: "Will draw", zh: "将要画", pic: "🎨" },
      { en: "Will drink tea", zh: "将要喝茶", pic: "🍵" },
      { en: "Will swim", zh: "将要游泳", pic: "🏊" }
    ],
    sentences: [
      { title: "Past", titleZh: "过去" },
      { en: "I already drank tea this morning.", zh: "我早上已经喝过茶了。" },
      { en: "I read a book yesterday.", zh: "我昨天读了一本书。", say: "I red a book yesterday." },
      { en: "They watched movies on Friday night.", zh: "他们星期五晚上看了电影。" },
      { title: "Now", titleZh: "现在" },
      { en: "I am drawing a rabbit.", zh: "我正在画一只兔子。" },
      { en: "I am sewing a blanket.", zh: "我正在缝毯子。" },
      { en: "The train is arriving.", zh: "火车正在进站。" },
      { title: "Future", titleZh: "未来" },
      { en: "I will go shopping today.", zh: "我今天打算去逛街。" },
      { en: "I will write a paper this afternoon.", zh: "我今天下午会写作文。" },
      { en: "I will cook soon.", zh: "我马上就要做饭了。" }
    ]
  },

  {
    id: "julies-day",
    title: "Story: Julie's Day",
    titleZh: "短故事：Julie 的一天",
    pic: "📖",
    from: "Class 8",
    group: "Stories and sounds",
    words: [
      { en: "Breakfast", zh: "早餐", pic: "🥣" },
      { en: "Fruit", zh: "水果", pic: "🍊" },
      { en: "Cashier", zh: "收银员", pic: "🧑‍💼" },
      { en: "Wallet", zh: "钱包", pic: "👛" },
      { en: "Paid", zh: "付了钱", pic: "💵" },
      { en: "Nap", zh: "小睡，午睡", pic: "😴" },
      { en: "Hungry", zh: "饿", pic: "🍜" },
      { en: "Wash the dishes", zh: "洗碗", pic: "🧽" }
    ],
    story: [
      { en: "Once upon a time, there was a girl named Julie.", zh: "从前，有一个女孩叫 Julie。" },
      { en: "She was sad when she woke up.", zh: "她醒来的时候很难过。" },
      { en: "So, she drank tea for breakfast.", zh: "所以，她早餐喝了茶。" },
      { en: "Then, she became happier.", zh: "然后，她变得开心了一些。" },
      { en: "Next, she went shopping for fruit.", zh: "接着，她去买水果。" },
      { en: "She bought apples, bananas, and oranges.", zh: "她买了苹果、香蕉和橙子。" },
      { en: "The cashier said, \"That is five dollars and ninety-nine cents.\"", zh: "收银员说：“一共五美元九十九美分。”" },
      { en: "Julie took out her wallet and paid.", zh: "Julie 拿出钱包付了钱。" },
      { en: "After that, she went home and took a nap.", zh: "之后，她回家睡了个午觉。" },
      { en: "She woke up again because she was hungry.", zh: "她又醒了，因为她饿了。" },
      { en: "She went to the kitchen and cooked.", zh: "她去厨房做了饭。" },
      { en: "After eating, she washed the dishes.", zh: "吃完饭，她洗了碗。" },
      { en: "Then she went to play ping pong.", zh: "然后她去打乒乓球。" },
      { en: "She almost lost, but she won in the end.", zh: "她差一点输了，但最后赢了。" },
      { en: "Finally, she went home and slept.", zh: "最后，她回家睡觉了。" }
    ]
  },

  {
    id: "letter-sounds",
    title: "Letter Sounds",
    titleZh: "字母发音",
    pic: "🔤",
    from: "Class 9",
    group: "Stories and sounds",
    words: [
      { title: "sh", titleZh: "发音练习" },
      { en: "Sheep", zh: "绵羊", pic: "🐑" },
      { en: "Show", zh: "展示；节目", pic: "🎭" },
      { title: "ch", titleZh: "发音练习" },
      { en: "Cheap", zh: "便宜", pic: "🏷️" },
      { en: "Chat", zh: "聊天", pic: "💬" },
      { title: "dr", titleZh: "发音练习" },
      { en: "Drive", zh: "开车", pic: "🚗" },
      { en: "Draw", zh: "画画", pic: "✏️" },
      { title: "ph (sounds like f)", titleZh: "发音像 f" },
      { en: "Photo", zh: "照片", pic: "📷" },
      { en: "Elephant", zh: "大象", pic: "🐘" },
      { title: "ee", titleZh: "发音练习" },
      { en: "Bee", zh: "蜜蜂", pic: "🐝" },
      { en: "Free", zh: "免费；自由", pic: "🆓" },
      { title: "oo (two different sounds)", titleZh: "两种不同的发音" },
      { en: "Book", zh: "书", pic: "📖" },
      { en: "Loop", zh: "圈，环", pic: "➰" },
      { title: "Listen for the small difference", titleZh: "听一听，哪里不一样" },
      { en: "Bat", zh: "蝙蝠；球棒", pic: "🦇" },
      { en: "Bet", zh: "打赌", pic: "🎲" },
      { en: "Beet", zh: "甜菜", pic: "🥬" },
      { en: "Bit", zh: "一点点", pic: "🤏" },
      { en: "Bot", zh: "机器人", pic: "🤖" },
      { en: "Boot", zh: "靴子", pic: "🥾" },
      { en: "But", zh: "但是", pic: "↪️" }
    ],
    sentences: [
      { en: "The sheep is in the show.", zh: "这只绵羊在表演节目里。" },
      { en: "This book is cheap.", zh: "这本书很便宜。" },
      { en: "I like to draw and chat.", zh: "我喜欢画画和聊天。" },
      { en: "This is a photo of an elephant.", zh: "这是一张大象的照片。" }
    ]
  },

  {
    id: "sports",
    title: "Sports",
    titleZh: "体育运动",
    pic: "🏀",
    from: "Class 16 & 17",
    group: "Hobbies and weather",
    words: [
      { en: "Basketball", zh: "篮球", pic: "🏀" },
      { en: "Volleyball", zh: "排球", pic: "🏐" },
      { en: "Football", zh: "橄榄球", pic: "🏈" },
      { en: "Baseball", zh: "棒球", pic: "⚾" },
      { en: "Softball", zh: "垒球", pic: "🥎" },
      { en: "Soccer", zh: "足球", pic: "⚽" },
      { en: "Field hockey", zh: "曲棍球", pic: "🏑" },
      { en: "Ice hockey", zh: "冰球", pic: "🏒" },
      { en: "Tennis", zh: "网球", pic: "🎾" },
      { en: "Ping pong", zh: "乒乓球", pic: "🏓" },
      { en: "Badminton", zh: "羽毛球", pic: "🏸" }
    ],
    sentences: [
      { en: "My daughter plays soccer.", zh: "我的女儿踢足球。" },
      { en: "My son plays basketball.", zh: "我的儿子打篮球。" },
      { en: "My cousin plays tennis.", zh: "我的表哥打网球。" },
      { en: "They play badminton.", zh: "他们打羽毛球。" },
      { en: "My grandson and my son play ping pong.", zh: "我的孙子和儿子打乒乓球。" }
    ]
  },

  {
    id: "two-conversations",
    title: "Listen: Two Conversations",
    titleZh: "听力：两段对话",
    pic: "👂",
    from: "Class 16",
    group: "Stories and sounds",
    storyName: ["Talk", "对话"],
    words: [
      { en: "Winter coat", zh: "冬天的大衣", pic: "🧥" },
      { en: "Later", zh: "等一会儿", pic: "🕒" },
      { en: "Ice hockey", zh: "冰球", pic: "🏒" },
      { en: "Together", zh: "一起", pic: "🧑‍🤝‍🧑" },
      { en: "Won", zh: "赢了", pic: "🏆" },
      { en: "Temperature", zh: "温度", pic: "🌡️" }
    ],
    story: [
      { title: "1. Grandma's coat", titleZh: "奶奶的大衣" },
      { en: "Hey Grandma, can I wear your winter coat later?", zh: "奶奶，我等一会儿可以穿你的大衣吗？" },
      { en: "Of course you can. Are you going somewhere?", zh: "当然可以。你要去哪里吗？" },
      { en: "I'm going to play ice hockey at the park with my brother Jack.", zh: "我要和哥哥 Jack 去公园打冰球。" },
      { en: "But it's really cold outside.", zh: "可是外面真的很冷。" },
      { en: "Oh, you're right. There is a lot of snow falling.", zh: "哦，你说得对。外面下着大雪呢。" },
      { title: "2. Playing tennis", titleZh: "打网球" },
      { en: "Hey sis, who is that?", zh: "姐姐，那是谁？" },
      { en: "That's our uncle Jack. We just played tennis together.", zh: "那是我们的叔叔 Jack。我们刚刚一起打了网球。" },
      { en: "That sounds fun. Did you win?", zh: "听起来很好玩。你赢了吗？" },
      { en: "Yes, I won! He wore a lot even though it was so hot.", zh: "是的，我赢了！天气那么热，他还穿了很多。" },
      { en: "If there was some wind, he could have won.", zh: "如果有点风，他可能就赢了。" },
      { en: "That's not true. I would still win.", zh: "才不是呢。我还是会赢的。" }
    ]
  },

  {
    id: "sports-in-any-weather",
    title: "Read: Sports in Any Weather",
    titleZh: "阅读：什么天气都能运动",
    pic: "🪁",
    from: "Class 16",
    group: "Stories and sounds",
    storyName: ["Reading", "阅读"],
    words: [
      { en: "Stay active", zh: "保持活动", pic: "🚶" },
      { en: "Picnic", zh: "野餐", pic: "🧺" },
      { en: "Sunscreen", zh: "防晒霜", pic: "🧴" },
      { en: "Raincoat", zh: "雨衣", pic: "🌧️" },
      { en: "Snowman", zh: "雪人", pic: "⛄" },
      { en: "Kite", zh: "风筝", pic: "🪁" },
      { en: "Indoor", zh: "室内的", pic: "🏠" },
      { en: "Outdoor", zh: "户外的", pic: "🌳" }
    ],
    story: [
      { en: "Hello friends. Today, let's talk about sports and weather.", zh: "朋友们好。今天我们来聊聊运动和天气。" },
      { en: "On sunny days, we can walk, play tennis, or have a picnic in the park.", zh: "晴天的时候，我们可以散步、打网球，或者在公园野餐。" },
      { en: "Remember to wear sunscreen and a hat, and drink plenty of water.", zh: "记得涂防晒霜、戴帽子、多喝水。" },
      { en: "On rainy days, we can try indoor sports like table tennis, bowling, or dancing.", zh: "下雨天，我们可以试试室内运动，比如乒乓球、保龄球或者跳舞。" },
      { en: "If you go outside, wear a raincoat and waterproof shoes.", zh: "如果要出门，请穿雨衣和防水的鞋子。" },
      { en: "On snowy days, we can build a snowman with our grandchildren.", zh: "下雪天，我们可以和孙子孙女一起堆雪人。" },
      { en: "Dress warmly, and wear gloves and a hat.", zh: "穿暖和一点，戴上手套和帽子。" },
      { en: "Windy days are perfect for flying kites.", zh: "刮风天最适合放风筝。" },
      { en: "Choose an open space, away from trees and buildings.", zh: "选一个开阔的地方，离树和房子远一点。" },
      { en: "No matter the weather, we can stay active and have fun together.", zh: "不管什么天气，我们都可以一起运动、开开心心。" }
    ]
  },

  {
    id: "my-house",
    title: "My House",
    titleZh: "我的家",
    pic: "🏠",
    from: "Class 23",
    group: "Home and family",
    words: [
      { en: "Living room", zh: "客厅", pic: "🛋️" },
      { en: "Kitchen", zh: "厨房", pic: "🍳" },
      { en: "Dining room", zh: "饭厅", pic: "🍽️" },
      { en: "Family room", zh: "家庭娱乐室", pic: "📺" },
      { en: "Bathroom", zh: "厕所", pic: "🚿" },
      { en: "Bedroom", zh: "卧室", pic: "🛏️" },
      { en: "Guest room", zh: "客房", pic: "🧳" },
      { en: "Basement", zh: "地下室", pic: "🪜" },
      { en: "Garage", zh: "车库", pic: "🚗" },
      { en: "Study", zh: "书房", pic: "📚" },
      { en: "Storage room", zh: "杂货间", pic: "📦" }
    ],
    sentences: [
      { en: "Where is the bathroom?", zh: "厕所在哪里？" },
      { en: "Do you have a basement?", zh: "你家有地下室吗？" },
      { en: "My dad is in the study.", zh: "我爸爸在书房里。" },
      { en: "The cups are in the kitchen.", zh: "杯子在厨房里。" },
      { en: "The plates are in the kitchen.", zh: "盘子在厨房里。" },
      { en: "Where is the TV?", zh: "电视在哪里？", say: "Where is the T V?" },
      { en: "Where is my phone?", zh: "我的手机在哪里？" },
      { en: "Your phone is in the study.", zh: "你的手机在书房里。" }
    ]
  },

  {
    id: "things-at-home",
    title: "Things at Home",
    titleZh: "家里的东西",
    pic: "🛋️",
    from: "Class 18 & 19",
    group: "Home and family",
    words: [
      { en: "Sofa", zh: "沙发", pic: "🛋️" },
      { en: "Desk", zh: "书桌", pic: "🪑" },
      { en: "Dresser", zh: "抽屉柜", pic: "🗄️" },
      { en: "Toothbrush", zh: "牙刷", pic: "🪥" },
      { en: "Water bottle", zh: "水瓶", pic: "🍶" },
      { en: "Toys", zh: "玩具", pic: "🧸" },
      { en: "Books", zh: "书", pic: "📚" },
      { en: "Bicycle", zh: "自行车", pic: "🚲" },
      { en: "Shovel", zh: "铲子", pic: "⛏️" }
    ],
    sentences: [
      { en: "Where are the books?", zh: "书在哪里？" },
      { en: "The books are in the study.", zh: "书在书房里。" },
      { en: "The toys are in the family room.", zh: "玩具在家庭娱乐室里。" },
      { en: "The shovel is in the garage.", zh: "铲子在车库里。" },
      { en: "My sister's bicycle is in the basement.", zh: "我姐姐的自行车在地下室里。" },
      { en: "Who is in the kitchen?", zh: "谁在厨房里？" },
      { en: "My son is in the kitchen.", zh: "我儿子在厨房里。" },
      { en: "Can I visit your house?", zh: "我可以参观你的房子吗？" }
    ]
  },

  {
    id: "colors",
    title: "Colors",
    titleZh: "颜色",
    pic: "🎨",
    from: "Class 20",
    group: "Home and family",
    words: [
      { en: "Red", zh: "红色", pic: "🔴" },
      { en: "Orange", zh: "橙色", pic: "🟠" },
      { en: "Yellow", zh: "黄色", pic: "🟡" },
      { en: "Green", zh: "绿色", pic: "🟢" },
      { en: "Blue", zh: "蓝色", pic: "🔵" },
      { en: "Purple", zh: "紫色", pic: "🟣" },
      { en: "Pink", zh: "粉色", pic: "🌸" },
      { en: "Black", zh: "黑色", pic: "⚫" },
      { en: "White", zh: "白色", pic: "⚪" },
      { en: "Grey", zh: "灰色", pic: "🐘" }
    ],
    sentences: [
      { en: "What is your favorite color?", zh: "你最喜欢什么颜色？" },
      { en: "My favorite color is yellow.", zh: "我最喜欢黄色。" },
      { en: "My sweater is blue.", zh: "我的毛衣是蓝色的。" },
      { en: "I like your red scarf.", zh: "我喜欢你的红围巾。" }
    ]
  },

  {
    id: "clothes",
    title: "Clothes",
    titleZh: "衣服",
    pic: "🧣",
    from: "Class 21 & 23",
    group: "Home and family",
    words: [
      { title: "Basic clothing", titleZh: "基本衣物" },
      { en: "Shirt", zh: "衬衫", pic: "👔" },
      { en: "Pants", zh: "裤子", pic: "👖" },
      { en: "Socks", zh: "袜子", pic: "🧦" },
      { en: "Sweater", zh: "毛衣", pic: "🧶" },
      { en: "Shorts", zh: "短裤", pic: "🩳" },
      { en: "Hoodie", zh: "连帽衫", pic: "🧥" },
      { title: "Accessories", titleZh: "饰品" },
      { en: "Hat", zh: "帽子", pic: "👒" },
      { en: "Shoes", zh: "鞋子", pic: "👞" },
      { en: "Gloves", zh: "手套", pic: "🧤" },
      { en: "Belt", zh: "皮带", pic: "➖" },
      { en: "Scarf", zh: "围巾", pic: "🧣" },
      { en: "Tie", zh: "领带", pic: "👔" }
    ],
    sentences: [
      { en: "Wear a sweater.", zh: "穿一件毛衣。" },
      { en: "Put your socks on.", zh: "把袜子穿上。" },
      { en: "It is cold outside. Wear your gloves.", zh: "外面冷，戴上手套。" },
      { en: "It is cold outside. Put on a scarf.", zh: "外面冷，围上围巾。" },
      { en: "It is hot outside. Wear shorts.", zh: "外面热，穿短裤。" },
      { en: "Nice hat!", zh: "帽子真好看！" },
      { en: "Where did you get your belt from?", zh: "你的皮带是在哪里买的？" },
      { en: "It is my brother's belt.", zh: "这是我兄弟的皮带。" },
      { en: "My dad gave it to me.", zh: "我爸爸给我的。" },
      { en: "I got it from Macy's.", zh: "我在梅西百货买的。" }
    ]
  },

  {
    id: "feelings",
    title: "Feelings",
    titleZh: "情绪",
    pic: "💙",
    from: "Class 21 & 23",
    group: "Talking with people",
    words: [
      { title: "How do you feel?", titleZh: "你感觉怎么样？" },
      { en: "Happy", zh: "高兴", pic: "😄" },
      { en: "Sad", zh: "伤心", pic: "😢" },
      { en: "Scared", zh: "害怕", pic: "😨" },
      { en: "Angry", zh: "生气", pic: "😠" },
      { en: "Embarrassed", zh: "尴尬，不好意思", pic: "😳" },
      { en: "Bored", zh: "无聊", pic: "🥱" },
      { en: "Surprised", zh: "惊讶", pic: "😲" },
      { title: "The names of feelings (nouns)", titleZh: "名词" },
      { en: "Happiness", zh: "快乐", pic: "😄", quiz: false },
      { en: "Sadness", zh: "悲伤", pic: "😢", quiz: false },
      { en: "Fear", zh: "恐惧", pic: "😨", quiz: false },
      { en: "Anger", zh: "怒气", pic: "😠", quiz: false },
      { en: "Embarrassment", zh: "尴尬", pic: "😳", quiz: false },
      { en: "Boredom", zh: "无聊（名词）", pic: "🥱", quiz: false },
      { en: "Surprise", zh: "惊喜", pic: "😲", quiz: false }
    ],
    sentences: [
      { en: "He is happy because it is sunny.", zh: "他很高兴，因为天气晴朗。" },
      { en: "My older brother is sad because it is raining.", zh: "我哥哥很伤心，因为在下雨。" },
      { en: "She was bored at the hospital.", zh: "她在医院里觉得很无聊。" },
      { en: "They were surprised at the party.", zh: "他们在聚会上很惊讶。" },
      { en: "My sister was sad in her bedroom.", zh: "我姐姐在她的卧室里很伤心。" },
      { en: "They are angry.", zh: "他们很生气。" },
      { en: "I am embarrassed.", zh: "我很尴尬。" },
      { en: "My son is happy.", zh: "我儿子很高兴。" }
    ]
  },

  {
    id: "emily-and-the-dog",
    title: "Story: Emily and the Dog",
    titleZh: "短故事：Emily 和小狗",
    pic: "🐕",
    from: "Class 21",
    group: "Stories and sounds",
    words: [
      { en: "Town", zh: "小镇", pic: "🏘️" },
      { en: "Dog", zh: "狗", pic: "🐕" },
      { en: "Tail", zh: "尾巴", pic: "🐾" },
      { en: "Hurt", zh: "受伤", pic: "🩹" },
      { en: "Alone", zh: "独自，孤单", pic: "🍂" },
      { en: "Shy", zh: "害羞", pic: "😊" },
      { en: "Proud", zh: "骄傲，自豪", pic: "🏅" },
      { en: "Brave", zh: "勇敢", pic: "💪" }
    ],
    story: [
      { en: "Once upon a time, in a small town, there was a girl named Emily.", zh: "从前，在一个小镇上，有一个女孩叫 Emily。" },
      { en: "When she was walking, she saw a dog that looked sad and hurt.", zh: "她走路的时候，看见一只狗，看起来很伤心，还受了伤。" },
      { en: "Emily felt scared, but she went to help.", zh: "Emily 有点害怕，但她还是过去帮忙。" },
      { en: "She was surprised when the dog wagged its tail.", zh: "小狗摇了摇尾巴，她很惊讶。" },
      { en: "Emily felt angry that someone left the dog alone.", zh: "有人把小狗独自丢下，Emily 很生气。" },
      { en: "She took the dog home.", zh: "她把小狗带回了家。" },
      { en: "She felt both happy and shy when she told her parents.", zh: "她告诉父母的时候，又高兴又害羞。" },
      { en: "They were proud of her.", zh: "他们为她感到骄傲。" },
      { en: "As days passed, Emily's boredom turned into joy.", zh: "日子一天天过去，Emily 的无聊变成了快乐。" },
      { en: "She learned that it is good to help others and to be brave.", zh: "她明白了，帮助别人和勇敢都是很好的事。" }
    ]
  },

  {
    id: "staying-healthy",
    title: "Staying Healthy",
    titleZh: "保持健康",
    pic: "😷",
    from: "Class 23",
    group: "Home and family",
    words: [
      { en: "Covid", zh: "新冠病毒", pic: "🦠", say: "Coh-vid" },
      { en: "Mask", zh: "口罩", pic: "😷" },
      { en: "Vaccine", zh: "疫苗", pic: "💉" },
      { en: "Hospital", zh: "医院", pic: "🏥" },
      { en: "Hand sanitizer", zh: "免洗洗手液", pic: "🧴" },
      { en: "Quarantine", zh: "隔离", pic: "🏠" },
      { en: "Social distancing", zh: "保持社交距离", pic: "↔️" },
      { en: "Six feet", zh: "六英尺（大约两米）", pic: "📏" },
      { en: "Infect", zh: "感染", pic: "🤒" },
      { en: "Disinfect", zh: "消毒", pic: "🧽" },
      { en: "Work from home", zh: "在家工作", pic: "💻" }
    ],
    sentences: [
      { en: "Please wash your hands.", zh: "请洗手。" },
      { en: "Please put on your mask.", zh: "请戴上口罩。" },
      { en: "Masks required.", zh: "必须戴口罩。" },
      { en: "Use hand sanitizer.", zh: "请使用免洗洗手液。" },
      { en: "Stay home, stay safe.", zh: "待在家里，保持安全。" },
      { en: "Get the vaccine.", zh: "去打疫苗。" },
      { en: "Protect your family.", zh: "保护你的家人。" }
    ]
  },

  {
    id: "at-the-airport",
    title: "At the Airport",
    titleZh: "在机场",
    pic: "✈️",
    from: "Class 19",
    group: "Going out",
    words: [
      { en: "Airplane", zh: "飞机", pic: "✈️" },
      { en: "Passport", zh: "护照", pic: "🛂" },
      { en: "Visa", zh: "签证", pic: "📄" },
      { en: "Boarding pass", zh: "登机牌", pic: "🎫" },
      { en: "Check-in", zh: "值机，办理登机", pic: "🧳" },
      { en: "Security check", zh: "安检", pic: "🔍" },
      { en: "Terminal", zh: "航站楼", pic: "🏢" },
      { en: "Gate", zh: "登机口", pic: "🚪" },
      { en: "Departures", zh: "出发", pic: "🛫" },
      { en: "Arrivals", zh: "到达", pic: "🛬" },
      { en: "Baggage claim", zh: "行李提取区", pic: "🛄" },
      { en: "Lost and found", zh: "失物招领处", pic: "🧤" },
      { en: "Customs", zh: "海关", pic: "🛃" },
      { en: "Immigration", zh: "入境检查", pic: "🛂" },
      { en: "Delayed", zh: "延误，推迟", pic: "🕒" }
    ],
    sentences: [
      { title: "Ask", titleZh: "问一问" },
      { en: "Where is the check-in?", zh: "在哪里值机？" },
      { en: "Where is gate five?", zh: "五号登机口在哪里？" },
      { en: "Is this the line for security?", zh: "这是安检的队伍吗？" },
      { en: "Is there free Wi-Fi?", zh: "有免费的无线网吗？", say: "Is there free why-fy?" },
      { en: "When will boarding begin?", zh: "什么时候开始登机？" },
      { en: "Can you repeat that?", zh: "你可以重复一遍吗？" },
      { title: "Announcements", titleZh: "广播" },
      { en: "The plane will be boarding in ten minutes.", zh: "飞机将在十分钟后开始登机。" },
      { en: "Your flight has been delayed.", zh: "您的航班延误了。" },
      { en: "The departure gate has been changed.", zh: "登机口已经更改。" },
      { en: "Please step forward.", zh: "请往前走一步。" },
      { en: "Raise your arms.", zh: "请举起双手。" }
    ]
  },

  {
    id: "places-to-visit",
    title: "Places to Visit",
    titleZh: "旅游景点",
    pic: "🗽",
    from: "Class 25",
    group: "Going out",
    words: [
      { title: "Famous places", titleZh: "有名的地方" },
      { en: "Grand Canyon", zh: "大峡谷", pic: "🏜️" },
      { en: "New York City", zh: "纽约市", pic: "🗽" },
      { en: "Yellowstone National Park", zh: "黄石国家公园", pic: "🌋" },
      { en: "The White House", zh: "白宫", pic: "🏛️" },
      { en: "Yosemite National Park", zh: "优胜美地国家公园", pic: "🏞️" },
      { en: "Disney World", zh: "迪士尼世界", pic: "🏰" },
      { en: "Niagara Falls", zh: "尼亚加拉瀑布", pic: "🌊" },
      { title: "How is it?", titleZh: "怎么样？" },
      { en: "Beautiful", zh: "漂亮", pic: "😍" },
      { en: "Shocking", zh: "惊人", pic: "😮" },
      { en: "Boring", zh: "无聊", pic: "🥱" },
      { en: "Lively", zh: "热闹，有活力", pic: "🎉" },
      { en: "Crowded", zh: "拥挤（人很多）", pic: "👥" },
      { en: "Empty", zh: "空（人很少）", pic: "🍃" },
      { en: "Overrated", zh: "没有说的那么好", pic: "👎" },
      { en: "Underrated", zh: "比大家说的更好", pic: "👍" }
    ],
    sentences: [
      { en: "The Grand Canyon is beautiful.", zh: "大峡谷很漂亮。" },
      { en: "The Grand Canyon is beautiful but crowded.", zh: "大峡谷很漂亮，但是人很多。" },
      { en: "The White House is very lively.", zh: "白宫很热闹。" },
      { en: "Disney World is too crowded.", zh: "迪士尼世界太挤了。" }
    ]
  },

  {
    id: "fruits-and-vegetables",
    title: "Fruits and Vegetables",
    titleZh: "水果和蔬菜",
    pic: "🥦",
    from: "Class 25 & 28",
    group: "Food",
    words: [
      { title: "Fruits", titleZh: "水果" },
      { en: "Watermelon", zh: "西瓜", pic: "🍉" },
      { en: "Pineapple", zh: "菠萝", pic: "🍍" },
      { en: "Strawberry", zh: "草莓", pic: "🍓" },
      { en: "Blueberry", zh: "蓝莓", pic: "🫐" },
      { en: "Blackberry", zh: "黑莓", pic: "🍇" },
      { en: "Peach", zh: "桃子", pic: "🍑" },
      { title: "Vegetables", titleZh: "蔬菜" },
      { en: "Cabbage", zh: "卷心菜，白菜", pic: "🥬" },
      { en: "Lettuce", zh: "生菜", pic: "🥗" },
      { en: "Carrot", zh: "胡萝卜", pic: "🥕" },
      { en: "Tomato", zh: "西红柿", pic: "🍅" },
      { en: "Potato", zh: "土豆", pic: "🥔" },
      { en: "Broccoli", zh: "西兰花", pic: "🥦" },
      { en: "Spinach", zh: "菠菜", pic: "🌿" },
      { en: "Garlic", zh: "大蒜", pic: "🧄" },
      { en: "Mushroom", zh: "蘑菇", pic: "🍄" },
      { title: "In the kitchen (verbs)", titleZh: "动词" },
      { en: "Peel", zh: "剥，削皮", pic: "🍌" },
      { en: "Wash", zh: "洗", pic: "🚰" },
      { en: "Cut", zh: "切", pic: "🔪" },
      { en: "Prepare", zh: "准备", pic: "🧑‍🍳" },
      { en: "Serve", zh: "端上，招待", pic: "🍽️" }
    ],
    sentences: [
      { en: "I peeled the garlic yesterday.", zh: "我昨天剥了大蒜。" },
      { en: "I am washing the lettuce.", zh: "我正在洗生菜。" },
      { en: "I will cut the pineapple later.", zh: "我等一会儿切菠萝。" },
      { en: "Yesterday, my grandma prepared carrots.", zh: "昨天我的奶奶准备了胡萝卜。" },
      { en: "My cousin is cooking broccoli.", zh: "我的表弟正在做西兰花。" },
      { en: "Please serve the guests some fruit.", zh: "请给客人端一些水果。" }
    ]
  },

  {
    id: "cooking",
    title: "Cooking",
    titleZh: "做饭",
    pic: "🍳",
    from: "Class 28 & 29",
    group: "Food",
    words: [
      { en: "Frying", zh: "煎，炸", pic: "🍳" },
      { en: "Stir-frying", zh: "炒", pic: "🥘" },
      { en: "Baking", zh: "烤（甜点、面包）", pic: "🧁" },
      { en: "Roasting", zh: "烤（肉、蔬菜）", pic: "🍗" },
      { en: "Steaming", zh: "蒸", pic: "♨️" },
      { en: "Boiling", zh: "煮", pic: "🫕" },
      { en: "Stewing", zh: "炖", pic: "🍲" },
      { en: "Simmering", zh: "煨，小火慢煮", pic: "🔥" }
    ],
    sentences: [
      { en: "I will bake soon.", zh: "我一会儿会烤甜点。" },
      { en: "I am steaming buns.", zh: "我在蒸包子。" },
      { en: "I made stir-fried noodles.", zh: "我做了炒面。" },
      { en: "She is stewing soup.", zh: "她在炖汤。" },
      { en: "I am boiling broccoli.", zh: "我在煮西兰花。" },
      { en: "I fried tomatoes yesterday.", zh: "我昨天煎了西红柿。" },
      { en: "My grandpa is baking a cake.", zh: "我爷爷在烤蛋糕。" },
      { en: "I will steam pears tomorrow.", zh: "我明天会蒸梨。" }
    ]
  },

  {
    id: "at-the-table",
    title: "At the Table",
    titleZh: "餐具",
    pic: "🥢",
    from: "Class 28 & 29",
    group: "Food",
    words: [
      { en: "Knife", zh: "刀", pic: "🔪" },
      { en: "Fork", zh: "叉子", pic: "🍴" },
      { en: "Spoon", zh: "勺子", pic: "🥄" },
      { en: "Chopsticks", zh: "筷子", pic: "🥢" },
      { en: "Plate", zh: "盘子", pic: "🍽️" },
      { en: "Bowl", zh: "碗", pic: "🥣" },
      { en: "Cup", zh: "杯子", pic: "☕" },
      { en: "Straw", zh: "吸管", pic: "🥤" }
    ],
    sentences: [
      { en: "Do you want a straw for your drink?", zh: "你的饮料需要吸管吗？" },
      { en: "Does your grandson need a fork?", zh: "你的孙子需要叉子吗？" },
      { en: "Put the noodles on a plate.", zh: "把面条放到盘子里。" },
      { en: "Serve the steamed vegetables in a bowl.", zh: "用碗来盛蒸菜。" },
      { en: "Use chopsticks to eat the fried egg.", zh: "用筷子吃煎蛋。" },
      { en: "My mom cuts vegetables with a knife.", zh: "我妈妈用刀切菜。" },
      { en: "Yesterday, I used a fork to eat roasted chicken.", zh: "我昨天用叉子吃了烤鸡。" }
    ]
  },

  {
    id: "at-the-restaurant",
    title: "At the Restaurant",
    titleZh: "在餐馆",
    pic: "🍽️",
    from: "Year Review (23-24)",
    group: "Food",
    words: [
      { en: "Order", zh: "点菜", pic: "📝" },
      { en: "Water", zh: "水", pic: "💧" },
      { en: "Ice", zh: "冰块", pic: "🧊" },
      { en: "The check", zh: "账单", pic: "🧾" },
      { en: "Receipt", zh: "收据", pic: "📃" },
      { en: "Cash", zh: "现金", pic: "💵" },
      { en: "Card", zh: "银行卡", pic: "💳" }
    ],
    sentences: [
      { title: "You may hear", titleZh: "你会听到" },
      { en: "How many people?", zh: "几位？" },
      { en: "Do you want anything to drink?", zh: "你想喝点什么吗？" },
      { en: "Do you want ice?", zh: "要加冰吗？" },
      { en: "Are you ready to order?", zh: "准备好点菜了吗？" },
      { en: "Will that be all?", zh: "就这些吗？" },
      { title: "You can say", titleZh: "你可以说" },
      { en: "Four people.", zh: "四位。" },
      { en: "Can I get the noodles?", zh: "我可以要一份面条吗？" },
      { en: "How much is the fish?", zh: "鱼多少钱？" },
      { en: "Can I get the check?", zh: "可以给我账单吗？" },
      { en: "Can I get a receipt?", zh: "可以给我收据吗？" }
    ]
  },

  {
    id: "spelling-rules",
    title: "Spelling and Sounds",
    titleZh: "拼写和发音",
    pic: "🔡",
    from: "Spelling and Pronunciation (24-25)",
    group: "Stories and sounds",
    words: [
      { title: "Hard c and g (before a, o, u)", titleZh: "在 a, o, u 前面" },
      { en: "Cat", zh: "猫", pic: "🐱" },
      { en: "Cup", zh: "杯子", pic: "☕" },
      { en: "Good", zh: "好", pic: "👍" },
      { title: "Soft c and g (before e, i)", titleZh: "在 e, i 前面" },
      { en: "City", zh: "城市", pic: "🏙️" },
      { en: "Rice", zh: "米饭", pic: "🍚" },
      { en: "Giraffe", zh: "长颈鹿", pic: "🦒" },
      { title: "Silent letters: b, k, w", titleZh: "不发音的字母" },
      { en: "Lamb", zh: "羊羔", pic: "🐑" },
      { en: "Knee", zh: "膝盖", pic: "🦵" },
      { en: "Write", zh: "写", pic: "✍️" },
      { title: "y at the end of a short word says “I”", titleZh: "短词最后的 y" },
      { en: "Fly", zh: "飞", pic: "🐦" },
      { en: "Sky", zh: "天空", pic: "🌤️" },
      { title: "y at the end of a longer word says “ee”", titleZh: "长词最后的 y" },
      { en: "Happy", zh: "高兴", pic: "😄" },
      { en: "Family", zh: "家庭", pic: "👨‍👩‍👧‍👦" },
      { title: "Magic e: the last e is silent", titleZh: "最后的 e 不发音" },
      { en: "Cake", zh: "蛋糕", pic: "🍰" },
      { en: "Bike", zh: "自行车", pic: "🚲" },
      { en: "Home", zh: "家", pic: "🏠" }
    ],
    sentences: [
      { en: "The cat is on my knee.", zh: "猫在我的膝盖上。" },
      { en: "My family is happy.", zh: "我的家人很高兴。" },
      { en: "I like rice and cake.", zh: "我喜欢米饭和蛋糕。" },
      { en: "The bird can fly in the sky.", zh: "小鸟能在天空中飞。" }
    ]
  }
];
