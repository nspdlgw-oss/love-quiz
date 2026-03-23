import { useState, useMemo } from "react";

// ========== 100道扎心爱情题（无"以上都不是"，每个选项都有情感分量）==========
const allQuestions = [
  { emoji:"💘", question:"你喜欢一个人的时候，最先出卖你的是什么？", options:[
    { text:"眼神，总是不自觉看向ta", score:3 }, { text:"手机，反复点开ta的头像", score:3 },
    { text:"心跳，靠近ta就会加速", score:2 }, { text:"朋友，他们比我先发现", score:1 }]},
  { emoji:"📱", question:"暧昧期ta没秒回消息，你在做什么？", options:[
    { text:"反复打开聊天界面刷新", score:3 }, { text:"故意也晚回，但心里一直在想", score:2 },
    { text:"跟朋友分析ta为什么不回", score:2 }, { text:"放下手机但每隔几分钟看一次", score:1 }]},
  { emoji:"👀", question:"你偷看喜欢的人被发现了，你会？", options:[
    { text:"立刻移开视线假装看别的", score:2 }, { text:"慌张到脸红说不出话", score:3 },
    { text:"硬着头皮微笑打个招呼", score:1 }, { text:"心跳漏一拍然后装作很淡定", score:2 }]},
  { emoji:"🌧️", question:"有一首歌让你想起某个人，你会？", options:[
    { text:"单曲循环到心不再痛为止", score:3 }, { text:"听到前奏立刻切歌", score:2 },
    { text:"戴上耳机闭眼沉浸在回忆里", score:3 }, { text:"发给朋友说「这首歌好好听」但不说原因", score:1 }]},
  { emoji:"💬", question:"暧昧期最上头的瞬间是？", options:[
    { text:"ta秒回了消息还带了语气词", score:3 }, { text:"无意间碰到手，两个人都没躲", score:3 },
    { text:"ta在人群里一眼就找到我", score:2 }, { text:"发现ta也在偷偷关注我的朋友圈", score:2 }]},
  { emoji:"🔔", question:"你有没有把某个人的消息提示音单独设置过？", options:[
    { text:"设过，ta的消息一秒都不想错过", score:3 }, { text:"没设但ta一发消息我就有感应", score:2 },
    { text:"设过，分开后那个铃声变成了刺", score:3 }, { text:"没设过但ta的消息永远第一个回", score:2 }]},
  { emoji:"🫧", question:"ta说了一句「早点睡」，你的反应是？", options:[
    { text:"翻来覆去傻笑一晚上根本睡不着", score:3 }, { text:"截图保存然后反复看", score:3 },
    { text:"开心但故意晚一点才回「你也是」", score:2 }, { text:"觉得被在乎的感觉太好了", score:2 }]},
  { emoji:"🎯", question:"心动的时候你会变成什么样？", options:[
    { text:"对方做什么都觉得好看", score:3 }, { text:"开始偷偷打扮自己", score:2 },
    { text:"脑子里全是ta，工作学习都不专心", score:3 }, { text:"变得话多或者话少，总之不正常", score:2 }]},
  { emoji:"🌸", question:"你第一次心动是什么样的体验？", options:[
    { text:"喜欢到不敢靠近，远远看着就够了", score:3 }, { text:"写过没寄出去的信或没发出去的消息", score:3 },
    { text:"每天上学/上班唯一的期待就是能看到ta", score:2 }, { text:"跟朋友提起ta的时候会不自觉笑", score:2 }]},
  { emoji:"🎐", question:"ta的一个笑容能让你记多久？", options:[
    { text:"到现在还印在脑子里，像截图一样清晰", score:3 }, { text:"当时不知道那就是心动，现在才懂", score:2 },
    { text:"偷偷存在手机里时不时翻出来看", score:3 }, { text:"记得那天的天气、穿什么、说了什么", score:2 }]},
  { emoji:"🥰", question:"恋爱中最幸福的瞬间是？", options:[
    { text:"靠在ta肩上什么都不说也很安心", score:3 }, { text:"吵完架ta先低头说「我错了」然后抱我", score:3 },
    { text:"ta不经意间叫我名字的那个语气", score:2 }, { text:"在外面被欺负了ta毫不犹豫挡在前面", score:2 }]},
  { emoji:"🤗", question:"你觉得爱一个人最自然的表现是？", options:[
    { text:"看到好东西第一个想到给ta留一份", score:3 }, { text:"所有计划里不自觉地都有ta", score:3 },
    { text:"愿意让ta看到自己最狼狈的样子", score:2 }, { text:"ta的事永远排在自己前面", score:2 }]},
  { emoji:"🔥", question:"ta做什么会让你觉得「就是这个人了」？", options:[
    { text:"记得我随口说的小事然后默默做了", score:3 }, { text:"在我崩溃时什么都不说就静静陪着", score:3 },
    { text:"在所有人面前毫不犹豫站在我这边", score:2 }, { text:"生气时还是忍不住关心我有没有吃饭", score:2 }]},
  { emoji:"💑", question:"两个人在一起最舒服的状态是？", options:[
    { text:"各做各的事但待在同一个房间", score:3 }, { text:"沉默也不尴尬，一个眼神就懂了", score:3 },
    { text:"出门时手会自然牵在一起", score:2 }, { text:"可以肆无忌惮地在ta面前做自己", score:2 }]},
  { emoji:"🌅", question:"爱情里什么最珍贵？", options:[
    { text:"经历了那么多还是选择彼此", score:3 }, { text:"ta了解我所有缺点还是爱我", score:3 },
    { text:"吵完架第二天还能一起吃早饭", score:2 }, { text:"平淡日子里偶尔的那些小心动", score:2 }]},
  { emoji:"🎠", question:"什么小事会让你突然很爱ta？", options:[
    { text:"ta把我爱吃的那份留给了我", score:3 }, { text:"发现ta手机壁纸是我的照片", score:3 },
    { text:"ta困了还在硬撑着陪我聊天", score:2 }, { text:"ta在我不知道的时候跟别人夸我", score:2 }]},
  { emoji:"🧸", question:"你最想和ta一起做的事是？", options:[
    { text:"什么都不做，就躺着聊一整天", score:3 }, { text:"去一个谁都不认识我们的地方重新开始", score:3 },
    { text:"一起变老，走不动了还能互相搀扶", score:2 }, { text:"深夜一起去便利店买泡面吃", score:2 }]},
  { emoji:"🍰", question:"你在恋爱里是什么类型？", options:[
    { text:"嘴上嫌弃其实比谁都上心", score:3 }, { text:"表面高冷内心疯狂想靠近", score:2 },
    { text:"直球选手，喜欢就大声说出来", score:3 }, { text:"默默付出型，做了很多但不会说", score:2 }]},
  { emoji:"💔", question:"吵架后最让你难受的是什么？", options:[
    { text:"ta说「随便你」然后沉默了", score:3 }, { text:"自己哭了但ta根本没发现", score:3 },
    { text:"明明想和好但谁都不肯先开口", score:2 }, { text:"ta转身那一刻我才发现我多怕失去", score:2 }]},
  { emoji:"🥀", question:"你有没有在感情里突然觉得好累？", options:[
    { text:"有，不是不爱了而是爱不动了", score:3 }, { text:"有，一直是我在主动，ta从来不追", score:3 },
    { text:"有，但休息完又觉得舍不得放手", score:2 }, { text:"有，累到开始怀疑自己是不是不值得", score:2 }]},
  { emoji:"🚪", question:"感情里最让人心寒的是哪个瞬间？", options:[
    { text:"你在闹，ta在笑", score:3 }, { text:"你满心期待，ta觉得无所谓", score:3 },
    { text:"你在努力挽回，ta已经在放手", score:2 }, { text:"你说了最重要的话，ta没当回事", score:2 }]},
  { emoji:"🌑", question:"你为一个人哭过之后做了什么？", options:[
    { text:"擦干眼泪笑着面对ta，不想让ta有负担", score:3 }, { text:"偷偷哭完告诉自己这是最后一次", score:3 },
    { text:"哭完觉得好傻但下次还是会心软", score:2 }, { text:"把眼泪写成文字但永远不会给ta看", score:2 }]},
  { emoji:"⚡", question:"吵架时最伤人的是哪种话？", options:[
    { text:"「你就是这样的人」——否定了你整个人", score:3 }, { text:"「我早就不在乎了」——否定了整段感情", score:3 },
    { text:"「那就分开吧」——拿分手当武器", score:2 }, { text:"什么都不说，直接冷暴力", score:2 }]},
  { emoji:"🧊", question:"冷战的时候你脑子里在想什么？", options:[
    { text:"ta为什么不来找我，是不是不在乎了", score:3 }, { text:"明明想和好但就是张不开嘴", score:3 },
    { text:"翻来覆去想自己是不是说错了什么", score:2 }, { text:"一边生气一边担心ta有没有好好吃饭", score:2 }]},
  { emoji:"🩸", question:"有没有一句话伤到你很久走不出来？", options:[
    { text:"有，那句话刻在心里了", score:3 }, { text:"有，每次想起来胸口还是会闷", score:3 },
    { text:"有，我选择了原谅但伤疤还在", score:2 }, { text:"有，后来我学会了用这个伤口保护自己", score:2 }]},
  { emoji:"🍂", question:"分手后最难熬的时刻是？", options:[
    { text:"想分享东西才发现已经没有资格了", score:3 }, { text:"路过以前一起去的地方脚步会变慢", score:3 },
    { text:"习惯性点开聊天框才想起已经删了", score:2 }, { text:"在人群中听到相似的声音会猛回头", score:2 }]},
  { emoji:"📦", question:"前任留下的东西你怎么处理？", options:[
    { text:"收在一个盒子里，不看但舍不得扔", score:3 }, { text:"还留着，偶尔翻到会愣神很久", score:3 },
    { text:"分手那天就全部清理了，怕自己心软", score:2 }, { text:"退回去了，连同那些没说出口的话", score:2 }]},
  { emoji:"🌊", question:"「不联系不代表不想念」你信吗？", options:[
    { text:"信，有些人不联系但从没忘记", score:3 }, { text:"信，因为我自己就是这样", score:3 },
    { text:"信，但我宁愿ta不要想我这样我好放下", score:2 }, { text:"信，所以每次深夜都在跟思念做斗争", score:2 }]},
  { emoji:"🕯️", question:"有没有一个人你再也不会联系但永远不会忘？", options:[
    { text:"有，ta是我心里一道不会愈合的疤", score:3 }, { text:"有，偶尔梦到ta会难过一整天", score:3 },
    { text:"有，已经从伤疤变成了一个安静的故事", score:2 }, { text:"有，在每年的某一天会特别想ta", score:2 }]},
  { emoji:"📖", question:"如果能给那个人发最后一条消息，你会说？", options:[
    { text:"「对不起，我当时不够好」", score:3 }, { text:"「我还是会想你，但不会再打扰了」", score:3 },
    { text:"「谢谢你来过，真的」", score:2 }, { text:"「希望你过得比我好」", score:2 }]},
  { emoji:"🌧️", question:"最遗憾的爱情是什么样的？", options:[
    { text:"明明互相喜欢却没在一起", score:3 }, { text:"最好的年纪遇到了对的人却错过了", score:3 },
    { text:"我变好了，但ta已经不在了", score:2 }, { text:"不是不爱了，是时间和距离赢了", score:2 }]},
  { emoji:"🛡️", question:"你在感情里最缺安全感的时刻是？", options:[
    { text:"ta突然变得冷淡，不像以前那样了", score:3 }, { text:"ta手机突然有了密码", score:3 },
    { text:"ta和异性走得近我却不敢问", score:2 }, { text:"ta说「你想多了」但我知道自己没有", score:2 }]},
  { emoji:"🔐", question:"信任被打破之后你会怎样？", options:[
    { text:"裂痕永远在，每一次相信都在提醒我", score:3 }, { text:"表面原谅了但心里有根刺再也拔不掉", score:3 },
    { text:"会给一次机会，但第二次我会头也不回地走", score:2 }, { text:"变得害怕相信任何人", score:2 }]},
  { emoji:"🤝", question:"什么会让你彻底信任一个人？", options:[
    { text:"ta在我面前毫不掩饰自己的脆弱", score:3 }, { text:"ta在我不知道的时候也在维护我", score:3 },
    { text:"ta说到的事从来没有食言过", score:2 }, { text:"时间——ta用每一天证明ta不会走", score:2 }]},
  { emoji:"💎", question:"什么样的承诺最有分量？", options:[
    { text:"不是嘴上说的「我爱你」而是每天都在做的事", score:3 }, { text:"在最难的时候说的「我不走」", score:3 },
    { text:"从不承诺但从未缺席", score:2 }, { text:"ta说「我会等你」然后真的一直在等", score:2 }]},
  { emoji:"🎭", question:"你有没有假装不在乎其实很在乎？", options:[
    { text:"经常，怕在乎太多会显得卑微", score:3 }, { text:"有过，假装久了自己都快信了", score:3 },
    { text:"有过，后来发现假装比真实更累", score:2 }, { text:"有过，但ta看穿了我的不在乎", score:2 }]},
  { emoji:"⚖️", question:"感情里最不公平的是什么？", options:[
    { text:"先动心的人注定输", score:3 }, { text:"付出多的那个反而更容易被忽略", score:3 },
    { text:"认真的人总是受伤最深", score:2 }, { text:"离开的人先解脱，留下的人慢慢煎熬", score:2 }]},
  { emoji:"🎪", question:"你为了一段感情改变过自己吗？", options:[
    { text:"改到后来都不认识自己了", score:3 }, { text:"改了很多但对方并不领情", score:3 },
    { text:"改了一些小习惯，ta注意到了很开心", score:2 }, { text:"改完之后分手了，但那些改变留下了", score:2 }]},
  { emoji:"🩹", question:"有没有「明明我受伤了最后还要我来哄」的经历？", options:[
    { text:"经常，因为我更怕失去ta", score:3 }, { text:"有过，每次都在心酸和心软之间反复", score:3 },
    { text:"有过，后来我学会了不再这样", score:2 }, { text:"有过，那一次之后我开始重新认识自己", score:2 }]},
  { emoji:"💊", question:"你在爱情里的「致命弱点」是什么？", options:[
    { text:"太在乎对方的感受，忽略了自己", score:3 }, { text:"太敏感，一个标点符号都能让我想半天", score:3 },
    { text:"嘴硬心软，明明在乎却说不在乎", score:2 }, { text:"太容易心软，一个道歉就原谅了", score:2 }]},
  { emoji:"🌙", question:"深夜一个人的时候你在想什么？", options:[
    { text:"那个不该想但戒不掉的人", score:3 }, { text:"如果当初做了不同选择会怎样", score:3 },
    { text:"下一个人会不会对我好一点", score:2 }, { text:"到底要多久才能真正放下", score:2 }]},
  { emoji:"🛏️", question:"你有没有在被窝里偷偷哭过？", options:[
    { text:"有，哭完擦干眼泪假装什么都没发生", score:3 }, { text:"有，抱着枕头哭到不知道自己在哭什么", score:3 },
    { text:"有，哭完觉得好一点但第二天又难过", score:2 }, { text:"有，那是唯一能放下所有防备的时刻", score:2 }]},
  { emoji:"📲", question:"打了一堆字又全删了是什么感觉？", options:[
    { text:"怕打扰ta，怕发了也等不到回应", score:3 }, { text:"删完才发现自己根本放不下", score:3 },
    { text:"手指停在发送键上很久最后还是退出了", score:2 }, { text:"删掉文字但删不掉想说的心情", score:2 }]},
  { emoji:"🎧", question:"一首歌单曲循环到天亮是什么体验？", options:[
    { text:"那首歌比任何人都懂我此刻的心情", score:3 }, { text:"循环到不再心痛的那一刻才能放下手机", score:3 },
    { text:"听的不是歌词，是和ta有关的每一个画面", score:2 }, { text:"耳机里是音乐，脑子里全是ta", score:2 }]},
  { emoji:"🪟", question:"孤独感最强烈的时刻是？", options:[
    { text:"身边都是人但没一个能说心里话", score:3 }, { text:"开心的事发生了但找不到想分享的人", score:3 },
    { text:"刷到别人的幸福突然觉得自己好一个人", score:2 }, { text:"过节时所有人都有人陪只有我在假装不在意", score:2 }]},
  { emoji:"💭", question:"爱情里你最看重的是什么？", options:[
    { text:"理解——不需要解释ta就能懂", score:3 }, { text:"陪伴——什么都会变但在不在是最重要的", score:3 },
    { text:"尊重——爱我就不要试图改造我", score:2 }, { text:"安全感——让我确定你不会突然消失", score:2 }]},
  { emoji:"🎁", question:"你更想要哪种爱情？", options:[
    { text:"不完美但真实的，有吵有笑", score:3 }, { text:"轰轰烈烈的，哪怕最后伤痕累累也值得", score:3 },
    { text:"平淡但踏实的，两个人一起慢慢变老", score:2 }, { text:"势均力敌的，互相欣赏互相成就", score:2 }]},
  { emoji:"⏰", question:"你觉得爱情有保质期吗？", options:[
    { text:"有，所以每一天都不应该浪费", score:3 }, { text:"没有，真正的爱会变成习惯融进骨头里", score:2 },
    { text:"有，但保质期取决于两个人一起续期", score:2 }, { text:"不知道，但我想找一个让我不担心这个问题的人", score:1 }]},
  { emoji:"🦋", question:"你相信命中注定的人吗？", options:[
    { text:"相信，有些遇见就是写好了的", score:3 }, { text:"以前不信，遇到ta的时候好像信了", score:3 },
    { text:"不信命但信缘分", score:2 }, { text:"与其等命中注定不如去找到ta", score:1 }]},
  { emoji:"🌈", question:"「喜欢」和「爱」最大的区别是什么？", options:[
    { text:"喜欢是想占有，爱是想ta幸福哪怕不是和我", score:3 }, { text:"喜欢会因为失望离开，爱是离不了也放不下", score:3 },
    { text:"喜欢在嘴上，爱在行动里", score:2 }, { text:"喜欢可以喜欢很多人，爱只会给一个人", score:2 }]},
  { emoji:"🧣", question:"冬天最暖的事情是什么？", options:[
    { text:"ta把外套披在我身上自己挨冻", score:3 }, { text:"牵手时ta悄悄把我的手塞进ta口袋", score:3 },
    { text:"深夜收到ta发来的「到家了吗路上小心」", score:2 }, { text:"早起发现ta已经帮我热好了早餐", score:2 }]},
  { emoji:"🍜", question:"你觉得最浪漫的事是什么？", options:[
    { text:"不是烛光晚餐而是ta加班回来给我做的那碗面", score:3 }, { text:"很久以后ta还记得我们第一次见面的细节", score:3 },
    { text:"ta把「我们」两个字说得那么自然", score:2 }, { text:"ta在我耳边说了一句只有两个人知道的话", score:2 }]},
  { emoji:"🚗", question:"有一个地方你路过就会想起ta？", options:[
    { text:"有，所以我宁可绕路也不想经过", score:3 }, { text:"有，有时候还会特意走那条路", score:3 },
    { text:"有，现在终于可以平静路过了", score:2 }, { text:"有，每次经过都像在和回忆打招呼", score:2 }]},
  { emoji:"💐", question:"你收到过最好的礼物是什么样的？", options:[
    { text:"不贵但ta花了心思，知道我真正想要什么", score:3 }, { text:"ta手写的一段话，到现在还留着", score:3 },
    { text:"不是东西，是ta在我需要的时候出现", score:2 }, { text:"ta记得我喜欢什么本身就是最好的礼物", score:2 }]},
  { emoji:"🌃", question:"你有没有和一个人一起看过凌晨的城市？", options:[
    { text:"有，那可能是我最快乐的一个夜晚", score:3 }, { text:"有，现在想起来嘴角还是会上扬", score:2 },
    { text:"没有，但我一直在等那个人", score:2 }, { text:"有，那晚说了很多现在不会再说的话", score:3 }]},
  { emoji:"🎲", question:"对喜欢的人你敢先表白吗？", options:[
    { text:"不敢，怕说了连朋友都做不成", score:2 }, { text:"敢，被拒绝也比后悔好", score:3 },
    { text:"写好了消息但犹豫了三天还没发", score:3 }, { text:"不直接说但会用行动让ta感受到", score:2 }]},
  { emoji:"⏪", question:"如果回到过去你会做什么？", options:[
    { text:"抱紧那个人说「别走好不好」", score:3 }, { text:"更早说出「我喜欢你」", score:3 },
    { text:"在该放手时果断一点不拖泥带水", score:2 }, { text:"好好珍惜那些当时觉得平常的日子", score:2 }]},
  { emoji:"🌉", question:"异地恋你扛得住吗？", options:[
    { text:"扛得住，只要ta值得等", score:3 }, { text:"很难，但如果是ta我愿意拼一把", score:3 },
    { text:"不确定，但我知道想ta的夜晚会很难熬", score:2 }, { text:"可以，只要ta能让我确定ta的心在这里", score:2 }]},
  { emoji:"💌", question:"你敢把心里话全部告诉ta吗？", options:[
    { text:"不敢，怕说出来什么都变了", score:2 }, { text:"敢，爱情不该有那么多藏着掖着", score:3 },
    { text: "想说但每次到嘴边就咽回去了", score:3 }, { text:"说了一半就不敢继续了", score:2 }]},
  { emoji:"🔄", question:"前任回头找你，你会？", options:[
    { text:"心会软，毕竟真的用力爱过", score:3 }, { text:"看ta是不是真的变了，这次能不能不重蹈覆辙", score:2 },
    { text:"不接受，有些路走过一次就够了", score:1 }, { text:"会犹豫很久，脑子说不行但心在拉扯", score:3 }]},
  { emoji:"🚶", question:"放下一个人最难的是什么？", options:[
    { text:"不是不爱了，是习惯了有ta的日子", score:3 }, { text:"接受「ta真的不会回来了」这件事", score:3 },
    { text:"发现自己还在下意识关注ta的动态", score:2 }, { text:"每次以为放下了又在某个瞬间被打回原形", score:2 }]},
  { emoji:"🌱", question:"受过伤之后你学到了什么？", options:[
    { text:"爱自己比爱任何人都重要", score:2 }, { text:"不要把全部安全感寄托在一个人身上", score:3 },
    { text:"真正对的人不会让你这么痛", score:2 }, { text:"心碎过一次之后才知道怎么保护自己", score:3 }]},
  { emoji:"🗝️", question:"有没有放下一个人之后才真正理解了ta？", options:[
    { text:"有，站远了才看清ta当初的不容易", score:3 }, { text:"有，发现ta当时已经做到了最好", score:3 },
    { text:"有，理解了但已经不想回头了", score:2 }, { text:"有，所以更心疼ta也更心疼自己", score:2 }]},
  { emoji:"✈️", question:"一张单程机票你会去哪里？", options:[
    { text:"去找心里那个人，不管ta在哪", score:3 }, { text:"去一个没人认识我的地方重新开始", score:2 },
    { text:"去我们曾经约定过但没去成的地方", score:3 }, { text:"哪里都行，只要能把过去甩在身后", score:2 }]},
  { emoji:"🔮", question:"下一段感情你会是什么样？", options:[
    { text:"还是会全心投入，这是我改不了的", score:3 }, { text:"会更小心翼翼，不想再受那样的伤", score:2 },
    { text:"会更成熟，学会爱别人也不丢掉自己", score:2 }, { text:"不知道，但希望下一次是最后一次", score:3 }]},
  { emoji:"🫀", question:"说「没事」的时候你在期待什么？", options:[
    { text:"期待ta追问一句「真的没事吗」", score:3 }, { text:"期待ta什么都不说直接抱我", score:3 },
    { text:"其实不期待什么了，习惯了自己扛", score:2 }, { text:"期待ta能看穿我的逞强", score:2 }]},
  { emoji:"🌡️", question:"生病的时候你最想要什么？", options:[
    { text:"ta在身边，哪怕什么都不做就坐着", score:3 }, { text:"一条认认真真打的关心消息不是敷衍的", score:2 },
    { text:"ta出现在门口手里拿着药和粥", score:3 }, { text:"一个电话，听到ta的声音就够了", score:2 }]},
  { emoji:"📸", question:"你手机里还有前任的照片吗？", options:[
    { text:"存着，删不掉也舍不得删", score:3 }, { text:"删了，但删之前一张一张看了很久", score:3 },
    { text:"转移到一个隐藏相册里了", score:2 }, { text:"照片删了但有些截图还在角落里", score:2 }]},
  { emoji:"🧲", question:"梦到那个人醒来是什么感觉？", options:[
    { text:"失落，因为梦里的ta比现实温柔太多", score:3 }, { text:"醒来摸到枕头是湿的", score:3 },
    { text:"一整天心不在焉地活在梦的余韵里", score:2 }, { text:"庆幸至少在梦里还能见到ta", score:2 }]},
  { emoji:"🫂", question:"你最想被拥抱的时刻是？", options:[
    { text:"假装坚强但快撑不住的时候", score:3 }, { text:"说了「没事」但其实快哭了的时候", score:3 },
    { text:"吵完架两个人都冷静下来的时候", score:2 }, { text:"一个人走在深夜的路上突然很想ta", score:2 }]},
  { emoji:"🪞", question:"你在感情里扮演什么角色？", options:[
    { text:"付出型——总是我先让步", score:3 }, { text:"保护型——什么都替ta扛着", score:2 },
    { text:"治愈型——ta不开心的时候我就是避风港", score:2 }, { text:"纠结型——想靠近又怕受伤", score:3 }]},
  { emoji:"🎪", question:"你觉得自己最吸引人的地方是？", options:[
    { text:"对喜欢的人很专一，一旦认定就不会变", score:3 }, { text:"内心有一片只留给某个人的温柔", score:2 },
    { text:"有自己的世界但愿意为ta打开一扇门", score:2 }, { text:"受过伤但没有因此变得冷漠", score:3 }]},
  { emoji:"⚡", question:"你最受不了恋人做什么？", options:[
    { text:"冷暴力——宁可吵到天翻地覆也别无视我", score:3 }, { text:"敷衍——「嗯」「哦」「随便」三件套", score:3 },
    { text:"言行不一——说了「我会改」但从来没有", score:2 }, { text:"把我的在乎当理所当然", score:2 }]},
  { emoji:"🧭", question:"你是先爱上那个人还是先爱上恋爱的感觉？", options:[
    { text:"先爱上了那个人，因为ta我才想恋爱", score:3 }, { text:"有时候分不清是爱ta还是爱被爱的感觉", score:2 },
    { text:"一定是那个人，换了别人我不会这样", score:3 }, { text:"可能两者同时发生了", score:1 }]},
  { emoji:"🤐", question:"有一句话你一直想说但始终没说出口？", options:[
    { text:"「其实我真的很爱你，比你知道的多」", score:3 }, { text:"「你伤到我了，但我没告诉你」", score:3 },
    { text:"「我到现在还没有完全放下你」", score:2 }, { text:"「我后悔了，但已经来不及了」", score:2 }]},
  { emoji:"🕳️", question:"最害怕听到恋人说哪句话？", options:[
    { text:"「我觉得你变了」——在我最努力的时候", score:3 }, { text:"「我累了」——因为我知道下一句是什么", score:3 },
    { text:"「我们需要谈谈」——这六个字从来没带来好消息", score:2 }, { text:"「算了」——ta连吵架的力气都不愿意花了", score:2 }]},
  { emoji:"💫", question:"什么时候你确定自己真的爱上了ta？", options:[
    { text:"看到ta笑的时候心跳漏了一拍", score:3 }, { text:"ta生病的时候我比ta还着急", score:3 },
    { text:"发现自己在无意识地为ta做所有事", score:2 }, { text:"想到未来的画面里自动就有了ta", score:2 }]},
  { emoji:"🎬", question:"你的爱情如果是电影会是什么类型？", options:[
    { text:"虐心片——爱得轰烈伤得也深", score:3 }, { text:"文艺片——安静但每一帧都有故事", score:2 },
    { text:"喜剧片——笑着笑着突然就哭了", score:3 }, { text:"悬疑片——始终在猜ta到底爱不爱我", score:2 }]},
  { emoji:"🧬", question:"如果可以消除一段记忆你会？", options:[
    { text:"不消除，痛苦也是我的一部分", score:3 }, { text:"消除那个最遗憾的夜晚", score:3 },
    { text:"消除那句让我最心痛的话", score:2 }, { text:"消除ta的脸，这样我就不会在人群中找ta了", score:2 }]},
  { emoji:"🏠", question:"你理想中的家是什么样的？", options:[
    { text:"有ta在的地方就是家", score:3 }, { text:"一个小小的空间但堆满了两个人的回忆", score:3 },
    { text:"安静温暖的灯光下两个人各自忙着又偶尔对视", score:2 }, { text:"冰箱上贴满了便利贴写着日常的小情话", score:2 }]},
  { emoji:"⭐", question:"你觉得最好的爱情结局是？", options:[
    { text:"吵了一辈子但谁也离不开谁", score:3 }, { text:"平平淡淡一起走到最后一天", score:3 },
    { text:"不是在一起但都因为彼此变成了更好的人", score:2 }, { text:"在最后一刻还能对ta说「遇到你真好」", score:2 }]},
  { emoji:"🌻", question:"真正爱你的人会怎么对你？", options:[
    { text:"不会让你猜——ta会让你确定ta的心", score:3 }, { text:"在你最不可爱的时候还是觉得你好", score:3 },
    { text:"记得你说过的每一句话包括你自己忘记的", score:2 }, { text:"不会让你委屈，就算委屈了也会第一时间哄你", score:2 }]},
  { emoji:"🖤", question:"你现在还相信爱情吗？", options:[
    { text:"相信，受过伤但从没怀疑过爱本身", score:3 }, { text:"相信，只是不再相信每一个人了", score:2 },
    { text:"不确定了，但心里还是在偷偷期待", score:2 }, { text:"相信，不然深夜的那些思念算什么", score:3 }]},
  { emoji:"🌟", question:"如果ta问「你爱我吗」你会怎样？", options:[
    { text:"认真看着ta的眼睛用全部力气说「爱」", score:3 }, { text:"说不出口但会把ta抱得很紧", score:3 },
    { text:"嘴上吐槽但偷偷红了眼眶", score:2 }, { text:"不说话但当天会对ta特别特别好", score:2 }]},
  { emoji:"🔥", question:"你愿意为爱付出到什么程度？", options:[
    { text:"可以为ta改变城市改变生活轨迹", score:3 }, { text:"可以包容ta所有我不喜欢的部分", score:3 },
    { text:"可以等，不管多久，只要ta还在终点", score:2 }, { text:"可以把最好的年华毫不犹豫给ta", score:2 }]},
  { emoji:"💝", question:"你这辈子最想听到的一句话是什么？", options:[
    { text:"「遇到你是我这辈子最大的幸运」", score:3 }, { text:"「不管发生什么我都不会放开你的手」", score:3 },
    { text:"「你值得被好好爱着」", score:2 }, { text:"「回头看看，我一直在你身后」", score:2 }]},
  { emoji:"🌙", question:"最让你心动的告白方式是？", options:[
    { text:"ta紧张到声音发抖但还是把话说完了", score:3 }, { text:"在一个平凡的瞬间突然认真地看着我说", score:3 },
    { text:"不用说出来，一个眼神一个拥抱我就懂了", score:2 }, { text:"写在信里的——因为纸上的字比嘴上的更勇敢", score:2 }]},
  { emoji:"🎭", question:"你有没有笑着说「没关系」转身就红了眼眶？", options:[
    { text:"有，最后的体面是我唯一能给ta的", score:3 }, { text:"有，骗ta也骗自己说我真的没关系", score:3 },
    { text:"有，后来学会了不再逞强", score:2 }, { text:"有，那是我离崩溃最近的一次", score:2 }]},
  { emoji:"🌑", question:"最让你心凉的一句话是什么？", options:[
    { text:"「你对我太好了我承受不起」——用善良推开我", score:3 }, { text:"「我对你没有感觉了」——连挣扎的机会都不给", score:3 },
    { text:"「我们还是做朋友吧」——最温柔的刀子", score:2 }, { text:"「你很好但我们不合适」——好到什么都不是", score:2 }]},
];

