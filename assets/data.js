/* ============================================================
 * data.js — 沪教版初中英语听说练习内容库
 * 说明：话题对标上海牛津（沪教版）初中英语常见单元主题。
 * 具体单元编号、课文例句以纸质教材为准；本库词汇与句型为
 * 同等级别练习素材，可在本文件中自行增删。
 * ============================================================ */

const ELS_DATA = [
  {
    id: "school",
    grade: "七年级",
    theme: "校园生活",
    enTheme: "School Life",
    words: [
      { en: "classroom", zh: "教室" },
      { en: "homework", zh: "家庭作业" },
      { en: "textbook", zh: "课本" },
      { en: "playground", zh: "操场" },
      { en: "library", zh: "图书馆" },
      { en: "teacher", zh: "老师" },
      { en: "student", zh: "学生" },
      { en: "lesson", zh: "课程" }
    ],
    sentences: [
      { en: "We have an English lesson in the morning.", zh: "我们上午有一节英语课。" },
      { en: "Please open your textbooks and turn to page ten.", zh: "请打开课本，翻到第十页。" },
      { en: "The library is next to the playground.", zh: "图书馆在操场旁边。" },
      { en: "I usually finish my homework before dinner.", zh: "我通常在晚饭前完成作业。" }
    ],
    dialogue: {
      lines: [
        { speaker: "A", en: "Where are you going, Li Ming?", zh: "李明，你要去哪里？" },
        { speaker: "B", en: "I'm going to the library to borrow a book.", zh: "我要去图书馆借一本书。" }
      ],
      question: "Where is Li Ming going?",
      zhQuestion: "李明要去哪里？",
      options: ["To the classroom.", "To the library.", "To the playground.", "To the shop."],
      answer: 1
    }
  },
  {
    id: "family",
    grade: "七年级",
    theme: "家庭与朋友",
    enTheme: "Family and Friends",
    words: [
      { en: "parent", zh: "父亲或母亲" },
      { en: "cousin", zh: "表/堂兄弟姐妹" },
      { en: "friendly", zh: "友好的" },
      { en: "kind", zh: "善良的" },
      { en: "together", zh: "一起" },
      { en: "relative", zh: "亲戚" },
      { en: "neighbour", zh: "邻居" },
      { en: "support", zh: "支持" }
    ],
    sentences: [
      { en: "My parents are very kind to me.", zh: "我的父母对我很好。" },
      { en: "We often have dinner together on weekends.", zh: "我们周末经常一起吃晚饭。" },
      { en: "My best friend is friendly and helpful.", zh: "我最好的朋友既友好又乐于助人。" },
      { en: "I get on well with my cousin.", zh: "我和我的堂兄相处得很好。" }
    ],
    dialogue: {
      lines: [
        { speaker: "A", en: "Who is the girl over there?", zh: "那边那个女孩是谁？" },
        { speaker: "B", en: "She is my cousin, and she is very friendly.", zh: "她是我的表姐，她非常友好。" }
      ],
      question: "Who is the girl?",
      zhQuestion: "那个女孩是谁？",
      options: ["The boy's sister.", "The boy's cousin.", "The boy's teacher.", "The boy's neighbour."],
      answer: 1
    }
  },
  {
    id: "routine",
    grade: "七年级",
    theme: "日常作息",
    enTheme: "Daily Routine",
    words: [
      { en: "alarm clock", zh: "闹钟" },
      { en: "brush", zh: "刷" },
      { en: "breakfast", zh: "早餐" },
      { en: "schedule", zh: "日程安排" },
      { en: "early", zh: "早的" },
      { en: "usually", zh: "通常" },
      { en: "tidy", zh: "整理" },
      { en: "sleepy", zh: "困倦的" }
    ],
    sentences: [
      { en: "I get up at six thirty every morning.", zh: "我每天早上六点半起床。" },
      { en: "After breakfast, I brush my teeth and go to school.", zh: "早饭后，我刷牙然后去上学。" },
      { en: "She usually goes to bed before ten o'clock.", zh: "她通常十点前睡觉。" },
      { en: "Please tidy your room before you go out.", zh: "出门前请整理好你的房间。" }
    ],
    dialogue: {
      lines: [
        { speaker: "A", en: "What time do you usually get up?", zh: "你通常几点起床？" },
        { speaker: "B", en: "At half past six, and then I have breakfast at seven.", zh: "六点半，然后我七点吃早饭。" }
      ],
      question: "What time does the girl have breakfast?",
      zhQuestion: "女孩几点吃早饭？",
      options: ["At six thirty.", "At seven.", "At ten.", "At half past seven."],
      answer: 1
    }
  },
  {
    id: "food",
    grade: "七年级",
    theme: "食物与健康",
    enTheme: "Food and Health",
    words: [
      { en: "vegetable", zh: "蔬菜" },
      { en: "fruit", zh: "水果" },
      { en: "healthy", zh: "健康的" },
      { en: "delicious", zh: "美味的" },
      { en: "hungry", zh: "饥饿的" },
      { en: "thirsty", zh: "口渴的" },
      { en: "diet", zh: "饮食" },
      { en: "fresh", zh: "新鲜的" }
    ],
    sentences: [
      { en: "Eating more vegetables keeps us healthy.", zh: "多吃蔬菜让我们保持健康。" },
      { en: "The fish tastes delicious and fresh.", zh: "这条鱼尝起来美味又新鲜。" },
      { en: "I am thirsty. Could I have a glass of water?", zh: "我渴了，可以给我一杯水吗？" },
      { en: "A balanced diet is good for our body.", zh: "均衡的饮食对我们的身体有益。" }
    ],
    dialogue: {
      lines: [
        { speaker: "A", en: "Would you like some fruit?", zh: "你想吃点水果吗？" },
        { speaker: "B", en: "Yes, an apple please. I want something healthy.", zh: "好的，请给我一个苹果，我想吃点健康的东西。" }
      ],
      question: "What does the boy want?",
      zhQuestion: "男孩想要什么？",
      options: ["A banana.", "An apple.", "Some bread.", "A glass of milk."],
      answer: 1
    }
  },
  {
    id: "weather",
    grade: "七年级",
    theme: "天气与季节",
    enTheme: "Weather and Seasons",
    words: [
      { en: "weather", zh: "天气" },
      { en: "sunny", zh: "晴朗的" },
      { en: "rainy", zh: "下雨的" },
      { en: "cloudy", zh: "多云的" },
      { en: "temperature", zh: "温度" },
      { en: "season", zh: "季节" },
      { en: "windy", zh: "有风的" },
      { en: "warm", zh: "温暖的" }
    ],
    sentences: [
      { en: "It is sunny and warm today.", zh: "今天天气晴朗而温暖。" },
      { en: "Take an umbrella in case it rains.", zh: "带上雨伞，以防下雨。" },
      { en: "Spring is my favourite season.", zh: "春天是我最喜欢的季节。" },
      { en: "The temperature will drop tonight.", zh: "今晚气温会下降。" }
    ],
    dialogue: {
      lines: [
        { speaker: "A", en: "What a rainy day!", zh: "多大的雨天啊！" },
        { speaker: "B", en: "Yes, and the wind is strong too.", zh: "是啊，风也很大。" }
      ],
      question: "How is the weather?",
      zhQuestion: "天气怎么样？",
      options: ["Sunny and warm.", "Rainy and windy.", "Cloudy and cold.", "Snowy and quiet."],
      answer: 1
    }
  },
  {
    id: "hobby",
    grade: "八年级",
    theme: "爱好与运动",
    enTheme: "Hobbies and Sports",
    words: [
      { en: "hobby", zh: "爱好" },
      { en: "football", zh: "足球" },
      { en: "basketball", zh: "篮球" },
      { en: "swim", zh: "游泳" },
      { en: "collect", zh: "收集" },
      { en: "painting", zh: "绘画" },
      { en: "practise", zh: "练习" },
      { en: "match", zh: "比赛" }
    ],
    sentences: [
      { en: "My hobby is playing basketball after school.", zh: "我的爱好是放学后打篮球。" },
      { en: "He practises swimming twice a week.", zh: "他每周练习游泳两次。" },
      { en: "There will be a football match this Friday.", zh: "这周五将有一场足球比赛。" },
      { en: "She likes collecting stamps in her free time.", zh: "她空闲时喜欢集邮。" }
    ],
    dialogue: {
      lines: [
        { speaker: "A", en: "Are you going to the match tonight?", zh: "你今晚要去看比赛吗？" },
        { speaker: "B", en: "No, I have a painting class.", zh: "不去，我有绘画课。" }
      ],
      question: "What does the girl do tonight?",
      zhQuestion: "女孩今晚做什么？",
      options: ["She watches a match.", "She has a painting class.", "She plays football.", "She collects stamps."],
      answer: 1
    }
  },
  {
    id: "travel",
    grade: "八年级",
    theme: "旅行与交通",
    enTheme: "Travel and Transport",
    words: [
      { en: "journey", zh: "旅程" },
      { en: "ticket", zh: "票" },
      { en: "station", zh: "车站" },
      { en: "luggage", zh: "行李" },
      { en: "subway", zh: "地铁" },
      { en: "flight", zh: "航班" },
      { en: "map", zh: "地图" },
      { en: "arrive", zh: "到达" }
    ],
    sentences: [
      { en: "We will arrive at the station at nine.", zh: "我们将在九点到达车站。" },
      { en: "The subway is the fastest way to get downtown.", zh: "地铁是去市中心最快的方式。" },
      { en: "Don't forget to keep your train ticket.", zh: "别忘了保存好你的火车票。" },
      { en: "It is a long journey, but we enjoy the view.", zh: "旅程很长，但我们欣赏沿途的风景。" }
    ],
    dialogue: {
      lines: [
        { speaker: "A", en: "How will you go to Shanghai?", zh: "你将怎么去上海？" },
        { speaker: "B", en: "By train. My flight was cancelled.", zh: "坐火车，我的航班被取消了。" }
      ],
      question: "How does the man go to Shanghai?",
      zhQuestion: "男士怎样去上海？",
      options: ["By plane.", "By train.", "By subway.", "By ship."],
      answer: 1
    }
  },
  {
    id: "shopping",
    grade: "八年级",
    theme: "购物",
    enTheme: "Shopping",
    words: [
      { en: "price", zh: "价格" },
      { en: "size", zh: "尺码" },
      { en: "discount", zh: "折扣" },
      { en: "customer", zh: "顾客" },
      { en: "shop assistant", zh: "店员" },
      { en: "pay", zh: "付款" },
      { en: "change", zh: "零钱" },
      { en: "bargain", zh: "讨价还价" }
    ],
    sentences: [
      { en: "How much does this T-shirt cost?", zh: "这件 T 恤多少钱？" },
      { en: "Can I try on this pair of shoes?", zh: "我可以试穿这双鞋吗？" },
      { en: "The shop assistant was very polite.", zh: "店员非常有礼貌。" },
      { en: "You can pay by mobile phone here.", zh: "你可以在这里用手机付款。" }
    ],
    dialogue: {
      lines: [
        { speaker: "A", en: "I'd like a medium size, please.", zh: "请给我拿一件中号的。" },
        { speaker: "B", en: "Here you are. It is on sale today.", zh: "给你，它今天在打折。" }
      ],
      question: "What size does the customer want?",
      zhQuestion: "顾客想要什么尺码？",
      options: ["Small.", "Medium.", "Large.", "Extra large."],
      answer: 1
    }
  },
  {
    id: "festival",
    grade: "八年级",
    theme: "节日与庆典",
    enTheme: "Festivals",
    words: [
      { en: "festival", zh: "节日" },
      { en: "celebrate", zh: "庆祝" },
      { en: "lantern", zh: "灯笼" },
      { en: "gift", zh: "礼物" },
      { en: "reunion", zh: "团聚" },
      { en: "decorate", zh: "装饰" },
      { en: "traditional", zh: "传统的" },
      { en: "firework", zh: "烟花" }
    ],
    sentences: [
      { en: "People get together to celebrate the Spring Festival.", zh: "人们团聚在一起庆祝春节。" },
      { en: "We decorate our home with lanterns.", zh: "我们用灯笼装饰家里。" },
      { en: "She gave me a nice birthday gift.", zh: "她送了我一份很好的生日礼物。" },
      { en: "The traditional food for this festival is dumplings.", zh: "这个节日的传统食物是饺子。" }
    ],
    dialogue: {
      lines: [
        { speaker: "A", en: "What do you usually do at Mid-Autumn Festival?", zh: "中秋节你们通常做什么？" },
        { speaker: "B", en: "We watch the moon and eat mooncakes.", zh: "我们赏月、吃月饼。" }
      ],
      question: "What do they eat at Mid-Autumn Festival?",
      zhQuestion: "中秋节他们吃什么？",
      options: ["Dumplings.", "Mooncakes.", "Lanterns.", "Fireworks."],
      answer: 1
    }
  },
  {
    id: "animals",
    grade: "九年级",
    theme: "动物与自然",
    enTheme: "Animals and Nature",
    words: [
      { en: "animal", zh: "动物" },
      { en: "elephant", zh: "大象" },
      { en: "wild", zh: "野生的" },
      { en: "forest", zh: "森林" },
      { en: "protect", zh: "保护" },
      { en: "feed", zh: "喂养" },
      { en: "insect", zh: "昆虫" },
      { en: "environment", zh: "环境" }
    ],
    sentences: [
      { en: "Elephants are large animals living in forests.", zh: "大象是生活在森林里的大型动物。" },
      { en: "We should protect wild animals.", zh: "我们应该保护野生动物。" },
      { en: "Please do not feed the animals in the zoo.", zh: "请不要投喂动物园里的动物。" },
      { en: "Trees help keep the environment clean.", zh: "树木有助于保持环境清洁。" }
    ],
    dialogue: {
      lines: [
        { speaker: "A", en: "Look at those monkeys!", zh: "看那些猴子！" },
        { speaker: "B", en: "They live in the wild, not in cages.", zh: "它们生活在野外，而不是笼子里。" }
      ],
      question: "Where do the monkeys live?",
      zhQuestion: "猴子生活在哪里？",
      options: ["In cages.", "In the wild.", "In a zoo house.", "In a museum."],
      answer: 1
    }
  },
  {
    id: "dream",
    grade: "九年级",
    theme: "梦想与未来",
    enTheme: "Dreams and Future",
    words: [
      { en: "dream", zh: "梦想" },
      { en: "scientist", zh: "科学家" },
      { en: "engineer", zh: "工程师" },
      { en: "future", zh: "未来" },
      { en: "goal", zh: "目标" },
      { en: "succeed", zh: "成功" },
      { en: "improve", zh: "提高" },
      { en: "university", zh: "大学" }
    ],
    sentences: [
      { en: "My dream is to become a scientist.", zh: "我的梦想是成为一名科学家。" },
      { en: "I hope to study in a good university in the future.", zh: "我希望将来能进入一所好大学学习。" },
      { en: "Hard work helps us achieve our goals.", zh: "努力帮助我们实现目标。" },
      { en: "Reading every day can improve your English.", zh: "每天阅读能提高你的英语。" }
    ],
    dialogue: {
      lines: [
        { speaker: "A", en: "What do you want to be when you grow up?", zh: "你长大后想做什么？" },
        { speaker: "B", en: "An engineer, because I like building things.", zh: "一名工程师，因为我喜欢造东西。" }
      ],
      question: "What does the boy want to be?",
      zhQuestion: "男孩想成为什么？",
      options: ["A scientist.", "An engineer.", "A teacher.", "A doctor."],
      answer: 1
    }
  },
  {
    id: "manners",
    grade: "九年级",
    theme: "礼貌交际",
    enTheme: "Communication and Manners",
    words: [
      { en: "excuse", zh: "原谅；打扰" },
      { en: "politely", zh: "礼貌地" },
      { en: "reply", zh: "回复" },
      { en: "invitation", zh: "邀请函；邀请（名词）" },
      { en: "conversation", zh: "对话" },
      { en: "apologize", zh: "道歉" },
      { en: "invite", zh: "邀请（动词）" },
      { en: "manner", zh: "礼貌" }
    ],
    sentences: [
      { en: "Excuse me, could you tell me the way to the bank?", zh: "打扰一下，你能告诉我去银行怎么走吗？" },
      { en: "Please reply to the invitation by Friday.", zh: "请在周五前回复邀请。" },
      { en: "She apologized for being late.", zh: "她为迟到道了歉。" },
      { en: "It is polite to say thank you.", zh: "说谢谢是有礼貌的表现。" }
    ],
    dialogue: {
      lines: [
        { speaker: "A", en: "Thank you for your help.", zh: "谢谢你的帮助。" },
        { speaker: "B", en: "You're welcome.", zh: "不客气。" }
      ],
      question: "What does the boy say in reply?",
      zhQuestion: "男孩用什么话回应？",
      options: ["Excuse me.", "You're welcome.", "Goodbye.", "I'm sorry."],
      answer: 1
    }
  }
];

