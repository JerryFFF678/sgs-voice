// 素材数据：武将、技能、台词、卡牌、音效
window.SGS={
 "generals": [
  {
   "id": "wei_jie_caocao",
   "name": "曹操（界）",
   "f": "wei",
   "pack": "标准包",
   "skills": [
    {
     "name": "奸雄",
     "desc": "当你受到伤害后，你可以获得对你造成伤害的牌并摸一张牌。"
    },
    {
     "name": "护驾",
     "desc": "主公技，①当你需要使用或打出【闪】时，你可以令所有其他魏势力角色依次选择是否打出一张【闪】，若有角色打出【闪】，视为你使用或打出一张【闪】；②每回合限一次，当其他魏势力角色于其回合外使用或打出【闪】时，其可以令你摸一张牌。"
    }
   ],
   "lines": [
    {
     "skill": "奸雄",
     "text": "夫英雄者，胸怀大志，腹有良谋！",
     "audio": "audio/gv/wei_jie_caocao.mp3#t=0.35,7.25"
    },
    {
     "skill": "奸雄",
     "text": "燕雀安知鸿鹄之志！",
     "audio": "audio/gv/wei_jie_caocao.mp3#t=7.55,10.84"
    },
    {
     "skill": "护驾",
     "text": "大胆逆贼，谁可擒之！",
     "audio": "audio/gv/wei_jie_caocao.mp3#t=11.14,14.03"
    },
    {
     "skill": "护驾",
     "text": "护卫何在！",
     "audio": "audio/gv/wei_jie_caocao.mp3#t=14.33,16.03"
    },
    {
     "skill": "阵亡",
     "text": "华佗何在……",
     "audio": "audio/gv/wei_jie_caocao.mp3#t=16.33,19.36",
     "death": true
    }
   ]
  },
  {
   "id": "wei_jie_simayi",
   "name": "司马懿（界）",
   "f": "wei",
   "pack": "标准包",
   "skills": [
    {
     "name": "反馈",
     "desc": "当你受到1点伤害后，你可以获得伤害来源的一张牌。"
    },
    {
     "name": "鬼才",
     "desc": "当一名角色的判定牌生效前，你可以打出一张牌代替之。"
    }
   ],
   "lines": [
    {
     "skill": "反馈",
     "text": "哼，正中下怀。",
     "audio": "audio/gv/wei_jie_simayi.mp3#t=0.35,3.41"
    },
    {
     "skill": "反馈",
     "text": "哼，自作孽，不可活。",
     "audio": "audio/gv/wei_jie_simayi.mp3#t=3.71,7.02"
    },
    {
     "skill": "鬼才",
     "text": "才通天地，逆天改命。",
     "audio": "audio/gv/wei_jie_simayi.mp3#t=7.32,10.79"
    },
    {
     "skill": "鬼才",
     "text": "天命难违？哈哈哈哈~",
     "audio": "audio/gv/wei_jie_simayi.mp3#t=11.09,15.4"
    },
    {
     "skill": "阵亡",
     "text": "我的气数，就到这里了吗？",
     "audio": "audio/gv/wei_jie_simayi.mp3#t=15.7,20.27",
     "death": true
    }
   ]
  },
  {
   "id": "wei_jie_xiahoudun",
   "name": "夏侯惇（界）",
   "f": "wei",
   "pack": "标准包",
   "skills": [
    {
     "name": "刚烈",
     "desc": "当你受到1点伤害后，你可以进行一次判定，若结果为：红色，你对伤害来源造成1点伤害；黑色，你弃置伤害来源的一张牌。"
    },
    {
     "name": "清俭",
     "desc": "每回合限一次，当你于你的摸牌阶段外获得牌后，你可以展示任意张牌并将这些牌交给一名其他角色，然后当前回合角色本回合的手牌上限+X（X为给出的牌包含的类别数）。"
    }
   ],
   "lines": [
    {
     "skill": "刚烈",
     "text": "哪个敢动我！",
     "audio": "audio/gv/wei_jie_xiahoudun.mp3#t=0.35,1.55"
    },
    {
     "skill": "刚烈",
     "text": "伤我者，十倍奉还！",
     "audio": "audio/gv/wei_jie_xiahoudun.mp3#t=1.85,4.12"
    },
    {
     "skill": "清俭",
     "text": "福生于清俭，德生于卑退。",
     "audio": "audio/gv/wei_jie_xiahoudun.mp3#t=4.42,8.23"
    },
    {
     "skill": "清俭",
     "text": "钱财乃身外之物。",
     "audio": "audio/gv/wei_jie_xiahoudun.mp3#t=8.53,10.7"
    },
    {
     "skill": "阵亡",
     "text": "诸多败绩，有负丞相重托。",
     "audio": "audio/gv/wei_jie_xiahoudun.mp3#t=11.0,15.55",
     "death": true
    }
   ]
  },
  {
   "id": "wei_jie_zhangliao",
   "name": "张辽（界）",
   "f": "wei",
   "pack": "标准包",
   "skills": [
    {
     "name": "突袭",
     "desc": "摸牌阶段，你可以少摸任意张牌，然后获得等量名其他角色的各一张手牌。"
    }
   ],
   "lines": [
    {
     "skill": "突袭",
     "text": "快马突袭，占尽先机。",
     "audio": "audio/gv/wei_jie_zhangliao.mp3#t=0.35,2.88"
    },
    {
     "skill": "突袭",
     "text": "马似飞影，枪如霹雳。",
     "audio": "audio/gv/wei_jie_zhangliao.mp3#t=3.18,5.82"
    },
    {
     "skill": "阵亡",
     "text": "被敌人占了先机，呃。",
     "audio": "audio/gv/wei_jie_zhangliao.mp3#t=6.12,8.84",
     "death": true
    }
   ]
  },
  {
   "id": "wei_jie_xuchu",
   "name": "许褚（界）",
   "f": "wei",
   "pack": "标准包",
   "skills": [
    {
     "name": "裸衣",
     "desc": "摸牌阶段开始时，你亮出牌堆顶的三张牌，然后你可以获得其中的基本牌、武器牌和【决斗】。若如此做，你放弃摸牌，且直到你的下个回合开始，你为伤害来源的【杀】或【决斗】造成的基础伤害值+1。"
    }
   ],
   "lines": [
    {
     "skill": "裸衣",
     "text": "废话少说，放马过来吧。",
     "audio": "audio/gv/wei_jie_xuchu.mp3#t=0.35,2.8"
    },
    {
     "skill": "裸衣",
     "text": "过来打一架，对，就是你！",
     "audio": "audio/gv/wei_jie_xuchu.mp3#t=3.1,5.98"
    },
    {
     "skill": "阵亡",
     "text": "丞相，末将尽力了！",
     "audio": "audio/gv/wei_jie_xuchu.mp3#t=6.28,9.93",
     "death": true
    }
   ]
  },
  {
   "id": "wei_jie_guojia",
   "name": "郭嘉（界）",
   "f": "wei",
   "pack": "标准包",
   "skills": [
    {
     "name": "天妒",
     "desc": "当你的判定牌生效后，你可以获得之。"
    },
    {
     "name": "遗计",
     "desc": "当你受到1点伤害后，你可以摸两张牌，然后你可以将至多两张手牌分配给其他角色。"
    }
   ],
   "lines": [
    {
     "skill": "天妒",
     "text": "那…就这样吧…",
     "audio": "audio/gv/wei_jie_guojia.mp3#t=0.35,2.73"
    },
    {
     "skill": "天妒",
     "text": "天意如此吗…",
     "audio": "audio/gv/wei_jie_guojia.mp3#t=3.03,4.83"
    },
    {
     "skill": "遗计",
     "text": "锦囊妙策，终定社稷。",
     "audio": "audio/gv/wei_jie_guojia.mp3#t=5.13,8.84"
    },
    {
     "skill": "遗计",
     "text": "依此计行，辽东可定。",
     "audio": "audio/gv/wei_jie_guojia.mp3#t=9.14,12.71"
    },
    {
     "skill": "阵亡",
     "text": "（咳嗽声）",
     "audio": "audio/gv/wei_jie_guojia.mp3#t=13.01,15.08",
     "death": true
    }
   ]
  },
  {
   "id": "wei_jie_zhenji",
   "name": "甄姬（界）",
   "f": "wei",
   "pack": "标准包",
   "skills": [
    {
     "name": "洛神",
     "desc": "准备阶段，你可以进行一次判定，若结果为黑色，你获得此牌并可以重复此流程（以此法获得的牌不计入本回合的手牌上限）。"
    },
    {
     "name": "倾国",
     "desc": "你可以将一张黑色手牌当【闪】使用或打出。"
    }
   ],
   "lines": [
    {
     "skill": "洛神",
     "text": "屏翳收风，川后静波。",
     "audio": "audio/gv/wei_jie_zhenji.mp3#t=9.41,13.85"
    },
    {
     "skill": "洛神",
     "text": "冯夷鸣鼓，女娲清歌。",
     "audio": "audio/gv/wei_jie_zhenji.mp3#t=14.15,18.43"
    },
    {
     "skill": "倾国",
     "text": "肩若削成，腰如约素。",
     "audio": "audio/gv/wei_jie_zhenji.mp3#t=0.35,4.61"
    },
    {
     "skill": "倾国",
     "text": "延颈秀项，皓质呈露。",
     "audio": "audio/gv/wei_jie_zhenji.mp3#t=4.91,9.11"
    }
   ]
  },
  {
   "id": "shu_jie_liubei",
   "name": "刘备（界）",
   "f": "shu",
   "pack": "标准包",
   "skills": [
    {
     "name": "仁德",
     "desc": "出牌阶段每名角色限一次，你可以交给一名其他角色任意张手牌，若你此次给出了本阶段的第二张“仁德”牌，你可以视为使用一张基本牌。"
    },
    {
     "name": "激将",
     "desc": "主公技，①当你需要使用或打出【杀】时，你可以令所有其他蜀势力角色依次选择是否打出一张【杀】，若有角色打出【杀】，视为你使用或打出此【杀】；②每回合限一次，当其他蜀势力角色于其回合外使用或打出【杀】时，其可以令你摸一张牌。"
    }
   ],
   "lines": [
    {
     "skill": "仁德",
     "text": "施仁布泽，乃我大汉立国之本！",
     "audio": "audio/gv/shu_jie_liubei.mp3#t=0.35,4.95"
    },
    {
     "skill": "仁德",
     "text": "同心同德，救困扶危！",
     "audio": "audio/gv/shu_jie_liubei.mp3#t=5.25,8.46"
    },
    {
     "skill": "激将",
     "text": "哪位将军，替我拿下此贼！",
     "audio": "audio/gv/shu_jie_liubei.mp3#t=8.76,11.37"
    },
    {
     "skill": "激将",
     "text": "欺我军无人乎！？",
     "audio": "audio/gv/shu_jie_liubei.mp3#t=11.67,13.5"
    },
    {
     "skill": "阵亡",
     "text": "汉室未兴，祖宗未耀，朕实不忍此时西去。",
     "audio": "audio/gv/shu_jie_liubei.mp3#t=13.8,22.87",
     "death": true
    }
   ]
  },
  {
   "id": "shu_jie_guanyu",
   "name": "关羽（界）",
   "f": "shu",
   "pack": "标准包",
   "skills": [
    {
     "name": "武圣",
     "desc": "①你可以将一张红色牌当【杀】使用或打出；②你使用♦【杀】无距离限制。"
    },
    {
     "name": "义绝",
     "desc": "出牌阶段限一次，你可以弃置一张牌，令一名其他角色展示一张手牌。若此牌为红色，你获得此牌且你可以令其回复1点体力；若此牌为黑色，本回合：其所有非锁定技失效且不能使用或打出手牌、你使用♥【杀】对其造成的伤害+1。"
    }
   ],
   "lines": [
    {
     "skill": "武圣",
     "text": "刀锋所向，战无不克！",
     "audio": "audio/gv/shu_jie_guanyu.mp3#t=6.33,8.99"
    },
    {
     "skill": "武圣",
     "text": "逆贼！哪里走！",
     "audio": "audio/gv/shu_jie_guanyu.mp3#t=9.29,11.35"
    },
    {
     "skill": "义绝",
     "text": "恩已断，义当绝。",
     "audio": "audio/gv/shu_jie_guanyu.mp3#t=0.35,2.99"
    },
    {
     "skill": "义绝",
     "text": "关某向来恩怨分明。",
     "audio": "audio/gv/shu_jie_guanyu.mp3#t=3.29,6.03"
    },
    {
     "skill": "阵亡",
     "text": "桃园一拜，恩义常在。",
     "audio": "audio/gv/shu_jie_guanyu.mp3#t=11.65,16.22",
     "death": true
    }
   ]
  },
  {
   "id": "shu_jie_zhangfei",
   "name": "张飞（界）",
   "f": "shu",
   "pack": "标准包",
   "skills": [
    {
     "name": "咆哮",
     "desc": "锁定技，①你使用【杀】无次数限制；②当你使用的【杀】被其他角色使用【闪】抵消后，你本回合下一次使用【杀】造成伤害时，此伤害+1。"
    },
    {
     "name": "替身",
     "desc": "限定技，准备阶段，你可以将体力回复至体力上限，摸以此法回复的体力值数张牌。"
    }
   ],
   "lines": [
    {
     "skill": "咆哮",
     "text": "喝啊！",
     "audio": "audio/gv/shu_jie_zhangfei.mp3#t=0.35,1.21"
    },
    {
     "skill": "咆哮",
     "text": "今必斩汝马下！",
     "audio": "audio/gv/shu_jie_zhangfei.mp3#t=1.51,3.78"
    },
    {
     "skill": "替身",
     "text": "欺我无谋？定要尔等血偿！",
     "audio": "audio/gv/shu_jie_zhangfei.mp3#t=4.08,7.76"
    },
    {
     "skill": "替身",
     "text": "谁还敢过来一战！",
     "audio": "audio/gv/shu_jie_zhangfei.mp3#t=8.06,10.13"
    },
    {
     "skill": "阵亡",
     "text": "桃园一拜，此生无憾！",
     "audio": "audio/gv/shu_jie_zhangfei.mp3#t=10.43,15.96",
     "death": true
    }
   ]
  },
  {
   "id": "shu_jie_zhugeliang",
   "name": "诸葛亮（界）",
   "f": "shu",
   "pack": "标准包",
   "skills": [
    {
     "name": "观星",
     "desc": "准备阶段，你可以观看牌堆顶的五张牌（当存活角色数小于4时改为三张），然后将这些牌以任意顺序置于牌堆顶或牌堆底。若你将这些牌均置于牌堆底，你可以于结束阶段再次“观星”。"
    },
    {
     "name": "空城",
     "desc": "锁定技，若你没有手牌，你不能成为【杀】或【决斗】的目标。"
    }
   ],
   "lines": [
    {
     "skill": "观星",
     "text": "天星之变，吾窥探一二。",
     "audio": "audio/gv/shu_jie_zhugeliang.mp3#t=10.25,15.39"
    },
    {
     "skill": "观星",
     "text": "星途莫测，细细推敲。",
     "audio": "audio/gv/shu_jie_zhugeliang.mp3#t=15.69,20.18"
    },
    {
     "skill": "空城",
     "text": "淡然相对，转危为安。",
     "audio": "audio/gv/shu_jie_zhugeliang.mp3#t=0.35,5.0"
    },
    {
     "skill": "空城",
     "text": "绝处逢生，此招慎用。",
     "audio": "audio/gv/shu_jie_zhugeliang.mp3#t=5.3,9.95"
    }
   ]
  },
  {
   "id": "shu_jie_zhaoyun",
   "name": "赵云（界）",
   "f": "shu",
   "pack": "标准包",
   "skills": [
    {
     "name": "龙胆",
     "desc": "你可以将一张【杀】当【闪】、【闪】当【杀】、【酒】当【桃】、【桃】当【酒】使用或打出。"
    },
    {
     "name": "涯角",
     "desc": "当你于回合外使用或打出手牌时，你可以亮出牌堆顶的一张牌，然后若这两张牌类别相同，则你将之交给一名角色或放回牌堆顶，否则你可以弃置一名攻击范围内包含你的其他角色区域里的一张牌并将亮出的牌放回牌堆顶。"
    }
   ],
   "lines": [
    {
     "skill": "龙胆",
     "text": "进退自如，游刃有余。",
     "audio": "audio/gv/shu_jie_zhaoyun.mp3#t=7.14,9.72"
    },
    {
     "skill": "龙胆",
     "text": "龙威虎胆，斩敌破阵。",
     "audio": "audio/gv/shu_jie_zhaoyun.mp3#t=10.02,12.82"
    },
    {
     "skill": "涯角",
     "text": "遍寻天下，但求一败！",
     "audio": "audio/gv/shu_jie_zhaoyun.mp3#t=0.35,3.43"
    },
    {
     "skill": "涯角",
     "text": "策马驱前，斩敌当先。",
     "audio": "audio/gv/shu_jie_zhaoyun.mp3#t=3.73,6.84"
    },
    {
     "skill": "阵亡",
     "text": "你们谁，还敢再上！",
     "audio": "audio/gv/shu_jie_zhaoyun.mp3#t=13.12,15.99",
     "death": true
    }
   ]
  },
  {
   "id": "shu_jie_machao",
   "name": "马超（界）",
   "f": "shu",
   "pack": "标准包",
   "skills": [
    {
     "name": "马术",
     "desc": "锁定技，你计算与其他角色的距离-1。"
    },
    {
     "name": "铁骑",
     "desc": "当你使用【杀】指定一名角色为目标后，你可以令其本回合所有非锁定技失效，然后你进行一次判定，除非该角色弃置一张与判定结果花色相同的牌，否则其不能使用【闪】响应此【杀】。"
    }
   ],
   "lines": [
    {
     "skill": "铁骑",
     "text": "敌人阵型已乱！随我杀啊啊啊啊啊！",
     "audio": "audio/gv/shu_jie_machao.mp3#t=0.35,4.14"
    },
    {
     "skill": "铁骑",
     "text": "目标敌阵，全军突击！",
     "audio": "audio/gv/shu_jie_machao.mp3#t=4.44,7.39"
    },
    {
     "skill": "阵亡",
     "text": "请将我，葬在西凉。",
     "audio": "audio/gv/shu_jie_machao.mp3#t=7.69,11.58",
     "death": true
    }
   ]
  },
  {
   "id": "shu_jie_huangyueying",
   "name": "黄月英（界）",
   "f": "shu",
   "pack": "标准包",
   "skills": [
    {
     "name": "集智",
     "desc": "当你使用一张非转化的锦囊牌时，你可以摸一张牌。若此牌为基本牌，你可以弃置此牌，令你本回合的手牌上限+1。"
    },
    {
     "name": "奇才",
     "desc": "锁定技，①你使用锦囊牌无距离限制；②当其他角色弃置你装备区里的防具牌和宝物牌时，取消之。"
    }
   ],
   "lines": [
    {
     "skill": "集智",
     "text": "得上通，智集心。",
     "audio": "audio/gv/shu_jie_huangyueying.mp3#t=7.16,10.16"
    },
    {
     "skill": "集智",
     "text": "集万千才智，制巧具显用。",
     "audio": "audio/gv/shu_jie_huangyueying.mp3#t=10.46,14.59"
    },
    {
     "skill": "奇才",
     "text": "吾之才学，不逊先生分毫。",
     "audio": "audio/gv/shu_jie_huangyueying.mp3#t=0.35,3.82"
    },
    {
     "skill": "奇才",
     "text": "女子之才，蕙质兰心。",
     "audio": "audio/gv/shu_jie_huangyueying.mp3#t=4.12,6.86"
    },
    {
     "skill": "阵亡",
     "text": "我的面容，有吓到你吗？",
     "audio": "audio/gv/shu_jie_huangyueying.mp3#t=14.89,17.75",
     "death": true
    }
   ]
  },
  {
   "id": "wu_jie_sunquan",
   "name": "孙权（界）",
   "f": "wu",
   "pack": "标准包",
   "skills": [
    {
     "name": "制衡",
     "desc": "出牌阶段限一次，你可以弃置任意张牌，然后摸等量的牌（若你以此法弃置了所有的手牌，则多摸一张牌）。"
    },
    {
     "name": "救援",
     "desc": "主公技，当其他吴势力角色于其回合内回复体力时，若其体力值不小于你，该角色可以改为令你回复1点体力，然后其摸一张牌。"
    }
   ],
   "lines": [
    {
     "skill": "制衡",
     "text": "制衡互牵，大局可安。",
     "audio": "audio/gv/wu_jie_sunquan.mp3#t=0.35,4.48"
    },
    {
     "skill": "制衡",
     "text": "不急不躁，稳谋应对。",
     "audio": "audio/gv/wu_jie_sunquan.mp3#t=4.78,8.59"
    },
    {
     "skill": "救援",
     "text": "你们真是朕的得力干将。",
     "audio": "audio/gv/wu_jie_sunquan.mp3#t=8.89,12.67"
    },
    {
     "skill": "救援",
     "text": "有爱卿在，朕无烦忧。",
     "audio": "audio/gv/wu_jie_sunquan.mp3#t=12.97,17.1"
    },
    {
     "skill": "阵亡",
     "text": "锦绣江东，岂能失于我手？",
     "audio": "audio/gv/wu_jie_sunquan.mp3#t=17.4,22.23",
     "death": true
    }
   ]
  },
  {
   "id": "wu_jie_ganning",
   "name": "甘宁（界）",
   "f": "wu",
   "pack": "标准包",
   "skills": [
    {
     "name": "奇袭",
     "desc": "出牌阶段，你可以将一张黑色牌当【过河拆桥】使用。"
    },
    {
     "name": "奋威",
     "desc": "限定技，当一张锦囊牌指定至少两个目标后，你可以令此牌对其中任意名目标角色无效。"
    }
   ],
   "lines": [
    {
     "skill": "奇袭",
     "text": "弟兄们，准备动手！",
     "audio": "audio/gv/wu_jie_ganning.mp3#t=0.35,2.13"
    },
    {
     "skill": "奇袭",
     "text": "你用不了这么多了！",
     "audio": "audio/gv/wu_jie_ganning.mp3#t=2.43,3.97"
    },
    {
     "skill": "奋威",
     "text": "奋勇当先，威名远扬！",
     "audio": "audio/gv/wu_jie_ganning.mp3#t=4.27,6.93"
    },
    {
     "skill": "奋威",
     "text": "哼！敢欺我东吴无人？",
     "audio": "audio/gv/wu_jie_ganning.mp3#t=7.23,9.6"
    },
    {
     "skill": "阵亡",
     "text": "别管我，继续…上…",
     "audio": "audio/gv/wu_jie_ganning.mp3#t=9.9,13.4",
     "death": true
    }
   ]
  },
  {
   "id": "wu_jie_lvmeng",
   "name": "吕蒙（界）",
   "f": "wu",
   "pack": "标准包",
   "skills": [
    {
     "name": "克己",
     "desc": "若你未于本回合的出牌阶段内使用或打出过【杀】，你可以跳过弃牌阶段。"
    },
    {
     "name": "勤学",
     "desc": "觉醒技，准备阶段或结束阶段，若你的手牌数减体力值至少为2，你减1点体力上限并选择一项：1.摸两张牌；2.回复1点体力。若如此做，你获得技能“攻心”。"
    },
    {
     "name": "博图",
     "desc": "每轮限X次（X为存活角色数且至多为3），回合结束时，若本回合置入弃牌堆的牌中包含四种花色，你可以执行一个额外的回合。"
    },
    {
     "name": "攻心",
     "desc": "出牌阶段限一次，你可以观看一名其他角色的手牌，然后你可以展示其中一张♥牌并选择一项：1.弃置此牌；2.将此牌置于牌堆顶。"
    }
   ],
   "lines": [
    {
     "skill": "克己",
     "text": "蓄力待时，不争首功。",
     "audio": "audio/gv/wu_jie_lvmeng.mp3#t=0.35,3.72"
    },
    {
     "skill": "克己",
     "text": "最好的机会，还在等着我…",
     "audio": "audio/gv/wu_jie_lvmeng.mp3#t=4.02,6.89"
    },
    {
     "skill": "勤学",
     "text": "兵书熟读，了然于胸。",
     "audio": "audio/gv/wu_jie_lvmeng.mp3#t=7.19,10.3"
    },
    {
     "skill": "勤学",
     "text": "勤以修身，学以报国。",
     "audio": "audio/gv/wu_jie_lvmeng.mp3#t=10.6,14.31"
    },
    {
     "skill": "博图",
     "text": "时机已到，全军出击！",
     "audio": "audio/gv/wu_jie_lvmeng.mp3#t=14.61,17.58"
    },
    {
     "skill": "博图",
     "text": "今日起兵，渡江攻敌！",
     "audio": "audio/gv/wu_jie_lvmeng.mp3#t=17.88,20.78"
    },
    {
     "skill": "攻心",
     "text": "洞若观火，运筹帷幄。",
     "audio": "audio/gv/wu_jie_lvmeng.mp3#t=21.08,24.76"
    },
    {
     "skill": "攻心",
     "text": "哼，早知如此。",
     "audio": "audio/gv/wu_jie_lvmeng.mp3#t=25.06,27.49"
    },
    {
     "skill": "阵亡",
     "text": "你，给我等着。",
     "audio": "audio/gv/wu_jie_lvmeng.mp3#t=27.79,31.0",
     "death": true
    }
   ]
  },
  {
   "id": "wu_jie_huanggai",
   "name": "黄盖（界）",
   "f": "wu",
   "pack": "标准包",
   "skills": [
    {
     "name": "苦肉",
     "desc": "出牌阶段限一次，你可以弃置一张牌，失去1点体力。"
    },
    {
     "name": "诈降",
     "desc": "锁定技，当你失去1点体力后，你摸三张牌，然后若此时是你的出牌阶段，你本阶段：使用红色【杀】无距离限制且不能被【闪】响应、使用【杀】的次数上限+1。"
    }
   ],
   "lines": [
    {
     "skill": "苦肉",
     "text": "我这把老骨头，不算什么！",
     "audio": "audio/gv/wu_jie_huanggai.mp3#t=0.35,3.77"
    },
    {
     "skill": "苦肉",
     "text": "为成大义，死不足惜！",
     "audio": "audio/gv/wu_jie_huanggai.mp3#t=4.07,7.62"
    },
    {
     "skill": "诈降",
     "text": "铁索连舟而行，东吴水师可破！",
     "audio": "audio/gv/wu_jie_huanggai.mp3#t=7.92,11.97"
    },
    {
     "skill": "诈降",
     "text": "两军阵前，不斩降将！",
     "audio": "audio/gv/wu_jie_huanggai.mp3#t=12.27,15.4"
    },
    {
     "skill": "阵亡",
     "text": "盖，有负公瑾重托。",
     "audio": "audio/gv/wu_jie_huanggai.mp3#t=15.7,19.83",
     "death": true
    }
   ]
  },
  {
   "id": "wu_jie_zhouyu",
   "name": "周瑜（界）",
   "f": "wu",
   "pack": "标准包",
   "skills": [
    {
     "name": "英姿",
     "desc": "锁定技，①摸牌阶段，你多摸一张牌；②你的手牌上限等于X（X为你的体力上限）。"
    },
    {
     "name": "反间",
     "desc": "出牌阶段限一次，你可以展示一张手牌并交给一名其他角色，然后令其选择一项：1.展示所有手牌，弃置与此牌花色相同的所有牌；2.失去1点体力。"
    }
   ],
   "lines": [
    {
     "skill": "英姿",
     "text": "伯符，且看我这一手！",
     "audio": "audio/gv/wu_jie_zhouyu.mp3#t=7.5,9.67"
    },
    {
     "skill": "英姿",
     "text": "哈哈哈哈哈哈哈哈哈！",
     "audio": "audio/gv/wu_jie_zhouyu.mp3#t=9.97,11.77"
    },
    {
     "skill": "反间",
     "text": "抉择吧，在苦与痛的地狱中！",
     "audio": "audio/gv/wu_jie_zhouyu.mp3#t=0.35,3.51"
    },
    {
     "skill": "反间",
     "text": "与我为敌，就当这般生不如死！",
     "audio": "audio/gv/wu_jie_zhouyu.mp3#t=3.81,7.2"
    },
    {
     "skill": "阵亡",
     "text": "既生瑜，何生亮；既生瑜，何生亮！",
     "audio": "audio/gv/wu_jie_zhouyu.mp3#t=12.07,21.21",
     "death": true
    }
   ]
  },
  {
   "id": "wu_jie_daqiao",
   "name": "大乔（界）",
   "f": "wu",
   "pack": "标准包",
   "skills": [
    {
     "name": "国色",
     "desc": "出牌阶段限一次，你可以选择一项：1.将一张♦牌当【乐不思蜀】使用；2.弃置一张♦牌，并弃置场上的一张【乐不思蜀】。选择结束后，你摸一张牌。"
    },
    {
     "name": "流离",
     "desc": "当你成为其他角色使用【杀】的目标时，你可以弃置一张牌，将此【杀】转移给你攻击范围内的另一名其他角色。"
    }
   ],
   "lines": [
    {
     "skill": "国色",
     "text": "旅途劳顿，请下马休整吧~",
     "audio": "audio/gv/wu_jie_daqiao.mp3#t=0.35,2.96"
    },
    {
     "skill": "国色",
     "text": "还没到休息的时候！",
     "audio": "audio/gv/wu_jie_daqiao.mp3#t=3.26,5.01"
    },
    {
     "skill": "流离",
     "text": "帮帮人家嘛~",
     "audio": "audio/gv/wu_jie_daqiao.mp3#t=5.31,6.75"
    },
    {
     "skill": "流离",
     "text": "伯符不在身边，我要自己保重！",
     "audio": "audio/gv/wu_jie_daqiao.mp3#t=7.05,10.0"
    },
    {
     "skill": "阵亡",
     "text": "伯符，再也没人能欺负我了。",
     "audio": "audio/gv/wu_jie_daqiao.mp3#t=10.3,13.87",
     "death": true
    }
   ]
  },
  {
   "id": "wu_jie_luxun",
   "name": "陆逊（界）",
   "f": "wu",
   "pack": "标准包",
   "skills": [
    {
     "name": "谦逊",
     "desc": "当一张延时锦囊牌或其他角色使用的普通锦囊牌对你生效时，若你是此牌的唯一目标，你可以将所有手牌置于你的武将牌上，然后你于当前回合结束时获得之。"
    },
    {
     "name": "连营",
     "desc": "当你失去最后的手牌后，你可以令至多X名角色各摸一张牌（X为你此次失去的手牌数）。"
    }
   ],
   "lines": [
    {
     "skill": "谦逊",
     "text": "满招损，谦受益。",
     "audio": "audio/gv/wu_jie_luxun.mp3#t=0.35,3.95"
    },
    {
     "skill": "谦逊",
     "text": "谦谦君子，温润如玉。",
     "audio": "audio/gv/wu_jie_luxun.mp3#t=4.25,7.78"
    },
    {
     "skill": "连营",
     "text": "生生不息，源源不绝。",
     "audio": "audio/gv/wu_jie_luxun.mp3#t=8.08,11.92"
    },
    {
     "skill": "连营",
     "text": "失之淡然，得之坦然。",
     "audio": "audio/gv/wu_jie_luxun.mp3#t=12.22,15.53"
    },
    {
     "skill": "阵亡",
     "text": "我的未竟之业……",
     "audio": "audio/gv/wu_jie_luxun.mp3#t=15.83,18.29",
     "death": true
    }
   ]
  },
  {
   "id": "wu_jie_sunshangxiang",
   "name": "孙尚香（界）",
   "f": "wu",
   "pack": "标准包",
   "skills": [
    {
     "name": "结姻",
     "desc": "出牌阶段限一次，你可以选择一名男性角色，然后你弃置一张手牌或将一张装备牌置入其装备区。若如此做，你与其之中体力值较高的角色摸一张牌，体力值较低的角色回复1点体力。"
    },
    {
     "name": "枭姬",
     "desc": "当你失去装备区里的一张牌后，你可以摸两张牌。"
    }
   ],
   "lines": [
    {
     "skill": "结姻",
     "text": "随夫嫁娶，宜室宜家。",
     "audio": "audio/gv/wu_jie_sunshangxiang.mp3#t=6.04,8.65"
    },
    {
     "skill": "结姻",
     "text": "得遇夫君，妾身福分。",
     "audio": "audio/gv/wu_jie_sunshangxiang.mp3#t=8.95,11.53"
    },
    {
     "skill": "枭姬",
     "text": "我会的武器可多着呢！",
     "audio": "audio/gv/wu_jie_sunshangxiang.mp3#t=0.35,2.65"
    },
    {
     "skill": "枭姬",
     "text": "剑利弓疾，你可打不过我！",
     "audio": "audio/gv/wu_jie_sunshangxiang.mp3#t=2.95,5.74"
    },
    {
     "skill": "阵亡",
     "text": "哎呀，这次弓箭射歪了。",
     "audio": "audio/gv/wu_jie_sunshangxiang.mp3#t=11.83,15.36",
     "death": true
    }
   ]
  },
  {
   "id": "qun_jie_huatuo",
   "name": "华佗（界）",
   "f": "qun",
   "pack": "标准包",
   "skills": [
    {
     "name": "急救",
     "desc": "你的回合外，你可以将一张红色牌当【桃】使用。"
    },
    {
     "name": "除疠",
     "desc": "出牌阶段限一次，你可以选择任意名势力各不相同的其他角色，然后弃置你和这些角色的各一张牌。因此被弃置♠牌的角色各摸一张牌。"
    }
   ],
   "lines": [
    {
     "skill": "急救",
     "text": "救死扶伤，悬壶济世。",
     "audio": "audio/gv/qun_jie_huatuo.mp3#t=0.35,5.02"
    },
    {
     "skill": "急救",
     "text": "妙手仁心，药到病除。",
     "audio": "audio/gv/qun_jie_huatuo.mp3#t=5.32,10.16"
    },
    {
     "skill": "除疠",
     "text": "病去如抽丝。",
     "audio": "audio/gv/qun_jie_huatuo.mp3#t=10.46,14.37"
    },
    {
     "skill": "除疠",
     "text": "病入膏肓，需下猛药。",
     "audio": "audio/gv/qun_jie_huatuo.mp3#t=14.67,19.5"
    },
    {
     "skill": "青囊",
     "text": "舒经活络，方解病痛之苦。",
     "audio": "audio/gv/qun_jie_huatuo.mp3#t=19.8,26.31"
    },
    {
     "skill": "青囊",
     "text": "悬丝诊脉，丸剂可医。",
     "audio": "audio/gv/qun_jie_huatuo.mp3#t=26.61,32.14"
    },
    {
     "skill": "阵亡",
     "text": "生老病死，命不可违。",
     "audio": "audio/gv/qun_jie_huatuo.mp3#t=32.44,38.77",
     "death": true
    }
   ]
  },
  {
   "id": "qun_jie_lvbu",
   "name": "吕布（界）",
   "f": "qun",
   "pack": "标准包",
   "skills": [
    {
     "name": "无双",
     "desc": "锁定技，①当你使用【杀】指定一名角色为目标后，其需连续使用两张【闪】才能抵消；②当你使用【决斗】指定其他角色为目标后，或成为其他角色使用【决斗】的目标后，其每次响应需连续打出两张【杀】。"
    },
    {
     "name": "利驭",
     "desc": "当你使用【杀】对其他角色造成伤害后，你可以获得其区域内的一张牌，若你获得的牌不为装备牌，则其摸一张牌，否则视为你对该角色指定的另一名其他角色使用一张【决斗】。"
    }
   ],
   "lines": [
    {
     "skill": "无双",
     "text": "还有哪个敢挑战我！",
     "audio": "audio/gv/qun_jie_lvbu.mp3#t=6.83,9.59"
    },
    {
     "skill": "无双",
     "text": "三个齐上，也不是我的对手！",
     "audio": "audio/gv/qun_jie_lvbu.mp3#t=9.89,13.18"
    },
    {
     "skill": "无双",
     "text": "这天下，舍我其谁！",
     "audio": "audio/gv/qun_jie_lvbu.mp3#t=13.48,16.8"
    },
    {
     "skill": "利驭",
     "text": "大丈夫相时而动。",
     "audio": "audio/gv/qun_jie_lvbu.mp3#t=0.35,3.01"
    },
    {
     "skill": "利驭",
     "text": "人不为己，天诛地灭。",
     "audio": "audio/gv/qun_jie_lvbu.mp3#t=3.31,6.53"
    },
    {
     "skill": "阵亡",
     "text": "我竟然输了，不可能。",
     "audio": "audio/gv/qun_jie_lvbu.mp3#t=17.1,20.44",
     "death": true
    }
   ]
  },
  {
   "id": "qun_jie_diaochan",
   "name": "貂蝉（界）",
   "f": "qun",
   "pack": "标准包",
   "skills": [
    {
     "name": "离间",
     "desc": "出牌阶段限一次，你可以弃置一张牌，依次选择两名男性其他角色，令后者视为对前者使用一张不能被响应的【决斗】。"
    },
    {
     "name": "闭月",
     "desc": "结束阶段，若你有/没有手牌，你可以摸一/两张牌。"
    }
   ],
   "lines": [
    {
     "skill": "离间",
     "text": "这场比赛，将军可要赢哦~",
     "audio": "audio/gv/qun_jie_diaochan.mp3#t=0.35,3.56"
    },
    {
     "skill": "离间",
     "text": "赢家，才能得到我。",
     "audio": "audio/gv/qun_jie_diaochan.mp3#t=3.86,6.47"
    },
    {
     "skill": "闭月",
     "text": "水映月明，芙蓉照倩影。",
     "audio": "audio/gv/qun_jie_diaochan.mp3#t=6.77,10.66"
    },
    {
     "skill": "闭月",
     "text": "梦蝶幻月，如沫虚妄。",
     "audio": "audio/gv/qun_jie_diaochan.mp3#t=10.96,14.56"
    },
    {
     "skill": "阵亡",
     "text": "我的任务，终于完成了……",
     "audio": "audio/gv/qun_jie_diaochan.mp3#t=14.86,18.1",
     "death": true
    }
   ]
  },
  {
   "id": "qun_jie_huaxiong",
   "name": "华雄（界）",
   "f": "qun",
   "pack": "标准包",
   "skills": [
    {
     "name": "耀武",
     "desc": "锁定技，当你受到牌造成的伤害时，若此牌为红色，则伤害来源摸一张牌，否则你摸一张牌。"
    },
    {
     "name": "势斩",
     "desc": "（概述，未能核对原文）限定技，准备阶段或结束阶段，你可以令攻击范围内含有你的所有其他角色依次视为对你使用一张【决斗】。"
    }
   ],
   "lines": [
    {
     "skill": "耀武",
     "text": "这些杂兵，我有何惧！",
     "audio": "audio/gv/qun_jie_huaxiong.mp3#t=5.44,8.55"
    },
    {
     "skill": "耀武",
     "text": "有吾在此，解太师烦忧。",
     "audio": "audio/gv/qun_jie_huaxiong.mp3#t=8.85,12.89"
    },
    {
     "skill": "势斩",
     "text": "看你能坚持几个回合！",
     "audio": "audio/gv/qun_jie_huaxiong.mp3#t=0.35,2.35"
    },
    {
     "skill": "势斩",
     "text": "兀那汉子，且报上名来！",
     "audio": "audio/gv/qun_jie_huaxiong.mp3#t=2.65,5.14"
    },
    {
     "skill": "阵亡",
     "text": "我掉以轻心了……",
     "audio": "audio/gv/qun_jie_huaxiong.mp3#t=13.19,16.01",
     "death": true
    }
   ]
  },
  {
   "id": "wei_jie_xiahouyuan",
   "name": "夏侯渊（界）",
   "f": "wei",
   "pack": "风",
   "skills": [
    {
     "name": "神速",
     "desc": "你可以选择至多三项：1.跳过判定阶段和摸牌阶段；2.跳过出牌阶段并弃置一张装备牌；3.跳过弃牌阶段并翻面。你每选择一项，便视为你使用一张无距离限制的【杀】。"
    },
    {
     "name": "设变",
     "desc": "当你翻面时，你可以移动场上一张装备牌。"
    }
   ],
   "lines": [
    {
     "skill": "神速",
     "text": "健步如飞，破敌不备。",
     "audio": "audio/gv/wei_jie_xiahouyuan.mp3#t=0.35,3.09"
    },
    {
     "skill": "神速",
     "text": "奔轶绝尘，不留踪影。",
     "audio": "audio/gv/wei_jie_xiahouyuan.mp3#t=3.39,6.26"
    },
    {
     "skill": "设变",
     "text": "随机应变，临机设变。",
     "audio": "audio/gv/wei_jie_xiahouyuan.mp3#t=6.56,9.49"
    },
    {
     "skill": "设变",
     "text": "设变力战，虏敌千万。",
     "audio": "audio/gv/wei_jie_xiahouyuan.mp3#t=9.79,12.68"
    },
    {
     "skill": "阵亡",
     "text": "我的速度，还是不够……",
     "audio": "audio/gv/wei_jie_xiahouyuan.mp3#t=12.98,16.3",
     "death": true
    }
   ]
  },
  {
   "id": "wei_jie_caoren",
   "name": "曹仁（界）",
   "f": "wei",
   "pack": "风",
   "skills": [
    {
     "name": "据守",
     "desc": "结束阶段，你可以摸四张牌并翻面，然后弃置一张手牌（若此牌为装备牌，你改为使用之）。"
    },
    {
     "name": "解围",
     "desc": "①你可以将装备区里的一张牌当【无懈可击】使用；②当你的武将牌从背面翻至正面时，你可以弃置一张牌，然后移动场上的一张牌。"
    }
   ],
   "lines": [
    {
     "skill": "据守",
     "text": "兵精粮足，守土一方！",
     "audio": "audio/gv/wei_jie_caoren.mp3#t=0.35,3.48"
    },
    {
     "skill": "据守",
     "text": "坚守此地，不退半步！",
     "audio": "audio/gv/wei_jie_caoren.mp3#t=3.78,7.02"
    },
    {
     "skill": "解围",
     "text": "化守为攻，出奇制胜！",
     "audio": "audio/gv/wei_jie_caoren.mp3#t=7.32,10.51"
    },
    {
     "skill": "解围",
     "text": "坚壁清野，以挫敌锐！",
     "audio": "audio/gv/wei_jie_caoren.mp3#t=10.81,14.21"
    },
    {
     "skill": "阵亡",
     "text": "长江以南，再无王土矣！",
     "audio": "audio/gv/wei_jie_caoren.mp3#t=14.51,18.74",
     "death": true
    }
   ]
  },
  {
   "id": "shu_jie_huangzhong",
   "name": "黄忠（界）",
   "f": "shu",
   "pack": "风",
   "skills": [
    {
     "name": "烈弓",
     "desc": "（概述）你对距离不超过【杀】点数的其他角色使用【杀】无距离限制。使用【杀】指定目标后，若你的手牌数不少于其，其不能用【闪】响应；若你的体力值不大于其，此【杀】伤害+1。"
    }
   ],
   "lines": [
    {
     "skill": "烈弓",
     "text": "龙骨成镞，矢破苍穹！",
     "audio": "audio/gv/shu_jie_huangzhong.mp3#t=0.35,3.6"
    },
    {
     "skill": "烈弓",
     "text": "凤翎为羽，箭没坚城！",
     "audio": "audio/gv/shu_jie_huangzhong.mp3#t=3.9,6.96"
    },
    {
     "skill": "阵亡",
     "text": "末将，有负主公重托……",
     "audio": "audio/gv/shu_jie_huangzhong.mp3#t=7.26,10.66",
     "death": true
    }
   ]
  },
  {
   "id": "shu_jie_weiyan",
   "name": "魏延（界）",
   "f": "shu",
   "pack": "风",
   "skills": [
    {
     "name": "狂骨",
     "desc": "当你对一名角色造成1点伤害后，若其扣减体力前你计算与其的距离不大于1，你可以选择一项：1.回复1点体力；2.摸一张牌。"
    },
    {
     "name": "奇谋",
     "desc": "限定技，出牌阶段，你可以失去任意点体力，摸X张牌，然后你本回合计算与其他角色的距离-X、使用【杀】的次数上限+X（X为你以此法失去的体力数）。"
    }
   ],
   "lines": [
    {
     "skill": "狂骨",
     "text": "反骨狂傲，彰显本色！",
     "audio": "audio/gv/shu_jie_weiyan.mp3#t=6.72,10.06"
    },
    {
     "skill": "狂骨",
     "text": "只有战场，能让我感到兴奋。",
     "audio": "audio/gv/shu_jie_weiyan.mp3#t=10.36,13.75"
    },
    {
     "skill": "奇谋",
     "text": "勇战不如奇谋。",
     "audio": "audio/gv/shu_jie_weiyan.mp3#t=0.35,2.88"
    },
    {
     "skill": "奇谋",
     "text": "为了胜利，可以出其不意。",
     "audio": "audio/gv/shu_jie_weiyan.mp3#t=3.18,6.42"
    },
    {
     "skill": "阵亡",
     "text": "这次失败，意料之中……",
     "audio": "audio/gv/shu_jie_weiyan.mp3#t=14.05,17.34",
     "death": true
    }
   ]
  },
  {
   "id": "wu_jie_xiaoqiao",
   "name": "小乔（界）",
   "f": "wu",
   "pack": "风",
   "skills": [
    {
     "name": "天香",
     "desc": "（概述）受到伤害时，可弃置一张♥牌防止此伤害，并指定一名其他角色，令其受到伤害来源的1点伤害后摸已损失体力数的牌（至多5张），或令其失去1点体力并获得你弃置的牌。"
    },
    {
     "name": "红颜",
     "desc": "（概述）锁定技，你的♠牌视为♥牌；若你的装备区有♥牌，你的手牌上限等于体力上限。"
    },
    {
     "name": "飘零",
     "desc": "（概述）结束阶段，可进行一次判定。若结果为♥，你可将判定牌置于牌堆顶，或将其交给一名角色；若该角色是你，你需弃置一张牌。"
    }
   ],
   "lines": [
    {
     "skill": "天香",
     "text": "碧玉闺秀，只可远观。",
     "audio": "audio/gv/wu_jie_xiaoqiao.mp3#t=0.35,3.21"
    },
    {
     "skill": "天香",
     "text": "你岂会懂我的美丽？",
     "audio": "audio/gv/wu_jie_xiaoqiao.mp3#t=3.51,5.61"
    },
    {
     "skill": "红颜",
     "text": "红颜娇花好，折花门前盼。",
     "audio": "audio/gv/wu_jie_xiaoqiao.mp3#t=5.91,10.74"
    },
    {
     "skill": "红颜",
     "text": "我的容貌，让你心动了吗？",
     "audio": "audio/gv/wu_jie_xiaoqiao.mp3#t=11.04,13.56"
    },
    {
     "skill": "飘零",
     "text": "花自飘零水自流。",
     "audio": "audio/gv/wu_jie_xiaoqiao.mp3#t=13.86,16.65"
    },
    {
     "skill": "飘零",
     "text": "清风拂之，落花飘零。",
     "audio": "audio/gv/wu_jie_xiaoqiao.mp3#t=16.95,20.67"
    },
    {
     "skill": "阵亡",
     "text": "同心而离居，忧伤以终老……",
     "audio": "audio/gv/wu_jie_xiaoqiao.mp3#t=20.97,26.41",
     "death": true
    }
   ]
  },
  {
   "id": "wu_jie_zhoutai",
   "name": "周泰（界）",
   "f": "wu",
   "pack": "风",
   "skills": [
    {
     "name": "不屈",
     "desc": "锁定技，当你处于濒死状态时，将牌堆顶的一张牌置于你的武将牌上，称为“创”。若此牌点数与已有的“创”均不相同，则你将体力回复至1点，否则你将此“创”置入弃牌堆（若你的武将牌上有“创”，你的手牌上限为“创”数）。"
    },
    {
     "name": "奋激",
     "desc": "当一名角色被另一名角色弃置或获得而失去手牌后，你可以失去1点体力，令该角色摸两张牌。"
    }
   ],
   "lines": [
    {
     "skill": "不屈",
     "text": "哼，这点小伤算什么。",
     "audio": "audio/gv/wu_jie_zhoutai.mp3#t=0.35,4.06"
    },
    {
     "skill": "不屈",
     "text": "战如熊虎，不惜躯命！",
     "audio": "audio/gv/wu_jie_zhoutai.mp3#t=4.36,8.69"
    },
    {
     "skill": "奋激",
     "text": "百战之身，奋勇趋前！",
     "audio": "audio/gv/wu_jie_zhoutai.mp3#t=8.99,12.15"
    },
    {
     "skill": "奋激",
     "text": "两肋插刀，愿付此躯！",
     "audio": "audio/gv/wu_jie_zhoutai.mp3#t=12.45,15.98"
    },
    {
     "skill": "阵亡",
     "text": "敌众我寡，无力回天。",
     "audio": "audio/gv/wu_jie_zhoutai.mp3#t=16.28,21.14",
     "death": true
    }
   ]
  },
  {
   "id": "qun_jie_zhangjiao",
   "name": "张角（界）",
   "f": "qun",
   "pack": "风",
   "skills": [
    {
     "name": "雷击",
     "desc": "①当你使用或打出【闪】时，或使用【闪电】时，你可以进行一次判定；②当你的判定牌生效后，若此牌为黑色，你可以选择一名角色，然后若此牌的花色为：♠，你对其造成2点雷电伤害；♣，你回复1点体力并对其造成1点雷电伤害。"
    },
    {
     "name": "鬼道",
     "desc": "当一名角色的判定牌生效前，你可以打出一张黑色牌替换之，然后若你打出的牌为♠2~9，你摸一张牌。"
    },
    {
     "name": "黄天",
     "desc": "主公技，其他群势力角色的出牌阶段限一次，该角色可以交给你一张【闪】或♠手牌。"
    }
   ],
   "lines": [
    {
     "skill": "雷击",
     "text": "疾雷迅电，不可趋避！",
     "audio": "audio/gv/qun_jie_zhangjiao.mp3#t=0.35,3.71"
    },
    {
     "skill": "雷击",
     "text": "雷霆之诛，灭军毁城！",
     "audio": "audio/gv/qun_jie_zhangjiao.mp3#t=4.01,7.52"
    },
    {
     "skill": "鬼道",
     "text": "汝之命运，吾来改之！",
     "audio": "audio/gv/qun_jie_zhangjiao.mp3#t=7.82,11.02"
    },
    {
     "skill": "鬼道",
     "text": "鬼道运行，由我把控！",
     "audio": "audio/gv/qun_jie_zhangjiao.mp3#t=11.32,15.04"
    },
    {
     "skill": "黄天",
     "text": "天书庇佑，黄巾可兴！",
     "audio": "audio/gv/qun_jie_zhangjiao.mp3#t=15.34,18.88"
    },
    {
     "skill": "黄天",
     "text": "黄天法力，万军可灭！",
     "audio": "audio/gv/qun_jie_zhangjiao.mp3#t=19.18,22.77"
    },
    {
     "skill": "阵亡",
     "text": "天书无效，人心难聚。",
     "audio": "audio/gv/qun_jie_zhangjiao.mp3#t=23.07,27.18",
     "death": true
    }
   ]
  },
  {
   "id": "qun_jie_yuji",
   "name": "于吉（界）",
   "f": "qun",
   "pack": "风",
   "skills": [
    {
     "name": "蛊惑",
     "desc": "（概述）每回合限一次，你可以扣置一张手牌，将其当任意一张基本牌或普通锦囊牌使用或打出。其他角色可以质疑：若质疑成功（此牌为假），此牌作废，质疑者摸一张牌；若质疑失败（此牌为真），质疑者须弃置一张牌或失去1点体力，然后获得技能“缠怨”。"
    },
    {
     "name": "缠怨",
     "desc": "（概述）锁定技，你不能质疑“蛊惑”；当你的体力值不大于1时，你的其他技能失效。"
    }
   ],
   "lines": [
    {
     "skill": "蛊惑",
     "text": "真真假假，虚实难测。",
     "audio": "audio/gv/qun_jie_yuji.mp3#t=10.27,16.25"
    },
    {
     "skill": "蛊惑",
     "text": "这牌，猜对了吗？",
     "audio": "audio/gv/qun_jie_yuji.mp3#t=16.55,19.89"
    },
    {
     "skill": "缠怨",
     "text": "此咒甚重，怨念缠身。",
     "audio": "audio/gv/qun_jie_yuji.mp3#t=0.35,4.79"
    },
    {
     "skill": "缠怨",
     "text": "不信吾法，无福之缘。",
     "audio": "audio/gv/qun_jie_yuji.mp3#t=5.09,9.97"
    },
    {
     "skill": "阵亡",
     "text": "符水失效，此病难医……",
     "audio": "audio/gv/qun_jie_yuji.mp3#t=20.19,24.97",
     "death": true
    }
   ]
  },
  {
   "id": "shen_shenguanyu",
   "name": "神关羽",
   "f": "shen",
   "pack": "风",
   "skills": [
    {
     "name": "武神",
     "desc": "锁定技，①你的♥手牌视为【杀】；②你使用♥【杀】无距离与次数限制且不能被【闪】响应。"
    },
    {
     "name": "武魂",
     "desc": "锁定技，①当你受到其他角色造成的1点伤害后，你令该角色获得1枚“梦魇”标记；②当你死亡时，你令拥有最多“梦魇”标记的一名其他角色进行判定，若结果不为【桃】或【桃园结义】，则该角色死亡。"
    }
   ],
   "lines": [
    {
     "skill": "武神",
     "text": "还不速速领死！",
     "audio": "audio/gv/shen_shenguanyu.mp3#t=0.35,2.18"
    },
    {
     "skill": "武神",
     "text": "取汝狗头，犹如探囊取物！",
     "audio": "audio/gv/shen_shenguanyu.mp3#t=2.48,6.76"
    },
    {
     "skill": "武魂",
     "text": "拿命来！",
     "audio": "audio/gv/shen_shenguanyu.mp3#t=7.06,8.86"
    },
    {
     "skill": "武魂",
     "text": "谁来与我同去？",
     "audio": "audio/gv/shen_shenguanyu.mp3#t=9.16,11.38"
    },
    {
     "skill": "阵亡",
     "text": "大仇得报，可以离开了……",
     "audio": "audio/gv/shen_shenguanyu.mp3#t=11.68,17.14",
     "death": true
    }
   ]
  },
  {
   "id": "shen_shenlvmeng",
   "name": "神吕蒙",
   "f": "shen",
   "pack": "风",
   "skills": [
    {
     "name": "涉猎",
     "desc": "摸牌阶段，你可以改为亮出牌堆顶的五张牌，然后获得其中每种花色的牌各一张。"
    },
    {
     "name": "攻心",
     "desc": "出牌阶段限一次，你可以观看一名其他角色的手牌，然后你可以展示其中一张♥牌并选择一项：1.弃置此牌；2.将此牌置于牌堆顶。"
    }
   ],
   "lines": [
    {
     "skill": "涉猎",
     "text": "略懂略懂。",
     "audio": "audio/gv/shen_shenlvmeng.mp3#t=5.55,7.06"
    },
    {
     "skill": "涉猎",
     "text": "什么都懂一点，生活更多彩一些。",
     "audio": "audio/gv/shen_shenlvmeng.mp3#t=7.36,10.65"
    },
    {
     "skill": "攻心",
     "text": "攻城为下，攻心为上。",
     "audio": "audio/gv/shen_shenlvmeng.mp3#t=0.35,3.07"
    },
    {
     "skill": "攻心",
     "text": "我替施主把把脉。",
     "audio": "audio/gv/shen_shenlvmeng.mp3#t=3.37,5.25"
    },
    {
     "skill": "阵亡",
     "text": "劫数难逃，我们别无选择。",
     "audio": "audio/gv/shen_shenlvmeng.mp3#t=10.95,15.62",
     "death": true
    }
   ]
  },
  {
   "id": "wei_jie_dianwei",
   "name": "典韦（界）",
   "f": "wei",
   "pack": "火",
   "skills": [
    {
     "name": "强袭",
     "desc": "出牌阶段限两次，你可以受到1点伤害或弃置一张武器牌，对一名其他角色造成1点伤害（每名角色每阶段限一次）。"
    },
    {
     "name": "狞恶",
     "desc": "锁定技，当一名角色每回合第二次受到伤害后，若受伤角色或伤害来源为你，你摸一张牌并弃置其场上一张牌。"
    }
   ],
   "lines": [
    {
     "skill": "强袭",
     "text": "典韦来也，谁敢一战。",
     "audio": "audio/gv/wei_jie_dianwei.mp3#t=0.35,3.47"
    },
    {
     "skill": "强袭",
     "text": "双戟青罡，百死无生。",
     "audio": "audio/gv/wei_jie_dianwei.mp3#t=3.77,7.77"
    },
    {
     "skill": "狞恶",
     "text": "古之恶来，今之典韦。",
     "audio": "audio/gv/wei_jie_dianwei.mp3#t=8.07,11.49"
    },
    {
     "skill": "狞恶",
     "text": "宁为刀俎，不为鱼肉。",
     "audio": "audio/gv/wei_jie_dianwei.mp3#t=11.79,15.56"
    },
    {
     "skill": "阵亡",
     "text": "为将者，怎可徒手而亡？",
     "audio": "audio/gv/wei_jie_dianwei.mp3#t=15.86,20.37",
     "death": true
    }
   ]
  },
  {
   "id": "wei_jie_xunyu",
   "name": "荀彧（界）",
   "f": "wei",
   "pack": "火",
   "skills": [
    {
     "name": "驱虎",
     "desc": "出牌阶段限一次，你可以与一名体力值大于你的角色拼点，若你赢，则该角色对其攻击范围内你选择的一名角色造成1点伤害，否则其对你造成1点伤害。"
    },
    {
     "name": "节命",
     "desc": "当你受到1点伤害后，或死亡时，你可以令一名角色摸X张牌，然后其将手牌弃置至X张（X为其体力上限且至多为5）。"
    }
   ],
   "lines": [
    {
     "skill": "驱虎",
     "text": "两虎相斗，旁观成败。",
     "audio": "audio/gv/wei_jie_xunyu.mp3#t=9.05,12.81"
    },
    {
     "skill": "驱虎",
     "text": "驱兽相争，坐收渔利。",
     "audio": "audio/gv/wei_jie_xunyu.mp3#t=13.11,17.9"
    },
    {
     "skill": "节命",
     "text": "含气在胸，有进无退。",
     "audio": "audio/gv/wei_jie_xunyu.mp3#t=0.35,4.38"
    },
    {
     "skill": "节命",
     "text": "蕴节于形，生死无惧。",
     "audio": "audio/gv/wei_jie_xunyu.mp3#t=4.68,8.75"
    },
    {
     "skill": "阵亡",
     "text": "一招不慎，为虎所噬……",
     "audio": "audio/gv/wei_jie_xunyu.mp3#t=18.2,23.45",
     "death": true
    }
   ]
  },
  {
   "id": "shu_jie_pangtong",
   "name": "庞统（界）",
   "f": "shu",
   "pack": "火",
   "skills": [
    {
     "name": "连环",
     "desc": "（概述）出牌阶段，你可以将一张♣牌当【铁索连环】使用或重铸；你使用【铁索连环】可以额外指定一个目标。"
    },
    {
     "name": "涅槃",
     "desc": "（概述）限定技，当你处于濒死状态时，你可以弃置区域里的所有牌，复原武将牌并摸三张牌，将体力回复至3点，然后从“八阵”“火计”“看破”中选择一个获得。"
    }
   ],
   "lines": [
    {
     "skill": "连环",
     "text": "锁链连舟，困步难行。",
     "audio": "audio/gv/shu_jie_pangtong.mp3#t=9.28,13.59"
    },
    {
     "skill": "连环",
     "text": "连环之策，攻敌之计。",
     "audio": "audio/gv/shu_jie_pangtong.mp3#t=13.89,17.93"
    },
    {
     "skill": "涅槃",
     "text": "烈火脱胎，涅槃重生。",
     "audio": "audio/gv/shu_jie_pangtong.mp3#t=0.35,4.42"
    },
    {
     "skill": "涅槃",
     "text": "破而后立，方有大成。",
     "audio": "audio/gv/shu_jie_pangtong.mp3#t=4.72,8.98"
    },
    {
     "skill": "阵亡",
     "text": "骥飞羽落，坡道归尘。",
     "audio": "audio/gv/shu_jie_pangtong.mp3#t=18.23,23.27",
     "death": true
    }
   ]
  },
  {
   "id": "shu_jie_wolongzhuge",
   "name": "卧龙诸葛（界）",
   "f": "shu",
   "pack": "火",
   "skills": [
    {
     "name": "八阵",
     "desc": "（概述）锁定技，若你的装备区里没有防具牌，你视为装备着【八卦阵】。"
    },
    {
     "name": "火计",
     "desc": "（概述）出牌阶段，你可以将一张红色牌当【火攻】使用。你使用的【火攻】改为令目标随机展示一张手牌，然后你可以弃置一张同色手牌，若如此做，你对其造成1点火焰伤害。"
    },
    {
     "name": "看破",
     "desc": "（概述）你可以将一张黑色牌当【无懈可击】使用；你使用的【无懈可击】不能被响应。"
    },
    {
     "name": "藏拙",
     "desc": "（概述）锁定技，弃牌阶段开始时，若你本回合未使用过锦囊牌，你的锦囊牌不计入手牌上限。"
    }
   ],
   "lines": [
    {
     "skill": "八阵",
     "text": "八阵连星，日月同辉。",
     "audio": "audio/gv/shu_jie_wolongzhuge.mp3#t=0.35,3.38"
    },
    {
     "skill": "八阵",
     "text": "此阵变化，岂是汝等可解？",
     "audio": "audio/gv/shu_jie_wolongzhuge.mp3#t=3.68,7.41"
    },
    {
     "skill": "火计",
     "text": "东风，让这火烧得再猛烈些吧！",
     "audio": "audio/gv/shu_jie_wolongzhuge.mp3#t=7.71,12.36"
    },
    {
     "skill": "火计",
     "text": "赤壁借东风，燃火灭魏军。",
     "audio": "audio/gv/shu_jie_wolongzhuge.mp3#t=12.66,16.68"
    },
    {
     "skill": "看破",
     "text": "还有什么是我看不破的？",
     "audio": "audio/gv/shu_jie_wolongzhuge.mp3#t=16.98,19.75"
    },
    {
     "skill": "看破",
     "text": "此计奥妙，我已看破。",
     "audio": "audio/gv/shu_jie_wolongzhuge.mp3#t=20.05,23.7"
    },
    {
     "skill": "藏拙",
     "text": "藏巧于拙，用晦而明。",
     "audio": "audio/gv/shu_jie_wolongzhuge.mp3#t=24.0,27.86"
    },
    {
     "skill": "藏拙",
     "text": "寓清于浊，以屈为伸。",
     "audio": "audio/gv/shu_jie_wolongzhuge.mp3#t=28.16,31.66"
    },
    {
     "skill": "阵亡",
     "text": "星途半废，夙愿未完……",
     "audio": "audio/gv/shu_jie_wolongzhuge.mp3#t=31.96,36.17",
     "death": true
    }
   ]
  },
  {
   "id": "wu_taishici",
   "name": "太史慈",
   "f": "wu",
   "pack": "火",
   "skills": [
    {
     "name": "天义",
     "desc": "出牌阶段限一次，你可以与一名角色拼点，然后你本回合根据拼点结果获得对应效果：若你赢，则你使用【杀】的次数上限+1、使用【杀】无距离限制、使用【杀】的目标数上限+1，否则你不能使用【杀】。"
    }
   ],
   "lines": [
    {
     "skill": "天义",
     "text": "请助我一臂之力！",
     "audio": "audio/gv/wu_taishici.mp3#t=0.35,2.23"
    },
    {
     "skill": "天义",
     "text": "我当要替天行道！",
     "audio": "audio/gv/wu_taishici.mp3#t=2.53,4.46"
    },
    {
     "skill": "阵亡",
     "text": "大丈夫当带三尺之剑，立不世之功。",
     "audio": "audio/gv/wu_taishici.mp3#t=4.76,10.09",
     "death": true
    }
   ]
  },
  {
   "id": "qun_jie_pangde",
   "name": "庞德（界）",
   "f": "qun",
   "pack": "火",
   "skills": [
    {
     "name": "马术",
     "desc": "锁定技，你计算与其他角色的距离-1。"
    },
    {
     "name": "鞬出",
     "desc": "（概述）当你使用【杀】指定其他角色为目标后，你可以弃置其一张牌。若弃置的牌不是基本牌，其不能使用【闪】响应此【杀】，且你本回合使用【杀】的次数上限+1；否则其获得此【杀】。"
    }
   ],
   "lines": [
    {
     "skill": "鞬出",
     "text": "你这身躯，怎么能快过我？",
     "audio": "audio/gv/qun_jie_pangde.mp3#t=0.35,3.53"
    },
    {
     "skill": "鞬出",
     "text": "这些怎么能挡住我的威力！",
     "audio": "audio/gv/qun_jie_pangde.mp3#t=3.83,6.63"
    },
    {
     "skill": "阵亡",
     "text": "人亡马倒，命之所归。",
     "audio": "audio/gv/qun_jie_pangde.mp3#t=6.93,15.02",
     "death": true
    }
   ]
  },
  {
   "id": "qun_jie_yuanshao",
   "name": "袁绍（界）",
   "f": "qun",
   "pack": "火",
   "skills": [
    {
     "name": "乱击",
     "desc": "（概述）出牌阶段，你可以将两张同花色的手牌当【万箭齐发】使用；你使用【万箭齐发】可以少选一个目标。"
    },
    {
     "name": "血裔",
     "desc": "（概述）主公技，游戏开始时，你获得X枚“裔”标记（X为群势力角色数的两倍），你的手牌上限+“裔”标记数。回合开始时，你可以移去一枚“裔”标记，摸一张牌。"
    }
   ],
   "lines": [
    {
     "skill": "乱击",
     "text": "谁都挡不住，我的箭阵！",
     "audio": "audio/gv/qun_jie_yuanshao.mp3#t=0.35,3.58"
    },
    {
     "skill": "乱击",
     "text": "我的箭支，准备颇多！",
     "audio": "audio/gv/qun_jie_yuanshao.mp3#t=3.88,7.28"
    },
    {
     "skill": "血裔",
     "text": "高贵名门，族裔盛名。",
     "audio": "audio/gv/qun_jie_yuanshao.mp3#t=7.58,10.98"
    },
    {
     "skill": "血裔",
     "text": "贵裔之脉，后起之秀！",
     "audio": "audio/gv/qun_jie_yuanshao.mp3#t=11.28,14.54"
    },
    {
     "skill": "阵亡",
     "text": "孟德此计，防不胜防！",
     "audio": "audio/gv/qun_jie_yuanshao.mp3#t=14.84,18.72",
     "death": true
    }
   ]
  },
  {
   "id": "qun_jie_yanliangwenchou",
   "name": "颜良文丑（界）",
   "f": "qun",
   "pack": "火",
   "skills": [
    {
     "name": "双雄",
     "desc": "（概述）摸牌阶段结束时，你可以弃置一张牌，若如此做，本回合你可以将颜色与之不同的牌当【决斗】使用。结束阶段，你获得本回合造成伤害的牌。"
    }
   ],
   "lines": [
    {
     "skill": "双雄",
     "text": "吾执矛，汝执槊，此天下可有挡我者。",
     "audio": "audio/gv/qun_jie_yanliangwenchou.mp3#t=0.35,5.52"
    },
    {
     "skill": "双雄",
     "text": "兄弟协力，定可于乱世纵横。",
     "audio": "audio/gv/qun_jie_yanliangwenchou.mp3#t=5.82,9.7"
    },
    {
     "skill": "阵亡",
     "text": "双雄皆陨，徒隆武圣之名……",
     "audio": "audio/gv/qun_jie_yanliangwenchou.mp3#t=10.0,14.18",
     "death": true
    }
   ]
  },
  {
   "id": "shen_shenzhouyu",
   "name": "神周瑜",
   "f": "shen",
   "pack": "火",
   "skills": [
    {
     "name": "琴音",
     "desc": "（概述）弃牌阶段结束时，若你本阶段弃置过至少两张手牌，你可以选择一项：1.令所有角色各回复1点体力；2.令所有角色各失去1点体力。"
    },
    {
     "name": "业炎",
     "desc": "（概述）限定技，出牌阶段，你可以选择至多三名角色，对这些角色共计造成3点火焰伤害。若你要对一名角色分配至少2点伤害，你须先弃置四张花色各不相同的手牌并失去3点体力。"
    }
   ],
   "lines": [
    {
     "skill": "琴音",
     "text": "（舒缓的琴声）",
     "audio": "audio/gv/shen_shenzhouyu.mp3#t=11.21,18.74"
    },
    {
     "skill": "琴音",
     "text": "（激烈的琴声）",
     "audio": "audio/gv/shen_shenzhouyu.mp3#t=19.04,25.57"
    },
    {
     "skill": "业炎",
     "text": "聆听吧，这献给你的镇魂曲！",
     "audio": "audio/gv/shen_shenzhouyu.mp3#t=0.35,5.44"
    },
    {
     "skill": "业炎",
     "text": "让这熊熊业火焚尽你的罪恶！",
     "audio": "audio/gv/shen_shenzhouyu.mp3#t=5.74,10.91"
    },
    {
     "skill": "阵亡",
     "text": "逝者不死，浴火重生。",
     "audio": "audio/gv/shen_shenzhouyu.mp3#t=25.87,31.25",
     "death": true
    }
   ]
  },
  {
   "id": "shen_shenzhugeliang",
   "name": "神诸葛亮",
   "f": "shen",
   "pack": "火",
   "skills": [
    {
     "name": "七星",
     "desc": "游戏开始时，你将牌堆顶的七张牌扣置于你的武将牌上，称为“星”，然后你可以用任意张手牌替换等量的“星”（摸牌阶段结束时，你可以用任意张手牌替换等量的“星”）。"
    },
    {
     "name": "狂风",
     "desc": "结束阶段，你可以移去一张“星”并选择一名角色，然后直到你的下回合开始，当该角色受到火焰伤害时，此伤害+1。"
    },
    {
     "name": "大雾",
     "desc": "结束阶段，你可以移去任意张“星”并选择等量名角色，然后直到你的下回合开始前，当这些角色受到非雷电伤害时，防止之。"
    }
   ],
   "lines": [
    {
     "skill": "七星",
     "text": "伏望天恩，誓讨汉贼！",
     "audio": "audio/gv/shen_shenzhugeliang.mp3#t=0.35,3.59"
    },
    {
     "skill": "七星",
     "text": "祈星辰之力佑我蜀汉！",
     "audio": "audio/gv/shen_shenzhugeliang.mp3#t=3.89,7.67"
    },
    {
     "skill": "狂风",
     "text": "风~~起~~",
     "audio": "audio/gv/shen_shenzhugeliang.mp3#t=15.57,19.18"
    },
    {
     "skill": "狂风",
     "text": "万事俱备，只欠业火。",
     "audio": "audio/gv/shen_shenzhugeliang.mp3#t=19.48,23.94"
    },
    {
     "skill": "大雾",
     "text": "此非万全之策，唯惧天雷。",
     "audio": "audio/gv/shen_shenzhugeliang.mp3#t=7.97,12.0"
    },
    {
     "skill": "大雾",
     "text": "此计可保你一时平安。",
     "audio": "audio/gv/shen_shenzhugeliang.mp3#t=12.3,15.27"
    },
    {
     "skill": "阵亡",
     "text": "今当远离，临表涕零，不知所言。",
     "audio": "audio/gv/shen_shenzhugeliang.mp3#t=24.24,32.31",
     "death": true
    }
   ]
  },
  {
   "id": "wei_jie_xuhuang",
   "name": "徐晃（界）",
   "f": "wei",
   "pack": "林",
   "skills": [
    {
     "name": "断粮",
     "desc": "（概述）你可以将一张黑色非锦囊牌当【兵粮寸断】使用。若你本回合未造成过伤害，你使用【兵粮寸断】无距离限制。"
    },
    {
     "name": "截辎",
     "desc": "（概述）其他角色跳过摸牌阶段后，你可以选择一名角色。若其手牌数全场最少且没有“辎”标记，其获得“辎”标记；否则其摸一张牌。有“辎”标记的角色在其下个摸牌阶段结束时执行一个额外的摸牌阶段，然后移去该标记。"
    }
   ],
   "lines": [
    {
     "skill": "断粮",
     "text": "兵行无常，既行断粮。",
     "audio": "audio/gv/wei_jie_xuhuang.mp3#t=8.97,13.77"
    },
    {
     "skill": "断粮",
     "text": "焚其粮营，断其粮道。",
     "audio": "audio/gv/wei_jie_xuhuang.mp3#t=14.07,17.59"
    },
    {
     "skill": "截辎",
     "text": "剪径截辎，馈泽同袍。",
     "audio": "audio/gv/wei_jie_xuhuang.mp3#t=0.35,4.34"
    },
    {
     "skill": "截辎",
     "text": "截敌粮草，以资袍泽。",
     "audio": "audio/gv/wei_jie_xuhuang.mp3#t=4.64,8.67"
    },
    {
     "skill": "阵亡",
     "text": "亚夫易老，李广难封……",
     "audio": "audio/gv/wei_jie_xuhuang.mp3#t=17.89,22.78",
     "death": true
    }
   ]
  },
  {
   "id": "wei_jie_caopi",
   "name": "曹丕（界）",
   "f": "wei",
   "pack": "林",
   "skills": [
    {
     "name": "行殇",
     "desc": "当其他角色死亡时，你可以获得其所有牌。"
    },
    {
     "name": "放逐",
     "desc": "当你受到伤害后，你可以令一名其他角色翻面并摸X张牌（X为你已损失的体力值）。"
    },
    {
     "name": "颂威",
     "desc": "主公技，当其他魏势力角色的黑色判定牌生效后，该角色可以令你摸一张牌。"
    }
   ],
   "lines": [
    {
     "skill": "行殇",
     "text": "群燕辞归鹄南翔，念君客游思断肠。",
     "audio": "audio/gv/wei_jie_caopi.mp3#t=11.21,19.83"
    },
    {
     "skill": "行殇",
     "text": "霜露纷兮交下，木叶落兮凄凄。",
     "audio": "audio/gv/wei_jie_caopi.mp3#t=20.13,25.95"
    },
    {
     "skill": "放逐",
     "text": "国法不可废耳，汝先退去。",
     "audio": "audio/gv/wei_jie_caopi.mp3#t=0.35,5.0"
    },
    {
     "skill": "放逐",
     "text": "将军征战辛苦，孤当赠以良宅。",
     "audio": "audio/gv/wei_jie_caopi.mp3#t=5.3,10.91"
    },
    {
     "skill": "颂威",
     "text": "藩屏大宗，御侮厌难。",
     "audio": "audio/gv/wei_jie_caopi.mp3#t=26.25,30.74"
    },
    {
     "skill": "颂威",
     "text": "朕承符运，受终革命。",
     "audio": "audio/gv/wei_jie_caopi.mp3#t=31.04,35.59"
    },
    {
     "skill": "阵亡",
     "text": "建平所言八十，谓昼夜也，吾其决矣……",
     "audio": "audio/gv/wei_jie_caopi.mp3#t=35.89,45.42",
     "death": true
    }
   ]
  },
  {
   "id": "shu_jie_menghuo",
   "name": "孟获（界）",
   "f": "shu",
   "pack": "林",
   "skills": [
    {
     "name": "祸首",
     "desc": "锁定技，①【南蛮入侵】对你无效；②当其他角色使用【南蛮入侵】指定目标后，你代替其成为此牌的伤害来源。"
    },
    {
     "name": "再起",
     "desc": "结束阶段，你可以令至多X名角色（X为本回合置入弃牌堆的红色牌数）各选择一项：1.摸一张牌；2.令你回复1点体力。"
    }
   ],
   "lines": [
    {
     "skill": "祸首",
     "text": "啸据哀牢，闻祸而喜！",
     "audio": "audio/gv/shu_jie_menghuo.mp3#t=8.25,12.07"
    },
    {
     "skill": "祸首",
     "text": "坐据三山，蛮霸四野！",
     "audio": "audio/gv/shu_jie_menghuo.mp3#t=12.37,16.98"
    },
    {
     "skill": "再起",
     "text": "挫而弥坚，战而弥勇！",
     "audio": "audio/gv/shu_jie_menghuo.mp3#t=0.35,3.98"
    },
    {
     "skill": "再起",
     "text": "蛮人骨硬，其势复来！",
     "audio": "audio/gv/shu_jie_menghuo.mp3#t=4.28,7.95"
    },
    {
     "skill": "阵亡",
     "text": "勿再放我，但求速死！",
     "audio": "audio/gv/shu_jie_menghuo.mp3#t=17.28,20.9",
     "death": true
    }
   ]
  },
  {
   "id": "shu_jie_zhurong",
   "name": "祝融（界）",
   "f": "shu",
   "pack": "林",
   "skills": [
    {
     "name": "巨象",
     "desc": "（概述）锁定技，【南蛮入侵】对你无效；其他角色使用的【南蛮入侵】结算完毕置入弃牌堆时，你获得之。"
    },
    {
     "name": "烈刃",
     "desc": "（概述）当你使用【杀】对目标造成伤害后，你可以与其拼点，若你赢，你获得其一张牌。"
    },
    {
     "name": "长标",
     "desc": "（概述）出牌阶段限一次，你可以将任意张手牌当无距离限制的【杀】使用；若此【杀】造成过伤害，你于本阶段结束时摸等量的牌。"
    }
   ],
   "lines": [
    {
     "skill": "巨象",
     "text": "巨象冲锋，踏平敌阵！",
     "audio": "audio/gv/shu_jie_zhurong.mp3#t=0.35,2.8"
    },
    {
     "skill": "巨象",
     "text": "南兵象阵，刀枪不入！",
     "audio": "audio/gv/shu_jie_zhurong.mp3#t=3.1,5.74"
    },
    {
     "skill": "烈刃",
     "text": "烈火飞刃，例无虚发！",
     "audio": "audio/gv/shu_jie_zhurong.mp3#t=6.04,8.53"
    },
    {
     "skill": "烈刃",
     "text": "烈刃一出，谁与争锋？",
     "audio": "audio/gv/shu_jie_zhurong.mp3#t=8.83,11.43"
    },
    {
     "skill": "长标",
     "text": "长标如虹，以伐蜀汉！",
     "audio": "audio/gv/shu_jie_zhurong.mp3#t=11.73,14.33"
    },
    {
     "skill": "长标",
     "text": "长标在此，谁敢拦我？",
     "audio": "audio/gv/shu_jie_zhurong.mp3#t=14.63,17.18"
    },
    {
     "skill": "阵亡",
     "text": "这汉人，竟如此厉害……",
     "audio": "audio/gv/shu_jie_zhurong.mp3#t=17.48,21.21",
     "death": true
    }
   ]
  },
  {
   "id": "wu_jie_sunjian",
   "name": "孙坚（界）",
   "f": "wu",
   "pack": "林",
   "skills": [
    {
     "name": "英魂",
     "desc": "准备阶段，若你已受伤，你可以选择一名其他角色并选择一项令其执行之：1.摸X张牌并弃置一张牌；2.摸一张牌并弃置X张牌（X为你已损失的体力值）。"
    },
    {
     "name": "武烈",
     "desc": "限定技，结束阶段，你可以失去任意点体力，令等量的其他角色各获得1个“烈”标记（有“烈”的角色受到伤害时，防止此伤害，然后移去“烈”）。"
    }
   ],
   "lines": [
    {
     "skill": "英魂",
     "text": "贼寇草莽，我且出战。",
     "audio": "audio/gv/wu_jie_sunjian.mp3#t=7.92,11.0"
    },
    {
     "skill": "英魂",
     "text": "提刀奔走，灭敌不休。",
     "audio": "audio/gv/wu_jie_sunjian.mp3#t=11.3,14.43"
    },
    {
     "skill": "武烈",
     "text": "兴义之忠，忠烈之名。",
     "audio": "audio/gv/wu_jie_sunjian.mp3#t=0.35,3.95"
    },
    {
     "skill": "武烈",
     "text": "孙武之后，英烈勇战。",
     "audio": "audio/gv/wu_jie_sunjian.mp3#t=4.25,7.62"
    },
    {
     "skill": "阵亡",
     "text": "袁术之辈，不可共谋！",
     "audio": "audio/gv/wu_jie_sunjian.mp3#t=14.73,18.47",
     "death": true
    }
   ]
  },
  {
   "id": "wu_lusu",
   "name": "鲁肃",
   "f": "wu",
   "pack": "林",
   "skills": [
    {
     "name": "好施",
     "desc": "（概述）摸牌阶段，你可以多摸两张牌，然后若你的手牌多于五张，你将一半的手牌（向下取整）交给手牌最少的一名其他角色。"
    },
    {
     "name": "缔盟",
     "desc": "（概述）出牌阶段限一次，你可以选择两名其他角色并弃置X张牌（X为这两名角色手牌数之差），然后令这两名角色交换手牌。"
    }
   ],
   "lines": [
    {
     "skill": "好施",
     "text": "来来来，见面分一半。",
     "audio": "audio/gv/wu_lusu.mp3#t=0.35,3.8"
    },
    {
     "skill": "好施",
     "text": "拿去拿去，莫跟哥哥客气！",
     "audio": "audio/gv/wu_lusu.mp3#t=4.1,7.52"
    },
    {
     "skill": "缔盟",
     "text": "合纵连横，方能以弱胜强。",
     "audio": "audio/gv/wu_lusu.mp3#t=7.82,11.21"
    },
    {
     "skill": "缔盟",
     "text": "以和为贵，以和为贵。",
     "audio": "audio/gv/wu_lusu.mp3#t=11.51,15.12"
    },
    {
     "skill": "阵亡",
     "text": "此联盟已破，吴蜀，休矣……",
     "audio": "audio/gv/wu_lusu.mp3#t=15.42,21.24",
     "death": true
    }
   ]
  },
  {
   "id": "qun_jie_dongzhuo",
   "name": "董卓（界）",
   "f": "qun",
   "pack": "林",
   "skills": [
    {
     "name": "酒池",
     "desc": "①你可以将一张♠手牌当【酒】使用；②你使用【酒】无次数限制；③当你使用【酒】【杀】造成伤害后，本回合“崩坏”失效。"
    },
    {
     "name": "肉林",
     "desc": "锁定技，当你使用【杀】指定女性角色为目标后/成为女性角色使用【杀】的目标后，该角色/你需连续使用两张【闪】才能抵消。"
    },
    {
     "name": "崩坏",
     "desc": "锁定技，结束阶段，若你不是全场体力值最低的角色，你选择一项：1.失去1点体力；2.减1点体力上限。"
    },
    {
     "name": "暴虐",
     "desc": "主公技，当其他群势力角色造成伤害后，你可以进行一次判定，若结果为♠，你回复1点体力并获得判定牌。"
    }
   ],
   "lines": [
    {
     "skill": "酒池",
     "text": "好酒，痛快！",
     "audio": "audio/gv/qun_jie_dongzhuo.mp3#t=31.99,35.94"
    },
    {
     "skill": "酒池",
     "text": "某，千杯不醉！",
     "audio": "audio/gv/qun_jie_dongzhuo.mp3#t=36.24,41.35"
    },
    {
     "skill": "肉林",
     "text": "醇酒美人，幸甚乐甚！",
     "audio": "audio/gv/qun_jie_dongzhuo.mp3#t=20.32,26.72"
    },
    {
     "skill": "肉林",
     "text": "这些美人，都可进贡。",
     "audio": "audio/gv/qun_jie_dongzhuo.mp3#t=27.02,31.69"
    },
    {
     "skill": "崩坏",
     "text": "何人伤我？",
     "audio": "audio/gv/qun_jie_dongzhuo.mp3#t=0.35,3.61"
    },
    {
     "skill": "崩坏",
     "text": "酒色伤身呐……",
     "audio": "audio/gv/qun_jie_dongzhuo.mp3#t=3.91,8.14"
    },
    {
     "skill": "暴虐",
     "text": "天下群雄，唯我独尊！",
     "audio": "audio/gv/qun_jie_dongzhuo.mp3#t=8.44,13.85"
    },
    {
     "skill": "暴虐",
     "text": "吾乃人屠，当以兵为贡。",
     "audio": "audio/gv/qun_jie_dongzhuo.mp3#t=14.15,20.02"
    },
    {
     "skill": "阵亡",
     "text": "地府可有美人乎？",
     "audio": "audio/gv/qun_jie_dongzhuo.mp3#t=41.65,45.47",
     "death": true
    }
   ]
  },
  {
   "id": "qun_jiaxu",
   "name": "贾诩",
   "f": "qun",
   "pack": "林",
   "skills": [
    {
     "name": "完杀",
     "desc": "锁定技，你的回合内，当一名角色进入濒死状态时，你令除你和其以外的角色不能对其使用【桃】直到此次濒死结算结束。"
    },
    {
     "name": "乱武",
     "desc": "限定技，出牌阶段，你可以令所有其他角色依次选择一项：1.对其攻击范围内距离最近的另一名角色使用一张【杀】；2.失去1点体力。"
    },
    {
     "name": "帷幕",
     "desc": "锁定技，你不能成为黑色锦囊牌的目标。"
    }
   ],
   "lines": [
    {
     "skill": "完杀",
     "text": "神仙难救，神仙难救啊！",
     "audio": "audio/gv/qun_jiaxu.mp3#t=23.2,27.09"
    },
    {
     "skill": "完杀",
     "text": "我要你三更死，谁敢留你到五更！",
     "audio": "audio/gv/qun_jiaxu.mp3#t=27.39,31.25"
    },
    {
     "skill": "乱武",
     "text": "哼哼哼哼，坐山观虎斗。",
     "audio": "audio/gv/qun_jiaxu.mp3#t=0.35,4.48"
    },
    {
     "skill": "乱武",
     "text": "哭喊吧，哀求吧，挣扎吧，然后……死吧！",
     "audio": "audio/gv/qun_jiaxu.mp3#t=4.78,12.22"
    },
    {
     "skill": "乱武",
     "text": "战到最后的，才是赢家。",
     "audio": "audio/gv/qun_jiaxu.mp3#t=12.52,17.9"
    },
    {
     "skill": "乱武",
     "text": "稳坐中山，以收渔利。",
     "audio": "audio/gv/qun_jiaxu.mp3#t=18.2,22.9"
    },
    {
     "skill": "帷幕",
     "text": "此计伤不到我。",
     "audio": "audio/gv/qun_jiaxu.mp3#t=31.55,33.8"
    },
    {
     "skill": "帷幕",
     "text": "你奈我何？",
     "audio": "audio/gv/qun_jiaxu.mp3#t=34.1,35.74"
    },
    {
     "skill": "帷幕",
     "text": "汝既不能伤我，何故作茧自缚？",
     "audio": "audio/gv/qun_jiaxu.mp3#t=36.04,42.57"
    },
    {
     "skill": "帷幕",
     "text": "若欲伤我，我岂能留之？",
     "audio": "audio/gv/qun_jiaxu.mp3#t=42.87,48.96"
    },
    {
     "skill": "阵亡",
     "text": "我的时辰……也到了……",
     "audio": "audio/gv/qun_jiaxu.mp3#t=49.26,53.96",
     "death": true
    }
   ]
  },
  {
   "id": "shen_shencaocao",
   "name": "神曹操",
   "f": "shen",
   "pack": "林",
   "skills": [
    {
     "name": "归心",
     "desc": "当你受到1点伤害后，你可以随机获得每名其他角色区域里的一张牌，然后你翻面。"
    },
    {
     "name": "飞影",
     "desc": "锁定技，其他角色计算与你的距离+1。"
    }
   ],
   "lines": [
    {
     "skill": "归心",
     "text": "山不厌高，海不厌深。",
     "audio": "audio/gv/shen_shencaocao.mp3#t=0.35,3.93"
    },
    {
     "skill": "归心",
     "text": "周公吐哺，天下归心。",
     "audio": "audio/gv/shen_shencaocao.mp3#t=4.23,8.93"
    },
    {
     "skill": "阵亡",
     "text": "腾蛇乘雾……终为……土灰……",
     "audio": "audio/gv/shen_shencaocao.mp3#t=9.23,14.79",
     "death": true
    }
   ]
  },
  {
   "id": "shen_shenlvbu",
   "name": "神吕布",
   "f": "shen",
   "pack": "林",
   "skills": [
    {
     "name": "狂暴",
     "desc": "（概述）锁定技，游戏开始时，你获得2枚“暴怒”标记；当你造成或受到1点伤害后，你获得1枚“暴怒”标记。"
    },
    {
     "name": "无谋",
     "desc": "（概述）锁定技，当你使用普通锦囊牌时，你选择一项：1.移去1枚“暴怒”标记；2.失去1点体力。"
    },
    {
     "name": "无前",
     "desc": "（概述）出牌阶段，你可以移去2枚“暴怒”标记并选择一名其他角色，本阶段你视为拥有“无双”，且该角色的防具失效。"
    },
    {
     "name": "神愤",
     "desc": "（概述）出牌阶段限一次，你可以移去6枚“暴怒”标记，对所有其他角色各造成1点伤害，然后这些角色依次弃置装备区里的所有牌，再依次弃置四张手牌，最后你翻面。"
    }
   ],
   "lines": [
    {
     "skill": "狂暴",
     "text": "嗯！",
     "audio": "audio/gv/shen_shenlvbu.mp3#t=24.75,27.28"
    },
    {
     "skill": "狂暴",
     "text": "哼！",
     "audio": "audio/gv/shen_shenlvbu.mp3#t=27.58,28.23"
    },
    {
     "skill": "无谋",
     "text": "不管这些了！",
     "audio": "audio/gv/shen_shenlvbu.mp3#t=21.09,22.19"
    },
    {
     "skill": "无谋",
     "text": "哪个说我有勇无谋？！",
     "audio": "audio/gv/shen_shenlvbu.mp3#t=22.49,24.45"
    },
    {
     "skill": "无前",
     "text": "看我神威，无坚不摧！",
     "audio": "audio/gv/shen_shenlvbu.mp3#t=0.35,3.09"
    },
    {
     "skill": "无前",
     "text": "天王老子也保不住你！",
     "audio": "audio/gv/shen_shenlvbu.mp3#t=3.39,5.45"
    },
    {
     "skill": "神愤",
     "text": "凡人们，颤抖吧，这是神之怒火！",
     "audio": "audio/gv/shen_shenlvbu.mp3#t=28.53,33.57"
    },
    {
     "skill": "神愤",
     "text": "这才是活生生的地狱！",
     "audio": "audio/gv/shen_shenlvbu.mp3#t=33.87,37.29"
    },
    {
     "skill": "无双",
     "text": "承受千神的怒火吧！",
     "audio": "audio/gv/shen_shenlvbu.mp3#t=5.75,9.3"
    },
    {
     "skill": "无双",
     "text": "盖世无双，何人能挡？",
     "audio": "audio/gv/shen_shenlvbu.mp3#t=9.6,13.55"
    },
    {
     "skill": "无双",
     "text": "燎原千里，凶名远扬！",
     "audio": "audio/gv/shen_shenlvbu.mp3#t=13.85,17.26"
    },
    {
     "skill": "无双",
     "text": "铁蹄奋进，所向披靡！",
     "audio": "audio/gv/shen_shenlvbu.mp3#t=17.56,20.79"
    },
    {
     "skill": "阵亡",
     "text": "我在修罗炼狱等着你们！呵哈哈哈。",
     "audio": "audio/gv/shen_shenlvbu.mp3#t=37.59,44.1",
     "death": true
    }
   ]
  },
  {
   "id": "wei_zhanghe",
   "name": "张郃",
   "f": "wei",
   "pack": "山",
   "skills": [
    {
     "name": "巧变",
     "desc": "你可以弃置一张手牌，跳过一个阶段（准备阶段和结束阶段除外）。若你以此法跳过了：摸牌阶段，你可以获得至多两名角色的各一张手牌；出牌阶段，你可以移动场上的一张牌。"
    }
   ],
   "lines": [
    {
     "skill": "巧变",
     "text": "兵无常势，水无常形。",
     "audio": "audio/gv/wei_zhanghe.mp3#t=0.35,4.61"
    },
    {
     "skill": "巧变",
     "text": "用兵之道，变化万千。",
     "audio": "audio/gv/wei_zhanghe.mp3#t=4.91,10.05"
    },
    {
     "skill": "阵亡",
     "text": "呃，膝盖，中箭了。",
     "audio": "audio/gv/wei_zhanghe.mp3#t=10.35,15.39",
     "death": true
    }
   ]
  },
  {
   "id": "wei_jie_dengai",
   "name": "邓艾（界）",
   "f": "wei",
   "pack": "山",
   "skills": [
    {
     "name": "屯田",
     "desc": "当你于回合外失去牌后，或于回合内弃置【杀】后，你可以进行一次判定，若结果不为♥，你将此判定牌置于你的武将牌上，称为“田”（你计算与其他角色的距离-X，X为“田”的数量）。"
    },
    {
     "name": "凿险",
     "desc": "觉醒技，准备阶段，若“田”的数量不小于3，你减1点体力上限，然后获得技能“急袭”，并于本回合结束时执行一个额外的回合。"
    },
    {
     "name": "急袭",
     "desc": "出牌阶段，你可以将一张“田”当【顺手牵羊】使用。"
    }
   ],
   "lines": [
    {
     "skill": "屯田",
     "text": "兵农一体，以屯养战。",
     "audio": "audio/gv/wei_jie_dengai.mp3#t=9.38,12.7"
    },
    {
     "skill": "屯田",
     "text": "垦田南山，志在西川。",
     "audio": "audio/gv/wei_jie_dengai.mp3#t=13.0,16.44"
    },
    {
     "skill": "凿险",
     "text": "良田厚土，足平蜀道之难。",
     "audio": "audio/gv/wei_jie_dengai.mp3#t=0.35,4.34"
    },
    {
     "skill": "凿险",
     "text": "效仿五丁开川，赢粮直捣黄龙。",
     "audio": "audio/gv/wei_jie_dengai.mp3#t=4.64,9.08"
    },
    {
     "skill": "急袭",
     "text": "良田为济，神兵天降。",
     "audio": "audio/gv/wei_jie_dengai.mp3#t=16.74,19.46"
    },
    {
     "skill": "急袭",
     "text": "明峙剑阁，暗袭蜀都。",
     "audio": "audio/gv/wei_jie_dengai.mp3#t=19.76,22.79"
    },
    {
     "skill": "阵亡",
     "text": "钟会！你为何害我！",
     "audio": "audio/gv/wei_jie_dengai.mp3#t=23.09,27.0",
     "death": true
    }
   ]
  },
  {
   "id": "shu_jie_jiangwei",
   "name": "姜维（界）",
   "f": "shu",
   "pack": "山",
   "skills": [
    {
     "name": "挑衅",
     "desc": "（概述）出牌阶段限一次，你可以选择一名攻击范围内含有你的其他角色，除非其对你使用【杀】并造成伤害，否则你弃置其一张牌，且本阶段此技能改为可发动两次。"
    },
    {
     "name": "志继",
     "desc": "（概述）觉醒技，准备阶段或结束阶段，若你没有手牌，你选择摸两张牌或回复1点体力，然后减1点体力上限，获得技能“观星”。"
    },
    {
     "name": "观星",
     "desc": "（概述）准备阶段，你可以观看牌堆顶的五张牌（存活角色数小于4时改为三张），然后以任意顺序置于牌堆顶或牌堆底。若均置于牌堆底，你可以于结束阶段再次“观星”。"
    }
   ],
   "lines": [
    {
     "skill": "挑衅",
     "text": "会闻用师，观衅而动。",
     "audio": "audio/gv/shu_jie_jiangwei.mp3#t=5.9,8.46"
    },
    {
     "skill": "挑衅",
     "text": "宜乘其兴会，以挑敌将。",
     "audio": "audio/gv/shu_jie_jiangwei.mp3#t=8.76,11.27"
    },
    {
     "skill": "志继",
     "text": "丞相遗志，不死不休！",
     "audio": "audio/gv/shu_jie_jiangwei.mp3#t=0.35,2.91"
    },
    {
     "skill": "志继",
     "text": "大业未成，矢志不渝！",
     "audio": "audio/gv/shu_jie_jiangwei.mp3#t=3.21,5.6"
    },
    {
     "skill": "观星",
     "text": "星象相弦，此乃吉兆！",
     "audio": "audio/gv/shu_jie_jiangwei.mp3#t=11.57,14.14"
    },
    {
     "skill": "观星",
     "text": "星之分野，各有所属。",
     "audio": "audio/gv/shu_jie_jiangwei.mp3#t=14.44,16.76"
    },
    {
     "skill": "阵亡",
     "text": "星散流离……",
     "audio": "audio/gv/shu_jie_jiangwei.mp3#t=17.06,19.35",
     "death": true
    }
   ]
  },
  {
   "id": "shu_jie_liuchan",
   "name": "刘禅（界）",
   "f": "shu",
   "pack": "山",
   "skills": [
    {
     "name": "享乐",
     "desc": "锁定技，当你成为一名角色使用【杀】的目标后，该角色选择一项：1.弃置一张基本牌；2.令此【杀】对你无效。"
    },
    {
     "name": "放权",
     "desc": "你可以跳过出牌阶段，然后弃牌阶段开始时，你可以弃置一张手牌，令一名其他角色于回合结束时执行一个额外的回合。"
    },
    {
     "name": "若愚",
     "desc": "主公技，觉醒技，准备阶段，若你是体力值最小的角色，你加1点体力上限并将体力回复至3点，然后获得技能“思蜀”和“激将”。"
    },
    {
     "name": "思蜀",
     "desc": "出牌阶段开始时，你可以选择一名角色，令其于本局【乐不思蜀】的判定效果反转。"
    }
   ],
   "lines": [
    {
     "skill": "享乐",
     "text": "诶嘿嘿嘿，还是玩耍快乐。",
     "audio": "audio/gv/shu_jie_liuchan.mp3#t=0.35,4.89"
    },
    {
     "skill": "享乐",
     "text": "美好的日子，应该好好享受。",
     "audio": "audio/gv/shu_jie_liuchan.mp3#t=5.19,9.38"
    },
    {
     "skill": "放权",
     "text": "这些事情，你们安排就好。",
     "audio": "audio/gv/shu_jie_liuchan.mp3#t=19.56,23.0"
    },
    {
     "skill": "放权",
     "text": "蜀汉有相父在，我可安心。",
     "audio": "audio/gv/shu_jie_liuchan.mp3#t=23.3,28.0"
    },
    {
     "skill": "若愚",
     "text": "若愚故泰，巧骗众人。",
     "audio": "audio/gv/shu_jie_liuchan.mp3#t=34.84,38.99"
    },
    {
     "skill": "若愚",
     "text": "愚昧者，非真傻也。",
     "audio": "audio/gv/shu_jie_liuchan.mp3#t=39.29,42.99"
    },
    {
     "skill": "思蜀",
     "text": "蜀乐乡土，怎不思念？",
     "audio": "audio/gv/shu_jie_liuchan.mp3#t=9.68,14.23"
    },
    {
     "skill": "思蜀",
     "text": "思乡心切，徘徊惶惶。",
     "audio": "audio/gv/shu_jie_liuchan.mp3#t=14.53,19.26"
    },
    {
     "skill": "激将",
     "text": "爱卿爱卿，快来护驾！",
     "audio": "audio/gv/shu_jie_liuchan.mp3#t=28.3,31.15"
    },
    {
     "skill": "激将",
     "text": "将军快替我，拦下此贼！",
     "audio": "audio/gv/shu_jie_liuchan.mp3#t=31.45,34.54"
    },
    {
     "skill": "阵亡",
     "text": "将军英勇，我…我投降……",
     "audio": "audio/gv/shu_jie_liuchan.mp3#t=43.29,50.07",
     "death": true
    }
   ]
  },
  {
   "id": "wu_jie_sunce",
   "name": "孙策（界）",
   "f": "wu",
   "pack": "山",
   "skills": [
    {
     "name": "激昂",
     "desc": "①当你使用【决斗】或红色【杀】指定目标后，或成为【决斗】或红色【杀】的目标后，你可以摸一张牌；②当每回合首次有【决斗】和红色【杀】因弃置进入弃牌堆后，你可以失去1点体力并获得之。"
    },
    {
     "name": "魂姿",
     "desc": "觉醒技，准备阶段，若你的体力值为1，你减1点体力上限，获得技能“英姿”和“英魂”，然后本回合结束阶段，你选择一项：1.摸两张牌；2.回复1点体力。"
    },
    {
     "name": "制霸",
     "desc": "主公技，每名吴势力角色的出牌阶段限一次，其可以与你拼点（若当前回合角色为你，则改为你与一名其他吴势力角色拼点，否则你可以拒绝此拼点），若与你拼点的角色没赢，你可以获得拼点的两张牌。"
    }
   ],
   "lines": [
    {
     "skill": "激昂",
     "text": "收合流散，东据吴会。",
     "audio": "audio/gv/wu_jie_sunce.mp3#t=8.45,11.38"
    },
    {
     "skill": "激昂",
     "text": "策虽暗稚，窃有微志。",
     "audio": "audio/gv/wu_jie_sunce.mp3#t=11.68,14.42"
    },
    {
     "skill": "魂姿",
     "text": "看汝等大展英气！",
     "audio": "audio/gv/wu_jie_sunce.mp3#t=14.72,17.49"
    },
    {
     "skill": "魂姿",
     "text": "江东新秀，由此崛起。",
     "audio": "audio/gv/wu_jie_sunce.mp3#t=17.79,20.96"
    },
    {
     "skill": "制霸",
     "text": "有诸位将军在，此战岂会不胜？",
     "audio": "audio/gv/wu_jie_sunce.mp3#t=0.35,4.47"
    },
    {
     "skill": "制霸",
     "text": "让将军在此恭候多时了。",
     "audio": "audio/gv/wu_jie_sunce.mp3#t=4.77,8.15"
    },
    {
     "skill": "阵亡",
     "text": "汝等，怎能受于吉蛊惑？",
     "audio": "audio/gv/wu_jie_sunce.mp3#t=21.26,25.07",
     "death": true
    }
   ]
  },
  {
   "id": "wu_jie_zhangzhaozhanghong",
   "name": "张昭张纮（界）",
   "f": "wu",
   "pack": "山",
   "skills": [
    {
     "name": "直谏",
     "desc": "（概述）出牌阶段，你可以将一张装备牌置入一名其他角色的装备区（若已有同类装备则替换之），然后摸一张牌。"
    },
    {
     "name": "固政",
     "desc": "（概述）每阶段限一次，当其他角色有至少两张牌因弃置进入弃牌堆后，你可以将其中一张交给该角色，然后你可以获得其余的牌。"
    }
   ],
   "lines": [
    {
     "skill": "直谏",
     "text": "君有恙，臣者当舍命除之。",
     "audio": "audio/gv/wu_jie_zhangzhaozhanghong.mp3#t=8.98,13.78"
    },
    {
     "skill": "直谏",
     "text": "臣有言在喉，不吐不快。",
     "audio": "audio/gv/wu_jie_zhangzhaozhanghong.mp3#t=14.08,17.87"
    },
    {
     "skill": "固政",
     "text": "兴国为任，可驱百里之行。",
     "audio": "audio/gv/wu_jie_zhangzhaozhanghong.mp3#t=0.35,4.17"
    },
    {
     "skill": "固政",
     "text": "固政之责，在君亦在臣。",
     "audio": "audio/gv/wu_jie_zhangzhaozhanghong.mp3#t=4.47,8.68"
    },
    {
     "skill": "阵亡",
     "text": "老臣年迈，无力为继。",
     "audio": "audio/gv/wu_jie_zhangzhaozhanghong.mp3#t=18.17,22.65",
     "death": true
    }
   ]
  },
  {
   "id": "qun_jie_zuoci",
   "name": "左慈（界）",
   "f": "qun",
   "pack": "山",
   "skills": [
    {
     "name": "化身",
     "desc": "（概述）游戏开始时，你随机获得三张“化身”牌，并选择其中一张的一个技能（限定技、觉醒技、主公技除外），你视为拥有该技能，且性别和势力视为与该化身相同。回合开始时或结束时，你可以更换所选技能，或弃置至多两张未亮出的化身牌并补充等量的新化身牌。"
    },
    {
     "name": "新生",
     "desc": "（概述）当你受到1点伤害后，你可以随机获得一张新的“化身”牌。"
    }
   ],
   "lines": [
    {
     "skill": "化身",
     "text": "容貌发肤，不过浮尘。",
     "audio": "audio/gv/qun_jie_zuoci.mp3#t=0.35,4.79"
    },
    {
     "skill": "化身",
     "text": "皮囊万千，吾皆可化。",
     "audio": "audio/gv/qun_jie_zuoci.mp3#t=5.09,9.4"
    },
    {
     "skill": "新生",
     "text": "枯木发荣，朽木逢春。",
     "audio": "audio/gv/qun_jie_zuoci.mp3#t=9.7,14.11"
    },
    {
     "skill": "新生",
     "text": "风靡云涌，万丈光芒。",
     "audio": "audio/gv/qun_jie_zuoci.mp3#t=14.41,18.8"
    },
    {
     "skill": "阵亡",
     "text": "红尘看破，驾鹤仙升……",
     "audio": "audio/gv/qun_jie_zuoci.mp3#t=19.1,23.82",
     "death": true
    }
   ]
  },
  {
   "id": "qun_jie_caiwenji",
   "name": "蔡文姬（界）",
   "f": "qun",
   "pack": "山",
   "skills": [
    {
     "name": "悲歌",
     "desc": "（概述）当一名角色受到【杀】造成的伤害后，你可以弃置一张牌并令其进行判定，若结果为：♥，其回复1点体力；♦，其摸两张牌；♣，伤害来源弃置两张牌；♠，伤害来源翻面。若你弃置的牌与判定牌点数相同，你获得弃置的牌；花色相同，你获得判定牌。"
    },
    {
     "name": "断肠",
     "desc": "锁定技，当你死亡时，杀死你的角色失去所有武将技能。"
    }
   ],
   "lines": [
    {
     "skill": "悲歌",
     "text": "箜篌鸣九霄，闻者心俱伤。",
     "audio": "audio/gv/qun_jie_caiwenji.mp3#t=0.35,6.05"
    },
    {
     "skill": "悲歌",
     "text": "琴弹十八拍，听此双泪流。",
     "audio": "audio/gv/qun_jie_caiwenji.mp3#t=6.35,12.02"
    },
    {
     "skill": "断肠",
     "text": "红颜留塞外，愁思欲断肠。",
     "audio": "audio/gv/qun_jie_caiwenji.mp3#t=12.32,18.56"
    },
    {
     "skill": "断肠",
     "text": "莫吟苦辛曲，此生谁忍闻。",
     "audio": "audio/gv/qun_jie_caiwenji.mp3#t=18.86,24.49"
    },
    {
     "skill": "阵亡",
     "text": "飘飘外域里，何日能归乡？",
     "audio": "audio/gv/qun_jie_caiwenji.mp3#t=24.79,30.56",
     "death": true
    }
   ]
  },
  {
   "id": "shen_shenzhaoyun",
   "name": "神赵云",
   "f": "shen",
   "pack": "山",
   "skills": [
    {
     "name": "绝境",
     "desc": "锁定技，①你的手牌上限+2；②当你进入或脱离濒死状态时，你摸一张牌。"
    },
    {
     "name": "龙魂",
     "desc": "你可以将一至两张花色相同的牌当对应牌使用或打出：♥当【桃】；♦当火【杀】；♣当【闪】；♠当【无懈可击】。若你以此法转化了两张：红色牌，此牌使用时回复值或伤害值+1；黑色牌，你弃置当前回合角色的一张牌。"
    }
   ],
   "lines": [
    {
     "skill": "绝境",
     "text": "背水一战，无胜便死！",
     "audio": "audio/gv/shen_shenzhaoyun.mp3#t=0.35,3.27"
    },
    {
     "skill": "绝境",
     "text": "置于死地，方能后生！",
     "audio": "audio/gv/shen_shenzhaoyun.mp3#t=3.57,6.42"
    },
    {
     "skill": "龙魂",
     "text": "能屈能伸，才是大丈夫。",
     "audio": "audio/gv/shen_shenzhaoyun.mp3#t=6.72,9.43"
    },
    {
     "skill": "龙魂",
     "text": "常山赵子龙在此！",
     "audio": "audio/gv/shen_shenzhaoyun.mp3#t=9.73,11.82"
    },
    {
     "skill": "阵亡",
     "text": "龙身虽死，魂魄不灭！",
     "audio": "audio/gv/shen_shenzhaoyun.mp3#t=12.12,16.25",
     "death": true
    }
   ]
  },
  {
   "id": "shen_shensimayi",
   "name": "神司马懿",
   "f": "shen",
   "pack": "山",
   "skills": [
    {
     "name": "忍戒",
     "desc": "锁定技，当你受到1点伤害后，或当你于弃牌阶段内每弃置一张手牌后，你获得1枚“忍”标记。"
    },
    {
     "name": "拜印",
     "desc": "觉醒技，准备阶段，若“忍”的数量不小于4，你减1点体力上限，然后获得技能“极略”。"
    },
    {
     "name": "连破",
     "desc": "一名角色的回合结束时，若你本回合杀死过角色，你可以执行一个额外的回合。"
    },
    {
     "name": "极略",
     "desc": "你可以移去1枚“忍”，于对应时机发动下列一项技能：“鬼才”、“放逐”、“集智”、“制衡”或“完杀”。"
    }
   ],
   "lines": [
    {
     "skill": "忍戒",
     "text": "忍一时风平浪静。",
     "audio": "audio/gv/shen_shensimayi.mp3#t=9.91,13.61"
    },
    {
     "skill": "忍戒",
     "text": "退一步海阔天空。",
     "audio": "audio/gv/shen_shensimayi.mp3#t=13.91,17.54"
    },
    {
     "skill": "拜印",
     "text": "老骥伏枥，志在千里！",
     "audio": "audio/gv/shen_shensimayi.mp3#t=17.84,22.83"
    },
    {
     "skill": "拜印",
     "text": "烈士暮年，壮心不已！",
     "audio": "audio/gv/shen_shensimayi.mp3#t=23.13,27.7"
    },
    {
     "skill": "连破",
     "text": "受命于天，既寿永昌！",
     "audio": "audio/gv/shen_shensimayi.mp3#t=46.63,51.46"
    },
    {
     "skill": "连破",
     "text": "一鼓作气，破敌制胜。",
     "audio": "audio/gv/shen_shensimayi.mp3#t=51.76,55.23"
    },
    {
     "skill": "极略",
     "text": "运筹谋略，统军持国。",
     "audio": "audio/gv/shen_shensimayi.mp3#t=31.67,37.64"
    },
    {
     "skill": "极略",
     "text": "英雄谢幕，天命终归吾司马一族！",
     "audio": "audio/gv/shen_shensimayi.mp3#t=37.94,46.33"
    },
    {
     "skill": "制衡",
     "text": "天之道，轮回也。",
     "audio": "audio/gv/shen_shensimayi.mp3#t=0.35,4.55"
    },
    {
     "skill": "完杀",
     "text": "天要亡你，谁人能救？",
     "audio": "audio/gv/shen_shensimayi.mp3#t=4.85,9.61"
    },
    {
     "skill": "放逐",
     "text": "赦你死罪，你去吧！",
     "audio": "audio/gv/shen_shensimayi.mp3#t=28.0,31.37"
    },
    {
     "skill": "集智",
     "text": "顺应天意，得道多助。",
     "audio": "audio/gv/shen_shensimayi.mp3#t=55.53,60.54"
    },
    {
     "skill": "鬼才",
     "text": "老夫，即是天命！",
     "audio": "audio/gv/shen_shensimayi.mp3#t=60.84,64.03"
    },
    {
     "skill": "阵亡",
     "text": "鼎足三分已成梦，一切都结束了。",
     "audio": "audio/gv/shen_shensimayi.mp3#t=64.33,73.91",
     "death": true
    }
   ]
  }
 ],
 "cards": [
  {
   "name": "杀",
   "f": "audio/cards/01_sha_f.mp3",
   "m": "audio/cards/01_sha_m.mp3"
  },
  {
   "name": "火杀",
   "f": "audio/cards/02_huosha_f.mp3",
   "m": "audio/cards/02_huosha_m.mp3"
  },
  {
   "name": "雷杀",
   "f": "audio/cards/03_leisha_f.mp3",
   "m": "audio/cards/03_leisha_m.mp3"
  },
  {
   "name": "闪",
   "f": "audio/cards/04_shan_f.mp3",
   "m": "audio/cards/04_shan_m.mp3"
  },
  {
   "name": "决斗",
   "f": "audio/cards/05_juedou_f.mp3",
   "m": "audio/cards/05_juedou_m.mp3"
  },
  {
   "name": "酒",
   "f": "audio/cards/06_jiu_f.mp3",
   "m": "audio/cards/06_jiu_m.mp3"
  },
  {
   "name": "火攻",
   "f": "audio/cards/07_huogong_f.mp3",
   "m": "audio/cards/07_huogong_m.mp3"
  },
  {
   "name": "闪电",
   "f": "audio/cards/08_shandian_f.mp3",
   "m": "audio/cards/08_shandian_m.mp3"
  },
  {
   "name": "无懈可击",
   "f": "audio/cards/09_wuxiekeji_f.mp3",
   "m": "audio/cards/09_wuxiekeji_m.mp3"
  },
  {
   "name": "顺手牵羊",
   "f": "audio/cards/10_shunshouqianyang_f.mp3",
   "m": "audio/cards/10_shunshouqianyang_m.mp3"
  },
  {
   "name": "过河拆桥",
   "f": "audio/cards/11_guohechaiqiao_f.mp3",
   "m": "audio/cards/11_guohechaiqiao_m.mp3"
  },
  {
   "name": "乐不思蜀",
   "f": "audio/cards/12_lebusishu_f.mp3",
   "m": "audio/cards/12_lebusishu_m.mp3"
  },
  {
   "name": "兵粮寸断",
   "f": "audio/cards/13_bingliangcunduan_f.mp3",
   "m": "audio/cards/13_bingliangcunduan_m.mp3"
  },
  {
   "name": "南蛮入侵",
   "f": "audio/cards/14_nanmanruqin_f.mp3",
   "m": "audio/cards/14_nanmanruqin_m.mp3"
  },
  {
   "name": "万箭齐发",
   "f": "audio/cards/15_wanjianqifa_f.mp3",
   "m": "audio/cards/15_wanjianqifa_m.mp3"
  },
  {
   "name": "桃园结义",
   "f": "audio/cards/16_taoyuanjieyi_f.mp3",
   "m": "audio/cards/16_taoyuanjieyi_m.mp3"
  },
  {
   "name": "借刀杀人",
   "f": "audio/cards/17_jiedaosharen_f.mp3",
   "m": "audio/cards/17_jiedaosharen_m.mp3"
  },
  {
   "name": "铁索连环",
   "f": "audio/cards/18_tiesuolianhuan_f.mp3",
   "m": "audio/cards/18_tiesuolianhuan_m.mp3"
  },
  {
   "name": "无中生有",
   "f": "audio/cards/19_wuzhongshengyou_f.mp3",
   "m": "audio/cards/19_wuzhongshengyou_m.mp3"
  },
  {
   "name": "五谷丰登",
   "f": "audio/cards/20_wugufengdeng_f.mp3",
   "m": "audio/cards/20_wugufengdeng_m.mp3"
  }
 ],
 "sfx": [
  {
   "g": "卡牌音效",
   "name": "普杀-1",
   "src": "audio/sfx/fx01.mp3"
  },
  {
   "g": "卡牌音效",
   "name": "普杀-2",
   "src": "audio/sfx/fx02.mp3"
  },
  {
   "g": "卡牌音效",
   "name": "雷杀-1",
   "src": "audio/sfx/fx03.mp3"
  },
  {
   "g": "卡牌音效",
   "name": "雷杀-2",
   "src": "audio/sfx/fx04.mp3"
  },
  {
   "g": "卡牌音效",
   "name": "火杀-1",
   "src": "audio/sfx/fx05.mp3"
  },
  {
   "g": "卡牌音效",
   "name": "火杀-2",
   "src": "audio/sfx/fx06.mp3"
  },
  {
   "g": "卡牌音效",
   "name": "加血",
   "src": "audio/sfx/fx07.mp3"
  },
  {
   "g": "卡牌音效",
   "name": "自残",
   "src": "audio/sfx/fx08.mp3"
  },
  {
   "g": "卡牌音效",
   "name": "闪电",
   "src": "audio/sfx/fx09.mp3"
  },
  {
   "g": "卡牌音效",
   "name": "装备",
   "src": "audio/sfx/fx10.mp3"
  },
  {
   "g": "击杀播报",
   "name": "一破 卧龙出山",
   "src": "audio/sfx/bb01.mp3"
  },
  {
   "g": "击杀播报",
   "name": "双连 一战成名",
   "src": "audio/sfx/bb02.mp3"
  },
  {
   "g": "击杀播报",
   "name": "三连 举世皆惊",
   "src": "audio/sfx/bb03.mp3"
  },
  {
   "g": "击杀播报",
   "name": "四连 天下无敌",
   "src": "audio/sfx/bb04.mp3"
  },
  {
   "g": "击杀播报",
   "name": "五连 诛天灭地",
   "src": "audio/sfx/bb05.mp3"
  },
  {
   "g": "击杀播报",
   "name": "六连 诛天灭地",
   "src": "audio/sfx/bb06.mp3"
  },
  {
   "g": "击杀播报",
   "name": "七连 诛天灭地",
   "src": "audio/sfx/bb07.mp3"
  },
  {
   "g": "击杀播报",
   "name": "无双 万军取首",
   "src": "audio/sfx/bb08.mp3"
  },
  {
   "g": "击杀播报",
   "name": "癫狂屠戮",
   "src": "audio/sfx/bb09.mp3"
  },
  {
   "g": "击杀播报",
   "name": "疯狂杀戮",
   "src": "audio/sfx/bb10.mp3"
  },
  {
   "g": "击杀播报",
   "name": "妙手回春",
   "src": "audio/sfx/bb11.mp3"
  },
  {
   "g": "击杀播报",
   "name": "医术高超",
   "src": "audio/sfx/bb12.mp3"
  }
 ]
};