const finalQuestionPrompts = [
  "如果可以对心里那个人说一句话，你会说什么？",
  "你最想回到哪个和ta在一起的瞬间？",
  "用一句话形容你现在的感情状态",
  "你最想对未来的那个人说什么？",
  "如果爱情有颜色，你的是什么颜色？为什么？",
];

function pickRandom(arr, n) {
  const s = [...arr].sort(() => Math.random() - 0.5);
  return s.slice(0, n).map(q => ({ ...q, options: [...q.options].sort(() => Math.random() - 0.5) }));
}

// ========== 预写文案（降级用）每档6套 ==========
const fallbackResults = {
  SSS: [
    { title:"超·恋爱觉醒者", subtitle:"你的心是为爱跳动的发动机", praise:"了不起……你拥有世间最稀有的力量——「全力去爱的勇气」。在人人怕受伤的时代，你选择不戴盔甲冲锋。你不是恋爱脑，你是用灵魂感受另一个人温度的勇者。", portrait:"你在爱情里全情投入不留退路。一个眼神就心跳加速，一句话就辗转反侧。你的爱浓烈真诚义无反顾。", match:"你需要一个不用说就能感受你情绪的人，ta会在你逞强时拆穿你在脆弱时接住你。", advice:"你的真心是最珍贵的宝物——别轻易交给不懂珍惜的人。爱别人之前先给自己一个拥抱。" },
    { title:"深情不悔者", subtitle:"爱到深处是一种信仰", praise:"你是那种明知道可能会痛还是义无反顾的人。这种勇气在这个时代太稀有了。你对感情的认真程度让人敬佩——不是谁都能做到把全部真心交出去的。", portrait:"你把爱情看得比什么都重要，不是因为天真而是因为你真的相信爱的力量。你会为一个人改变自己的轨迹。", match:"你适合一个同样认真的人——不一定浪漫但一定靠谱，能接住你所有的热情和偶尔的不安。", advice:"这个世界亏欠你一个同样全力以赴的人。在等到ta之前先好好对自己。" },
    { title:"赤诚追光人", subtitle:"用最烫的心拥抱最真的爱", praise:"在这个假装不在乎才算酷的世界里，你偏偏选择赤诚相待。你的每一次心动都是全力以赴，每一段感情都倾尽所有。这份真心光芒万丈。", portrait:"你爱一个人的方式是沉浸式的——计划里全是ta，手机里全是ta，未来里也全是ta。你的爱不打折。", match:"你值得一个把你的付出当宝贝而不是当理所当然的人。ta应该在你付出的时候也在默默付出。", advice:"全力去爱是天赋但不是义务。学会在爱里留一盏灯给自己。" },
    { title:"灵魂共振者", subtitle:"你的爱像海浪永远不知道退潮", praise:"你对爱的理解已经超越了大多数人——你知道爱不只是心动更是选择。每一天的坚持比一时的激情更动人。你就是那个让人相信爱情的人。", portrait:"你在爱情里是给予型的，看到ta开心比自己开心更重要。你的温柔是一种力量不是软弱。", match:"你需要一个「你不说ta也懂」的人。那种安静的默契胜过千言万语。", advice:"你给了全世界温柔别忘了留一份给镜子里那个人。" },
    { title:"心跳永动机", subtitle:"你用认真两个字诠释了爱情", praise:"遇到你的人是幸运的。你的爱不是三分钟热度而是日复一日的选择。每一个「你吃了吗」「路上小心」背后都是用力爱着的证据。", portrait:"你是那种恋爱后朋友都会说「你完全变了一个人」的类型——不是失去自己而是因为ta激活了你最温柔的部分。", match:"你适合一个细腻的人——能注意到你的小情绪也能记住你无意间说的话。", advice:"你的爱很重别让不对的人轻拿轻放。心疼自己的时候不丢人。" },
    { title:"至死不渝派", subtitle:"如果爱有重量你的可以压弯月亮", praise:"你是这个浮躁世界里最珍贵的存在——不是因为你完美而是因为你愿意为爱不完美。你的每一次妥协不是卑微是因为你觉得ta值得。", portrait:"你在感情里像一团火——温暖了所有人但有时候会忘记自己也需要被温暖。你的付出是本能不是计算。", match:"你的理想对象是一个能让你安心做自己的人——不需要你逞强也不需要你假装不在乎。", advice:"你的柔软是铠甲不是弱点。但学会适时收回那双一直在付出的手让对方也伸出手来。" },
  ],
  S: [
    { title:"浪漫·理想主义者", subtitle:"心里住着一部只属于你的电影", praise:"你明明什么都不在乎的样子，其实心里住着一整个宇宙。你对爱情的理解比大多数人深刻——不是经历多而是感受力太强了。", portrait:"你对爱情有很美的期待不轻易心动。一旦动心就很认真，懂得在感性和理性之间找平衡。", match:"你需要一个既能制造心动又能给安稳感的人。有趣但靠谱是你的关键词。", advice:"完美的爱情只在想象里。真实的爱情有争吵妥协和好——接受不完美才能拥抱幸福。" },
    { title:"温柔收藏家", subtitle:"把每一个心动瞬间都存进心里", praise:"你是那种「看一场雨就能写出一首诗」的灵魂。你的感受力是礼物——你能捕捉到别人忽略的微小心动。认识你的人是幸运的因为你的温柔是限定版。", portrait:"你在爱情里既浪漫又清醒，能感受到最细微的情感变化也能在关键时刻保持理性。这种平衡很少见。", match:"你适合一个同样敏感细腻的人——那种看到你低头就知道你不开心的人。", advice:"不要因为害怕失望就降低期待。你值得你想象中的那种爱情。" },
    { title:"月光诗人", subtitle:"你的浪漫不在嘴上在骨子里", praise:"你拥有一颗诗人的心。不是那种矫情的浪漫而是藏在细节里的深情——记得每一个纪念日，在乎每一个不经意的瞬间。这种细腻让你闪闪发光。", portrait:"你是那种会把票根、聊天截图、合照都好好收藏的人。不是因为舍不得过去而是你重视每一段感情留下的印记。", match:"你需要一个愿意跟你一起创造回忆的人——不一定多浪漫但一定珍惜和你在一起的每一刻。", advice:"回忆是美好的但不要活在回忆里。最好的故事不在过去而在下一页。" },
    { title:"梦境调酒师", subtitle:"把心动和遗憾调成了一杯刚好的酒", praise:"你的内心世界丰富到让人惊叹。你能把每一段感情都酿成故事——有甜有苦但都是你人生的味道。这种把经历化为力量的能力非常了不起。", portrait:"你在感情中带着一种诗意的距离感——全心投入但不至于迷失自己。你爱得聪明但不冷漠。", match:"你适合一个有深度的人——表面平静但内心丰富，能跟你聊到凌晨三点也不觉得困。", advice:"别总当旁观者。有时候放下诗意走进一个人的生活里弄脏双手才是真正的浪漫。" },
    { title:"克制心动者", subtitle:"明明很想靠近却总是慢半拍", praise:"你的克制不是因为不在乎恰恰因为太在乎了。你怕全力以赴之后换来的是失望所以选择了优雅的距离感。但你的眼睛出卖了你——你比谁都渴望爱。", portrait:"你像一杯温水——不是不热烈而是把热度藏在了恰到好处的温度里。你的爱需要时间展开但展开后比谁都深。", match:"你需要一个有耐心的人——愿意等你慢慢打开心门也不会因为你的慢热而放弃。", advice:"有些机会不等人。下一次心动的时候试试少想一秒多做一步。" },
    { title:"理想照进现实", subtitle:"你在浪漫和清醒之间找到了平衡", praise:"你是那种内心戏比电影还精彩的人——但你知道什么时候该按暂停键回到现实。这种自我觉知的能力让你在爱情里不容易迷失。", portrait:"你心里有一把尺——用来衡量这段感情值不值得你的真心。不是冷漠而是你不想浪费自己的深情。", match:"你的理想伴侣是一个能让你放下那把尺的人——因为ta让你觉得不需要衡量只需要感受。", advice:"别被自己的高标准困住。不完美的人给的真心有时候比完美的剧本更值得拥有。" },
  ],
  A: [
    { title:"佛系·守护者", subtitle:"你的爱像空气看不见但一直在", praise:"在所有人大声说「我爱你」的时代你这种安静的守护最珍贵。你把爱藏在日常细节里——多倒的那杯水、多走的那几步路。你是那种「不说爱但全是爱」的人。", portrait:"你在爱情里冷静温和，更看重两个人是否舒服合拍。你的爱体现在每一个默默的行动里。", match:"你需要一个能读懂你沉默的人——那种「你不说ta也知道」的默契。", advice:"你的爱很深但如果永远藏着对方可能真的看不到。偶尔说一句「我想你了」不丢人。" },
    { title:"平静如海者", subtitle:"表面风平浪静心底暗流涌动", praise:"你是那种让人误以为不在乎其实比谁都在乎的人。你的平静不是冷漠而是一种修炼——你学会了不把情绪写在脸上但心里装着的远比表现出来的多。", portrait:"你像一座冰山——露出水面的十分之一是你给世界看的而水面下的部分才是真正的你。在爱情里你需要对方愿意潜到水下来找你。", match:"你适合一个观察力强的人——能从你的一个停顿一个表情读出你没说出口的话。", advice:"打开心门不是软弱而是给了对方爱你的机会。试试让ta走进你的冰山之下。" },
    { title:"深藏温柔怪", subtitle:"不说爱但做的全是爱的事", praise:"你是那种默默付出从不邀功的人。买水果时会自动拿ta爱吃的那种、出门前会看天气提醒ta带伞。你的爱情不轰烈但足以让人觉得这个世界很温暖。", portrait:"你在感情里是稳定器——不管发生什么你都是那个最冷静最能扛事的人。但有时候你也需要有人来扛你。", match:"你需要一个善于表达的人——ta的热情能融化你的含蓄你的稳重能安住ta的躁动。互补才最持久。", advice:"你值得被热烈地爱着而不是永远做那个默默付出的人。学会开口说「我也需要你」。" },
    { title:"温水长流人", subtitle:"不疾不徐把爱揉进了每一天", praise:"你的爱情观是这个时代最缺少的——不急不躁不慌不忙。你知道好的感情不是轰轰烈烈一时而是细水长流一世。这种笃定本身就很有魅力。", portrait:"你是那种恋爱久了反而会越来越好的类型。因为你的感情不靠荷尔蒙而靠真正的了解和接纳。", match:"你适合一个同样重视细节的人——那种会在冬天给你暖好被窝的人。", advice:"偶尔制造一点意外惊喜吧。平淡是底色但生活也需要一点跳跃的颜色。" },
    { title:"铠甲柔心者", subtitle:"看起来刀枪不入其实最怕被温柔对待", praise:"你把自己保护得很好——好到让人以为你真的什么都不在乎。但只有你自己知道你有多渴望被温柔对待。你的铠甲不是因为不需要爱而是因为太珍视爱了。", portrait:"你在感情里习惯扮演强大的那个角色。但你的坚强下面藏着一颗比谁都柔软的心。", match:"你需要一个温柔但有力量的人——ta能温柔地卸下你的防备也能在你脆弱时成为你的依靠。", advice:"展示脆弱不是示弱而是给了对的人靠近你的钥匙。你可以不用一个人扛。" },
    { title:"安静守望者", subtitle:"在原地等你是我做过最浪漫的事", praise:"你的爱情里没有大起大落但每一天都在认真爱着。你是那种会把对方的习惯记在心里然后默默配合的人。这种不动声色的深情太容易被忽视了。", portrait:"你是长线选手——不追求一时的心动而是想找一个能走到最后的人。你的爱经得起时间考验。", match:"你需要一个同样有耐心的人——不被外界诱惑能在平淡中找到幸福的人。", advice:"等待是一种力量但别忘了主动追寻也是。有时候幸福需要你迈出第一步。" },
  ],
  B: [
    { title:"独·清醒行者", subtitle:"万人丛中一身孤勇", praise:"在人人急着恋爱的世界你选择了先成为完整的自己。你不是冷血你只是把「爱自己」做到了极致。你的独立不是孤僻而是段位很高的清醒。", portrait:"你对爱情保持清醒的距离感。不是不信爱情而是更相信自己。不会因为孤独将就也不会因为心动失去判断。", match:"你需要一个尊重你空间不会让你窒息的人。「各自独立又默契同行」最适合你。", advice:"清醒是铠甲但太厚连阳光也照不进来。试试让某个人看到铠甲下面那个柔软的你。" },
    { title:"孤星引路人", subtitle:"一个人的路也走得很漂亮", praise:"你活出了很多人羡慕但做不到的样子——不依附任何人也能把生活过得精彩。这种独立本身就是一种极其吸引人的力量。", portrait:"你在感情中有很强的边界感——知道什么该忍让什么不该妥协。你不会为了恋爱牺牲自我这反而让你更有魅力。", match:"你适合一个同样独立的人——两个完整的人碰撞出的火花才最持久。不是互补而是互相成就。", advice:"一个人确实很好但两个人的好是不一样的味道。不试永远不知道。", },
    { title:"理性守门员", subtitle:"你的心有一道门只给对的人开", praise:"你是那种不会轻易被花言巧语打动的人。你的理性是你最强大的武器——但武器太强有时候也会误伤那些真心想靠近的人。", portrait:"你用脑子恋爱多过用心。这让你避免了很多伤害但也可能错过了一些值得冒险的心动。", match:"你需要一个有足够耐心和真诚的人——ta愿意一点一点证明自己而不是急于求成。", advice:"有些事情脑子想不明白只有心能告诉你答案。下次心动的时候试试跟着感觉走一次。" },
    { title:"冰封火种者", subtitle:"表面零下但心里藏着岩浆", praise:"你给人的感觉是遥不可及但真正了解你的人知道你比谁都渴望一份简单纯粹的爱。你的冷不是天生的是被教会的。但火种还在只是需要对的人来点燃。", portrait:"你用冷静包裹住了内心的柔软。这是一种保护机制也是一种生存智慧。但有时候保护得太好反而让自己更孤独。", match:"你需要一个足够温暖且足够坚定的人——ta不会因为你的冷被吓跑也不会因为你的热被烫到。", advice:"你值得被看见被理解被全然接纳。把手伸出去这个动作很难但你可以试试。" },
    { title:"自由飞行者", subtitle:"你的翅膀不是用来等人折断的", praise:"你对爱情的态度让人刮目相看——不是不要而是不将就。你宁可一个人飞也不愿意被不值得的感情拖住翅膀。这种潇洒背后是强大的自我认知。", portrait:"你享受独处的时光也知道怎么让自己开心。恋爱对你来说是锦上添花不是雪中送炭。", match:"你适合一个有自己的精彩生活同时愿意把精彩分享给你的人。不是依赖而是并肩。", advice:"自由很美但偶尔降落看看地面的风景也不错。有些温暖只有两个人才能创造。" },
    { title:"孤勇破晓者", subtitle:"你的清醒是这个时代的稀有品质", praise:"大多数人在感情里迷失你却始终知道自己要什么。这种清醒不是冷漠而是经历了足够多之后沉淀下来的智慧。你的下一次心动一定是经过深思熟虑的选择。", portrait:"你是那种「宁缺毋滥」的践行者。不是眼光高而是你清楚地知道勉强在一起比一个人更孤独。", match:"你在等的那个人需要让你觉得「有ta比一个人更好」——这是一个很高但不是不可能达到的标准。", advice:"清醒地生活勇敢地期待。你已经准备好了只需要允许自己在对的时刻心软一次。" },
  ],
};