/* 工具：把所有单词/句子拍平成练习池 */
function elsAllWords() {
  const out = [];
  ELS_DATA.forEach(u => u.words.forEach(w => out.push({ ...w, unit: u.theme, unitId: u.id })));
  return out;
}
function elsAllSentences() {
  const out = [];
  ELS_DATA.forEach(u => u.sentences.forEach(s => out.push({ ...s, unit: u.theme, unitId: u.id })));
  return out;
}
function elsAllDialogues() {
  const out = [];
  ELS_DATA.forEach(u => out.push({ ...u.dialogue, unit: u.theme, unitId: u.id }));
  return out;
}

/* ------------------------------------------------------------
 * 音标表：常见元音与辅音例词，配合浏览器 TTS 朗读例词。
 * tip 为发音提示；如需替换为本地录音，可在条目上增加
 * audio: "assets/audio/xxx.mp3"，speech.js 会优先播放本地音频，
 * 本地文件缺失或加载失败时自动回退到浏览器语音合成。
 * ------------------------------------------------------------ */
const ELS_PHONETICS = [
  { symbol: "/iː/", example: "eat", zh: "吃", tip: "长元音，嘴角向两侧拉开像微笑", audio: "" },
  { symbol: "/ɪ/", example: "sit", zh: "坐", tip: "短元音，短促放松，口型偏小", audio: "" },
  { symbol: "/e/", example: "bed", zh: "床", tip: "舌尖抵下齿，口型扁平", audio: "" },
  { symbol: "/æ/", example: "cat", zh: "猫", tip: "嘴张大，嘴角向两边展开", audio: "" },
  { symbol: "/ʌ/", example: "cup", zh: "杯子", tip: "短元音，嘴巴自然张开", audio: "" },
  { symbol: "/ɜː/", example: "bird", zh: "鸟", tip: "长元音，嘴唇扁平，不圆唇", audio: "" },
  { symbol: "/ə/", example: "about", zh: "关于", tip: "弱读音，轻而短", audio: "" },
  { symbol: "/ɑː/", example: "car", zh: "汽车", tip: "长元音，口腔充分打开", audio: "" },
  { symbol: "/ɒ/", example: "hot", zh: "热的", tip: "短元音，双唇收圆", audio: "" },
  { symbol: "/ɔː/", example: "door", zh: "门", tip: "长元音，双唇突出收圆", audio: "" },
  { symbol: "/ʊ/", example: "book", zh: "书", tip: "短元音，双唇收圆放松", audio: "" },
  { symbol: "/uː/", example: "food", zh: "食物", tip: "长元音，双唇收圆向前突出", audio: "" },
  { symbol: "/eɪ/", example: "day", zh: "白天", tip: "双元音，口型由开到合", audio: "" },
  { symbol: "/aɪ/", example: "my", zh: "我的", tip: "双元音，从大开口滑向合拢", audio: "" },
  { symbol: "/ɔɪ/", example: "boy", zh: "男孩", tip: "双元音，唇形由圆到扁", audio: "" },
  { symbol: "/əʊ/", example: "go", zh: "去", tip: "双元音，双唇由半开到收圆", audio: "" },
  { symbol: "/aʊ/", example: "now", zh: "现在", tip: "双元音，由大口滑向 /ʊ/", audio: "" },
  { symbol: "/p/", example: "pen", zh: "钢笔", tip: "清辅音，送气，声带不振动", audio: "" },
  { symbol: "/b/", example: "book", zh: "书", tip: "浊辅音，声带振动", audio: "" },
  { symbol: "/t/", example: "tea", zh: "茶", tip: "清辅音，舌尖抵上齿龈", audio: "" },
  { symbol: "/d/", example: "dog", zh: "狗", tip: "浊辅音，声带振动", audio: "" },
  { symbol: "/k/", example: "kite", zh: "风筝", tip: "清辅音，舌后部抵软腭", audio: "" },
  { symbol: "/g/", example: "go", zh: "去", tip: "浊辅音，声带振动", audio: "" },
  { symbol: "/f/", example: "fish", zh: "鱼", tip: "上齿轻触下唇，气流摩擦送出", audio: "" },
  { symbol: "/v/", example: "very", zh: "非常", tip: "浊辅音，上齿触下唇，声带振动", audio: "" },
  { symbol: "/s/", example: "sun", zh: "太阳", tip: "清辅音，舌尖靠近上齿龈", audio: "" },
  { symbol: "/z/", example: "zoo", zh: "动物园", tip: "浊辅音，声带振动", audio: "" },
  { symbol: "/h/", example: "hat", zh: "帽子", tip: "气流从喉咙摩擦而出", audio: "" },
  { symbol: "/r/", example: "red", zh: "红色", tip: "舌尖卷起，不碰上颚", audio: "" },
  { symbol: "/l/", example: "leg", zh: "腿", tip: "舌尖抵上齿龈发声", audio: "" },
  { symbol: "/m/", example: "map", zh: "地图", tip: "双唇闭合的鼻音", audio: "" },
  { symbol: "/n/", example: "nose", zh: "鼻子", tip: "舌尖抵齿龈的鼻音", audio: "" },
  { symbol: "/ŋ/", example: "sing", zh: "唱歌", tip: "舌后部抬起的鼻音", audio: "" },
  { symbol: "/w/", example: "we", zh: "我们", tip: "双唇收圆后滑出", audio: "" },
  { symbol: "/j/", example: "yes", zh: "是的", tip: "舌前部靠近硬腭滑出", audio: "" }
];