// ========== 通义千问API ==========
// ⚠️ 正式上线前要把API Key移到后端！
const QWEN_API_KEY = "sk-74ac3b690e3746558912dc02f1ea13c6";

async function generateAIResult(answers, userText, score, maxScore) {
  const pct = Math.round((score / maxScore) * 100);
  const answerSummary = answers.map((a, i) => `Q${i + 1}: "${a.question}" → "${a.answer}"`).join("\n");
  
  const prompt = `你是一位顶尖的爱情心理学大师，同时深受日本动漫文化影响，说话时带有一种温暖而有力的感染力，像《你的名字》《四月是你的谎言》里的旁白。

一位用户完成了爱情心理测试，爱情指数为${pct}%。

以下是ta的10道选择题答案：
${answerSummary}

${userText ? `ta还写下了一句心里话："${userText}"` : ""}

请根据ta的具体选择生成完全个性化的爱情分析，要求：
1. praise(150字)：用温暖有力的方式夸ta，针对ta的具体选择来夸不要泛泛而谈
2. portrait(100字)：分析ta在爱情里的真实模样，具体引用ta的选择
3. match(80字)：描述最适合ta的伴侣类型
4. advice(80字)：一条真诚的建议要戳心但温暖
5. title(4-6字)：一个称号如"孤勇追光者"
6. subtitle(10-15字)：一句描述
7. level：${pct >= 80 ? "SSS" : pct >= 60 ? "S" : pct >= 35 ? "A" : "B"}

只返回JSON不要其他文字：
{"praise":"...","portrait":"...","match":"...","advice":"...","title":"...","subtitle":"...","level":"..."}`;

  try {
    const resp = await fetch("https://dashscope.aliyuncs.com/compatible-mode/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${QWEN_API_KEY}`,
      },
      body: JSON.stringify({
        model: "qwen-plus",
        messages: [{ role: "user", content: prompt }],
        temperature: 0.9,
      }),
    });
    const data = await resp.json();
    const text = data.choices?.[0]?.message?.content || "";
    const clean = text.replace(/```json|```/g, "").trim();
    return JSON.parse(clean);
  } catch (e) {
    console.error("AI generation failed:", e);
    return null;
  }
}

function getFallbackResult(score, maxScore) {
  const pct = score / maxScore;
  let level, pool;
  if (pct >= 0.8) { level = "SSS"; pool = fallbackResults.SSS; }
  else if (pct >= 0.6) { level = "S"; pool = fallbackResults.S; }
  else if (pct >= 0.35) { level = "A"; pool = fallbackResults.A; }
  else { level = "B"; pool = fallbackResults.B; }
  const pick = pool[Math.floor(Math.random() * pool.length)];
  return { ...pick, level };
}

// ========== COMPONENTS ==========
function FloatingPurple() {
  const items = useMemo(() => Array.from({ length: 24 }, (_, i) => ({
    id: i, left: Math.random() * 100, delay: Math.random() * 12,
    duration: 7 + Math.random() * 8, size: 10 + Math.random() * 16, opacity: 0.2 + Math.random() * 0.3,
    drift: -20 + Math.random() * 40,
  })), []);
  return <>{items.map(p => <div key={p.id} style={{
    position: "fixed", left: `${p.left}%`, bottom: -30, fontSize: p.size,
    animation: `floatUp ${p.duration}s linear ${p.delay}s infinite`,
    pointerEvents: "none", zIndex: 0, opacity: p.opacity, "--drift": `${p.drift}px`,
  }}>💜</div>)}</>;
}

function ProgressBar({ current, total }) {
  const pct = ((current + 1) / total) * 100;
  return <div style={{ marginBottom: 28 }}>
    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
      <span style={{ fontSize: 12, color: "rgba(216,180,254,0.5)", fontWeight: 600, letterSpacing: 1 }}>QUESTION</span>
      <span style={{ fontSize: 12, color: "#D8B4FE", fontWeight: 800 }}>{current + 1}<span style={{ color: "rgba(216,180,254,0.3)" }}> / {total}</span></span>
    </div>
    <div style={{ height: 3, background: "rgba(168,85,247,0.1)", borderRadius: 2, overflow: "hidden" }}>
      <div style={{ height: "100%", width: `${pct}%`, background: "linear-gradient(90deg,#A855F7,#D946EF,#E879F9)", borderRadius: 2, transition: "width 0.5s cubic-bezier(.4,0,.2,1)", boxShadow: "0 0 12px rgba(217,70,239,0.4)" }} />
    </div>
  </div>;
}

function Glass({ children, style }) {
  return <div style={{
    maxWidth: 440, width: "100%", position: "relative", zIndex: 1,
    background: "linear-gradient(145deg, rgba(168,85,247,0.08), rgba(217,70,239,0.04), rgba(168,85,247,0.06))",
    borderRadius: 28, padding: "36px 24px",
    border: "1px solid rgba(216,180,254,0.12)",
    boxShadow: "0 32px 80px rgba(88,28,135,0.25), 0 0 0 1px rgba(168,85,247,0.05) inset, 0 1px 0 rgba(255,255,255,0.04) inset",
    backdropFilter: "blur(40px)", ...style,
  }}>{children}</div>;
}

// ========== SCREENS ==========
function StartScreen({ onStart }) {
  return <Glass>
    <div style={{ textAlign: "center", animation: "fadeUp 0.7s cubic-bezier(.4,0,.2,1)" }}>
      <div style={{ fontSize: 88, marginBottom: 32, animation: "glow 3s ease-in-out infinite", filter: "drop-shadow(0 0 40px rgba(217,70,239,0.5))" }}>💜</div>
      <p style={{
        color: "rgba(216,180,254,0.55)", fontSize: 15, margin: "0 auto 48px", lineHeight: 2.2,
        letterSpacing: 1, maxWidth: 320, animation: "fadeUp 0.7s cubic-bezier(.4,0,.2,1) 0.2s both",
      }}>在我们的人生道路上<br/>或多或少都会遇见过让我们心动的人<br/><br/>有的人很幸运<br/>相遇相知，而后成就一段佳话<br/><br/>而有的人<br/>却留下许多遗憾……</p>
      <button onClick={onStart} style={{ background: "linear-gradient(135deg,#A855F7,#D946EF)", border: "none", borderRadius: 50, padding: "18px 56px", fontSize: 17, fontWeight: 800, color: "#fff", cursor: "pointer", boxShadow: "0 16px 48px rgba(168,85,247,0.35), 0 0 0 1px rgba(255,255,255,0.1) inset", fontFamily: "inherit", letterSpacing: 4, transition: "all 0.3s", animation: "fadeUp 0.7s cubic-bezier(.4,0,.2,1) 0.4s both" }}
        onMouseEnter={e => { e.target.style.transform = "translateY(-3px) scale(1.03)"; e.target.style.boxShadow = "0 20px 56px rgba(168,85,247,0.45)"; }}
        onMouseLeave={e => { e.target.style.transform = "none"; e.target.style.boxShadow = "0 16px 48px rgba(168,85,247,0.35)"; }}
      >开始测试</button>
    </div>
  </Glass>;
}

function QuestionScreen({ questions, currentIndex, onAnswer }) {
  const [selected, setSelected] = useState(null);
  const [leaving, setLeaving] = useState(false);
  const q = questions[currentIndex];
  const letters = ["A", "B", "C", "D"];
  const handlePick = (i) => {
    if (selected !== null) return;
    setSelected(i);
    setTimeout(() => setLeaving(true), 400);
    setTimeout(() => { onAnswer(i); setSelected(null); setLeaving(false); }, 650);
  };
  return <Glass>
    <div style={{ animation: leaving ? "slideOut 0.25s ease forwards" : "slideIn 0.35s cubic-bezier(.4,0,.2,1)" }}>
      <ProgressBar current={currentIndex} total={questions.length} />
      <div style={{ fontSize: 28, marginBottom: 16, filter: "drop-shadow(0 0 12px rgba(217,70,239,0.3))", textAlign: "center" }}>{q.emoji}</div>
      <div style={{ fontSize: 20, fontWeight: 800, color: "#F3E8FF", lineHeight: 1.6, marginBottom: 28, textAlign: "center", letterSpacing: 0.5 }}>{q.question}</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {q.options.map((opt, i) => {
          const picked = selected === i;
          return <button key={i} onClick={() => handlePick(i)} style={{
            display: "flex", alignItems: "center", gap: 14, width: "100%", padding: "15px 18px",
            background: picked ? "linear-gradient(135deg, rgba(217,70,239,0.15), rgba(168,85,247,0.1))" : "rgba(168,85,247,0.03)",
            border: picked ? "1.5px solid rgba(217,70,239,0.4)" : "1.5px solid rgba(216,180,254,0.06)",
            borderRadius: 16, cursor: selected !== null ? "default" : "pointer",
            transition: "all 0.3s cubic-bezier(.4,0,.2,1)", fontFamily: "inherit", fontSize: 14.5,
            color: picked ? "#E9D5FF" : "rgba(216,180,254,0.75)", textAlign: "left",
            transform: picked ? "scale(1.02)" : "scale(1)",
            boxShadow: picked ? "0 4px 24px rgba(217,70,239,0.15)" : "none",
          }}
            onMouseEnter={e => { if (selected === null) { e.currentTarget.style.background = "rgba(168,85,247,0.07)"; e.currentTarget.style.borderColor = "rgba(216,180,254,0.15)"; } }}
            onMouseLeave={e => { if (!picked && selected === null) { e.currentTarget.style.background = "rgba(168,85,247,0.03)"; e.currentTarget.style.borderColor = "rgba(216,180,254,0.06)"; } }}
          >
            <span style={{ width: 30, height: 30, borderRadius: 10, background: picked ? "rgba(217,70,239,0.2)" : "rgba(168,85,247,0.06)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 12, flexShrink: 0, border: picked ? "1px solid rgba(217,70,239,0.3)" : "1px solid rgba(216,180,254,0.08)", color: picked ? "#D946EF" : "rgba(216,180,254,0.4)" }}>{letters[i]}</span>
            <span style={{ flex: 1, lineHeight: 1.5 }}>{opt.text}</span>
          </button>;
        })}
      </div>
    </div>
  </Glass>;
}

function OpenQuestionScreen({ onSubmit }) {
  const [text, setText] = useState("");
  const prompt = useMemo(() => finalQuestionPrompts[Math.floor(Math.random() * finalQuestionPrompts.length)], []);
  return <Glass>
    <div style={{ animation: "slideIn 0.35s cubic-bezier(.4,0,.2,1)" }}>
      <div style={{ textAlign: "center", marginBottom: 28 }}>
        <div style={{ fontSize: 48, marginBottom: 14, filter: "drop-shadow(0 0 24px rgba(217,70,239,0.4))" }}>💌</div>
        <div style={{ fontSize: 12, color: "rgba(217,70,239,0.5)", fontWeight: 700, letterSpacing: 3, marginBottom: 6 }}>FINAL QUESTION</div>
        <div style={{ fontSize: 13, color: "rgba(216,180,254,0.4)", letterSpacing: 1 }}>写给心里的那个人</div>
      </div>
      <div style={{ fontSize: 20, fontWeight: 800, color: "#F3E8FF", lineHeight: 1.6, textAlign: "center", marginBottom: 28 }}>{prompt}</div>
      <textarea value={text} onChange={e => setText(e.target.value)} maxLength={200} placeholder="写下你的心里话..."
        style={{ width: "100%", minHeight: 120, padding: "18px 20px", borderRadius: 18, background: "rgba(168,85,247,0.04)", border: "1.5px solid rgba(216,180,254,0.1)", color: "#F3E8FF", fontSize: 15, fontFamily: "inherit", lineHeight: 1.8, resize: "none", outline: "none", boxSizing: "border-box", transition: "all 0.3s" }}
        onFocus={e => { e.target.style.borderColor = "rgba(217,70,239,0.3)"; e.target.style.boxShadow = "0 0 24px rgba(217,70,239,0.08)"; }}
        onBlur={e => { e.target.style.borderColor = "rgba(216,180,254,0.1)"; e.target.style.boxShadow = "none"; }} />
      <div style={{ display: "flex", justifyContent: "space-between", margin: "10px 0 22px" }}>
        <span style={{ fontSize: 11, color: "rgba(216,180,254,0.25)" }}>{text.length}/200</span>
        <span style={{ fontSize: 11, color: "rgba(216,180,254,0.25)" }}>可以跳过</span>
      </div>
      <button onClick={() => onSubmit(text)} style={{ width: "100%", background: "linear-gradient(135deg,#A855F7,#D946EF)", border: "none", borderRadius: 16, padding: "16px", fontSize: 16, fontWeight: 700, color: "#fff", cursor: "pointer", fontFamily: "inherit", letterSpacing: 2, boxShadow: "0 12px 36px rgba(168,85,247,0.3)", transition: "all 0.3s" }}
        onMouseEnter={e => e.target.style.transform = "translateY(-2px)"} onMouseLeave={e => e.target.style.transform = "none"}
      >{text.trim() ? "✨ 生成我的专属分析" : "跳过，生成分析 →"}</button>
    </div>
  </Glass>;
}

function LoadingScreen() {
  return <Glass>
    <div style={{ textAlign: "center", padding: "40px 0", animation: "fadeUp 0.5s ease" }}>
      <div style={{ fontSize: 56, marginBottom: 20, animation: "glow 2s ease-in-out infinite" }}>🔮</div>
      <div style={{ fontSize: 18, fontWeight: 800, color: "#E9D5FF", marginBottom: 12, letterSpacing: 2 }}>AI 正在解读你的内心...</div>
      <div style={{ fontSize: 13, color: "rgba(216,180,254,0.4)", lineHeight: 1.8 }}>根据你的每一个选择<br/>生成独一无二的爱情分析</div>
      <div style={{ marginTop: 32, display: "flex", gap: 8, justifyContent: "center" }}>
        {[0, 1, 2].map(i => <div key={i} style={{ width: 8, height: 8, borderRadius: "50%", background: "#D946EF", animation: `bounce 1.2s ease-in-out ${i * 0.2}s infinite` }} />)}
      </div>
    </div>
  </Glass>;
}

function ResultScreen({ aiResult, score, maxScore, userAnswer, onRestart }) {
  const pct = Math.round((score / maxScore) * 100);
  const colors = { SSS: ["#D946EF", "#E879F9"], S: ["#A855F7", "#C084FC"], A: ["#818CF8", "#A5B4FC"], B: ["#7C3AED", "#8B5CF6"] };
  const [c1, c2] = colors[aiResult.level] || colors.A;
  const sec = (extra) => ({ background: "rgba(168,85,247,0.04)", borderRadius: 20, padding: "20px 18px", marginBottom: 14, textAlign: "left", border: "1px solid rgba(216,180,254,0.06)", ...extra });
  const lab = { fontSize: 12, fontWeight: 700, color: "#D8B4FE", marginBottom: 10, letterSpacing: 2 };

  return <Glass>
    <div style={{ textAlign: "center", animation: "scaleIn 0.5s cubic-bezier(.4,0,.2,1)" }}>
      <div style={{ fontSize: 64, marginBottom: 10, filter: `drop-shadow(0 0 32px ${c1}88)` }}>💜</div>
      <div style={{ display: "inline-block", background: `linear-gradient(135deg,${c1},${c2})`, borderRadius: 8, padding: "4px 16px", fontSize: 11, fontWeight: 800, color: "#fff", marginBottom: 10, letterSpacing: 3 }}>{aiResult.level}</div>
      <h2 style={{ fontSize: 28, fontWeight: 900, color: "#F3E8FF", margin: "8px 0 4px", letterSpacing: 2 }}>{aiResult.title}</h2>
      <p style={{ color: "rgba(216,180,254,0.4)", fontSize: 13, margin: "0 0 24px", letterSpacing: 1 }}>{aiResult.subtitle}</p>

      <div style={sec({ background: "rgba(168,85,247,0.06)" })}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
          <span style={{ color: "rgba(216,180,254,0.45)", fontSize: 12, letterSpacing: 1 }}>LOVE INDEX</span>
          <span style={{ color: "#E9D5FF", fontWeight: 900, fontSize: 22 }}>{pct}<span style={{ fontSize: 14, opacity: 0.5 }}>%</span></span>
        </div>
        <div style={{ height: 6, background: "rgba(168,85,247,0.08)", borderRadius: 3, overflow: "hidden" }}>
          <div style={{ height: "100%", width: `${pct}%`, borderRadius: 3, animation: "barGrow 1.2s cubic-bezier(.4,0,.2,1)", background: `linear-gradient(90deg,${c1},${c2})`, boxShadow: `0 0 16px ${c1}55` }} />
        </div>
      </div>

      <div style={sec({ background: "linear-gradient(145deg, rgba(217,70,239,0.06), rgba(168,85,247,0.03))", border: "1px solid rgba(217,70,239,0.1)" })}>
        <div style={lab}>✨ 来自爱情大师的话</div>
        <p style={{ color: "rgba(243,232,255,0.85)", fontSize: 14, lineHeight: 2, margin: 0 }}>{aiResult.praise}</p>
      </div>

      {userAnswer && userAnswer.trim() && <div style={sec({ background: "rgba(217,70,239,0.04)", border: "1px solid rgba(217,70,239,0.08)" })}>
        <div style={{ ...lab, color: "#E879F9" }}>💌 你写下的心里话</div>
        <p style={{ color: "rgba(243,232,255,0.65)", fontSize: 14, lineHeight: 1.8, margin: 0, fontStyle: "italic" }}>"{userAnswer}"</p>
      </div>}

      <div style={sec()}>
        <div style={lab}>📖 你的爱情画像</div>
        <p style={{ color: "rgba(216,180,254,0.7)", fontSize: 14, lineHeight: 1.9, margin: 0 }}>{aiResult.portrait}</p>
      </div>

      <div style={sec()}>
        <div style={lab}>💕 你的命定之人</div>
        <p style={{ color: "rgba(216,180,254,0.65)", fontSize: 13.5, lineHeight: 1.8, margin: 0 }}>{aiResult.match}</p>
      </div>

      <div style={sec({ background: `linear-gradient(145deg,${c1}12,${c2}08)`, border: `1px solid ${c1}20`, marginBottom: 28 })}>
        <div style={lab}>💡 给你的爱情忠告</div>
        <p style={{ color: "rgba(243,232,255,0.85)", fontSize: 14, lineHeight: 1.9, margin: 0 }}>{aiResult.advice}</p>
      </div>

      <button onClick={onRestart} style={{ width: "100%", background: "linear-gradient(135deg,#A855F7,#D946EF)", border: "none", borderRadius: 16, padding: "15px", fontSize: 15, fontWeight: 700, color: "#fff", cursor: "pointer", fontFamily: "inherit", boxShadow: `0 8px 28px ${c1}44`, transition: "all 0.3s", letterSpacing: 1 }}
        onMouseEnter={e => e.target.style.transform = "translateY(-2px)"} onMouseLeave={e => e.target.style.transform = "none"}
      >🔄 再测一次（换新题）</button>
      <p style={{ color: "rgba(216,180,254,0.15)", fontSize: 10, marginTop: 24, letterSpacing: 1.5 }}>AI深度解读 · 每次独一无二 · 纯属娱乐</p>
    </div>
  </Glass>;
}

// ========== MAIN ==========
export default function App() {
  const [screen, setScreen] = useState("start");
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [totalScore, setTotalScore] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [userAnswer, setUserAnswer] = useState("");
  const [aiResult, setAiResult] = useState(null);
  const maxScore = 10 * 3;

  const handleStart = () => {
    setQuestions(pickRandom(allQuestions, 10));
    setCurrentIndex(0); setTotalScore(0); setAnswers([]); setUserAnswer(""); setAiResult(null);
    setScreen("quiz");
  };

  const handleAnswer = (optIndex) => {
    const q = questions[currentIndex];
    const opt = q.options[optIndex];
    setTotalScore(s => s + opt.score);
    setAnswers(a => [...a, { question: q.question, answer: opt.text }]);
    if (currentIndex < 9) setCurrentIndex(i => i + 1);
    else setScreen("openQuestion");
  };

  const handleOpenSubmit = async (text) => {
    setUserAnswer(text);
    setScreen("loading");
    const result = await generateAIResult(answers, text, totalScore, maxScore);
    if (result && result.title) {
      setAiResult(result);
    } else {
      setAiResult(getFallbackResult(totalScore, maxScore));
    }
    setScreen("result");
  };

  return <div style={{
    minHeight: "100vh",
    background: "radial-gradient(ellipse at 30% 20%, rgba(168,85,247,0.15) 0%, transparent 50%), radial-gradient(ellipse at 70% 80%, rgba(217,70,239,0.1) 0%, transparent 50%), linear-gradient(180deg, #0C0015 0%, #150025 50%, #0C0015 100%)",
    fontFamily: "'Noto Sans SC','PingFang SC','Microsoft YaHei',sans-serif",
    display: "flex", alignItems: "center", justifyContent: "center",
    padding: "24px 16px", position: "relative", overflow: "hidden",
  }}>
    <link href="https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@400;600;700;900&display=swap" rel="stylesheet" />
    <div style={{ position: "fixed", top: "15%", left: "20%", width: 500, height: 500, borderRadius: "50%", background: "radial-gradient(circle, rgba(168,85,247,0.06) 0%, transparent 60%)", pointerEvents: "none", zIndex: 0, animation: "drift 20s ease-in-out infinite" }} />
    <div style={{ position: "fixed", bottom: "10%", right: "15%", width: 400, height: 400, borderRadius: "50%", background: "radial-gradient(circle, rgba(217,70,239,0.05) 0%, transparent 60%)", pointerEvents: "none", zIndex: 0, animation: "drift 15s ease-in-out infinite reverse" }} />
    <FloatingPurple />

    {screen === "start" && <StartScreen onStart={handleStart} />}
    {screen === "quiz" && <QuestionScreen questions={questions} currentIndex={currentIndex} onAnswer={handleAnswer} />}
    {screen === "openQuestion" && <OpenQuestionScreen onSubmit={handleOpenSubmit} />}
    {screen === "loading" && <LoadingScreen />}
    {screen === "result" && aiResult && <ResultScreen aiResult={aiResult} score={totalScore} maxScore={maxScore} userAnswer={userAnswer} onRestart={handleStart} />}

    <style>{`
      @keyframes fadeUp{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:translateY(0)}}
      @keyframes slideIn{from{opacity:0;transform:translateX(40px)}to{opacity:1;transform:translateX(0)}}
      @keyframes slideOut{from{opacity:1;transform:translateX(0)}to{opacity:0;transform:translateX(-40px)}}
      @keyframes scaleIn{from{opacity:0;transform:scale(0.9)}to{opacity:1;transform:scale(1)}}
      @keyframes floatUp{0%{transform:translateY(0) translateX(0);opacity:0}5%{opacity:0.25}50%{transform:translateY(-50vh) translateX(var(--drift,0px))}95%{opacity:0.25}100%{transform:translateY(-105vh) translateX(calc(var(--drift,0px) * -1));opacity:0}}
      @keyframes barGrow{from{width:0}}
      @keyframes glow{0%,100%{transform:scale(1);filter:drop-shadow(0 0 40px rgba(217,70,239,0.5))}50%{transform:scale(1.05);filter:drop-shadow(0 0 56px rgba(217,70,239,0.7))}}
      @keyframes shimmer{0%{background-position:0% 50%}50%{background-position:100% 50%}100%{background-position:0% 50%}}
      @keyframes bounce{0%,100%{transform:translateY(0);opacity:0.4}50%{transform:translateY(-12px);opacity:1}}
      @keyframes drift{0%,100%{transform:translate(0,0)}50%{transform:translate(30px,-20px)}}
      textarea::placeholder{color:rgba(216,180,254,0.2)}
      ::-webkit-scrollbar{width:3px}::-webkit-scrollbar-track{background:transparent}::-webkit-scrollbar-thumb{background:rgba(168,85,247,0.15);border-radius:3px}
    `}</style>
  </div>;
}
