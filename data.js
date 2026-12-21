// 素材数据：武将、技能、台词、卡牌、音效
window.SGS={
 "generals": [
  {
   "id": "wei_jie_caocao",
   "name": "曹操",
   "f": "wei",
   "pack": "标准包",
   "skills": [
    {
     "name": "奸雄",
     "desc": "当你受到伤害后，你可以获得对你造成伤害的牌并摸一张牌。"
    },
    {
     "name": "护驾",
     "desc": "主公技，当你需要使用或打出【闪】时，你可以令其他魏势力角色选择是否打出一张【闪】（视为由你使用或打出）。"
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
   ],
   "skillsStd": [
    {
     "name": "奸雄",
     "desc": "当你受到伤害后，你可以获得造成此伤害的牌。"
    },
    {
     "name": "护驾",
     "desc": "主公技，当你需要使用或打出【闪】时，你可以令其他魏势力角色选择是否打出一张【闪】（视为由你使用或打出）。"
    }
   ]
  },
  {
   "id": "wei_jie_simayi",
   "name": "司马懿",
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
   ],
   "skillsStd": [
    {
     "name": "反馈",
     "desc": "当你受到伤害后，你可以获得伤害来源的一张牌。"
    },
    {
     "name": "鬼才",
     "desc": "当一名角色的判定牌生效前，你可以打出一张手牌代替之。"
    }
   ]
  },
  {
   "id": "wei_jie_xiahoudun",
   "name": "夏侯惇",
   "f": "wei",
   "pack": "标准包",
   "skills": [
    {
     "name": "刚烈",
     "desc": "当你受到1点伤害后，你可以进行判定，若结果为：红色，你对伤害来源造成1点伤害；黑色，你弃置其一张牌。"
    },
    {
     "name": "清俭",
     "desc": "当你于摸牌阶段外获得牌后，你可将其中任意张牌扣置于武将牌上；一名角色的回合结束后，你将这些牌交给其他角色。"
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
   ],
   "skillsStd": [
    {
     "name": "刚烈",
     "desc": "当你受到伤害后，你可以进行判定，若结果不为红桃，则伤害来源选择一项：1.弃置两张手牌；2.受到你造成的1点伤害。"
    }
   ]
  },
  {
   "id": "wei_jie_zhangliao",
   "name": "张辽",
   "f": "wei",
   "pack": "标准包",
   "skills": [
    {
     "name": "突袭",
     "desc": "摸牌阶段，你可以少摸任意张牌并获得等量的其他角色各一张手牌。"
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
   ],
   "skillsStd": [
    {
     "name": "突袭",
     "desc": "摸牌阶段，你可以改为获得至多两名角色的各一张手牌。"
    }
   ]
  },
  {
   "id": "wei_jie_xuchu",
   "name": "许褚",
   "f": "wei",
   "pack": "标准包",
   "skills": [
    {
     "name": "裸衣",
     "desc": "摸牌阶段开始时，你亮出牌堆顶三张牌，然后你可以获得其中的基本牌、武器牌和【决斗】。若如此做，你放弃摸牌，且你为伤害来源的【杀】和【决斗】造成的伤害+1直到你的下回合开始。"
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
   ],
   "skillsStd": [
    {
     "name": "裸衣",
     "desc": "摸牌阶段，你可以少摸一张牌，然后本回合你使用【杀】或【决斗】造成伤害时，此伤害+1。"
    }
   ]
  },
  {
   "id": "wei_jie_guojia",
   "name": "郭嘉",
   "f": "wei",
   "pack": "标准包",
   "skills": [
    {
     "name": "天妒",
     "desc": "当你的判定牌生效后，你可以获得此牌。"
    },
    {
     "name": "遗计",
     "desc": "当你受到1点伤害后，你可以摸两张牌，然后你可以将至多两张手牌交给一至两名其他角色。"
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
   ],
   "skillsStd": [
    {
     "name": "天妒",
     "desc": "当你的判定牌生效后，你可以获得此牌。"
    },
    {
     "name": "遗计",
     "desc": "当你受到1点伤害后，你可以观看牌堆顶的两张牌，然后将这些牌交给任意角色。"
    }
   ]
  },
  {
   "id": "wei_jie_zhenji",
   "name": "甄姬",
   "f": "wei",
   "pack": "标准包",
   "skills": [
    {
     "name": "洛神",
     "desc": "准备阶段，你可以进行判定，若结果为黑色，你获得此牌，然后你可以重复此流程。以此法获得的牌本回合不计入手牌上限。"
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
   ],
   "skillsStd": [
    {
     "name": "洛神",
     "desc": "准备阶段，你可以进行判定，当黑色判定牌生效后，你获得之。若结果为黑色，你可以重复此流程。"
    },
    {
     "name": "倾国",
     "desc": "你可以将一张黑色手牌当【闪】使用或打出。"
    }
   ]
  },
  {
   "id": "shu_jie_liubei",
   "name": "刘备",
   "f": "shu",
   "pack": "标准包",
   "skills": [
    {
     "name": "仁德",
     "desc": "出牌阶段，你可以将任意张手牌交给一名本阶段未获得过“仁德”牌的其他角色。当你于本阶段给出第二张“仁德”牌时，你可以视为使用一张基本牌。"
    },
    {
     "name": "激将",
     "desc": "主公技，当你需要使用或打出【杀】时，你可以令其他蜀势力角色选择是否打出一张【杀】（视为由你使用或打出）。"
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
   ],
   "skillsStd": [
    {
     "name": "仁德",
     "desc": "出牌阶段，你可以将任意张手牌交给其他角色，然后若你于此阶段内给出第二张“仁德”牌时，你回复1点体力。"
    },
    {
     "name": "激将",
     "desc": "主公技，当你需要使用或打出【杀】时，你可以令其他蜀势力角色选择是否打出一张【杀】（视为由你使用或打出）。"
    }
   ]
  },
  {
   "id": "shu_jie_guanyu",
   "name": "关羽",
   "f": "shu",
   "pack": "标准包",
   "skills": [
    {
     "name": "武圣",
     "desc": "你可以将一张红色牌当【杀】使用或打出。你使用方块【杀】无距离限制。"
    },
    {
     "name": "义绝",
     "desc": "出牌阶段限一次，你可以弃置一张牌，然后令一名其他角色展示一张手牌。若此牌为黑色，则其本回合非锁定技失效且不能使用或打出手牌，你对其使用的红桃【杀】伤害+1；若此牌为红色，则你获得之，然后你可令该角色回复1点体力。"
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
   ],
   "skillsStd": [
    {
     "name": "武圣",
     "desc": "你可以将一张红色牌当【杀】使用或打出。"
    }
   ]
  },
  {
   "id": "shu_jie_zhangfei",
   "name": "张飞",
   "f": "shu",
   "pack": "标准包",
   "skills": [
    {
     "name": "咆哮",
     "desc": "锁定技，你使用【杀】无次数限制。你的出牌阶段，若你于当前阶段内使用过【杀】，你于此阶段使用【杀】无距离限制。"
    },
    {
     "name": "替身",
     "desc": "出牌阶段结束时，你可发动此技能。你弃置所有锦囊牌和坐骑牌。然后直到你的下回合开始，获得所有以你为目标且未对你造成伤害的【杀】。"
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
   ],
   "skillsStd": [
    {
     "name": "咆哮",
     "desc": "锁定技，你使用【杀】无次数限制。"
    }
   ]
  },
  {
   "id": "shu_jie_zhugeliang",
   "name": "诸葛亮",
   "f": "shu",
   "pack": "标准包",
   "skills": [
    {
     "name": "观星",
     "desc": "准备阶段，你可以观看牌堆顶的五张牌（存活人数小于4时改为三张），然后以任意顺序放回牌堆顶或牌堆底。若你将这些牌均放至牌堆底，则结束阶段你可以再进行一次“观星”。"
    },
    {
     "name": "空城",
     "desc": "锁定技，若你没有手牌，则你不能被选择为【杀】或【决斗】的目标。"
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
   ],
   "skillsStd": [
    {
     "name": "观星",
     "desc": "准备阶段，你可以观看牌堆顶的X张牌（X为全场角色数且最多为5），然后将其中任意数量的牌置于牌堆顶，将其余的牌置于牌堆底。"
    },
    {
     "name": "空城",
     "desc": "锁定技，若你没有手牌，则你不能被选择为【杀】或【决斗】的目标。"
    }
   ]
  },
  {
   "id": "shu_jie_zhaoyun",
   "name": "赵云",
   "f": "shu",
   "pack": "标准包",
   "skills": [
    {
     "name": "龙胆",
     "desc": "你可以将一张【杀】当【闪】、【闪】当【杀】使用或打出。"
    },
    {
     "name": "涯角",
     "desc": "当你于回合外使用或打出手牌时，你可以展示牌堆顶一张牌并将其交给任意一名角色。若这两张牌类别不同，你弃置一张牌。"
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
   ],
   "skillsStd": [
    {
     "name": "龙胆",
     "desc": "你可以将一张【杀】当【闪】、【闪】当【杀】使用或打出。"
    }
   ]
  },
  {
   "id": "shu_jie_machao",
   "name": "马超",
   "f": "shu",
   "pack": "标准包",
   "skills": [
    {
     "name": "马术",
     "desc": "锁定技，你计算与其他角色的距离-1。"
    },
    {
     "name": "铁骑",
     "desc": "当你使用【杀】指定一个目标后，你可令其本回合内非锁定技失效，然后你进行判定，除非该角色弃置与结果花色相同的一张牌，否则不能使用【闪】响应此【杀】。"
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
   ],
   "skillsStd": [
    {
     "name": "马术",
     "desc": "锁定技，你计算与其他角色的距离-1。"
    },
    {
     "name": "铁骑",
     "desc": "当你使用【杀】指定一个目标后，你可以进行判定，若结果为红色，该角色不能使用【闪】响应此【杀】。"
    }
   ]
  },
  {
   "id": "shu_jie_huangyueying",
   "name": "黄月英",
   "f": "shu",
   "pack": "标准包",
   "skills": [
    {
     "name": "集智",
     "desc": "当你使用一张普通锦囊牌时，你可以摸一张牌。若此牌是基本牌，你可以弃置此牌然后本回合手牌上限+1。"
    },
    {
     "name": "奇才",
     "desc": "锁定技，你使用锦囊牌无距离限制；其他角色不能弃置你装备区里的防具和宝物牌。"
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
   ],
   "skillsStd": [
    {
     "name": "集智",
     "desc": "当你使用一张普通锦囊牌时，你可以摸一张牌。"
    },
    {
     "name": "奇才",
     "desc": "锁定技，你使用锦囊牌无距离限制；"
    }
   ]
  },
  {
   "id": "wu_jie_sunquan",
   "name": "孙权",
   "f": "wu",
   "pack": "标准包",
   "skills": [
    {
     "name": "制衡",
     "desc": "出牌阶段限一次，你可以弃置任意张牌，然后摸等量的牌。若你以此法弃置了所有的手牌，则额外摸一张牌。"
    },
    {
     "name": "救援",
     "desc": "主公技，其他吴势力角色对其自己使用【桃】时，若其体力值大于你，则该角色可以改为令你回复1点体力，然后其摸一张牌。"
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
   ],
   "skillsStd": [
    {
     "name": "制衡",
     "desc": "出牌阶段限一次，你可以弃置任意张牌，然后摸等量的牌。"
    },
    {
     "name": "救援",
     "desc": "主公技，锁定技，其他吴势力角色对你使用【桃】回复的体力+1。"
    }
   ]
  },
  {
   "id": "wu_jie_ganning",
   "name": "甘宁",
   "f": "wu",
   "pack": "标准包",
   "skills": [
    {
     "name": "奇袭",
     "desc": "你可以将一张黑色牌当【过河拆桥】使用。"
    },
    {
     "name": "奋威",
     "desc": "限定技，当一张锦囊牌指定两个或更多目标后，你可令此牌对其中任意名目标角色无效。"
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
   ],
   "skillsStd": [
    {
     "name": "奇袭",
     "desc": "你可以将一张黑色牌当【过河拆桥】使用。"
    }
   ]
  },
  {
   "id": "wu_jie_lvmeng",
   "name": "吕蒙",
   "f": "wu",
   "pack": "标准包",
   "skills": [
    {
     "name": "克己",
     "desc": "若你未于出牌阶段内使用或打出过【杀】，则你可以跳过弃牌阶段。"
    },
    {
     "name": "勤学",
     "desc": "觉醒技，准备阶段，若你的手牌数比你的体力值多3或更多（若游戏人数不小于7则改为2），你减1点体力上限，然后获得\"攻心\"。（出牌阶段限一次，你可以观看一名其他角色的手牌，然后你可以展示其中一张红桃牌，选择一项：1.弃置此牌；2.将此牌置于牌堆顶）。"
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
   ],
   "skillsStd": [
    {
     "name": "克己",
     "desc": "若你未于出牌阶段内使用或打出过【杀】，则你可以跳过弃牌阶段。"
    }
   ]
  },
  {
   "id": "wu_jie_huanggai",
   "name": "黄盖",
   "f": "wu",
   "pack": "标准包",
   "skills": [
    {
     "name": "苦肉",
     "desc": "出牌阶段限一次，你可以弃置一张牌，然后失去1点体力。"
    },
    {
     "name": "诈降",
     "desc": "锁定技，当你失去1点体力后，你摸三张牌，然后若此时在你的出牌阶段内，则直到回合结束，你使用红色【杀】无距离限制且不能被【闪】响应，且你可以多使用一张【杀】。"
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
   ],
   "skillsStd": [
    {
     "name": "苦肉",
     "desc": "出牌阶段，你可以失去1点体力，然后摸两张牌。"
    }
   ]
  },
  {
   "id": "wu_jie_zhouyu",
   "name": "周瑜",
   "f": "wu",
   "pack": "标准包",
   "skills": [
    {
     "name": "英姿",
     "desc": "锁定技，摸牌阶段，你多摸一张牌；你的手牌上限等于X（X为你的体力上限）。"
    },
    {
     "name": "反间",
     "desc": "出牌阶段限一次，你可以将一张手牌正面向上交给一名其他角色，该角色选择一项：1.展示所有手牌，然后弃置与此牌花色相同的所有牌；2.失去1点体力。"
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
   ],
   "skillsStd": [
    {
     "name": "英姿",
     "desc": "摸牌阶段，你可以多摸一张牌。"
    },
    {
     "name": "反间",
     "desc": "出牌阶段限一次，你可以令一名其他角色选择一种花色，然后该角色获得你的一张手牌并展示之，若此牌的花色与其所选的花色不同，则你对其造成1点伤害。"
    }
   ]
  },
  {
   "id": "wu_jie_daqiao",
   "name": "大乔",
   "f": "wu",
   "pack": "标准包",
   "skills": [
    {
     "name": "国色",
     "desc": "出牌阶段限一次，你可以选择一项：1.将一张方块牌当【乐不思蜀】使用；2.弃置一张方块牌并弃置场上的一张【乐不思蜀】。选择完成后，你摸一张牌。"
    },
    {
     "name": "流离",
     "desc": "当你成为【杀】的目标时，你可以弃置一张牌并选择你攻击范围内的一名其他角色，然后将此【杀】转移给该角色。"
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
   ],
   "skillsStd": [
    {
     "name": "国色",
     "desc": "你可以将一张方块牌当【乐不思蜀】使用。"
    },
    {
     "name": "流离",
     "desc": "当你成为【杀】的目标时，你可以弃置一张牌并选择你攻击范围内的一名其他角色，然后将此【杀】转移给该角色。"
    }
   ]
  },
  {
   "id": "wu_jie_luxun",
   "name": "陆逊",
   "f": "wu",
   "pack": "标准包",
   "skills": [
    {
     "name": "谦逊",
     "desc": "当一张延时锦囊牌或其他角色使用的普通锦囊牌对你生效时，若你是此牌唯一目标，则你可以将所有手牌扣置于武将牌上，然后此回合结束时，你获得这些牌。"
    },
    {
     "name": "连营",
     "desc": "当你失去手牌后，若你没有手牌，则你可以令至多X名角色各摸一张牌（X为你此次失去的手牌数）"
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
   ],
   "skillsStd": [
    {
     "name": "谦逊",
     "desc": "锁定技，你不能被选择为【顺手牵羊】和【乐不思蜀】的目标。"
    },
    {
     "name": "连营",
     "desc": "当你失去最后的手牌时，你可以摸一张牌。"
    }
   ]
  },
  {
   "id": "wu_jie_sunshangxiang",
   "name": "孙尚香",
   "f": "wu",
   "pack": "标准包",
   "skills": [
    {
     "name": "结姻",
     "desc": "出牌阶段限一次，选择一名男性角色，弃置一张手牌或将一张装备牌置入其装备区：你与其体力值较高的角色摸一张牌，体力值较低的角色回复1点体力。"
    },
    {
     "name": "枭姬",
     "desc": "当你失去装备区里的一张牌时，你可以摸两张牌。"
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
   ],
   "skillsStd": [
    {
     "name": "枭姬",
     "desc": "当你失去装备区里的一张牌时，你可以摸两张牌。"
    },
    {
     "name": "结姻",
     "desc": "出牌阶段限一次，你可以弃置两张手牌并选择一名已受伤的男性角色，然后你与其各回复1点体力。"
    }
   ]
  },
  {
   "id": "qun_jie_huatuo",
   "name": "华佗",
   "f": "qun",
   "pack": "标准包",
   "skills": [
    {
     "name": "急救",
     "desc": "你的回合外，你可以将一张红色牌当【桃】使用。"
    },
    {
     "name": "青囊",
     "desc": "出牌阶段限一次，你可以弃置一张手牌并令一名角色回复1点体力。若你弃置的牌为红色，则可以再次发动此技能，但不能选择本回合选择过的角色。"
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
   ],
   "skillsStd": [
    {
     "name": "急救",
     "desc": "你的回合外，你可以将一张红色牌当【桃】使用。"
    },
    {
     "name": "青囊",
     "desc": "出牌阶段限一次，你可以弃置一张手牌，然后令一名已受伤的角色回复1点体力。"
    }
   ]
  },
  {
   "id": "qun_jie_lvbu",
   "name": "吕布",
   "f": "qun",
   "pack": "标准包",
   "skills": [
    {
     "name": "无双",
     "desc": "锁定技，你使用的【杀】需两张【闪】才能抵消；与你进行【决斗】的角色每次需打出两张【杀】。"
    },
    {
     "name": "利驭",
     "desc": "当你使用【杀】对一名其他角色造成伤害后，你可获得的其区域里的一张牌。然后若获得的牌不是装备牌，其摸一张牌；若获得的牌是装备牌，则视为你对由其指定的另一名角色使用一张【决斗】。"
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
   ],
   "skillsStd": [
    {
     "name": "无双",
     "desc": "锁定技，你使用的【杀】需两张【闪】才能抵消；与你进行【决斗】的角色每次需打出两张【杀】。"
    }
   ]
  },
  {
   "id": "qun_jie_diaochan",
   "name": "貂蝉",
   "f": "qun",
   "pack": "标准包",
   "skills": [
    {
     "name": "离间",
     "desc": "出牌阶段限一次，你可以弃置一张牌并选择两名其他男性角色，然后令其中一名男性角色视为对另一名男性角色使用一张【决斗】。"
    },
    {
     "name": "闭月",
     "desc": "结束阶段，你可以摸一张牌。若你没有手牌，则改为摸两张牌。"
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
   ],
   "skillsStd": [
    {
     "name": "闭月",
     "desc": "结束阶段，你可以摸一张牌。"
    },
    {
     "name": "离间",
     "desc": "出牌阶段限一次，你可以弃置一张牌并选择两名其他男性角色，然后令其中一名男性角色视为对另一名男性角色使用一张【决斗】。"
    }
   ]
  },
  {
   "id": "qun_jie_huaxiong",
   "name": "华雄",
   "f": "qun",
   "pack": "标准包",
   "skills": [
    {
     "name": "耀武",
     "desc": "锁定技，当你受到【杀】造成的伤害时，若此【杀】为红色，伤害来源回复1点体力或摸一张牌；若此【杀】不为红色，则你摸一张牌。"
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
   ],
   "skillsStd": [
    {
     "name": "耀武",
     "desc": "锁定技，当你受到【杀】造成的伤害时，若此【杀】为红色，你令伤害来源选择一项：回复1点体力或摸一张牌"
    }
   ]
  },
  {
   "id": "wei_jie_xiahouyuan",
   "name": "夏侯渊",
   "f": "wei",
   "pack": "风",
   "skills": [
    {
     "name": "神速",
     "desc": "你可以做出如下选择：1.跳过判定阶段和摸牌阶段；2.跳过出牌阶段并弃置一张装备牌；3.跳过弃牌阶段并翻面。你每选择一项，便视为你使用一张无距离限制的【杀】。"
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
     "skill": "神速",
     "text": "随机应变，临机设变。",
     "audio": "audio/gv/wei_jie_xiahouyuan.mp3#t=6.56,9.49"
    },
    {
     "skill": "神速",
     "text": "设变力战，虏敌千万。",
     "audio": "audio/gv/wei_jie_xiahouyuan.mp3#t=9.79,12.68"
    },
    {
     "skill": "阵亡",
     "text": "我的速度，还是不够……",
     "audio": "audio/gv/wei_jie_xiahouyuan.mp3#t=12.98,16.3",
     "death": true
    }
   ],
   "skillsStd": [
    {
     "name": "神速",
     "desc": "你可以做出如下选择：1.跳过判定阶段和摸牌阶段。2.跳过出牌阶段并弃置一张装备牌。你每选择一项，便视为你使用一张无距离限制的【杀】。"
    }
   ]
  },
  {
   "id": "wei_jie_caoren",
   "name": "曹仁",
   "f": "wei",
   "pack": "风",
   "skills": [
    {
     "name": "据守",
     "desc": "结束阶段，你可以翻面并摸四张牌，然后弃置一张手牌，若以此法弃置的是装备牌，则你改为使用之。"
    },
    {
     "name": "解围",
     "desc": "你可以将装备区里的牌当【无懈可击】使用；当你从背面翻至正面时，你可以弃置一张手牌，然后移动场上的一张牌。"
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
   ],
   "skillsStd": [
    {
     "name": "据守",
     "desc": "结束阶段开始时，你可以摸三张牌。若如此做，你翻面。"
    }
   ]
  },
  {
   "id": "shu_jie_huangzhong",
   "name": "黄忠",
   "f": "shu",
   "pack": "风",
   "skills": [
    {
     "name": "烈弓",
     "desc": "你使用【杀】可选择在此【杀】点数距离内的角色为目标。当你使用【杀】指定目标后，你可以根据下列条件执行相应的效果：1.若你的手牌数大于等于其手牌数，该角色不能使用【闪】；2.若你的体力值小于等于其体力值，此【杀】伤害+1。"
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
   ],
   "skillsStd": [
    {
     "name": "烈弓",
     "desc": "当你于出牌阶段内使用【杀】指定一个目标后，若该角色的手牌数不小于你的体力值或不大于你的攻击范围，则你可以令其不能使用【闪】响应此【杀】。"
    }
   ]
  },
  {
   "id": "shu_jie_weiyan",
   "name": "魏延",
   "f": "shu",
   "pack": "风",
   "skills": [
    {
     "name": "狂骨",
     "desc": "当你对距离1以内的一名角色造成1点伤害后，若你与其的距离于其因受到此伤害而扣减体力前不大于1，你可以回复1点体力或摸一张牌。"
    },
    {
     "name": "奇谋",
     "desc": "限定技，出牌阶段，你可以失去任意点体力，然后直到回合结束，你计算与其他角色的距离-X，且你可以多使用X张【杀】（X为你失去的体力值）。"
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
   ],
   "skillsStd": [
    {
     "name": "狂骨",
     "desc": "锁定技，当你对距离1以内的一名角色造成1点伤害后，若你与其的距离于其因受到此伤害而扣减体力前不大于1，你回复1点体力。"
    }
   ]
  },
  {
   "id": "wu_jie_xiaoqiao",
   "name": "小乔",
   "f": "wu",
   "pack": "风",
   "skills": [
    {
     "name": "天香",
     "desc": "当你受到伤害时，你可以弃置一张红桃手牌,防止此次伤害并选择一名其他角色，你选择一项：令其受到1点伤害，然后摸X张牌（X为其已损失体力值且至多为5）；令其失去1点体力，然后其获得你弃置的牌。"
    },
    {
     "name": "红颜",
     "desc": "锁定技，你的黑桃手牌只能当做红桃牌使用、打出、弃置或交给其他角色。你的黑桃判定牌只能当做红桃判定牌。当一张判定牌生效前，如果此判定牌为红桃，你将判定结果改为由你指定的一种花色。"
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
   ],
   "skillsStd": [
    {
     "name": "天香",
     "desc": "当你受到伤害时，你可以弃置一张红桃手牌并选择一名其他角色。若如此做，你将此伤害转移给该角色，然后其摸X张牌（X为该角色已损失的体力值）。"
    },
    {
     "name": "红颜",
     "desc": "锁定技，你的黑桃手牌只能当做红桃牌使用、打出、弃置或交给其他角色。你的黑桃判定牌只能当做红桃判定牌。"
    }
   ]
  },
  {
   "id": "wu_jie_zhoutai",
   "name": "周泰",
   "f": "wu",
   "pack": "风",
   "skills": [
    {
     "name": "不屈",
     "desc": "锁定技，当你处于濒死状态时，你将牌堆顶的一张牌置于你的武将牌上，称为创，若此牌的点数与已有的创点数均不同，则你将体力回复至1点。若出现相同点数则将此牌置入弃牌堆。若你的武将牌上有创，则你的手牌上限与创的数量相等。"
    },
    {
     "name": "奋激",
     "desc": "一名角色的回合结束时，若其没有手牌，你可以令其摸两张牌，然后你失去1点体力。"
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
   ],
   "skillsStd": [
    {
     "name": "不屈",
     "desc": "任何时候，当你的体力被扣减到或更低时，每扣减1点体力：从牌堆亮出一张牌放在你的角色牌上，若该牌的点数与你角色牌上已有的任何一张牌都不同，你可以不死去。此牌亮出的时刻为你的濒死状态。"
    }
   ]
  },
  {
   "id": "qun_jie_zhangjiao",
   "name": "张角",
   "f": "qun",
   "pack": "风",
   "skills": [
    {
     "name": "雷击",
     "desc": "每当你使用或打出【闪】时，你可以令一名其他角色进行判定，若结果为：黑桃，你对该角色造成2点雷电伤害；梅花，你回复1点体力，然后对该角色造成1点雷电伤害。"
    },
    {
     "name": "鬼道",
     "desc": "当一名角色的判定牌生效前，你可以打出一张黑色牌替换之。"
    },
    {
     "name": "黄天",
     "desc": "主公技，其他群势力角色的出牌阶段限一次，该角色可以将一张【闪】或【闪电】交给你。"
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
   ],
   "skillsStd": [
    {
     "name": "雷击",
     "desc": "每当你使用或打出一张【闪】时，可令任意一名角色判定，若为黑桃，你对该角色造成2点雷电伤害。"
    },
    {
     "name": "鬼道",
     "desc": "当一名角色的判定牌生效前，你可以打出一张黑色牌替换之。"
    },
    {
     "name": "黄天",
     "desc": "主公技，其他群势力角色的出牌阶段限一次，该角色可以将一张【闪】或【闪电】交给你。"
    }
   ]
  },
  {
   "id": "qun_jie_yuji",
   "name": "于吉",
   "f": "qun",
   "pack": "风",
   "skills": [
    {
     "name": "蛊惑",
     "desc": "每名角色的回合限一次，你可以扣置一张手牌当任意一张基本牌或普通锦囊牌使用或打出。此时，一旦有其他角色质疑则翻开此牌：若为假则此牌作废，若为真则质疑角色获得技能缠怨（锁定技，你不能质疑蛊惑；若你的体力值为1，则你的其他技能失效）。"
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
   ],
   "skillsStd": [
    {
     "name": "蛊惑",
     "desc": "当你需要使用或打出一张基本牌或普通锦囊牌时，你可以声明并将一张手牌扣于桌上。若无人质疑，则该牌按你所述之牌来用。若有人质疑，则亮出验明：若为真，质疑者各失去1点体力；若为假，质疑者各摸一张牌，除非被质疑的牌是红桃且为真（仍可用），否则无论真假，该牌都作废，弃置之。"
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
     "desc": "锁定技，你的红桃手牌只能当做【杀】；你使用红桃【杀】无距离限制。"
    },
    {
     "name": "武魂",
     "desc": "锁定技，当你受到1点伤害后，你令伤害来源获得1枚梦魇标记；当你死亡时，你令拥有最多该标记的一名其他角色进行判定，若结果不为【桃】或【桃园结义】，则该角色死亡。"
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
     "desc": "出牌阶段限一次，你可以观看一名其他角色的手牌，然后你可以展示其中一张红桃牌，选择一项：1.弃置此牌；2.将此牌置于牌堆顶。"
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
   "name": "典韦",
   "f": "wei",
   "pack": "火",
   "skills": [
    {
     "name": "强袭",
     "desc": "出牌阶段对每名角色限一次，你可以失去1点体力或弃置一张武器牌，然后对攻击范围内的一名其他角色造成1点伤害。"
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
     "skill": "强袭",
     "text": "古之恶来，今之典韦。",
     "audio": "audio/gv/wei_jie_dianwei.mp3#t=8.07,11.49"
    },
    {
     "skill": "强袭",
     "text": "宁为刀俎，不为鱼肉。",
     "audio": "audio/gv/wei_jie_dianwei.mp3#t=11.79,15.56"
    },
    {
     "skill": "阵亡",
     "text": "为将者，怎可徒手而亡？",
     "audio": "audio/gv/wei_jie_dianwei.mp3#t=15.86,20.37",
     "death": true
    }
   ],
   "skillsStd": [
    {
     "name": "强袭",
     "desc": "出牌阶段限一次，你可以失去1点体力或弃置一张武器牌，并对你攻击范围内的一名其他角色造成1点伤害。"
    }
   ]
  },
  {
   "id": "wei_jie_xunyu",
   "name": "荀彧",
   "f": "wei",
   "pack": "火",
   "skills": [
    {
     "name": "驱虎",
     "desc": "出牌阶段限一次，你可以与一名体力值大于你的角色拼点。若你赢，该角色对其攻击范围内你选择的一名角色造成1点伤害；若你没赢，该角色对你造成1点伤害。"
    },
    {
     "name": "节命",
     "desc": "当你受到1点伤害后，你可以令一名角色摸两张牌，然后若其手牌数小于其体力上限，你摸一张牌。"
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
   ],
   "skillsStd": [
    {
     "name": "驱虎",
     "desc": "出牌阶段限一次，你可以与一名体力值大于你的角色拼点。若你赢，该角色对其攻击范围内你选择的一名角色造成1点伤害；若你没赢，该角色对你造成1点伤害。"
    },
    {
     "name": "节命",
     "desc": "当你受到1点伤害后，你可以令一名角色将手牌摸至X张（X为其体力上限且最多为5）。"
    }
   ]
  },
  {
   "id": "shu_jie_pangtong",
   "name": "庞统",
   "f": "shu",
   "pack": "火",
   "skills": [
    {
     "name": "连环",
     "desc": "你可以将一张梅花手牌当【铁索连环】使用，或重铸一张梅花手牌；你使用【铁索连环】可以额外指定一名角色为目标。"
    },
    {
     "name": "涅槃",
     "desc": "限定技，出牌阶段或当你处于濒死状态时，你可以弃置你的区域里的所有牌，摸三张牌，体力回复至3点，并复原你的武将牌。"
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
   ],
   "skillsStd": [
    {
     "name": "连环",
     "desc": "你可以将一张梅花手牌当【铁索连环】使用，或重铸一张梅花手牌。"
    },
    {
     "name": "涅槃",
     "desc": "涅槃[niè pán]，限定技，当你处于濒死状态时，你可以弃置你的区域里的所有牌，然后复原你的武将牌，摸三张牌，将体力回复至3点。"
    }
   ]
  },
  {
   "id": "shu_jie_wolongzhuge",
   "name": "卧龙诸葛",
   "f": "shu",
   "pack": "火",
   "skills": [
    {
     "name": "八阵",
     "desc": "锁定技，当你没装备防具时，始终视为你装备着【八卦阵】。"
    },
    {
     "name": "火计",
     "desc": "你可以将一张红色牌当【火攻】使用。"
    },
    {
     "name": "看破",
     "desc": "你可以将一张黑色牌当【无懈可击】使用。"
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
   ],
   "skillsStd": [
    {
     "name": "八阵",
     "desc": "锁定技，当你没装备防具时，始终视为你装备着【八卦阵】。"
    },
    {
     "name": "火计",
     "desc": "你可以将一张红色手牌当【火攻】使用。"
    },
    {
     "name": "看破",
     "desc": "你可以将一张黑色手牌当【无懈可击】使用。"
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
     "desc": "出牌阶段限一次，你可以与一名角色拼点。若你赢，直到回合结束，你可以多使用一张【杀】、使用【杀】无距离限制且可以多选择一个目标；若你没赢，本回合你不能使用【杀】。"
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
   "name": "庞德",
   "f": "qun",
   "pack": "火",
   "skills": [
    {
     "name": "马术",
     "desc": "锁定技，你计算与其他角色的距离-1。"
    },
    {
     "name": "鞬出",
     "desc": "当你使用【杀】指定一个目标后，你可以弃置其一张牌，若弃置的牌：是装备牌，该角色不能使用【闪】；不是装备牌，该角色获得此【杀】。"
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
   ],
   "skillsStd": [
    {
     "name": "马术",
     "desc": "锁定技，你计算与其他角色的距离-1。"
    },
    {
     "name": "猛进",
     "desc": "当你使用的【杀】被目标角色使用的【闪】抵消时，你可以弃置其一张牌。"
    }
   ]
  },
  {
   "id": "qun_jie_yuanshao",
   "name": "袁绍",
   "f": "qun",
   "pack": "火",
   "skills": [
    {
     "name": "乱击",
     "desc": "出牌阶段，你可以将两张手牌当【万箭齐发】使用（不能使用本回合发动此技能时已用过的花色） ；其他角色响应你使用的【万箭齐发】打出【闪】时，摸一张牌；若没有角色受到你使用的【万箭齐发】的伤害，你摸等同于此【万箭齐发】指定目标数量的牌。"
    },
    {
     "name": "血裔",
     "desc": "主公技，锁定技，你的手牌上限+X（X为其他群势力角色数的两倍）。"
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
   ],
   "skillsStd": [
    {
     "name": "乱击",
     "desc": "你可以将两张花色相同的手牌当【万箭齐发】使用。"
    },
    {
     "name": "血裔",
     "desc": "主公技，锁定技，你的手牌上限+X（X为其他群势力角色数的两倍）。"
    }
   ]
  },
  {
   "id": "qun_jie_yanliangwenchou",
   "name": "颜良文丑",
   "f": "qun",
   "pack": "火",
   "skills": [
    {
     "name": "双雄",
     "desc": "摸牌阶段，你可以改为展示牌堆顶两张牌，获得其中一张牌，然后此回合你可以将任意一张与该牌不同颜色的手牌当【决斗】使用；当你因“双雄”受到伤害后，你可以获得此次【决斗】中其他角色打出的【杀】。"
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
   ],
   "skillsStd": [
    {
     "name": "双雄",
     "desc": "摸牌阶段，你可以改为进行一次判定，你获得生效后的判定牌，然后本回合你可以将与判定结果颜色不同的一张手牌当【决斗】使用。"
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
     "desc": "弃牌阶段结束时，若你于此阶段内弃置过你的至少两张手牌，则你可以选择一项：1.令所有角色各回复1点体力；2.令所有角色各失去1点体力。"
    },
    {
     "name": "业炎",
     "desc": "限定技，出牌阶段，你可以选择至多三名角色，对这些角色造成共计至多3点火焰伤害（若你将对一名角色分配2点或更多火焰伤害，你须先弃置四张花色各不相同的手牌并失去3点体力）。"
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
     "desc": "游戏开始时，你将牌堆顶的七张牌扣置于你的武将牌上，称为“星”，然后你可以用任意张手牌替换等量的“星”；摸牌阶段结束时，你可以用任意张手牌替换等量的“星”。"
    },
    {
     "name": "狂风",
     "desc": "结束阶段，你可以移去一张\"星\"并选择一名角色，然后直到你的下回合开始之前，当该角色受到火焰伤害时，此伤害+1。"
    },
    {
     "name": "大雾",
     "desc": "结束阶段，你可以移去任意张\"星\"并选择等量的角色，然后直到你的下回合开始之前，当这些角色受到非雷电伤害时，防止此伤害。"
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
   "name": "徐晃",
   "f": "wei",
   "pack": "林",
   "skills": [
    {
     "name": "断粮",
     "desc": "你可以将一张黑色的基本牌或装备牌当【兵粮寸断】使用；你对手牌数大于等于你的角色使用【兵粮寸断】无距离限制。"
    },
    {
     "name": "截辎",
     "desc": "锁定技，一名其他角色跳过摸牌阶段后，你摸一张牌。"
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
   ],
   "skillsStd": [
    {
     "name": "断粮",
     "desc": "你可以将一张黑色基本牌或黑色装备牌当【兵粮寸断】使用；你可以对距离为2的角色使用【兵粮寸断】。"
    }
   ]
  },
  {
   "id": "wei_jie_caopi",
   "name": "曹丕",
   "f": "wei",
   "pack": "林",
   "skills": [
    {
     "name": "行殇",
     "desc": "其他角色死亡时，你可以选择一项：获得其所有牌；回复1点体力。"
    },
    {
     "name": "放逐",
     "desc": "当你受到伤害后，你可以令一名其他角色选择一项：摸X张牌并将武将牌翻面；弃置X张牌并失去1点体力。（X为你已损失的体力值）"
    },
    {
     "name": "颂威",
     "desc": "主公技，当其他魏势力角色的黑色判定牌生效后，其可以令你摸一张牌。"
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
   ],
   "skillsStd": [
    {
     "name": "行殇",
     "desc": "行殇[shāng]，当其他角色死亡时，你可以获得其所有的牌。"
    },
    {
     "name": "放逐",
     "desc": "当你受到伤害后，你可以令一名其他角色翻面，然后该角色摸X张牌（X为你已损失的体力值）。"
    },
    {
     "name": "颂威",
     "desc": "主公技，当其他魏势力角色的黑色判定牌生效后，其可以令你摸一张牌。"
    }
   ]
  },
  {
   "id": "shu_jie_menghuo",
   "name": "孟获",
   "f": "shu",
   "pack": "林",
   "skills": [
    {
     "name": "祸首",
     "desc": "锁定技，【南蛮入侵】对你无效；当其他角色使用【南蛮入侵】指定目标后，你代替其成为此牌造成的伤害的来源。"
    },
    {
     "name": "再起",
     "desc": "弃牌阶段结束时，你可以令至多X名角色各选择一项（X为本回合内置入弃牌堆的红色牌数量）：摸一张牌；令你回复1点体力。"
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
   ],
   "skillsStd": [
    {
     "name": "祸首",
     "desc": "锁定技，【南蛮入侵】对你无效；当其他角色使用【南蛮入侵】指定目标后，你代替其成为此牌造成的伤害的来源。"
    },
    {
     "name": "再起",
     "desc": "摸牌阶段，若你已受伤，你可以改为亮出牌堆顶的X张牌（X为你已损失的体力值），然后回复等同于其中红桃牌数量的体力，并获得其余的牌。"
    }
   ]
  },
  {
   "id": "shu_jie_zhurong",
   "name": "祝融",
   "f": "shu",
   "pack": "林",
   "skills": [
    {
     "name": "巨象",
     "desc": "锁定技，【南蛮入侵】对你无效；当其他角色使用的【南蛮入侵】结算结束后，你获得之。"
    },
    {
     "name": "烈刃",
     "desc": "当你使用【杀】指定目标后，你可以与目标角色拼点，若你：赢，你获得其一张牌；没赢，你与其交换拼点的牌。"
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
   ],
   "skillsStd": [
    {
     "name": "巨象",
     "desc": "锁定技，【南蛮入侵】对你无效；当其他角色使用的【南蛮入侵】结算结束后，你获得之。"
    },
    {
     "name": "烈刃",
     "desc": "当你使用【杀】对目标角色造成伤害后，你可以与其拼点，若你赢，你获得其一张牌。"
    }
   ]
  },
  {
   "id": "wu_jie_sunjian",
   "name": "孙坚",
   "f": "wu",
   "pack": "林",
   "skills": [
    {
     "name": "英魂",
     "desc": "准备阶段，若你已受伤，你可以选择一名其他角色并选择一项：1.令其摸X张牌，然后弃置一张牌；2.令其摸一张牌，然后弃置X张牌。（X为你已损失的体力值）"
    },
    {
     "name": "破虏",
     "desc": "当你杀死一名角色或死亡后，你可以令任意名角色各摸X张牌（X为此技能发动次数且包含本次）。"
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
   ],
   "skillsStd": [
    {
     "name": "英魂",
     "desc": "准备阶段，若你已受伤，你可以选择一名其他角色并选择一项：1.令其摸X张牌，然后弃置一张牌；2.令其摸一张牌，然后弃置X张牌。（X为你已损失的体力值）"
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
     "desc": "摸牌阶段，你可以多摸两张牌，然后若你的手牌数大于5，则你将一半的手牌（向下取整）交给手牌最少的一名其他角色。"
    },
    {
     "name": "缔盟",
     "desc": "出牌阶段限一次，你可以选择两名其他角色并弃置X张牌（X为这两名角色手牌数的差），然后令这两名角色交换手牌。"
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
   "name": "董卓",
   "f": "qun",
   "pack": "林",
   "skills": [
    {
     "name": "酒池",
     "desc": "你可以将一张黑桃手牌当【酒】使用。你使用的受【酒】影响的【杀】造成伤害后，本回合“崩坏”失效。"
    },
    {
     "name": "肉林",
     "desc": "锁定技，你对女性角色使用的【杀】、女性角色对你使用的【杀】均需使用两张【闪】才能抵消。"
    },
    {
     "name": "崩坏",
     "desc": "锁定技，结束阶段，若你不是体力值最小的角色，你失去1点体力或减1点体力上限。"
    },
    {
     "name": "暴虐",
     "desc": "主公技，当其他群势力角色造成伤害后，其可以进行判定，若结果为黑桃，你回复1点体力。"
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
   ],
   "skillsStd": [
    {
     "name": "酒池",
     "desc": "你可以将一张黑桃手牌当【酒】使用。"
    },
    {
     "name": "肉林",
     "desc": "锁定技，你对女性角色使用的【杀】、女性角色对你使用的【杀】均需使用两张【闪】才能抵消。"
    },
    {
     "name": "崩坏",
     "desc": "锁定技，结束阶段，若你不是体力值最小的角色，你失去1点体力或减1点体力上限。"
    },
    {
     "name": "暴虐",
     "desc": "主公技，当其他群势力角色造成伤害后，其可以进行判定，若结果为黑桃，你回复1点体力。"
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
     "desc": "锁定技，你的回合内，不处于濒死状态的其他角色不能使用【桃】。"
    },
    {
     "name": "乱武",
     "desc": "限定技，出牌阶段，你可以令所有其他角色除非对各自距离最小的另一名角色使用一张【杀】，否则失去1点体力。"
    },
    {
     "name": "帷幕",
     "desc": "锁定技，你不能被选择为黑色锦囊牌的目标。"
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
     "desc": "当你受到1点伤害后，你可以获得每名其他角色区域里的一张牌，然后你翻面。"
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
     "desc": "锁定技，游戏开始时，你获得2个“暴怒”标记；你造成或受到1点伤害后，获得1个“暴怒”。"
    },
    {
     "name": "无谋",
     "desc": "锁定技，你的普通锦囊牌只能当普通【杀】使用或打出，此【杀】的目标改为原锦囊的目标。"
    },
    {
     "name": "无前",
     "desc": "出牌阶段，你可移除2个“暴怒”，令一名角色防具牌失效且你获得“无双”，直至你下次使用伤害牌但未造成伤害； 你的出【杀】次数+X（X为当前被“无前”的角色数）； 结束阶段，若你的手牌中没有伤害牌，你随机获得一张伤害牌。"
    },
    {
     "name": "神愤",
     "desc": "出牌阶段限一次，你可移除6个“暴怒”，对所有其他角色各造成1点伤害，然后这些角色先各弃置装备区里的所有牌，再各弃置四张手牌，最后你翻面。"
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
     "desc": "你可以弃置一张手牌并跳过一个阶段。若你以此法跳过摸牌阶段，你可以获得至多两名角色的各一张手牌；若你以此法跳过出牌阶段，你可以将一名角色场上的一张牌置入另一名角色区域里的相应位置。"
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
   "name": "邓艾",
   "f": "wei",
   "pack": "山",
   "skills": [
    {
     "name": "屯田",
     "desc": "当你于回合外失去牌后，你可以进行判定：若为红桃，则你获得此判定牌；否则你将生效后的判定牌置于你的武将牌上，称为田；你计算与其他角色的距离-X（X为田的数量）。"
    },
    {
     "name": "凿险",
     "desc": "觉醒技，准备阶段，若田的数量不小于3，你减1点体力上限，然后获得技能急袭（你可以将一张田当【顺手牵羊】使用）。"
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
   ],
   "skillsStd": [
    {
     "name": "屯田",
     "desc": "当你于回合外失去牌后，你可以进行判定，然后将生效后的非红桃判定牌置于你的武将牌上，称为田；你计算与其他角色的距离-X（X为田的数量）。"
    },
    {
     "name": "凿险",
     "desc": "觉醒技，准备阶段，若田的数量不小于3，你减1点体力上限，然后获得技能急袭（你可以将一张田当【顺手牵羊】使用）。"
    }
   ]
  },
  {
   "id": "shu_jie_jiangwei",
   "name": "姜维",
   "f": "shu",
   "pack": "山",
   "skills": [
    {
     "name": "挑衅",
     "desc": "出牌阶段限一次，你可以选择一名其他角色，然后除非该角色对你使用一张【杀】，否则你弃置其一张牌。"
    },
    {
     "name": "志继",
     "desc": "觉醒技，准备阶段，若你没有手牌，你回复1点体力或摸两张牌，然后减1点体力上限，获得观星（准备阶段，你可以观看牌堆顶的五张牌（存活人数小于4时改为三张），然后以任意顺序放回牌堆顶或牌堆底。若你将这些牌均放至牌堆底，则结束阶段你可以再进行一次“观星”。）。"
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
   ],
   "skillsStd": [
    {
     "name": "挑衅",
     "desc": "出牌阶段限一次，你可以选择一名攻击范围内含有你的角色，然后除非该角色对你使用一张【杀】，否则你弃置其一张牌。"
    },
    {
     "name": "志继",
     "desc": "觉醒技，准备阶段，若你没有手牌，你回复1点体力或摸两张牌，然后减1点体力上限，获得观星（准备阶段，你可以观看牌堆顶的X张牌（X为全场角色数且最多为5），然后将其中任意数量的牌置于牌堆顶，将其余的牌置于牌堆底。）。"
    }
   ]
  },
  {
   "id": "shu_jie_liuchan",
   "name": "刘禅",
   "f": "shu",
   "pack": "山",
   "skills": [
    {
     "name": "享乐",
     "desc": "锁定技，当你成为一名角色使用【杀】的目标后，除非该角色弃置一张基本牌，否则此【杀】对你无效。"
    },
    {
     "name": "放权",
     "desc": "你可以跳过出牌阶段，若如此做，则你本回合手牌上限等于你的体力上限值，然后此回合结束时，你可以弃置一张手牌并令一名其他角色获得一个额外的回合。"
    },
    {
     "name": "若愚",
     "desc": "主公技，觉醒技，准备阶段，若你是体力值最小的角色，你加1点体力上限，回复1点体力，然后获得技能激将（主公技，当你需要使用或打出【杀】时，你可以令其他蜀势力角色选择是否打出一张【杀】（视为由你使用或打出）。）。"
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
   ],
   "skillsStd": [
    {
     "name": "享乐",
     "desc": "锁定技，当你成为一名角色使用【杀】的目标后，除非该角色弃置一张基本牌，否则此【杀】对你无效。"
    },
    {
     "name": "放权",
     "desc": "你可以跳过出牌阶段，然后此回合结束时，你可以弃置一张手牌并令一名其他获得一个额外的回合。"
    },
    {
     "name": "若愚",
     "desc": "主公技，觉醒技，准备阶段，若你是体力值最小的角色，你加1点体力上限，回复1点体力，然后获得技能激将（主公技，当你需要使用或打出【杀】时，你可以令其他蜀势力角色选择是否打出一张【杀】（视为由你使用或打出）。）。"
    }
   ]
  },
  {
   "id": "wu_jie_sunce",
   "name": "孙策",
   "f": "wu",
   "pack": "山",
   "skills": [
    {
     "name": "激昂",
     "desc": "当你使用【决斗】或红色【杀】指定目标后，或成为【决斗】或红色【杀】的目标后，你可以摸一张牌。"
    },
    {
     "name": "魂姿",
     "desc": "觉醒技，准备阶段，若你当前体力值不大于2，则你减1点体力上限，然后获得技能英姿（锁定技，摸牌阶段，你多摸一张牌；你的手牌上限等于X（X为你的体力上限））和英魂（准备阶段，若你已受伤，你可以选择一名其他角色并选择一项：1.令其摸X张牌，然后弃置一张牌；2.令其摸一张牌，然后弃置X张牌。（X为你已损失的体力值））。"
    },
    {
     "name": "制霸",
     "desc": "主公技，其他吴势力角色的出牌阶段限一次，该角色可以与你拼点（若你已觉醒，你可以拒绝此拼点），若其没赢，你可以获得拼点的两张牌。"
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
   ],
   "skillsStd": [
    {
     "name": "激昂",
     "desc": "当你使用【决斗】或红色【杀】指定目标后，或成为【决斗】或红色【杀】的目标后，你可以摸一张牌。"
    },
    {
     "name": "魂姿",
     "desc": "觉醒技，准备阶段，若你的体力值为1，你减1点体力上限，然后获得技能英姿（摸牌阶段，你可以额外摸一张牌）和英魂（准备阶段开始时，若你已受伤，你可以选择一项：1.令一名其他角色摸X张牌，然后其弃置一张牌；2.令一名其他角色摸一张牌，然后其弃置X张牌。（X为你已损失的体力值））。"
    },
    {
     "name": "制霸",
     "desc": "主公技，其他吴势力角色的出牌阶段限一次，该角色可以与你拼点（若你已觉醒，你可以拒绝此拼点），若其没赢，你可以获得拼点的两张牌。"
    }
   ]
  },
  {
   "id": "wu_jie_zhangzhaozhanghong",
   "name": "张昭张纮",
   "f": "wu",
   "pack": "山",
   "skills": [
    {
     "name": "直谏",
     "desc": "出牌阶段，你可以将手牌中的一张装备牌置于一名其他角色的装备区里，然后摸一张牌；当你于出牌阶段使用装备牌时，你摸一张牌。"
    },
    {
     "name": "固政",
     "desc": "其他角色的弃牌阶段结束时，你可以将该角色此阶段弃置的一张手牌交给该角色，然后你可以获得其余此阶段弃置的牌。"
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
   ],
   "skillsStd": [
    {
     "name": "直谏",
     "desc": "出牌阶段，你可以将手牌中的一张装备牌置于一名其他角色的装备区里，然后摸一张牌。"
    },
    {
     "name": "固政",
     "desc": "其他角色的弃牌阶段结束时，你可以将该角色此阶段弃置的一张手牌交给该角色，然后你可以获得其余此阶段弃置的牌。"
    }
   ]
  },
  {
   "id": "qun_jie_zuoci",
   "name": "左慈",
   "f": "qun",
   "pack": "山",
   "skills": [
    {
     "name": "化身",
     "desc": "游戏开始时，你随机获得三张武将牌作为\"化身\"牌，然后亮出其中一张，获得该\"化身\"牌的一个技能，且性别与势力视为与该化身牌相同。回合开始时或结束后，你可以选择一项：1.更改亮出的\"化身\"牌;2.弃置至多两张未亮出的“化身牌”，然后你获得等量的“化身”牌。"
    },
    {
     "name": "新生",
     "desc": "当你受到1点伤害后，你获得一张新的化身牌。"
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
   ],
   "skillsStd": [
    {
     "name": "化身",
     "desc": "游戏开始时，你随机获得两张武将牌作为化身牌，然后亮出其中一张。你获得亮出化身牌的一个技能，且性别和势力视为与化身牌相同。回合开始时或结束后，你可以更改亮出的化身牌。"
    },
    {
     "name": "新生",
     "desc": "当你受到1点伤害后，你获得一张新的化身牌。"
    }
   ]
  },
  {
   "id": "qun_jie_caiwenji",
   "name": "蔡文姬",
   "f": "qun",
   "pack": "山",
   "skills": [
    {
     "name": "悲歌",
     "desc": "当一名角色受到【杀】造成的伤害后，你可以弃置一张牌，然后令其进行判定，若结果为：红桃，其回复x点体力（x为其本次受到伤害值）；方块，其摸三张牌；梅花，伤害来源弃置两张牌；黑桃，伤害来源翻面。"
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
   ],
   "skillsStd": [
    {
     "name": "悲歌",
     "desc": "当一名角色受到【杀】造成的伤害后，你可以弃置一张牌，然后令其进行判定，若结果为：红桃，其回复1点体力；方块，其摸两张牌；梅花，伤害来源弃置两张牌；黑桃，伤害来源翻面。"
    },
    {
     "name": "断肠",
     "desc": "锁定技，当你死亡时，杀死你的角色失去所有武将技能。"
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
     "desc": "锁定技，你的手牌上限+2；当你进入或脱离濒死状态时，你摸一张牌。"
    },
    {
     "name": "龙魂",
     "desc": "你可以将至多两张同花色的牌按以下规则使用或打出：红桃当【桃】；方块当火【杀】；梅花当【闪】；黑桃当【无懈可击】。若你以此法使用了两张红色牌，则此牌回复值或伤害值+1。若你以此法使用了两张黑色牌，则你弃置当前回合角色一张牌。"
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
     "desc": "锁定技，当你受到伤害后，或于弃牌阶段内弃置手牌后，你获得X枚“忍”标记（X为伤害值或弃置的手牌数）。"
    },
    {
     "name": "拜印",
     "desc": "觉醒技，准备阶段开始时，若\"忍\"标记的数量不小于4，你减1点体力上限，然后获得\"极略\"(你可以弃置1枚“忍”标记，发动下列一项技能：“鬼才”、“放逐”、“集智”、“制衡”或“完杀”。)。"
    },
    {
     "name": "连破",
     "desc": "当你杀死任意角色后，你可于此回合结束后获得一个额外回合。"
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
  },
 {
  "id": "qun_x_fuwan",
  "name": "伏完",
  "f": "qun",
  "pack": "说书武将",
  "skills": [
   {
    "name": "谋溃",
    "desc": "当你使用【杀】指定一个目标后，你可以选择一项：1.摸一张牌；2.弃置该角色的一张牌。选择完成后，若此【杀】被【闪】抵消，则该角色弃置你的一张牌。"
   }
  ],
  "lines": [
   {
    "skill": "谋溃",
    "text": "你的死期到了。",
    "audio": "audio/gv/qun_x_fuwan.mp3#t=0.35,3.07"
   },
   {
    "skill": "谋溃",
    "text": "同归于尽吧。",
    "audio": "audio/gv/qun_x_fuwan.mp3#t=3.37,6.01"
   },
   {
    "skill": "阵亡",
    "text": "后会有期。",
    "audio": "audio/gv/qun_x_fuwan.mp3#t=6.31,10.15",
    "death": true
   }
  ]
 },
 {
  "id": "qun_x_liuxie",
  "name": "刘协",
  "f": "qun",
  "pack": "说书武将",
  "skills": [
   {
    "name": "天命",
    "desc": "当你成为【杀】的目标后，你可以先弃置两张牌再摸两张牌。然后全场体力值唯一最大的角色（除你以外）也可以如此做。"
   },
   {
    "name": "密诏",
    "desc": "出牌阶段限一次，你可以将所有手牌交给一名其他角色，然后令该角色与你选择的另一名其他角色拼点，拼点赢的角色视为对拼点没赢的角色使用一张【杀】。"
   }
  ],
  "lines": [
   {
    "skill": "天命",
    "text": "皇汉国祚，千年不息。",
    "audio": "audio/gv/qun_x_liuxie.mp3#t=0.35,2.94"
   },
   {
    "skill": "天命",
    "text": "朕乃大汉皇帝，天命之子。",
    "audio": "audio/gv/qun_x_liuxie.mp3#t=3.24,6.27"
   },
   {
    "skill": "密诏",
    "text": "爱卿世受皇恩，堪此重任。",
    "audio": "audio/gv/qun_x_liuxie.mp3#t=6.57,9.55"
   },
   {
    "skill": "密诏",
    "text": "此诏事关重大，切记小心行事。",
    "audio": "audio/gv/qun_x_liuxie.mp3#t=9.85,13.66"
   },
   {
    "skill": "阵亡",
    "text": "为什么不把复兴汉室的权力交给我？",
    "audio": "audio/gv/qun_x_liuxie.mp3#t=13.96,18.82",
    "death": true
   }
  ]
 },
 {
  "id": "wei_x_yangxiu",
  "name": "杨修",
  "f": "wei",
  "pack": "说书武将",
  "skills": [
   {
    "name": "啖酪",
    "desc": "当你成为锦囊牌的目标后，若你不是此牌的唯一目标，你可以摸一张牌，然后此牌对你无效。"
   },
   {
    "name": "鸡肋",
    "desc": "当你受到伤害后，你可以声明一种类别的手牌，本回合伤害来源不能使用、打出或弃置你声明的此类手牌。"
   }
  ],
  "lines": [
   {
    "skill": "啖酪",
    "text": "来来一人一口。",
    "audio": "audio/gv/wei_x_yangxiu.mp3#t=0.35,1.71"
   },
   {
    "skill": "啖酪",
    "text": "我喜欢。",
    "audio": "audio/gv/wei_x_yangxiu.mp3#t=2.01,3.11"
   },
   {
    "skill": "鸡肋",
    "text": "食之无肉，弃之有味。",
    "audio": "audio/gv/wei_x_yangxiu.mp3#t=3.41,6.26"
   },
   {
    "skill": "鸡肋",
    "text": "曹公之意我已了然。",
    "audio": "audio/gv/wei_x_yangxiu.mp3#t=6.56,8.62"
   },
   {
    "skill": "阵亡",
    "text": "我故自以死之晚也。",
    "audio": "audio/gv/wei_x_yangxiu.mp3#t=8.92,12.00",
    "death": true
   }
  ]
 },
 {
  "id": "wei_x_chenlin",
  "name": "陈琳",
  "f": "wei",
  "pack": "说书武将",
  "skills": [
   {
    "name": "笔伐",
    "desc": "结束阶段，你可以将一张手牌扣置于没有“笔伐”牌的一名其他角色武将牌旁，然后该角色的回合开始时，其观看“笔伐”牌并选择一项：1.交给你一张类别相同的手牌，并获得此牌；2.移去此牌，然后失去1点体力。"
   },
   {
    "name": "颂词",
    "desc": "出牌阶段，你可以选择一项：1.令一名手牌数小于其体力值的角色摸两张牌；2.令一名手牌数大于其体力值的角色弃置两张牌。每名角色限一次。"
   }
  ],
  "lines": [
   {
    "skill": "笔伐",
    "text": "笔墨纸砚皆兵器也。",
    "audio": "audio/gv/wei_x_chenlin.mp3#t=0.35,3.80"
   },
   {
    "skill": "笔伐",
    "text": "汝德行败坏，人所不齿也。",
    "audio": "audio/gv/wei_x_chenlin.mp3#t=4.10,8.51"
   },
   {
    "skill": "颂词",
    "text": "将军德才兼备，大汉之栋梁也。",
    "audio": "audio/gv/wei_x_chenlin.mp3#t=8.81,13.86"
   },
   {
    "skill": "颂词",
    "text": "汝窃国奸贼，人人得而诛之。",
    "audio": "audio/gv/wei_x_chenlin.mp3#t=14.16,18.26"
   },
   {
    "skill": "阵亡",
    "text": "矢在弦上，不得不发，请曹公恕罪。",
    "audio": "audio/gv/wei_x_chenlin.mp3#t=18.56,23.34",
    "death": true
   }
  ]
 },
 {
  "id": "wei_x_caohong",
  "name": "曹洪",
  "f": "wei",
  "pack": "说书武将",
  "skills": [
   {
    "name": "援护",
    "desc": "结束阶段，你可将一张装备牌置入一名角色的装备区里，然后根据此牌的副类别执行以下效果： 武器牌，你弃置该角色距离为1的一名角色区域里的一张牌； 防具牌，该角色摸一张牌； 坐骑牌，该角色回复1点体力。"
   }
  ],
  "lines": [
   {
    "skill": "援护",
    "text": "宝马配英雄，哈哈哈哈哈。",
    "audio": "audio/gv/wei_x_caohong.mp3#t=0.35,3.85"
   },
   {
    "skill": "援护",
    "text": "刀剑无眼，需得小心防护。",
    "audio": "audio/gv/wei_x_caohong.mp3#t=4.15,7.31"
   },
   {
    "skill": "阵亡",
    "text": "福兮，祸所伏。",
    "audio": "audio/gv/wei_x_caohong.mp3#t=7.61,11.19",
    "death": true
   }
  ]
 },
 {
  "id": "shu_x_xiahouba",
  "name": "夏侯霸",
  "f": "shu",
  "pack": "说书武将",
  "skills": [
   {
    "name": "豹变",
    "desc": "锁定技，若你的体力值：不大于3，你拥有技能挑衅；不大于2，你拥有技能咆哮；为1，你拥有技能神速。"
   }
  ],
  "lines": [
   {
    "skill": "豹变",
    "text": "变则生，不变则死。",
    "audio": "audio/gv/shu_x_xiahouba.mp3#t=0.35,2.73"
   },
   {
    "skill": "豹变",
    "text": "适时而动，穷极则变。",
    "audio": "audio/gv/shu_x_xiahouba.mp3#t=3.03,5.52"
   },
   {
    "skill": "阵亡",
    "text": "志栖周室，死而无憾。",
    "audio": "audio/gv/shu_x_xiahouba.mp3#t=5.82,9.89",
    "death": true
   }
  ]
 },
 {
  "id": "qun_x_zhangbao",
  "name": "张宝",
  "f": "qun",
  "pack": "说书武将",
  "skills": [
   {
    "name": "咒缚",
    "desc": "出牌阶段限一次，你可以用一张手牌对一名其他角色施“咒”。当有“咒”的角色判定时，将“咒”作为判定牌；一名角色的回合结束时，你令本回合移除过“咒”的角色各失去1点体力。"
   },
   {
    "name": "影兵",
    "desc": "锁定技，有“咒”的角色使用与“咒”花色相同的牌时，你摸一张牌；若这是你第二次因该“咒”摸牌，则解除该“咒”。"
   }
  ],
  "lines": [
   {
    "skill": "咒缚",
    "text": "惟吾之咒，必死灭亡。",
    "audio": "audio/gv/qun_x_zhangbao.mp3#t=0.35,4.74"
   },
   {
    "skill": "咒缚",
    "text": "咒宝符命，速显威灵。",
    "audio": "audio/gv/qun_x_zhangbao.mp3#t=5.04,8.72"
   },
   {
    "skill": "影兵",
    "text": "朱雀玄武，誓为我征。",
    "audio": "audio/gv/qun_x_zhangbao.mp3#t=9.02,12.55"
   },
   {
    "skill": "影兵",
    "text": "所呼立至，所召立千。",
    "audio": "audio/gv/qun_x_zhangbao.mp3#t=12.85,16.90"
   },
   {
    "skill": "阵亡",
    "text": "黄天……为何？",
    "audio": "audio/gv/qun_x_zhangbao.mp3#t=17.20,21.64",
    "death": true
   }
  ]
 },
 {
  "id": "wei_x_lejin",
  "name": "乐进",
  "f": "wei",
  "pack": "说书武将",
  "skills": [
   {
    "name": "骁果",
    "desc": "其他角色的结束阶段，你可以弃置一张基本牌，然后该角色选择一项：1.弃置一张装备牌，你摸一张牌；2.受到你造成的1点伤害。"
   },
   {
    "name": "骁果",
    "desc": ""
   }
  ],
  "lines": [
   {
    "skill": "骁果",
    "text": "看我先登城头，立下首功！",
    "audio": "audio/gv/wei_x_lejin.mp3#t=0.35,3.09"
   },
   {
    "skill": "骁果",
    "text": "三军听我号令，不得撤退。",
    "audio": "audio/gv/wei_x_lejin.mp3#t=3.39,6.29"
   },
   {
    "skill": "阵亡",
    "text": "箭疮发作，吾命休矣。",
    "audio": "audio/gv/wei_x_lejin.mp3#t=6.59,10.62",
    "death": true
   }
  ]
 },
 {
  "id": "wei_x_caoang",
  "name": "曹昂",
  "f": "wei",
  "pack": "说书武将",
  "skills": [
   {
    "name": "慷忾",
    "desc": "当一名角色成为【杀】的目标后，若你与其距离1以内，则你可以摸一张牌，然后交给其一张牌并展示之。若此牌为装备牌，该角色可以使用此牌。"
   }
  ],
  "lines": [
   {
    "skill": "慷忾",
    "text": "能与典将军一同杀敌，实在痛快。",
    "audio": "audio/gv/wei_x_caoang.mp3#t=0.35,4.32"
   },
   {
    "skill": "慷忾",
    "text": "岂能让尔等轻易得逞？",
    "audio": "audio/gv/wei_x_caoang.mp3#t=4.62,6.98"
   },
   {
    "skill": "阵亡",
    "text": "典将军，还请保护好父亲。",
    "audio": "audio/gv/wei_x_caoang.mp3#t=7.28,12.83",
    "death": true
   }
  ]
 },
 {
  "id": "wu_x_zhugejin",
  "name": "诸葛瑾",
  "f": "wu",
  "pack": "说书武将",
  "skills": [
   {
    "name": "缓释",
    "desc": "当一名角色的判定牌生效前，你可以令其观看你的手牌并选择你的一张牌，然后你打出此牌代替判定牌。"
   },
   {
    "name": "弘援",
    "desc": "摸牌阶段，你可以少摸一张牌，然后令至多两名其他角色各摸一张牌。"
   },
   {
    "name": "明哲",
    "desc": "当你于回合外因使用、打出或弃置而失去红色牌时，你可以摸一张牌。"
   }
  ],
  "lines": [
   {
    "skill": "缓释",
    "text": "缓乐之危急，释兵之困顿。",
    "audio": "audio/gv/wu_x_zhugejin.mp3#t=0.35,5.42"
   },
   {
    "skill": "缓释",
    "text": "尽死生之力，保邦国之安。",
    "audio": "audio/gv/wu_x_zhugejin.mp3#t=5.72,9.79"
   },
   {
    "skill": "弘援",
    "text": "诸将莫慌，粮草已到。",
    "audio": "audio/gv/wu_x_zhugejin.mp3#t=10.09,13.15"
   },
   {
    "skill": "弘援",
    "text": "自舍其身，施于天下。",
    "audio": "audio/gv/wu_x_zhugejin.mp3#t=13.45,17.24"
   },
   {
    "skill": "明哲",
    "text": "明以洞察，哲以保身。",
    "audio": "audio/gv/wu_x_zhugejin.mp3#t=17.54,21.57"
   },
   {
    "skill": "明哲",
    "text": "塞翁失马，焉知非福。",
    "audio": "audio/gv/wu_x_zhugejin.mp3#t=21.87,25.63"
   },
   {
    "skill": "阵亡",
    "text": "君臣不相负，来世复君臣。",
    "audio": "audio/gv/wu_x_zhugejin.mp3#t=25.93,31.96",
    "death": true
   }
  ]
 },
 {
  "id": "wu_x_zumao",
  "name": "祖茂",
  "f": "wu",
  "pack": "说书武将",
  "skills": [
   {
    "name": "引兵",
    "desc": "结束阶段，你可以将任意张非基本牌置于你的武将牌上；当你受到【杀】或【决斗】造成的伤害后，你移去一张“引兵”牌。"
   },
   {
    "name": "绝地",
    "desc": "锁定技，准备阶段，你选择一项：1.移去\"引兵\"牌，然后将手牌摸至体力上限；2.令体力值小于等于你的一名其他角色获得\"引兵\"牌，然后其回复1点体力并摸等量的牌。"
   }
  ],
  "lines": [
   {
    "skill": "引兵",
    "text": "追兵凶猛，末将断后。",
    "audio": "audio/gv/wu_x_zumao.mp3#t=0.35,2.41"
   },
   {
    "skill": "引兵",
    "text": "将军走此小道，追兵交我应付。",
    "audio": "audio/gv/wu_x_zumao.mp3#t=2.71,5.82"
   },
   {
    "skill": "绝地",
    "text": "困兽之斗，以全忠义。",
    "audio": "audio/gv/wu_x_zumao.mp3#t=6.12,9.39"
   },
   {
    "skill": "绝地",
    "text": "提起武器最后一搏。",
    "audio": "audio/gv/wu_x_zumao.mp3#t=9.69,12.36"
   },
   {
    "skill": "阵亡",
    "text": "孙将军已经安全了吧。",
    "audio": "audio/gv/wu_x_zumao.mp3#t=12.66,16.99",
    "death": true
   }
  ]
 },
 {
  "id": "wu_x_dingfeng",
  "name": "丁奉",
  "f": "wu",
  "pack": "说书武将",
  "skills": [
   {
    "name": "短兵",
    "desc": "你使用【杀】可以多选择一名距离为1的角色为目标。"
   },
   {
    "name": "奋迅",
    "desc": "出牌阶段限一次，你可以弃置一张牌并选择一名其他角色，然后本回合你计算与其的距离视为1。"
   },
   {
    "name": "短兵",
    "desc": ""
   },
   {
    "name": "奋迅",
    "desc": ""
   }
  ],
  "lines": [
   {
    "skill": "短兵",
    "text": "短兵轻甲，也可取汝性命。",
    "audio": "audio/gv/wu_x_dingfeng.mp3#t=0.35,3.17"
   },
   {
    "skill": "短兵",
    "text": "众将官短刀出鞘。",
    "audio": "audio/gv/wu_x_dingfeng.mp3#t=3.47,5.77"
   },
   {
    "skill": "奋迅",
    "text": "给我拉过来！",
    "audio": "audio/gv/wu_x_dingfeng.mp3#t=6.07,7.45"
   },
   {
    "skill": "奋迅",
    "text": "取封侯爵赏，正在今日！",
    "audio": "audio/gv/wu_x_dingfeng.mp3#t=7.75,10.50"
   },
   {
    "skill": "阵亡",
    "text": "这风太冷了。",
    "audio": "audio/gv/wu_x_dingfeng.mp3#t=10.80,13.64",
    "death": true
   }
  ]
 },
 {
  "id": "qun_x_panfeng",
  "name": "潘凤",
  "f": "qun",
  "pack": "说书武将",
  "skills": [
   {
    "name": "狂斧",
    "desc": "当你使用【杀】对目标角色造成伤害后，你可以将其装备区里的一张牌置入你的装备区或弃置之。"
   },
   {
    "name": "狂斧",
    "desc": ""
   }
  ],
  "lines": [
   {
    "skill": "狂斧",
    "text": "大斧到处，片甲不留！",
    "audio": "audio/gv/qun_x_panfeng.mp3#t=0.35,3.33"
   },
   {
    "skill": "狂斧",
    "text": "你可接得住我一斧？",
    "audio": "audio/gv/qun_x_panfeng.mp3#t=3.63,6.01"
   },
   {
    "skill": "阵亡",
    "text": "来者……可是魔将？",
    "audio": "audio/gv/qun_x_panfeng.mp3#t=6.31,9.13",
    "death": true
   }
  ]
 },
 {
  "id": "shu_x_maliang",
  "name": "马良",
  "f": "shu",
  "pack": "说书武将",
  "skills": [
   {
    "name": "自书",
    "desc": "锁定技，你的回合外，你获得的牌均会在当前角色回合结束时置入弃牌堆；你的回合内，当你不因此技能效果获得牌时，摸一张牌。"
   },
   {
    "name": "应援",
    "desc": "当你于回合内使用的牌置入弃牌堆后，你可以将之交给一名其他角色（相同牌名的牌每回合限一次）。"
   }
  ],
  "lines": [
   {
    "skill": "自书",
    "text": "身外之物不要也罢。",
    "audio": "audio/gv/shu_x_maliang.mp3#t=0.35,3.56"
   },
   {
    "skill": "自书",
    "text": "慢着让我来。",
    "audio": "audio/gv/shu_x_maliang.mp3#t=3.86,6.14"
   },
   {
    "skill": "应援",
    "text": "好马良用一次，怎么够？",
    "audio": "audio/gv/shu_x_maliang.mp3#t=6.44,9.57"
   },
   {
    "skill": "应援",
    "text": "拿好咯。",
    "audio": "audio/gv/shu_x_maliang.mp3#t=9.87,11.31"
   },
   {
    "skill": "阵亡",
    "text": "我的使命完成了吗？",
    "audio": "audio/gv/shu_x_maliang.mp3#t=11.61,15.06",
    "death": true
   }
  ]
 },
 {
  "id": "wei_x_zhugedan",
  "name": "诸葛诞",
  "f": "wei",
  "pack": "说书武将",
  "skills": [
   {
    "name": "功獒",
    "desc": "锁定技，当其他角色死亡后，你加1点体力上限，然后回复1点体力。"
   },
   {
    "name": "举义",
    "desc": "觉醒技，准备阶段，若你已受伤且体力上限大于全场角色数，你将手牌摸至等同于体力上限的张数，然后获得\"崩坏\"（锁定技，结束阶段开始时，若你不是体力值最小的角色（或之一），你选择一项：1.失去1点体力；2.减1点体力上限）和\"威重\"（锁定技，当你的体力上限增加或减少后，你摸一张牌）。"
   }
  ],
  "lines": [
   {
    "skill": "功獒",
    "text": "攻城拔寨，建功立业。",
    "audio": "audio/gv/wei_x_zhugedan.mp3#t=0.35,2.78"
   },
   {
    "skill": "功獒",
    "text": "恪尽职守，忠心侍主。",
    "audio": "audio/gv/wei_x_zhugedan.mp3#t=3.08,5.75"
   },
   {
    "skill": "举义",
    "text": "司马氏篡权，我当替天伐之。",
    "audio": "audio/gv/wei_x_zhugedan.mp3#t=6.05,9.55"
   },
   {
    "skill": "举义",
    "text": "若国有难，吾当举义。",
    "audio": "audio/gv/wei_x_zhugedan.mp3#t=9.85,12.84"
   },
   {
    "skill": "阵亡",
    "text": "诸葛一氏定会为我复仇。",
    "audio": "audio/gv/wei_x_zhugedan.mp3#t=13.14,16.43",
    "death": true
   }
  ]
 },
 {
  "id": "wei_x_chengyu",
  "name": "程昱",
  "f": "wei",
  "pack": "说书武将",
  "skills": [
   {
    "name": "设伏",
    "desc": "结束阶段，你可以记录一个基本牌或锦囊牌的名称并扣置一张手牌，称为“伏兵”。当其他角色于你回合外使用牌时，你可以移去一张记录名称相同的“伏兵”，然后此牌无效。"
   },
   {
    "name": "贲育",
    "desc": "当你受到伤害后，你可以选择一项：1.将手牌摸至与伤害来源手牌数相同（最多摸至5张）；2.弃置大于伤害来源手牌数的手牌，然后对其造成1点伤害。"
   }
  ],
  "lines": [
   {
    "skill": "设伏",
    "text": "圈套已设，埋伏已完，只等敌军进来。",
    "audio": "audio/gv/wei_x_chengyu.mp3#t=0.35,6.49"
   },
   {
    "skill": "设伏",
    "text": "如此天罗地网，量你插翅也难逃。",
    "audio": "audio/gv/wei_x_chengyu.mp3#t=6.79,11.76"
   },
   {
    "skill": "贲育",
    "text": "曹公之略，乃上天所授。",
    "audio": "audio/gv/wei_x_chengyu.mp3#t=12.06,15.48"
   },
   {
    "skill": "贲育",
    "text": "天下大乱，群雄并起，必有命世。",
    "audio": "audio/gv/wei_x_chengyu.mp3#t=15.78,20.88"
   },
   {
    "skill": "阵亡",
    "text": "此诚报效国家之时，吾诚笑矣。",
    "audio": "audio/gv/wei_x_chengyu.mp3#t=21.18,27.19",
    "death": true
   }
  ]
 },
 {
  "id": "qun_x_hetaihou",
  "name": "何太后",
  "f": "qun",
  "pack": "说书武将",
  "skills": [
   {
    "name": "鸩毒",
    "desc": "其他角色的出牌阶段开始时，你可以弃置一张手牌。若如此做，该角色视为使用一张【酒】，然后你对其造成1点伤害。"
   },
   {
    "name": "戚乱",
    "desc": "一名角色的回合结束时，你每于此回合内杀死过一名其他角色，你便摸三张牌。"
   },
   {
    "name": "鸩毒",
    "desc": ""
   },
   {
    "name": "戚乱",
    "desc": ""
   }
  ],
  "lines": [
   {
    "skill": "鸩毒",
    "text": "怪只怪你不该生有皇子。",
    "audio": "audio/gv/qun_x_hetaihou.mp3#t=0.35,4.82"
   },
   {
    "skill": "鸩毒",
    "text": "后宫之中岂有你的位置。",
    "audio": "audio/gv/qun_x_hetaihou.mp3#t=5.12,9.30"
   },
   {
    "skill": "戚乱",
    "text": "待我召吾兄入宫，谁敢不从？",
    "audio": "audio/gv/qun_x_hetaihou.mp3#t=9.60,14.59"
   },
   {
    "skill": "戚乱",
    "text": "本后自有哥哥在外照应，有什么好担心的？",
    "audio": "audio/gv/qun_x_hetaihou.mp3#t=14.89,20.28"
   },
   {
    "skill": "阵亡",
    "text": "你们男人造的孽非要说什么红颜祸水。",
    "audio": "audio/gv/qun_x_hetaihou.mp3#t=20.58,26.19",
    "death": true
   }
  ]
 },
 {
  "id": "wu_x_sunhao",
  "name": "孙皓",
  "f": "wu",
  "pack": "说书武将",
  "skills": [
   {
    "name": "残蚀",
    "desc": "摸牌阶段，你可改为摸X张牌（X为已受伤的角色数），然后当你本回合使用基本牌或锦囊牌时，你弃置一张牌。"
   },
   {
    "name": "仇海",
    "desc": "锁定技，当你受到伤害时，若你没有手牌，此伤害+1。"
   },
   {
    "name": "归命",
    "desc": "主公技，锁定技，其他吴势力角色于你的摸牌阶段视为已受伤的角色。"
   }
  ],
  "lines": [
   {
    "skill": "残蚀",
    "text": "众人与蝼蚁何异？",
    "audio": "audio/gv/wu_x_sunhao.mp3#t=0.35,5.21"
   },
   {
    "skill": "残蚀",
    "text": "难道一切不在朕手中？",
    "audio": "audio/gv/wu_x_sunhao.mp3#t=5.51,9.54"
   },
   {
    "skill": "仇海",
    "text": "哼，树敌三千又如何？",
    "audio": "audio/gv/wu_x_sunhao.mp3#t=9.84,14.62"
   },
   {
    "skill": "仇海",
    "text": "不发狂，就灭亡！",
    "audio": "audio/gv/wu_x_sunhao.mp3#t=14.92,18.21"
   },
   {
    "skill": "归命",
    "text": "这是要我命归黄泉吗？",
    "audio": "audio/gv/wu_x_sunhao.mp3#t=18.51,22.41"
   },
   {
    "skill": "归命",
    "text": "这就是末世皇帝的不归路。",
    "audio": "audio/gv/wu_x_sunhao.mp3#t=22.71,27.25"
   },
   {
    "skill": "阵亡",
    "text": "命啊，命……",
    "audio": "audio/gv/wu_x_sunhao.mp3#t=27.55,29.88",
    "death": true
   }
  ]
 },
 {
  "id": "qun_x_wutugu",
  "name": "兀突骨",
  "f": "qun",
  "pack": "说书武将",
  "skills": [
   {
    "name": "燃殇",
    "desc": "锁定技，当你受到1点火焰伤害后，你获得1枚“燃”标记；结束阶段，你失去X点体力（X为“燃”标记的数量）。"
   },
   {
    "name": "悍勇",
    "desc": "当你使用【南蛮入侵】或【万箭齐发】时，若你的体力值小于游戏轮数，你可以令此牌造成的伤害+1。"
   }
  ],
  "lines": [
   {
    "skill": "燃殇",
    "text": "战火燃尽，英雄胆。",
    "audio": "audio/gv/qun_x_wutugu.mp3#t=0.35,4.09"
   },
   {
    "skill": "燃殇",
    "text": "尔等竟如此歹毒！",
    "audio": "audio/gv/qun_x_wutugu.mp3#t=4.39,7.71"
   },
   {
    "skill": "悍勇",
    "text": "犯我者，杀！",
    "audio": "audio/gv/qun_x_wutugu.mp3#t=8.01,10.07"
   },
   {
    "skill": "悍勇",
    "text": "藤甲军从无对手，不服来战！",
    "audio": "audio/gv/qun_x_wutugu.mp3#t=10.37,13.95"
   },
   {
    "skill": "阵亡",
    "text": "撤，快撤！",
    "audio": "audio/gv/qun_x_wutugu.mp3#t=14.25,16.58",
    "death": true
   }
  ]
 },
 {
  "id": "wei_x_caozhi",
  "name": "曹植",
  "f": "wei",
  "pack": "说书武将",
  "skills": [
   {
    "name": "落英",
    "desc": "当其他角色的一张梅花牌因弃置或判定而置入弃牌堆时，你可以获得之。"
   },
   {
    "name": "酒诗",
    "desc": "1级.当你需要使用【酒】时，若你的武将牌正面向上，你可以翻面，视为使用一张【酒】。当你受到伤害后，若你的武将牌背面向上，你可以翻面并随机获得牌堆中的一张普通锦囊牌或延时锦囊牌。2级.当你需要使用【酒】时，若你的武将牌正面向上，你可以翻面，视为使用一张【酒】。当你受到伤害后，若你的武将牌背面向上，你可以翻面。当你翻面时，你随机获得牌堆中的一张普通锦囊牌或延时锦囊牌。"
   },
   {
    "name": "成章",
    "desc": "觉醒技，准备阶段，若你造成伤害与受到伤害值之和累计7点或以上 ，则你回复1点体力并摸1张牌，然后升级“酒诗”"
   }
  ],
  "lines": [
   {
    "skill": "落英",
    "text": "转蓬离本根，飘飖随长风。",
    "audio": "audio/gv/wei_x_caozhi.mp3#t=0.35,7.51"
   },
   {
    "skill": "落英",
    "text": "高树多悲风，海水扬其波。",
    "audio": "audio/gv/wei_x_caozhi.mp3#t=7.81,14.57"
   },
   {
    "skill": "酒诗",
    "text": "乐饮过三爵，缓带倾庶羞。",
    "audio": "audio/gv/wei_x_caozhi.mp3#t=14.87,21.93"
   },
   {
    "skill": "酒诗",
    "text": "归来宴平乐，美酒斗十千。",
    "audio": "audio/gv/wei_x_caozhi.mp3#t=22.23,29.02"
   },
   {
    "skill": "成章",
    "text": "弦急悲声发，聆我慷慨言。",
    "audio": "audio/gv/wei_x_caozhi.mp3#t=29.32,36.61"
   },
   {
    "skill": "成章",
    "text": "盛时不再来，百年忽我遒。",
    "audio": "audio/gv/wei_x_caozhi.mp3#t=36.91,43.15"
   },
   {
    "skill": "阵亡",
    "text": "先民谁不死，知命复何忧。",
    "audio": "audio/gv/wei_x_caozhi.mp3#t=43.45,50.92",
    "death": true
   }
  ],
  "skillsStd": [
   {
    "name": "落英",
    "desc": "当其他角色的一张梅花牌因弃置或判定而置入弃牌堆时，你可以获得之。"
   },
   {
    "name": "酒诗",
    "desc": "当你需要使用【酒】时，若你的武将牌正面向上，你可以翻面，视为使用一张【酒】。当你受到伤害后，若你的武将牌背面向上，你可以翻面。"
   }
  ]
 },
 {
  "id": "qun_x_gaoshun",
  "name": "高顺",
  "f": "qun",
  "pack": "说书武将",
  "skills": [
   {
    "name": "陷阵",
    "desc": "出牌阶段限一次，你可以与一名角色拼点：若你赢，此出牌阶段你无视该角色的防具，对其使用牌没有距离和次数限制；若你没赢，此出牌阶段你不能使用【杀】。若你发动“陷阵”拼点的牌为“杀”，则本回合你的【杀】不计入手牌上限。"
   },
   {
    "name": "禁酒",
    "desc": "锁定技，你的【酒】均视为普通【杀】；当你受到【酒】【杀】造成的伤害时，此伤害-x（x为增加此【杀】伤害的【酒】张数）;你的回合内，其他角色无法使用【酒】。"
   }
  ],
  "lines": [
   {
    "skill": "陷阵",
    "text": "陷阵之志，有死无生！",
    "audio": "audio/gv/qun_x_gaoshun.mp3#t=0.35,4.61"
   },
   {
    "skill": "陷阵",
    "text": "攻则破城，战则克敌。",
    "audio": "audio/gv/qun_x_gaoshun.mp3#t=4.91,9.27"
   },
   {
    "skill": "禁酒",
    "text": "耽此黄汤，岂不误事？",
    "audio": "audio/gv/qun_x_gaoshun.mp3#t=9.57,13.51"
   },
   {
    "skill": "禁酒",
    "text": "陷阵营中，不可饮酒。",
    "audio": "audio/gv/qun_x_gaoshun.mp3#t=13.81,17.55"
   },
   {
    "skill": "阵亡",
    "text": "可叹主公知而不用啊……",
    "audio": "audio/gv/qun_x_gaoshun.mp3#t=17.85,22.60",
    "death": true
   }
  ],
  "skillsStd": [
   {
    "name": "陷阵",
    "desc": "出牌阶段限一次，你可以与一名角色拼点。若你赢，直到回合结束，你无视该角色的防具，且对该角色使用牌没有距离和次数限制；若你没赢，本回合你不能使用【杀】。"
   },
   {
    "name": "禁酒",
    "desc": "锁定技，你的【酒】只能当做【杀】。"
   }
  ]
 },
 {
  "id": "qun_x_chengong",
  "name": "陈宫",
  "f": "qun",
  "pack": "说书武将",
  "skills": [
   {
    "name": "明策",
    "desc": "出牌阶段限一次，你可以将一张装备牌或【杀】交给一名其他角色，然后其选择一项：1.视为对其攻击范围内你选择的另一名角色使用【杀】；2.摸一张牌。"
   },
   {
    "name": "智迟",
    "desc": "锁定技，当你于回合外受到伤害后，直到当前回合结束，【杀】和普通锦囊牌对你无效。"
   }
  ],
  "lines": [
   {
    "skill": "明策",
    "text": "如此，霸业可图也。",
    "audio": "audio/gv/qun_x_chengong.mp3#t=0.35,3.09"
   },
   {
    "skill": "明策",
    "text": "如此，一击可擒也。",
    "audio": "audio/gv/qun_x_chengong.mp3#t=3.39,6.24"
   },
   {
    "skill": "智迟",
    "text": "如今之际，唯有退守，再做决断。",
    "audio": "audio/gv/qun_x_chengong.mp3#t=6.54,9.78"
   },
   {
    "skill": "智迟",
    "text": "若吾早知如此……",
    "audio": "audio/gv/qun_x_chengong.mp3#t=10.08,11.94"
   },
   {
    "skill": "阵亡",
    "text": "请出就戮。",
    "audio": "audio/gv/qun_x_chengong.mp3#t=12.24,13.34",
    "death": true
   }
  ]
 },
 {
  "id": "shu_x_fazheng",
  "name": "法正",
  "f": "shu",
  "pack": "说书武将",
  "skills": [
   {
    "name": "恩怨",
    "desc": "当你获得一名其他角色两张或更多的牌后，你可以令其摸一张牌；当你受到1点伤害后，你可以令伤害来源选择一项：1.将一张手牌交给你；2.失去1点体力。"
   },
   {
    "name": "眩惑",
    "desc": "摸牌阶段，你可以改为令一名其他角色摸两张牌，然后除非该角色对其攻击范围内你选择的另一名角色使用一张【杀】，否则你获得其两张牌。"
   }
  ],
  "lines": [
   {
    "skill": "恩怨",
    "text": "恩如泰山，必报之以雷霆之势。",
    "audio": "audio/gv/shu_x_fazheng.mp3#t=0.35,4.66"
   },
   {
    "skill": "恩怨",
    "text": "怨深似海，必还之以烈火之怒。",
    "audio": "audio/gv/shu_x_fazheng.mp3#t=4.96,10.13"
   },
   {
    "skill": "眩惑",
    "text": "眩惑之术，非为迷惑，乃为明辨贤愚。",
    "audio": "audio/gv/shu_x_fazheng.mp3#t=10.43,16.49"
   },
   {
    "skill": "眩惑",
    "text": "以眩惑乱人心，以真情待贤才，方能得天下。",
    "audio": "audio/gv/shu_x_fazheng.mp3#t=16.79,24.70"
   },
   {
    "skill": "阵亡",
    "text": "孝直不忠，不能佑主公复汉室了……",
    "audio": "audio/gv/shu_x_fazheng.mp3#t=25.00,31.14",
    "death": true
   }
  ],
  "skillsStd": [
   {
    "name": "恩怨",
    "desc": "锁定技，其他角色每令你回复1点体力。该角色摸一张牌；其他角色每对你造成一次伤害，须给你一张（红桃）手牌，否则该角色失去一点体力。"
   },
   {
    "name": "眩惑",
    "desc": "出牌阶段，你可将一张（红桃）手牌交给一名其他角色，然后，你获得该角色的一张牌并立即交给除该角色外的其他角色，每回合限一次。"
   }
  ]
 },
 {
  "id": "shu_x_masu",
  "name": "马谡",
  "f": "shu",
  "pack": "说书武将",
  "skills": [
   {
    "name": "散谣",
    "desc": "出牌阶段限一次，你可以弃置一张牌并选择一名体力值最大的角色，然后你对其造成1点伤害。"
   },
   {
    "name": "制蛮",
    "desc": "当你对其他角色造成伤害时，你可以防止此伤害。若如此做，你获得其装备区或判定区里的一张牌。"
   },
   {
    "name": "制蛮",
    "desc": ""
   }
  ],
  "lines": [
   {
    "skill": "散谣",
    "text": "三人成虎，事多有。",
    "audio": "audio/gv/shu_x_masu.mp3#t=0.35,3.12"
   },
   {
    "skill": "散谣",
    "text": "散谣惑敌，不攻自破。",
    "audio": "audio/gv/shu_x_masu.mp3#t=3.42,6.43"
   },
   {
    "skill": "制蛮",
    "text": "兵法暗熟于心，取胜千里之外。",
    "audio": "audio/gv/shu_x_masu.mp3#t=6.73,10.94"
   },
   {
    "skill": "制蛮",
    "text": "丞相多虑，且看我的。",
    "audio": "audio/gv/shu_x_masu.mp3#t=11.24,13.77"
   },
   {
    "skill": "阵亡",
    "text": "败军之罪，万死难赎。",
    "audio": "audio/gv/shu_x_masu.mp3#t=14.07,17.60",
    "death": true
   }
  ]
 },
 {
  "id": "wu_x_wuguotai",
  "name": "吴国太",
  "f": "wu",
  "pack": "说书武将",
  "skills": [
   {
    "name": "甘露",
    "desc": "出牌阶段限一次，你可以选择两名装备区里的牌数之差不大于你已损失的体力值的角色，交换他们装备区里的牌；若你选择的角色中含有你，则不受牌数之差的限制。"
   },
   {
    "name": "补益",
    "desc": "当一名角色进入濒死状态时，你可以展示其一张手牌，然后若此牌不为基本牌，则该角色弃置此牌，然后回复1点体力。"
   }
  ],
  "lines": [
   {
    "skill": "甘露",
    "text": "坚德实乃佳婿啊。",
    "audio": "audio/gv/wu_x_wuguotai.mp3#t=0.35,3.35"
   },
   {
    "skill": "甘露",
    "text": "好一个郎才女貌，真是天作之合呀。",
    "audio": "audio/gv/wu_x_wuguotai.mp3#t=3.65,8.07"
   },
   {
    "skill": "补益",
    "text": "有我在，定保贤婿无虞。",
    "audio": "audio/gv/wu_x_wuguotai.mp3#t=8.37,11.76"
   },
   {
    "skill": "补益",
    "text": "东吴岂容汝等儿戏。",
    "audio": "audio/gv/wu_x_wuguotai.mp3#t=12.06,15.38"
   },
   {
    "skill": "阵亡",
    "text": "诸位老臣，还请尽力辅佐仲谋啊。",
    "audio": "audio/gv/wu_x_wuguotai.mp3#t=15.68,22.24",
    "death": true
   }
  ],
  "skillsStd": [
   {
    "name": "甘露",
    "desc": "出牌阶段限一次，你可以选择两名装备区里的牌数之差不大于你已损失体力值数的角色，交换他们装备区里的牌。"
   },
   {
    "name": "补益",
    "desc": "当一名角色进入濒死状态时，你可以展示其一张手牌，然后若此牌不为基本牌，则该角色弃置此牌，然后回复1点体力。"
   }
  ]
 },
 {
  "id": "wu_x_xusheng",
  "name": "徐盛",
  "f": "wu",
  "pack": "说书武将",
  "skills": [
   {
    "name": "破军",
    "desc": "当你使用【杀】指定一个目标后，你可以发动此技能，将其至多X张牌扣置于该角色的武将牌旁（X为其体力值）；若如此做，当前回合结束后，该角色获得这些牌。你使用【杀】对手牌数与装备数均不大于你的角色造成伤害时，此伤害+1。"
   }
  ],
  "lines": [
   {
    "skill": "破军",
    "text": "犯大吴疆土者，盛必击而破之！",
    "audio": "audio/gv/wu_x_xusheng.mp3#t=0.35,5.44"
   },
   {
    "skill": "破军",
    "text": "若敢来犯，必叫你大败而归。",
    "audio": "audio/gv/wu_x_xusheng.mp3#t=5.74,9.43"
   },
   {
    "skill": "阵亡",
    "text": "盛只恨，不能再为主公破敌制胜了。",
    "audio": "audio/gv/wu_x_xusheng.mp3#t=9.73,16.81",
    "death": true
   }
  ],
  "skillsStd": [
   {
    "name": "破军",
    "desc": "当你于出牌阶段内使用【杀】指定一个目标后，你可以将其至多X张牌扣置于该角色的武将牌旁（X为其体力值）。若如此做，当前回合结束后，该角色获得这些牌。"
   }
  ]
 },
 {
  "id": "wei_x_yujin",
  "name": "于禁",
  "f": "wei",
  "pack": "说书武将",
  "skills": [
   {
    "name": "节钺",
    "desc": "结束阶段，你可交给一名其他角色一张牌，令其选择一项：1.保留一张手牌和一张装备区内的牌，然后弃置其余的牌；2令你摸三张牌。"
   }
  ],
  "lines": [
   {
    "skill": "节钺",
    "text": "按丞相之命，此部由我统摄。",
    "audio": "audio/gv/wei_x_yujin.mp3#t=0.35,4.71"
   },
   {
    "skill": "节钺",
    "text": "奉法行令，事上之节，岂有宽宥之理？",
    "audio": "audio/gv/wei_x_yujin.mp3#t=5.01,9.98"
   },
   {
    "skill": "阵亡",
    "text": "如今临危处难，却负丞相三十年之赏识，哎……",
    "audio": "audio/gv/wei_x_yujin.mp3#t=10.28,17.85",
    "death": true
   }
  ],
  "skillsStd": [
   {
    "name": "节钺",
    "desc": "结束阶段，你可以弃置一张手牌并选择一名其他角色。若如此做，除非该角色将一张牌置于你的武将牌上，否则你弃置其一张牌。若你有“节钺”牌，则你可以将红色手牌当【闪】、黑色手牌当【无懈可击】使用或打出。准备阶段，你获得“节钺”牌。"
   }
  ]
 },
 {
  "id": "wei_x_xunyou",
  "name": "荀攸",
  "f": "wei",
  "pack": "说书武将",
  "skills": [
   {
    "name": "奇策",
    "desc": "出牌阶段限一次，你可以将所有手牌当任意一张普通锦囊牌使用。"
   },
   {
    "name": "智愚",
    "desc": "当你受到伤害后，你可以摸一张牌，然后展示所有手牌，若颜色均相同，伤害来源弃置一张手牌。"
   },
   {
    "name": "奇策",
    "desc": ""
   },
   {
    "name": "智愚",
    "desc": ""
   }
  ],
  "lines": [
   {
    "skill": "奇策",
    "text": "其策在此，谁与争锋？",
    "audio": "audio/gv/wei_x_xunyou.mp3#t=0.35,4.22"
   },
   {
    "skill": "奇策",
    "text": "亲历为国，算无遗策。",
    "audio": "audio/gv/wei_x_xunyou.mp3#t=4.52,8.31"
   },
   {
    "skill": "智愚",
    "text": "大勇若怯，大智如愚。",
    "audio": "audio/gv/wei_x_xunyou.mp3#t=8.61,12.81"
   },
   {
    "skill": "智愚",
    "text": "愚者既出，智者何存？",
    "audio": "audio/gv/wei_x_xunyou.mp3#t=13.11,16.98"
   },
   {
    "skill": "阵亡",
    "text": "主公，臣下先行告退……",
    "audio": "audio/gv/wei_x_xunyou.mp3#t=17.28,22.71",
    "death": true
   }
  ]
 },
 {
  "id": "shu_x_guanxingzhangbao",
  "name": "关兴张苞",
  "f": "shu",
  "pack": "说书武将",
  "skills": [
   {
    "name": "父魂",
    "desc": "你可以将两张手牌当普通【杀】使用或打出；当你于出牌阶段内以此法使用的【杀】造成伤害后，你获得技能武圣和咆哮，直到回合结束。"
   }
  ],
  "lines": [
   {
    "skill": "父魂",
    "text": "东吴旌旗何处行？且到我兄弟刀下问亡魂！",
    "audio": "audio/gv/shu_x_guanxingzhangbao.mp3#t=0.35,5.47"
   },
   {
    "skill": "父魂",
    "text": "青龙啸西川，蛇矛震岐山，此刃当饮仇雠血！",
    "audio": "audio/gv/shu_x_guanxingzhangbao.mp3#t=5.77,11.84"
   },
   {
    "skill": "阵亡",
    "text": "兴复大汉，志长存……",
    "audio": "audio/gv/shu_x_guanxingzhangbao.mp3#t=12.14,16.17",
    "death": true
   }
  ],
  "skillsStd": [
   {
    "name": "父魂",
    "desc": "摸牌阶段开始时，你可以放弃摸牌，改为从牌堆顶亮出两张牌并获得之，如亮出的牌颜色不同，你获得技能武圣（你可以将一张红色牌当【杀】使用或打出）、咆哮（锁定技，你使用【杀】无次数限制），直到回合结束"
   }
  ]
 },
 {
  "id": "shu_x_liaohua",
  "name": "廖化",
  "f": "shu",
  "pack": "说书武将",
  "skills": [
   {
    "name": "当先",
    "desc": "锁定技，回合开始时，你从弃牌堆获得一张【杀】并执行一个额外的出牌阶段。"
   },
   {
    "name": "伏枥",
    "desc": "限定技，当你处于濒死状态时，你可以将体力回复至X点（X为全场势力数）。然后若你的体力值为全场唯一最高，你翻面。"
   }
  ],
  "lines": [
   {
    "skill": "当先",
    "text": "谁言蜀汉已无大将。",
    "audio": "audio/gv/shu_x_liaohua.mp3#t=0.35,3.27"
   },
   {
    "skill": "当先",
    "text": "老将虽白发，宝刀未生锋！",
    "audio": "audio/gv/shu_x_liaohua.mp3#t=3.57,7.60"
   },
   {
    "skill": "伏枥",
    "text": "未破敌军，岂可轻易服输？",
    "audio": "audio/gv/shu_x_liaohua.mp3#t=7.90,11.17"
   },
   {
    "skill": "伏枥",
    "text": "看老夫再奋身一战！",
    "audio": "audio/gv/shu_x_liaohua.mp3#t=11.47,13.85"
   },
   {
    "skill": "阵亡",
    "text": "兴复大业，就靠你们了……",
    "audio": "audio/gv/shu_x_liaohua.mp3#t=14.15,18.65",
    "death": true
   }
  ],
  "skillsStd": [
   {
    "name": "当先",
    "desc": "锁定技，回合开始时，你执行一个额外的出牌阶段。"
   },
   {
    "name": "伏枥",
    "desc": "限定技，当你处于濒死状态时，你可以将体力回复至X点（X为全场势力数）。若如此做，你翻面。"
   }
  ]
 },
 {
  "id": "wu_x_chengpu",
  "name": "程普",
  "f": "wu",
  "pack": "说书武将",
  "skills": [
   {
    "name": "疬火",
    "desc": "当你使用普通【杀】时，你可以将此【杀】改为火【杀】，若此【杀】的目标若处于“连环状态”，则此【杀】造成的伤害+1；你使用的火【杀】结算结束后，此火【杀】每造成2点伤害，你便失去1点体力。"
   },
   {
    "name": "醇醪",
    "desc": "结束阶段，若你没有\"醇\"，你可以将任意张【杀】置于武将牌上，称为\"醇\"；当一名角色处于濒死状态时，你可以移去一张\"醇\"。若如此做，视为该角色使用一张【酒】。"
   }
  ],
  "lines": [
   {
    "skill": "醇醪",
    "text": "备下佳酿以做庆功之用。",
    "audio": "audio/gv/wu_x_chengpu.mp3#t=0.35,4.09"
   },
   {
    "skill": "醇醪",
    "text": "饮此壮行酒，当立先头功！",
    "audio": "audio/gv/wu_x_chengpu.mp3#t=4.39,8.75"
   },
   {
    "skill": "阵亡",
    "text": "病魔缠身，竟遭报应吗……",
    "audio": "audio/gv/wu_x_chengpu.mp3#t=9.05,14.04",
    "death": true
   }
  ],
  "skillsStd": [
   {
    "name": "疬火",
    "desc": "当你使用普通【杀】时，你可以将此【杀】改为火【杀】。若此【杀】造成过伤害，你失去1点体力；你使用火【杀】可以多选择一个目标。"
   },
   {
    "name": "醇醪",
    "desc": "结束阶段，若你没有\"醇\"，你可以将任意张【杀】置于武将牌上，称为\"醇\"；当一名角色处于濒死状态时，你可以移去一张\"醇\"。若如此做，视为该角色使用一张【酒】。"
   }
  ]
 },
 {
  "id": "wu_x_handang",
  "name": "韩当",
  "f": "wu",
  "pack": "说书武将",
  "skills": [
   {
    "name": "弓骑",
    "desc": "当你的坐骑区有牌时，你的攻击范围无限；出牌阶段限一次，你可以弃置一张非基本牌并选择一名其他角色，然后你弃置其一张牌。"
   },
   {
    "name": "解烦",
    "desc": "限定技，出牌阶段，你可以选择一名角色，然后令攻击范围内含有该角色的所有角色各选择一项：1.弃置一张武器牌；2.令其摸一张牌。"
   }
  ],
  "lines": [
   {
    "skill": "弓骑",
    "text": "马踏飞箭，弓骑无双！",
    "audio": "audio/gv/wu_x_handang.mp3#t=0.35,2.81"
   },
   {
    "skill": "弓骑",
    "text": "提弓上马，箭定八方！",
    "audio": "audio/gv/wu_x_handang.mp3#t=3.11,5.55"
   },
   {
    "skill": "解烦",
    "text": "烦忧千万，且看我一刀解之！",
    "audio": "audio/gv/wu_x_handang.mp3#t=5.85,9.11"
   },
   {
    "skill": "解烦",
    "text": "莫道雄兵属北地，解烦威名天下扬！",
    "audio": "audio/gv/wu_x_handang.mp3#t=9.41,14.13"
   },
   {
    "skill": "阵亡",
    "text": "三石雕弓今犹在，不见当年挽弓人……",
    "audio": "audio/gv/wu_x_handang.mp3#t=14.43,20.51",
    "death": true
   }
  ],
  "skillsStd": [
   {
    "name": "弓骑",
    "desc": "出牌阶段限一次，你可以弃置一张牌，然后你本回合的的攻击范围无限。若你以此法弃置的牌为装备牌，你可以弃置一名其他角色的一张牌。"
   },
   {
    "name": "解烦",
    "desc": "限定技，出牌阶段，你可以选择一名角色，然后令攻击范围内含有该角色的所有角色各选择一项：1.弃置一张武器牌；2.令其摸一张牌。"
   }
  ]
 },
 {
  "id": "qun_x_liubiao",
  "name": "刘表",
  "f": "qun",
  "pack": "说书武将",
  "skills": [
   {
    "name": "自守",
    "desc": "摸牌阶段，你可以多摸X张牌（X为全场势力数）。若如此做，本回合你使用牌不能选择其他角色为目标。"
   },
   {
    "name": "宗室",
    "desc": "锁定技，你的手牌上限+X（X为全场势力数）。准备阶段，若你的手牌数大于你的体力值，则你本回合使用【杀】无次数限制。"
   }
  ],
  "lines": [
   {
    "skill": "自守",
    "text": "容我待机，以期坐收渔利。",
    "audio": "audio/gv/qun_x_liubiao.mp3#t=0.35,3.95"
   },
   {
    "skill": "自守",
    "text": "按兵不动，虚观群雄争霸。",
    "audio": "audio/gv/qun_x_liubiao.mp3#t=4.25,8.14"
   },
   {
    "skill": "宗室",
    "text": "这天下，终是大汉江山。",
    "audio": "audio/gv/qun_x_liubiao.mp3#t=8.44,11.75"
   },
   {
    "skill": "宗室",
    "text": "汉室之威，犹然长存。",
    "audio": "audio/gv/qun_x_liubiao.mp3#t=12.05,15.29"
   },
   {
    "skill": "阵亡",
    "text": "垂垂老矣，已忘壮年雄心……",
    "audio": "audio/gv/qun_x_liubiao.mp3#t=15.59,20.45",
    "death": true
   }
  ],
  "skillsStd": [
   {
    "name": "自守",
    "desc": "摸牌阶段，你可以多摸X张牌（X为全场势力数）。若如此做，本回合你使用牌不能选择其他角色为目标。"
   },
   {
    "name": "宗室",
    "desc": "锁定技，你的手牌上限+X（X为全场势力数）。"
   }
  ]
 },
 {
  "id": "wei_x_zhonghui",
  "name": "钟会",
  "f": "wei",
  "pack": "说书武将",
  "skills": [
   {
    "name": "权计",
    "desc": "出牌阶段结束时，若你的手牌数大于你的体力值，或当你受到1点伤害后，你可以摸一张牌，然后你将一张手牌置于武将牌上，称为“权”；你的手牌上限+X（X为“权”的数量）"
   },
   {
    "name": "自立",
    "desc": "觉醒技，准备阶段，若\"权\"的数量不小于3，你选择一项：1.回复1点体力；2.摸两张牌。然后你减1点体力上限，获得技能“排异※”。"
   }
  ],
  "lines": [
   {
    "skill": "权计",
    "text": "操权弄略，舍小利而谋大局。",
    "audio": "audio/gv/wei_x_zhonghui.mp3#t=0.35,5.73"
   },
   {
    "skill": "权计",
    "text": "大丈夫行事，岂较一兵一将之得失？",
    "audio": "audio/gv/wei_x_zhonghui.mp3#t=6.03,11.44"
   },
   {
    "skill": "自立",
    "text": "烧去剑阁八百里，蜀中自有一片天。",
    "audio": "audio/gv/wei_x_zhonghui.mp3#t=11.74,18.30"
   },
   {
    "skill": "自立",
    "text": "天下风流出我辈，一遇风云便化龙。",
    "audio": "audio/gv/wei_x_zhonghui.mp3#t=18.60,25.33"
   },
   {
    "skill": "阵亡",
    "text": "这就是自食恶果的下场吗？",
    "audio": "audio/gv/wei_x_zhonghui.mp3#t=25.63,30.60",
    "death": true
   }
  ],
  "skillsStd": [
   {
    "name": "权计",
    "desc": "当你受到1点伤害后，你可以摸一张牌。若如此做，你将一张手牌置于武将牌上，称为权；你的手牌上限+X（X为权的数量）。"
   },
   {
    "name": "自立",
    "desc": "觉醒技，准备阶段，若\"权\"的数量不小于3，你选择一项：1.回复1点体力；2.摸两张牌。然后你减1点体力上限，获得\"排异\"。（出牌阶段限一次，你可以将一张权置入弃牌堆并选择一名角色，然后其摸两张牌。若该角色的手牌多于你，则你对其造成1点伤害）。"
   }
  ]
 },
 {
  "id": "wei_x_manchong",
  "name": "满宠",
  "f": "wei",
  "pack": "说书武将",
  "skills": [
   {
    "name": "峻刑",
    "desc": "出牌阶段限一次，你可以弃置任意张手牌并选择一名其他角色，然后令其选择一项：1.弃置等量牌并失去1点体力；2.翻面，然后摸等量的牌。"
   },
   {
    "name": "御策",
    "desc": "当你受到伤害后，你可以展示一张手牌。若如此做，除非伤害来源弃置与你展示的牌类别不同的一张手牌，否则你回复1点体力。"
   }
  ],
  "lines": [
   {
    "skill": "峻刑",
    "text": "严法尚公，岂分贵贱而异施？",
    "audio": "audio/gv/wei_x_manchong.mp3#t=0.35,4.22"
   },
   {
    "skill": "峻刑",
    "text": "情理可容之事，法未必能容。",
    "audio": "audio/gv/wei_x_manchong.mp3#t=4.52,8.17"
   },
   {
    "skill": "御策",
    "text": "骄之以利，示之以怯。",
    "audio": "audio/gv/wei_x_manchong.mp3#t=8.47,11.29"
   },
   {
    "skill": "御策",
    "text": "虽举得于外，则福生于内矣。",
    "audio": "audio/gv/wei_x_manchong.mp3#t=11.59,15.72"
   },
   {
    "skill": "阵亡",
    "text": "宠一生为公，无愧忠俭之节。",
    "audio": "audio/gv/wei_x_manchong.mp3#t=16.02,21.56",
    "death": true
   }
  ],
  "skillsStd": [
   {
    "name": "峻刑",
    "desc": "出牌阶段限一次，你可以弃置任意张手牌并选择一名其他角色，然后令其选择一项：1.弃置与你弃置的牌类别均不同的一张手牌；2.翻面，然后摸等量的牌。"
   },
   {
    "name": "御策",
    "desc": "当你受到伤害后，你可以展示一张手牌。若如此做，除非伤害来源弃置与你展示的牌类别不同的一张手牌，否则你回复1点体力。"
   }
  ]
 },
 {
  "id": "shu_x_guanping",
  "name": "关平",
  "f": "shu",
  "pack": "说书武将",
  "skills": [
   {
    "name": "龙吟",
    "desc": "当一名角色于其出牌阶段内使用【杀】时，你可以弃置一张牌，令此【杀】不计入出牌阶段的使用次数，然后若此【杀】为红色，你摸一张牌。"
   }
  ],
  "lines": [
   {
    "skill": "龙吟",
    "text": "虎啸既响，龙吟当腾！",
    "audio": "audio/gv/shu_x_guanping.mp3#t=0.35,2.78"
   },
   {
    "skill": "龙吟",
    "text": "破阵杀敌，愿献犬马之劳！",
    "audio": "audio/gv/shu_x_guanping.mp3#t=3.08,6.03"
   },
   {
    "skill": "阵亡",
    "text": "父亲快走，孩儿断后！",
    "audio": "audio/gv/shu_x_guanping.mp3#t=6.33,9.39",
    "death": true
   }
  ]
 },
 {
  "id": "shu_x_jianyong",
  "name": "简雍",
  "f": "shu",
  "pack": "说书武将",
  "skills": [
   {
    "name": "巧说",
    "desc": "出牌阶段限一次，你可以与一名角色拼点：若你赢，本阶段你使用下一张基本牌或普通锦囊牌可以多选择或少选择一个目标（无距离限制）；若你没赢，你本阶段不能使用锦囊牌。"
   },
   {
    "name": "纵适",
    "desc": "当你拼点后，你观看牌堆顶的一张牌，并可以选择一项：获得牌堆顶的这张牌，或获得两张拼点牌中点数较小的一张。"
   }
  ],
  "lines": [
   {
    "skill": "巧说",
    "text": "此事听我一言，定有分明之理。",
    "audio": "audio/gv/shu_x_jianyong.mp3#t=0.35,5.29"
   },
   {
    "skill": "巧说",
    "text": "今日之事听我一句便是。",
    "audio": "audio/gv/shu_x_jianyong.mp3#t=5.59,8.75"
   },
   {
    "skill": "纵适",
    "text": "空拘小节，难成大事。",
    "audio": "audio/gv/shu_x_jianyong.mp3#t=9.05,12.91"
   },
   {
    "skill": "纵适",
    "text": "繁文缛节，不过是妇人之物。",
    "audio": "audio/gv/shu_x_jianyong.mp3#t=13.21,17.63"
   },
   {
    "skill": "阵亡",
    "text": "行事无据，为人所恶矣……",
    "audio": "audio/gv/shu_x_jianyong.mp3#t=17.93,24.12",
    "death": true
   }
  ],
  "skillsStd": [
   {
    "name": "巧说",
    "desc": "出牌阶段开始时，你可以与一名角色拼点：若你赢，本回合你使用下一张基本牌或普通锦囊牌可以多选择或少选择一个目标；若你没赢，本回合你不能使用锦囊牌。"
   },
   {
    "name": "纵适",
    "desc": "当你拼点后，若你赢，你可以获得两张拼点的牌中点数小的一张；若你没赢，你可以获得你拼点的牌。"
   }
  ]
 },
 {
  "id": "shu_x_liufeng",
  "name": "刘封",
  "f": "shu",
  "pack": "说书武将",
  "skills": [
   {
    "name": "陷嗣",
    "desc": "准备阶段，你可以选择至多两名角色，将这些角色的各一张牌置于武将牌上，称为\"逆\"；当一名角色需要对你使用【杀】时，其可以移去两张\"逆\"，视为对你使用【杀】。"
   }
  ],
  "lines": [
   {
    "skill": "陷嗣",
    "text": "破敌军阵，父亲定会刮目相看。",
    "audio": "audio/gv/shu_x_liufeng.mp3#t=0.35,3.49"
   },
   {
    "skill": "陷嗣",
    "text": "袭人于不意，溃敌于无形！",
    "audio": "audio/gv/shu_x_liufeng.mp3#t=3.79,6.50"
   },
   {
    "skill": "阵亡",
    "text": "父亲，为什么……",
    "audio": "audio/gv/shu_x_liufeng.mp3#t=6.80,9.10",
    "death": true
   }
  ]
 },
 {
  "id": "wu_x_panzhangmazhong",
  "name": "潘璋马忠",
  "f": "wu",
  "pack": "说书武将",
  "skills": [
   {
    "name": "夺刀",
    "desc": "当你受到伤害后，你可获得伤害来源装备区里的武器牌。"
   },
   {
    "name": "暗箭",
    "desc": "锁定技，当你使用【杀】指定目标后，若你不在目标角色攻击范围内，你选择一项：令其无法响应此【杀】；此【杀】对其伤害+1。"
   }
  ],
  "lines": [
   {
    "skill": "夺刀",
    "text": "宝刀配英雄，此刀志在必得。",
    "audio": "audio/gv/wu_x_panzhangmazhong.mp3#t=0.35,3.94"
   },
   {
    "skill": "夺刀",
    "text": "你根本不会用刀。",
    "audio": "audio/gv/wu_x_panzhangmazhong.mp3#t=4.24,5.90"
   },
   {
    "skill": "暗箭",
    "text": "暗箭难防，众人起来击鼓！",
    "audio": "audio/gv/wu_x_panzhangmazhong.mp3#t=6.20,9.01"
   },
   {
    "skill": "暗箭",
    "text": "战阵之间，不厌诈伪。",
    "audio": "audio/gv/wu_x_panzhangmazhong.mp3#t=9.31,12.22"
   },
   {
    "skill": "阵亡",
    "text": "不知黄雀在其后……",
    "audio": "audio/gv/wu_x_panzhangmazhong.mp3#t=12.52,15.89",
    "death": true
   }
  ],
  "skillsStd": [
   {
    "name": "夺刀",
    "desc": "当你受到【杀】造成的伤害后，你可以弃置一张牌，然后获得伤害来源装备区里的武器牌。"
   },
   {
    "name": "暗箭",
    "desc": "锁定技，当你使用【杀】对目标角色造成伤害时，若你不在其攻击范围内，则此伤害+1。"
   }
  ]
 },
 {
  "id": "shu_x_mazhong",
  "name": "马忠",
  "f": "shu",
  "pack": "说书武将",
  "skills": [
   {
    "name": "抚蛮",
    "desc": "出牌阶段每名角色限一次，你可以将一张【杀】交给一名其他角色，然后其使用\"抚蛮\"牌时，你摸一张牌。"
   }
  ],
  "lines": [
   {
    "skill": "抚蛮",
    "text": "恩威并施，蛮夷可为我所用。",
    "audio": "audio/gv/shu_x_mazhong.mp3#t=0.35,3.20"
   },
   {
    "skill": "抚蛮",
    "text": "发兵器啦！",
    "audio": "audio/gv/shu_x_mazhong.mp3#t=3.50,4.52"
   },
   {
    "skill": "阵亡",
    "text": "丞相不在，你们竟然……",
    "audio": "audio/gv/shu_x_mazhong.mp3#t=4.82,7.25",
    "death": true
   }
  ]
 },
 {
  "id": "wu_x_yufan",
  "name": "虞翻",
  "f": "wu",
  "pack": "说书武将",
  "skills": [
   {
    "name": "纵玄",
    "desc": "当你的牌因弃置而置入弃牌堆后，你可以将其中任意张牌置于牌堆顶。出牌阶段限一次，你可以摸一张牌然后将一张牌置于牌堆顶。"
   },
   {
    "name": "直言",
    "desc": "结束阶段，你可以令一名角色摸一张牌并展示之，若此牌为装备牌，则该角色使用此牌，然后其回复1点体力。"
   }
  ],
  "lines": [
   {
    "skill": "纵玄",
    "text": "日月相推，日舍月悬，此乃自然之理。",
    "audio": "audio/gv/wu_x_yufan.mp3#t=0.35,5.67"
   },
   {
    "skill": "纵玄",
    "text": "笔著《太玄》十四卷，记余平生之学。",
    "audio": "audio/gv/wu_x_yufan.mp3#t=5.97,11.14"
   },
   {
    "skill": "直言",
    "text": "尔降虏，何敢与吾君齐马首乎？",
    "audio": "audio/gv/wu_x_yufan.mp3#t=11.44,16.05"
   },
   {
    "skill": "直言",
    "text": "当闭反开，当开反闭，匹夫何故反复？",
    "audio": "audio/gv/wu_x_yufan.mp3#t=16.35,22.42"
   },
   {
    "skill": "阵亡",
    "text": "彼皆死人，何语神仙？",
    "audio": "audio/gv/wu_x_yufan.mp3#t=22.72,27.36",
    "death": true
   }
  ],
  "skillsStd": [
   {
    "name": "纵玄",
    "desc": "当你的牌因弃置而置入弃牌堆后，你可以将其中任意张牌置于牌堆顶。"
   },
   {
    "name": "直言",
    "desc": "结束阶段，你可以令一名角色摸一张牌并展示之，若此牌为装备牌，则该角色使用此牌，然后其回复1点体力。"
   }
  ]
 },
 {
  "id": "qun_x_fuhuanghou",
  "name": "伏皇后",
  "f": "qun",
  "pack": "说书武将",
  "skills": [
   {
    "name": "惴恐",
    "desc": "每轮限一次，其他角色的回合开始时，若其体力值不小于你，你可与其拼点。若你赢，其本回合无法使用牌指定除其以外的角色为目标；若你没赢，你获得其拼点的牌，然后其视为对你使用一张普通【杀】。"
   },
   {
    "name": "求援",
    "desc": "当你成为【杀】的目标时，你可以选择另一名其他角色。除非该角色交给你一张【杀】以外的基本牌，否则其也成为此【杀】的目标。"
   }
  ],
  "lines": [
   {
    "skill": "惴恐",
    "text": "曹贼一日不除，旦夕如不终日。",
    "audio": "audio/gv/qun_x_fuhuanghou.mp3#t=0.35,5.45"
   },
   {
    "skill": "惴恐",
    "text": "见许田曹瞒僭越，叫人如芒在背。",
    "audio": "audio/gv/qun_x_fuhuanghou.mp3#t=5.75,10.61"
   },
   {
    "skill": "求援",
    "text": "我父伏完常有杀操之心，今当修书一封，秘密图之。",
    "audio": "audio/gv/qun_x_fuhuanghou.mp3#t=10.91,17.74"
   },
   {
    "skill": "求援",
    "text": "中朝能称忠义者，莫若皇父伏完。",
    "audio": "audio/gv/qun_x_fuhuanghou.mp3#t=18.04,22.64"
   },
   {
    "skill": "阵亡",
    "text": "只恨邪风不尽，不能杀了老贼……",
    "audio": "audio/gv/qun_x_fuhuanghou.mp3#t=22.94,28.62",
    "death": true
   }
  ],
  "skillsStd": [
   {
    "name": "惴恐",
    "desc": "其他角色的回合开始时，若你已受伤，你可以与该角色拼点。若你赢，本回合该角色使用牌不能选择除该角色外的角色为目标；若你没赢，本回合该角色与你的距离视为1。"
   },
   {
    "name": "求援",
    "desc": "当你成为【杀】的目标时，你可以选择另一名其他角色，除非该角色交给你一张【闪】，否则也成为此【杀】的目标。"
   }
  ]
 },
 {
  "id": "qun_x_liru",
  "name": "李儒",
  "f": "qun",
  "pack": "说书武将",
  "skills": [
   {
    "name": "绝策",
    "desc": "结束阶段，你可以对本回合失去过牌的一名其他角色造成1点伤害。"
   },
   {
    "name": "灭计",
    "desc": "出牌阶段限一次，你可以展示一张黑色锦囊牌并将之置于牌堆顶并令一名其他角色选择一项：交给你一张锦囊牌；或弃置两张非锦囊牌（不足则只需弃1张）。"
   },
   {
    "name": "焚城",
    "desc": "限定技，出牌阶段，你可以令所有其他角色依次选择一项：1.弃置至少X张牌（X为发动此技能时该角色的上家以此法弃置牌的数量+1）；2.受到你造成的2点火焰伤害。"
   }
  ],
  "lines": [
   {
    "skill": "绝策",
    "text": "汝为孤家寡人，生死自当由我。",
    "audio": "audio/gv/qun_x_liru.mp3#t=0.35,5.74"
   },
   {
    "skill": "绝策",
    "text": "我倒要看看，你可有还手之力？",
    "audio": "audio/gv/qun_x_liru.mp3#t=6.04,11.23"
   },
   {
    "skill": "灭计",
    "text": "喝了这杯酒，别再理这世间事。",
    "audio": "audio/gv/qun_x_liru.mp3#t=11.53,15.88"
   },
   {
    "skill": "灭计",
    "text": "我欲借陛下性命一用。",
    "audio": "audio/gv/qun_x_liru.mp3#t=16.18,19.10"
   },
   {
    "skill": "焚城",
    "text": "愿这火光照亮董公西行之路。",
    "audio": "audio/gv/qun_x_liru.mp3#t=19.40,24.00"
   },
   {
    "skill": "焚城",
    "text": "诸公且看，此火可照天下诸侯否？",
    "audio": "audio/gv/qun_x_liru.mp3#t=24.30,29.36"
   },
   {
    "skill": "阵亡",
    "text": "火熄人亡，都结束了……",
    "audio": "audio/gv/qun_x_liru.mp3#t=29.66,34.22",
    "death": true
   }
  ],
  "skillsStd": [
   {
    "name": "绝策",
    "desc": "结束阶段，你可以对一名没有手牌的其他角色造成1点伤害。"
   },
   {
    "name": "灭计",
    "desc": "出牌阶段限一次，你可以将一张黑色锦囊牌置于牌堆顶并选择一名其他角色，然后令该角色弃置一张锦囊牌，或依次弃置两张非锦囊牌（不足则只需弃1张）。"
   },
   {
    "name": "焚城",
    "desc": "限定技，出牌阶段，你可以令所有其他角色依次选择一项：1.弃置至少X张牌（X为发动此技能时该角色的上家以此法弃置牌的数量+1）；2.受到你造成的2点火焰伤害。"
   }
  ]
 },
 {
  "id": "shu_x_xushu",
  "name": "徐庶",
  "f": "shu",
  "pack": "说书武将",
  "skills": [
   {
    "name": "无言",
    "desc": "锁定技，当你使用锦囊牌造成伤害时，防止此伤害；当你受到锦囊牌造成的伤害时，防止此伤害。"
   },
   {
    "name": "举荐",
    "desc": "结束阶段，你可以弃置一张非基本牌并令一名其他角色选择一项：1.摸两张牌；2.回复1点体力；3.复原武将牌。"
   }
  ],
  "lines": [
   {
    "skill": "无言",
    "text": "若有良策，何必问我？",
    "audio": "audio/gv/shu_x_xushu.mp3#t=0.35,3.41"
   },
   {
    "skill": "无言",
    "text": "吾誓不为汉贼献一策。",
    "audio": "audio/gv/shu_x_xushu.mp3#t=3.71,6.95"
   },
   {
    "skill": "举荐",
    "text": "卧龙之才远胜于我。",
    "audio": "audio/gv/shu_x_xushu.mp3#t=7.25,10.54"
   },
   {
    "skill": "举荐",
    "text": "天下大任望君莫辞。",
    "audio": "audio/gv/shu_x_xushu.mp3#t=10.84,14.47"
   },
   {
    "skill": "阵亡",
    "text": "忠孝不能两全，孩儿……",
    "audio": "audio/gv/shu_x_xushu.mp3#t=14.77,18.82",
    "death": true
   }
  ]
 },
 {
  "id": "shu_x_madai",
  "name": "马岱",
  "f": "shu",
  "pack": "说书武将",
  "skills": [
   {
    "name": "马术",
    "desc": "锁定技，你计算与其他角色的距离-1。"
   },
   {
    "name": "潜袭",
    "desc": "准备阶段，你可以摸一张牌，并弃置一张牌。若如此做，你选择距离为1的一名角色，然后本回合该角色不能使用或打出与你以此法弃置的牌颜色相同的手牌。"
   }
  ],
  "lines": [
   {
    "skill": "潜袭",
    "text": "藏锋嗜血，透纱刀，须臾剑影斩麒麟。",
    "audio": "audio/gv/shu_x_madai.mp3#t=0.35,5.87"
   },
   {
    "skill": "潜袭",
    "text": "彰示威于其外，隐暗危于其内，未言足定。",
    "audio": "audio/gv/shu_x_madai.mp3#t=6.17,11.38"
   },
   {
    "skill": "阵亡",
    "text": "吾虽征伐，何兀自回头……",
    "audio": "audio/gv/shu_x_madai.mp3#t=11.68,15.78",
    "death": true
   }
  ],
  "skillsStd": [
   {
    "name": "潜袭",
    "desc": "每当你使用【杀】对距离为1的目标角色造成伤害时，你可以进行判定，若结果不为红桃，你防止此伤害，然后其减一点体力上限。"
   },
   {
    "name": "马术",
    "desc": "锁定技，你计算与其他角色的距离-1。"
   },
   {
    "name": "马术",
    "desc": ""
   }
  ]
 },
 {
  "id": "qun_x_yuanshu",
  "name": "袁术",
  "f": "qun",
  "pack": "说书武将",
  "skills": [
   {
    "name": "庸肆",
    "desc": "锁定技，摸牌阶段，你改为摸X张牌（X为全场势力数）；弃牌阶段开始时，你弃置一张牌或失去1点体力。"
   },
   {
    "name": "觊玺",
    "desc": "觉醒技，回合结束时，若你已连续三个自己的回合没有失去过体力，你加1点体力上限，然后回复1点体力，选择一项：1.获得“妄尊”（主公的准备阶段开始时，你可以摸一张牌。若如此做，直到回合结束，主公的手牌上限-1）；2.摸两张牌，然后获得主公的主公技。"
   }
  ],
  "lines": [
   {
    "skill": "庸肆",
    "text": "天下，即将尽归我袁公路！",
    "audio": "audio/gv/qun_x_yuanshu.mp3#t=0.35,5.26"
   },
   {
    "skill": "庸肆",
    "text": "朕今日雄踞淮南，明日便可一匡天下！",
    "audio": "audio/gv/qun_x_yuanshu.mp3#t=5.56,11.33"
   },
   {
    "skill": "阵亡",
    "text": "仲朝国祚，本应千秋万代，薪传不息……",
    "audio": "audio/gv/qun_x_yuanshu.mp3#t=11.63,19.37",
    "death": true
   }
  ],
  "skillsStd": [
   {
    "name": "妄尊",
    "desc": "主公的准备阶段，你可以摸一张牌。若如此做，本回合主公的手牌上限-1。"
   },
   {
    "name": "同疾",
    "desc": "锁定技，若你的手牌数大于你的体力值，则攻击范围内含有你的角色使用的【杀】，不能选择除你以外的角色为目标。"
   }
  ]
 },
 {
  "id": "wei_x_lidian",
  "name": "李典",
  "f": "wei",
  "pack": "说书武将",
  "skills": [
   {
    "name": "恂恂",
    "desc": "摸牌阶段开始时，你可以观看牌堆顶的四张牌，然后将其中的两张牌置于牌堆顶，将其余的牌置于牌堆底。"
   },
   {
    "name": "忘隙",
    "desc": "当你对其他角色造成1点伤害后，或受到其他角色造成的1点伤害后，你可以与该角色各摸一张牌。"
   },
   {
    "name": "恂恂",
    "desc": ""
   },
   {
    "name": "忘隙",
    "desc": ""
   }
  ],
  "lines": [
   {
    "skill": "恂恂",
    "text": "众将死战，非我之功。",
    "audio": "audio/gv/wei_x_lidian.mp3#t=0.35,2.88"
   },
   {
    "skill": "恂恂",
    "text": "爱兵如子，胜乃可全。",
    "audio": "audio/gv/wei_x_lidian.mp3#t=3.18,6.19"
   },
   {
    "skill": "忘隙",
    "text": "大丈夫何拘小节？",
    "audio": "audio/gv/wei_x_lidian.mp3#t=6.49,8.58"
   },
   {
    "skill": "忘隙",
    "text": "前尘往事莫再提起。",
    "audio": "audio/gv/wei_x_lidian.mp3#t=8.88,11.73"
   },
   {
    "skill": "阵亡",
    "text": "保国杀敌虽死犹荣。",
    "audio": "audio/gv/wei_x_lidian.mp3#t=12.03,16.73",
    "death": true
   }
  ]
 },
 {
  "id": "qun_x_gongsunzan",
  "name": "公孙瓒",
  "f": "qun",
  "pack": "说书武将",
  "skills": [
   {
    "name": "义从",
    "desc": "锁定技，你计算与其他角色的距离-X(X为你的体力值-1)；其他角色计算与你的距离+Y(Y为你损失的体力值-1)。"
   },
   {
    "name": "趫猛",
    "desc": "当你使用的黑色【杀】对一名角色造成伤害后，你可弃置其装备区里的一张牌。然后当此牌置入弃牌堆后，若此牌为坐骑牌，你获得之。"
   }
  ],
  "lines": [
   {
    "skill": "义从",
    "text": "变阵冲锋，以守代攻！",
    "audio": "audio/gv/qun_x_gongsunzan.mp3#t=0.35,3.62"
   },
   {
    "skill": "义从",
    "text": "列阵锋矢，直取要害！",
    "audio": "audio/gv/qun_x_gongsunzan.mp3#t=3.92,7.16"
   },
   {
    "skill": "趫猛",
    "text": "夺敌辎重，以为己用。",
    "audio": "audio/gv/qun_x_gongsunzan.mp3#t=7.46,10.02"
   },
   {
    "skill": "趫猛",
    "text": "秣马利兵整戈待战。",
    "audio": "audio/gv/qun_x_gongsunzan.mp3#t=10.32,13.17"
   },
   {
    "skill": "阵亡",
    "text": "皇图霸业梦，付之一炬中……",
    "audio": "audio/gv/qun_x_gongsunzan.mp3#t=13.47,20.55",
    "death": true
   }
  ],
  "skillsStd": [
   {
    "name": "趫猛",
    "desc": "当你使用的黑色【杀】对一名角色造成伤害后，你可弃置其装备区里的一张牌。然后当此牌置入弃牌堆后，若此牌为坐骑牌，你获得之。"
   },
   {
    "name": "义从",
    "desc": "锁定技，若你的体力值大于2，你计算与其他角色的距离-1；若你的体力值不大于2，其他角色计算与你的距离+1。"
   }
  ]
 },
 {
  "id": "wei_x_caozhen",
  "name": "曹真",
  "f": "wei",
  "pack": "说书武将",
  "skills": [
   {
    "name": "司敌",
    "desc": "你使用除延时锦囊以外的牌结算结束后，可以选择一名还未指定“司敌”目标的其他角色，并为其指定一名“司敌”目标角色（仅你可见）。其使用的第一张除延时锦囊以外的牌仅指定“司敌”目标为唯一目标时（否则清除你为其指定的“司敌”目标角色。），你根据以下情况执行效果：若目标为你，你摸一张牌；若目标不为你，你选择一项，1. 取消之，然后若此时场上没有任何角色处于濒死状态，你对其造成1点伤害，或2. 你摸两张牌 。然后清除你为其指定的“司敌”目标角色。"
   }
  ],
  "lines": [
   {
    "skill": "司敌",
    "text": "司敌之动，先发而制。",
    "audio": "audio/gv/wei_x_caozhen.mp3#t=0.35,3.22"
   },
   {
    "skill": "司敌",
    "text": "料敌之行，伏兵灭之。",
    "audio": "audio/gv/wei_x_caozhen.mp3#t=3.52,6.53"
   },
   {
    "skill": "阵亡",
    "text": "雍凉动乱，皆吾之过也……",
    "audio": "audio/gv/wei_x_caozhen.mp3#t=6.83,11.37",
    "death": true
   }
  ],
  "skillsStd": [
   {
    "name": "司敌",
    "desc": "当你使用或其他角色于你的回合内使用【闪】时，你可以将牌堆顶的一张牌置于武将牌上，称为“钤qián”；其他角色的出牌阶段开始时，你可以移去一张“钤”，然后该角色于此阶段内可以使用【杀】的次数-1。"
   }
  ]
 },
 {
  "id": "wei_x_chenqun",
  "name": "陈群",
  "f": "wei",
  "pack": "说书武将",
  "skills": [
   {
    "name": "定品",
    "desc": "出牌阶段，你可以弃置一张牌（不能是你本回合使用或弃置过的类型）并选择一名角色，令其进行判定，若结果为：黑色，该角色摸X张牌（X为当前体力值且最大为3），然后你于此回合内不能对其发动\"定品\"；红桃，你此次发动定品弃置的牌不计入弃置过的类型；方块，你翻面。"
   },
   {
    "name": "法恩",
    "desc": "当一名角色翻面或铁索连环后，你可以令其摸一张牌。"
   }
  ],
  "lines": [
   {
    "skill": "定品",
    "text": "察举旧制已废，荐拔当立中正。",
    "audio": "audio/gv/wei_x_chenqun.mp3#t=0.35,5.03"
   },
   {
    "skill": "定品",
    "text": "置州郡中正，以九品进退人才。",
    "audio": "audio/gv/wei_x_chenqun.mp3#t=5.33,10.26"
   },
   {
    "skill": "法恩",
    "text": "法不可容之事，情或能原宥。",
    "audio": "audio/gv/wei_x_chenqun.mp3#t=10.56,14.17"
   },
   {
    "skill": "法恩",
    "text": "严刑峻法，万望慎行。",
    "audio": "audio/gv/wei_x_chenqun.mp3#t=14.47,18.07"
   },
   {
    "skill": "阵亡",
    "text": "吾身虽陨，典律昭彰……",
    "audio": "audio/gv/wei_x_chenqun.mp3#t=18.37,24.80",
    "death": true
   }
  ],
  "skillsStd": [
   {
    "name": "定品",
    "desc": "出牌阶段，你可以弃置一张手牌（不能是你本回合使用或弃置过的类型）并选择一名已受伤的角色，令其进行判定，若结果为：黑色，该角色摸X张牌（X为其已损失的体力值），然后你于此回合内不能对其发动\"定品\"；红色，你翻面。"
   },
   {
    "name": "法恩",
    "desc": "当一名角色翻面或铁索连环后，你可以令其摸一张牌。"
   }
  ]
 },
 {
  "id": "shu_x_wuyi",
  "name": "吴懿",
  "f": "shu",
  "pack": "说书武将",
  "skills": [
   {
    "name": "奔袭",
    "desc": "出牌阶段开始时，你可以弃置任意张牌，然后本阶段你计算与其他角色的距离-×。若如此做，本阶段你使用的下一张基本牌或普通锦囊牌可以额外指定至多×名距离为1的其他角色×为你以此法弃置的牌数）;此牌结算结束后，若此牌造成过伤害，则你摸五张牌。"
   },
   {
    "name": "奔袭",
    "desc": ""
   }
  ],
  "lines": [
   {
    "skill": "奔袭",
    "text": "战事为论成败，何惜此等无用之物？",
    "audio": "audio/gv/shu_x_wuyi.mp3#t=0.35,4.56"
   },
   {
    "skill": "奔袭",
    "text": "汝等惊弓之鸟，已难逃吾奔袭之机！",
    "audio": "audio/gv/shu_x_wuyi.mp3#t=4.86,9.24"
   },
   {
    "skill": "阵亡",
    "text": "吾等虽不惧蜀道之险，却也难过这渭水长安……",
    "audio": "audio/gv/shu_x_wuyi.mp3#t=9.54,16.15",
    "death": true
   }
  ],
  "skillsStd": [
   {
    "name": "奔袭",
    "desc": "锁定技，当你于回合内使用牌时，本回合你计算与其他角色的距离-1；你的回合内，若你与所有其他角色的距离均为1，则你无视其他角色的防具且你使用【杀】可以多指定一个目标。"
   }
  ]
 },
 {
  "id": "shu_x_zhoucang",
  "name": "周仓",
  "f": "shu",
  "pack": "说书武将",
  "skills": [
   {
    "name": "忠勇",
    "desc": "当你于出牌阶段内使用【杀】结算结束后，若对方没有使用【闪】响应过此【杀】，则你可以获得此【杀】。否则，你可以选择：1. 你获得响应的【闪】，然后你可将此【杀】交给另一名其他角色；2. 将响应的【闪】交给另一名其他角色，然后你本回合获得效果：使用【杀】的次数上限+1，下一张使用的【杀】造成的伤害+1。你通过“忠勇”获得的牌，本回合无法使用。"
   }
  ],
  "lines": [
   {
    "skill": "忠勇",
    "text": "关将军接刀。",
    "audio": "audio/gv/shu_x_zhoucang.mp3#t=0.35,2.13"
   },
   {
    "skill": "忠勇",
    "text": "青龙偃月刀，斩敌万千条！",
    "audio": "audio/gv/shu_x_zhoucang.mp3#t=2.43,5.77"
   },
   {
    "skill": "阵亡",
    "text": "九泉之下，仓陪将军再走一遭……",
    "audio": "audio/gv/shu_x_zhoucang.mp3#t=6.07,12.47",
    "death": true
   }
  ],
  "skillsStd": [
   {
    "name": "忠勇",
    "desc": "当你于出牌阶段内使用的【杀】被目标角色使用的【闪】抵消后，你可以将此【闪】交给除该角色外的一名角色。若你没获得此【闪】，则你可以对相同的目标使用一张【杀】。"
   }
  ]
 },
 {
  "id": "shu_x_zhangsong",
  "name": "张松",
  "f": "shu",
  "pack": "说书武将",
  "skills": [
   {
    "name": "强识",
    "desc": "出牌阶段开始时，你可以展示一名其他角色的一张手牌，然后本回合当你使用与展示的牌类别相同的牌时，你可以摸一张牌。"
   },
   {
    "name": "献图",
    "desc": "其他角色的出牌阶段开始时，你可以摸两张牌，然后将两张牌交给该角色。此阶段结束时，若其没有于此阶段内杀死过角色，则你失去1点体力。"
   }
  ],
  "lines": [
   {
    "skill": "强识",
    "text": "容我过目，即刻咏来。",
    "audio": "audio/gv/shu_x_zhangsong.mp3#t=0.35,4.14"
   },
   {
    "skill": "强识",
    "text": "闻之强识，方可博于运筹。",
    "audio": "audio/gv/shu_x_zhangsong.mp3#t=4.44,9.25"
   },
   {
    "skill": "献图",
    "text": "将军莫虑，且看此图。",
    "audio": "audio/gv/shu_x_zhangsong.mp3#t=9.55,13.23"
   },
   {
    "skill": "献图",
    "text": "我已诚心相献，君何踌躇不前？",
    "audio": "audio/gv/shu_x_zhangsong.mp3#t=13.53,18.71"
   },
   {
    "skill": "阵亡",
    "text": "皇叔不听吾谏言，悔时晚矣……",
    "audio": "audio/gv/shu_x_zhangsong.mp3#t=19.01,24.94",
    "death": true
   }
  ]
 },
 {
  "id": "wu_x_guyong",
  "name": "顾雍",
  "f": "wu",
  "pack": "说书武将",
  "skills": [
   {
    "name": "慎行",
    "desc": "出牌阶段限X次(X为你的体力值)，你可以弃置两张牌，若弃置牌颜色不同，则你摸两张牌；否则你摸一张牌。"
   },
   {
    "name": "秉壹",
    "desc": "结束阶段，你可以展示所有手牌，若颜色均相同或类型均相同，你选择至多Y名角色（Y为你的手牌数），这些角色各摸一张牌。"
   }
  ],
  "lines": [
   {
    "skill": "慎行",
    "text": "事前多思，事后少悔。",
    "audio": "audio/gv/wu_x_guyong.mp3#t=0.35,5.13"
   },
   {
    "skill": "慎行",
    "text": "权衡斟酌，再虑一番。",
    "audio": "audio/gv/wu_x_guyong.mp3#t=5.43,10.16"
   },
   {
    "skill": "秉壹",
    "text": "志存公利，道德纯备。",
    "audio": "audio/gv/wu_x_guyong.mp3#t=10.46,14.43"
   },
   {
    "skill": "秉壹",
    "text": "秉持吾志，一心为公。",
    "audio": "audio/gv/wu_x_guyong.mp3#t=14.73,19.74"
   },
   {
    "skill": "阵亡",
    "text": "陛下厚爱，雍……",
    "audio": "audio/gv/wu_x_guyong.mp3#t=20.04,22.47",
    "death": true
   }
  ],
  "skillsStd": [
   {
    "name": "慎行",
    "desc": "出牌阶段，你可以弃置两张牌，然后摸一张牌。"
   },
   {
    "name": "秉壹",
    "desc": "结束阶段，你可以展示所有手牌，若颜色均相同，你选择至多X名角色（X为你的手牌数），然后这些角色各摸一张牌。"
   }
  ]
 },
 {
  "id": "qun_x_jushou",
  "name": "沮授",
  "f": "qun",
  "pack": "说书武将",
  "skills": [
   {
    "name": "渐营",
    "desc": "当你于出牌阶段使用牌时，若此牌与你于此阶段使用的上一张牌花色或点数相同，则你可以摸一张牌。出牌阶段限一次，你可以将一张牌当做任意一张基本牌使用，若你于本阶段使用的上一张牌有花色，则此牌的花色视为与上一张牌的花色相同。"
   },
   {
    "name": "矢北",
    "desc": "锁定技，当你受到伤害后：若此伤害是你本回合第一次受到伤害，则你回复1点体力；若不是你本回合第一次受到伤害，则你失去1点体力。"
   }
  ],
  "lines": [
   {
    "skill": "渐营",
    "text": "良谋百出，渐定决战胜势！",
    "audio": "audio/gv/qun_x_jushou.mp3#t=0.35,4.19"
   },
   {
    "skill": "渐营",
    "text": "佳策数成，破敌垂手可得！",
    "audio": "audio/gv/qun_x_jushou.mp3#t=4.49,8.30"
   },
   {
    "skill": "渐营",
    "text": "得胜已是定局，何必急功近利？",
    "audio": "audio/gv/qun_x_jushou_2.mp3"
   },
   {
    "skill": "矢北",
    "text": "只有杀身之士，绝无降曹之夫！",
    "audio": "audio/gv/qun_x_jushou.mp3#t=8.60,12.76"
   },
   {
    "skill": "矢北",
    "text": "心向袁氏，绝无背离可言！",
    "audio": "audio/gv/qun_x_jushou.mp3#t=13.06,16.40"
   },
   {
    "skill": "阵亡",
    "text": "授，无愧主公之恩……",
    "audio": "audio/gv/qun_x_jushou.mp3#t=16.70,20.44",
    "death": true
   }
  ],
  "skillsStd": [
   {
    "name": "渐营",
    "desc": "当你于出牌阶段内使用牌时，若此牌与你于此阶段内使用的上一张牌点数或花色相同，则你可以摸一张牌。"
   },
   {
    "name": "矢北",
    "desc": "锁定技，当你受到伤害后：若此伤害是你本回合第一次受到伤害，则你回复1点体力；若不是你本回合第一次受到伤害，则你失去1点体力。"
   }
  ]
 },
 {
  "id": "qun_x_caifuren",
  "name": "蔡夫人",
  "f": "qun",
  "pack": "说书武将",
  "skills": [
   {
    "name": "窃听",
    "desc": "其他角色的回合结束后，若其没有于此回合内对另一名角色造成过伤害，则你可以选择一项：1.观看其两张手牌并获得其中一张牌；2.将其装备区里的一张牌置入你的装备区；3.摸一张牌。"
   },
   {
    "name": "献州",
    "desc": "限定技，出牌阶段，你可以将装备区里的所有牌交给一名其他角色，然后该角色选择一项：1.令你回复X点体力；2.对其攻击范围内的至多X名角色各造成1点伤害(X为你以此法交给该角色的牌的数量)。"
   }
  ],
  "lines": [
   {
    "skill": "窃听",
    "text": "密言早已入我耳中。",
    "audio": "audio/gv/qun_x_caifuren.mp3#t=0.35,5.10"
   },
   {
    "skill": "窃听",
    "text": "此子不除，久必为患。",
    "audio": "audio/gv/qun_x_caifuren.mp3#t=5.40,8.83"
   },
   {
    "skill": "献州",
    "text": "既是诸位之意，妾身复有何疑？",
    "audio": "audio/gv/qun_x_caifuren.mp3#t=9.13,13.41"
   },
   {
    "skill": "献州",
    "text": "我虽女流，亦知献州乃为长久之计。",
    "audio": "audio/gv/qun_x_caifuren.mp3#t=13.71,18.52"
   },
   {
    "skill": "阵亡",
    "text": "琮儿，哼……",
    "audio": "audio/gv/qun_x_caifuren.mp3#t=18.82,22.16",
    "death": true
   }
  ],
  "skillsStd": [
   {
    "name": "窃听",
    "desc": "其他角色的回合结束时，若其没有于此回合内使用过牌指定除自己以外的角色为目标，则你可以选择一项：1.将其装备区里的一张牌置入你的装备区；2.摸一张牌。"
   },
   {
    "name": "献州",
    "desc": "限定技，出牌阶段，你可以将装备区里的所有牌交给一名其他角色，然后该角色选择一项：1.令你回复X点体力；2.对其攻击范围内的至多X名角色各造成1点伤害(X为你以此法交给该角色的牌的数量)。"
   }
  ]
 },
 {
  "id": "wei_x_caorui",
  "name": "曹叡",
  "f": "wei",
  "pack": "说书武将",
  "skills": [
   {
    "name": "恢拓",
    "desc": "每当你受到伤害后，你可以令一名角色进行一次判定，若结果为红色，该角色回复1点体力；若结果为黑色，该角色摸X张牌（X为此次伤害的伤害数）。"
   },
   {
    "name": "明鉴",
    "desc": "出牌阶段限一次，你可以将所有手牌交给一名其他角色，然后该角色下回合的手牌上限+1，且出牌阶段内可以多使用一张【杀】。"
   },
   {
    "name": "兴衰",
    "desc": "主公技，限定技，当你进入濒死状态时，你可令其他魏势力角色依次选择是否令你回复1点体力。选择是的角色在此次濒死结算结束后受到1点伤害。"
   }
  ],
  "lines": [
   {
    "skill": "恢拓",
    "text": "大展宏图就在今日。",
    "audio": "audio/gv/wei_x_caorui.mp3#t=0.35,3.57"
   },
   {
    "skill": "恢拓",
    "text": "扶我大位，扬我国威。",
    "audio": "audio/gv/wei_x_caorui.mp3#t=3.87,7.16"
   },
   {
    "skill": "明鉴",
    "text": "你我推心置腹，岂能相负？",
    "audio": "audio/gv/wei_x_caorui.mp3#t=7.46,10.99"
   },
   {
    "skill": "明鉴",
    "text": "孰忠孰奸，朕尚能明辨。",
    "audio": "audio/gv/wei_x_caorui.mp3#t=11.29,15.36"
   },
   {
    "skill": "兴衰",
    "text": "百年兴衰，皆由人，不由天。",
    "audio": "audio/gv/wei_x_caorui.mp3#t=15.66,18.88"
   },
   {
    "skill": "兴衰",
    "text": "聚群臣而嘉勋，隆天子之气运。",
    "audio": "audio/gv/wei_x_caorui.mp3#t=19.18,24.69"
   },
   {
    "skill": "阵亡",
    "text": "悔不该耽于逸乐，致有今日……",
    "audio": "audio/gv/wei_x_caorui.mp3#t=24.99,29.99",
    "death": true
   }
  ]
 },
 {
  "id": "wei_x_caoxiu",
  "name": "曹休",
  "f": "wei",
  "pack": "说书武将",
  "skills": [
   {
    "name": "千驹",
    "desc": "锁定技，若你已受伤，你计算与其他角色距离时-X（X为你已损失体力值）。"
   },
   {
    "name": "倾袭",
    "desc": "每回合限一次，当你对其他角色造成伤害时，你可以令其选择一项：1. 弃置Y张手牌（Y为4-你与其距离，且最小为1）；2. 令此伤害+1。"
   }
  ],
  "lines": [
   {
    "skill": "倾袭",
    "text": "此等残兵败将，胜之如儿戏耳。",
    "audio": "audio/gv/wei_x_caoxiu.mp3#t=0.35,5.18"
   },
   {
    "skill": "倾袭",
    "text": "有休在此，主公何虑？哈哈哈哈！",
    "audio": "audio/gv/wei_x_caoxiu.mp3#t=5.48,9.56"
   },
   {
    "skill": "阵亡",
    "text": "此战大败，羞煞我也……",
    "audio": "audio/gv/wei_x_caoxiu.mp3#t=9.86,15.19",
    "death": true
   }
  ],
  "skillsStd": [
   {
    "name": "千驹",
    "desc": "锁定技，若你已受伤，你计算与其他角色距离时-X（X为你已损失体力值）。"
   },
   {
    "name": "倾袭",
    "desc": "当你使用【杀】对目标角色造成伤害时，若你的装备区里有武器牌，你可令其选择一项：1.弃置等同于此武器牌攻击范围张数的手牌，然后弃置此牌；2.令此伤害+1。"
   }
  ]
 },
 {
  "id": "wei_x_zhongyao",
  "name": "钟繇",
  "f": "wei",
  "pack": "说书武将",
  "skills": [
   {
    "name": "活墨",
    "desc": "当你需要使用基本牌时（你本回合使用过的基本牌除外），你可以将一张黑色的非基本牌置于牌堆顶，视为使用此基本牌。"
   },
   {
    "name": "佐定",
    "desc": "当其他角色于其出牌阶段内使用黑桃牌指定目标后，若在此之前没有角色于此阶段内受到过伤害，则你可以令其中的一个目标摸一张牌。"
   }
  ],
  "lines": [
   {
    "skill": "活墨",
    "text": "笔墨写春秋，挥毫退万敌。",
    "audio": "audio/gv/wei_x_zhongyao.mp3#t=0.35,5.86"
   },
   {
    "skill": "活墨",
    "text": "妙笔在手，研墨在心。",
    "audio": "audio/gv/wei_x_zhongyao.mp3#t=6.16,10.40"
   },
   {
    "skill": "佐定",
    "text": "只有忠心，没有谋略是不够的。",
    "audio": "audio/gv/wei_x_zhongyao.mp3#t=10.70,15.40"
   },
   {
    "skill": "佐定",
    "text": "承君恩宠，报效国家。",
    "audio": "audio/gv/wei_x_zhongyao.mp3#t=15.70,20.25"
   },
   {
    "skill": "阵亡",
    "text": "墨尽，命终……",
    "audio": "audio/gv/wei_x_zhongyao.mp3#t=20.55,23.97",
    "death": true
   }
  ]
 },
 {
  "id": "shu_x_liuchen",
  "name": "刘谌",
  "f": "shu",
  "pack": "说书武将",
  "skills": [
   {
    "name": "战绝",
    "desc": "你可以将所有手牌当【决斗】使用，然后你和受伤的角色各摸一张牌。若你在同一阶段内以此法摸过两张或更多的牌，则“战绝”失效直到回合结束。"
   },
   {
    "name": "勤王",
    "desc": "主公技，当你需要使用或打出【杀】时，若有其他蜀势力角色，你可弃置一张牌你令所有其他蜀势力角色选择是否打出【杀】。打出过【杀】的角色摸一张牌。"
   }
  ],
  "lines": [
   {
    "skill": "战绝",
    "text": "成败在此一举，杀！",
    "audio": "audio/gv/shu_x_liuchen.mp3#t=0.35,4.11"
   },
   {
    "skill": "战绝",
    "text": "此刻唯有死战，安能言降？",
    "audio": "audio/gv/shu_x_liuchen.mp3#t=4.41,8.10"
   },
   {
    "skill": "勤王",
    "text": "大厦将倾，谁堪栋梁？",
    "audio": "audio/gv/shu_x_liuchen.mp3#t=8.40,11.41"
   },
   {
    "skill": "勤王",
    "text": "国有危难，哪位将军请战？",
    "audio": "audio/gv/shu_x_liuchen.mp3#t=11.71,14.71"
   },
   {
    "skill": "阵亡",
    "text": "无言对百姓，有愧见先祖。",
    "audio": "audio/gv/shu_x_liuchen.mp3#t=15.01,21.26",
    "death": true
   }
  ]
 },
 {
  "id": "shu_x_zhangyi",
  "name": "张嶷",
  "f": "shu",
  "pack": "说书武将",
  "skills": [
   {
    "name": "怃戎",
    "desc": "出牌阶段限一次，你可以与一名其他角色谋弈。若你选择镇压且其选择反抗，则你对其造成1点伤害，然后你摸一张牌。若你选择镇压且其选择归顺，则你获得其一张牌，然后交给其两张牌。若你选择安抚且其选择反抗，则你受到1点伤害，然后你摸一张牌。若你选择安抚且其选择归顺，则其交给你两张牌，若其的牌数不足两张，则改为跳过其的下一个摸牌阶段。"
   },
   {
    "name": "矢志",
    "desc": "锁定技，当你体力值为1时，你的【闪】只能当做普通【杀】使用或打出。"
   }
  ],
  "lines": [
   {
    "skill": "怃戎",
    "text": "策略以入算，故令绥戎心。",
    "audio": "audio/gv/shu_x_zhangyi.mp3#t=0.35,4.06"
   },
   {
    "skill": "怃戎",
    "text": "以策止戎，不战可得。",
    "audio": "audio/gv/shu_x_zhangyi.mp3#t=4.36,7.49"
   },
   {
    "skill": "矢志",
    "text": "护汉成勋业，忘身报国恩。",
    "audio": "audio/gv/shu_x_zhangyi.mp3#t=7.79,11.23"
   },
   {
    "skill": "矢志",
    "text": "怀匡正之志，抱赤诚之心。",
    "audio": "audio/gv/shu_x_zhangyi.mp3#t=11.53,15.25"
   },
   {
    "skill": "阵亡",
    "text": "挥师未捷，杀身以报……",
    "audio": "audio/gv/shu_x_zhangyi.mp3#t=15.55,19.67",
    "death": true
   }
  ],
  "skillsStd": [
   {
    "name": "怃戎",
    "desc": "出牌阶段限一次，你可以和一名其他角色同时展示一张手牌：然后若你展示的牌是【杀】且该角色不是【闪】，你弃置此【杀】，然后对其造成1点伤害。若你展示的牌不是【杀】且该角色是【闪】，你弃置此牌，然后获得其一张牌。"
   },
   {
    "name": "矢志",
    "desc": "锁定技，当你体力值为1时，你的【闪】只能当做【杀】。"
   }
  ]
 },
 {
  "id": "wu_x_sunxiu",
  "name": "孙休",
  "f": "wu",
  "pack": "说书武将",
  "skills": [
   {
    "name": "宴诛",
    "desc": "出牌阶段限一次，你可以令一名其他角色选择一项：1.令你获得其装备区里的所有牌，你失去“宴诛”并升级“兴学”；2.令你获得其区域内的一张牌。"
   },
   {
    "name": "兴学",
    "desc": "1级：结束阶段，你可以选择至多X名角色（X为你的体力值），令这些角色依次摸一张牌并将一张牌置于牌堆顶。2级：结束阶段，你可以选择至多X名角色（X为你的体力值上限），令这些角色依次摸一张牌并将一张牌交给一名被“兴学”选择的角色或置于牌堆顶。"
   },
   {
    "name": "诏缚",
    "desc": "主公技，锁定技，你距离为1的角色视为在其他吴势力角色的攻击范围内。"
   }
  ],
  "lines": [
   {
    "skill": "宴诛",
    "text": "不诛此权臣，朕何以治天下？",
    "audio": "audio/gv/wu_x_sunxiu.mp3#t=0.35,4.24"
   },
   {
    "skill": "宴诛",
    "text": "大局已定，你还是放弃吧。",
    "audio": "audio/gv/wu_x_sunxiu.mp3#t=4.54,7.71"
   },
   {
    "skill": "兴学",
    "text": "汝等都是国之栋梁。",
    "audio": "audio/gv/wu_x_sunxiu.mp3#t=8.01,10.96"
   },
   {
    "skill": "兴学",
    "text": "文修武备，才是兴国之道。",
    "audio": "audio/gv/wu_x_sunxiu.mp3#t=11.26,14.37"
   },
   {
    "skill": "诏缚",
    "text": "奉朕之诏，擒此国贼！",
    "audio": "audio/gv/wu_x_sunxiu.mp3#t=14.67,17.48"
   },
   {
    "skill": "诏缚",
    "text": "天子震怒，贼臣授首！",
    "audio": "audio/gv/wu_x_sunxiu.mp3#t=17.78,20.81"
   },
   {
    "skill": "阵亡",
    "text": "崇文抑武，朕错了吗……",
    "audio": "audio/gv/wu_x_sunxiu.mp3#t=21.11,24.95",
    "death": true
   }
  ],
  "skillsStd": [
   {
    "name": "宴诛",
    "desc": "出牌阶段限一次，你可以令一名其他角色选择一项：1.令你获得其装备区里的所有牌，你失去“宴诛”并升级“兴学”；2.弃置一张牌。"
   },
   {
    "name": "兴学",
    "desc": "1级：结束阶段，你可以选择至多X名角色（X为你的体力值），令这些角色依次摸一张牌并将一张牌置于牌堆顶。2级：结束阶段，你可以选择至多X名角色（X为你的体力上限），令这些角色依次摸一张牌并将一张牌置于牌堆顶。"
   },
   {
    "name": "诏缚",
    "desc": "主公技，锁定技，你距离为1的角色视为在其他吴势力角色的攻击范围内。"
   }
  ]
 },
 {
  "id": "qun_x_gongsunyuan",
  "name": "公孙渊",
  "f": "qun",
  "pack": "说书武将",
  "skills": [
   {
    "name": "怀异",
    "desc": "出牌阶段限一次，你可以展示所有手牌。若不为同一颜色，则你弃置其中一种颜色的牌，然后获得至多X名角色的各一张牌（X为你以此法弃置的手牌数）。若你获得的牌大于一张，则你失去1点体力。"
   }
  ],
  "lines": [
   {
    "skill": "怀异",
    "text": "此等小利，焉能安吾雄心？",
    "audio": "audio/gv/qun_x_gongsunyuan.mp3#t=0.35,5.18"
   },
   {
    "skill": "怀异",
    "text": "一生纵横，怎可对他人称臣？",
    "audio": "audio/gv/qun_x_gongsunyuan.mp3#t=5.48,9.33"
   },
   {
    "skill": "阵亡",
    "text": "天不容我公孙家……",
    "audio": "audio/gv/qun_x_gongsunyuan.mp3#t=9.63,13.34",
    "death": true
   }
  ]
 },
 {
  "id": "qun_x_guotufengji",
  "name": "郭图逢纪",
  "f": "qun",
  "pack": "说书武将",
  "skills": [
   {
    "name": "急攻",
    "desc": "出牌阶段开始时，你可以摸两张牌，然后本回合你的手牌上限等于X（X为你于此阶段内造成过的伤害值）。"
   },
   {
    "name": "饰非",
    "desc": "当你需要使用或打出【闪】时，你可以令当前回合角色摸一张牌，然后若其不是手牌唯一最多的角色，则你弃置一名手牌最多的角色的一张牌，视为你使用或打出一张【闪】。"
   }
  ],
  "lines": [
   {
    "skill": "急攻",
    "text": "曹军立足未稳，宜速攻破之！",
    "audio": "audio/gv/qun_x_guotufengji.mp3#t=0.35,3.90"
   },
   {
    "skill": "急攻",
    "text": "敌军安营固守，若野战必可速胜！",
    "audio": "audio/gv/qun_x_guotufengji.mp3#t=4.20,8.12"
   },
   {
    "skill": "饰非",
    "text": "此战尚不能克，尔等何言归罪？",
    "audio": "audio/gv/qun_x_guotufengji.mp3#t=8.42,11.82"
   },
   {
    "skill": "饰非",
    "text": "汝不能料敌而明，何就吾等良谋？",
    "audio": "audio/gv/qun_x_guotufengji.mp3#t=12.12,15.72"
   },
   {
    "skill": "阵亡",
    "text": "若吾等始终共济，何至于此……",
    "audio": "audio/gv/qun_x_guotufengji.mp3#t=16.02,20.51",
    "death": true
   }
  ]
 },
 {
  "id": "qun_x_zhanglu",
  "name": "张鲁",
  "f": "qun",
  "pack": "说书武将",
  "skills": [
   {
    "name": "义舍",
    "desc": "结束阶段，若你没有“米”，你可以摸两张牌，然后将两张牌置于武将牌上，称为“米”；当你移去最后一张“米”时，你回复1点体力。"
   },
   {
    "name": "布施",
    "desc": "当你受到1点伤害后，你可获得一张“米”；当你对其他角色造成1点伤害后，其可获得一张“米”。"
   },
   {
    "name": "米道",
    "desc": "当一名角色的判定牌生效前，你可以打出一张“米”代替之。"
   }
  ],
  "lines": [
   {
    "skill": "义舍",
    "text": "行大义之举，须有向道之心。",
    "audio": "audio/gv/qun_x_zhanglu.mp3#t=0.35,5.71"
   },
   {
    "skill": "义舍",
    "text": "你有你的权谋，我自有我的道义。",
    "audio": "audio/gv/qun_x_zhanglu.mp3#t=6.01,11.97"
   },
   {
    "skill": "布施",
    "text": "布施行善，乃道义之本。",
    "audio": "audio/gv/qun_x_zhanglu.mp3#t=12.27,16.16"
   },
   {
    "skill": "布施",
    "text": "行布施，得天道。",
    "audio": "audio/gv/qun_x_zhanglu.mp3#t=16.46,19.94"
   },
   {
    "skill": "米道",
    "text": "从善从良，从五斗米道。",
    "audio": "audio/gv/qun_x_zhanglu.mp3#t=20.24,26.30"
   },
   {
    "skill": "米道",
    "text": "兼济天下，皆百姓之忧。",
    "audio": "audio/gv/qun_x_zhanglu.mp3#t=26.60,31.07"
   },
   {
    "skill": "阵亡",
    "text": "但求归之于道，无意凡世争斗……",
    "audio": "audio/gv/qun_x_zhanglu.mp3#t=31.37,37.69",
    "death": true
   }
  ]
 },
 {
  "id": "qun_x_tadun",
  "name": "蹋顿",
  "f": "qun",
  "pack": "说书武将",
  "skills": [
   {
    "name": "乱战",
    "desc": "锁定技，每当你造成1次伤害后，你获得1枚“乱”标记；你使用【杀】或黑色普通锦囊牌时，可多选择至多X名角色为目标；当你使用【杀】或黑色普通锦囊牌指定目标后，若此牌的目标角色数小于X，弃所有“乱”（X为“乱”标记的数量）。"
   }
  ],
  "lines": [
   {
    "skill": "乱战",
    "text": "受袁氏大恩，当效死力。",
    "audio": "audio/gv/qun_x_tadun.mp3#t=0.35,3.12"
   },
   {
    "skill": "乱战",
    "text": "现正是我乌桓崛起之机。",
    "audio": "audio/gv/qun_x_tadun.mp3#t=3.42,6.51"
   },
   {
    "skill": "阵亡",
    "text": "呃……不该趟这中原纷争的浑水……",
    "audio": "audio/gv/qun_x_tadun.mp3#t=6.81,12.71",
    "death": true
   }
  ]
 },
 {
  "id": "wei_x_wanglang",
  "name": "王朗",
  "f": "wei",
  "pack": "说书武将",
  "skills": [
   {
    "name": "鼓舌",
    "desc": "出牌阶段限一次，你可以用一张手牌与至多三名角色同时拼点，然后依次结算拼点结果，没赢的角色选择一项：1.弃置一张牌；2.令你摸一张牌。若拼点没赢的角色是你，你需先获得一个“饶舌”标记（你有7个饶舌标记时，你死亡）。"
   },
   {
    "name": "激词",
    "desc": "当你发动“鼓舌”拼点的牌亮出后，若点数小于X，你可令点数+X；若点数等于X，你可以令你本回合发动“鼓舌”的次数上限+1。（X为你“饶舌”标记的数量）"
   }
  ],
  "lines": [
   {
    "skill": "鼓舌",
    "text": "公既知天命，识时务，为何要兴无名之师，犯我疆界？",
    "audio": "audio/gv/wei_x_wanglang.mp3#t=0.35,9.16"
   },
   {
    "skill": "鼓舌",
    "text": "你若倒戈卸甲，以礼来降，仍不失封侯之位，国安民乐，岂不美哉？",
    "audio": "audio/gv/wei_x_wanglang.mp3#t=9.46,20.95"
   },
   {
    "skill": "激词",
    "text": "量尔等腐草之萤光，如何比得上天空之皓月？",
    "audio": "audio/gv/wei_x_wanglang.mp3#t=21.25,28.05"
   },
   {
    "skill": "激词",
    "text": "你……诸葛村夫，你敢……",
    "audio": "audio/gv/wei_x_wanglang.mp3#t=28.35,32.11"
   },
   {
    "skill": "阵亡",
    "text": "你，你……我……啊……",
    "audio": "audio/gv/wei_x_wanglang.mp3#t=32.41,40.04",
    "death": true
   }
  ]
 },
 {
  "id": "wu_x_buzhi",
  "name": "步骘",
  "f": "wu",
  "pack": "说书武将",
  "skills": [
   {
    "name": "弘德",
    "desc": "当你一次性获得或失去至少两张牌时，你可以令一名其他角色摸一张牌。"
   },
   {
    "name": "定叛",
    "desc": "出牌阶段限X次，你可以选择一名装备区内有牌的角色，令其摸一张牌，然后令其选择一项：1.你弃置其一张装备牌；2.其收回装备区里的牌，你对其造成1点伤害。（X为场上反贼数）"
   }
  ],
  "lines": [
   {
    "skill": "弘德",
    "text": "江南重义，东吴尚德。",
    "audio": "audio/gv/wu_x_buzhi.mp3#t=0.35,4.87"
   },
   {
    "skill": "弘德",
    "text": "德无单行，福必双至。",
    "audio": "audio/gv/wu_x_buzhi.mp3#t=5.17,9.25"
   },
   {
    "skill": "定叛",
    "text": "从孙者生，从刘者死！",
    "audio": "audio/gv/wu_x_buzhi.mp3#t=9.55,13.18"
   },
   {
    "skill": "定叛",
    "text": "多行不义，必自毙。",
    "audio": "audio/gv/wu_x_buzhi.mp3#t=13.48,16.38"
   },
   {
    "skill": "阵亡",
    "text": "交州已定，主公尽可放心……",
    "audio": "audio/gv/wu_x_buzhi.mp3#t=16.68,23.40",
    "death": true
   }
  ]
 },
 {
  "id": "shu_x_mizhu",
  "name": "糜竺",
  "f": "shu",
  "pack": "说书武将",
  "skills": [
   {
    "name": "资援",
    "desc": "出牌阶段限一次，你可以将任意张点数之和为13的手牌交给一名其他角色，然后该角色回复1点体力。"
   },
   {
    "name": "巨贾",
    "desc": "锁定技，你的手牌上限+X；游戏开始时，你多摸X张牌。（X为你的体力上限数）"
   }
  ],
  "lines": [
   {
    "skill": "资援",
    "text": "区区薄礼，万望使君笑纳。",
    "audio": "audio/gv/shu_x_mizhu.mp3#t=0.35,3.67"
   },
   {
    "skill": "资援",
    "text": "雪中送炭，以解君愁。",
    "audio": "audio/gv/shu_x_mizhu.mp3#t=3.97,7.11"
   },
   {
    "skill": "巨贾",
    "text": "钱要多少有多少。",
    "audio": "audio/gv/shu_x_mizhu.mp3#t=7.41,10.78"
   },
   {
    "skill": "巨贾",
    "text": "君子爱财，取之有道。",
    "audio": "audio/gv/shu_x_mizhu.mp3#t=11.08,14.32"
   },
   {
    "skill": "阵亡",
    "text": "劣弟背主，我之罪也……",
    "audio": "audio/gv/shu_x_mizhu.mp3#t=14.62,18.38",
    "death": true
   }
  ]
 },
 {
  "id": "wu_x_hanze",
  "name": "阚泽",
  "f": "wu",
  "pack": "说书武将",
  "skills": [
   {
    "name": "下书",
    "desc": "出牌阶段开始时，你可以将所有手牌交给一名其他角色，然后该角色亮出任意数量的手牌，令你选择一项：1.获得其亮出的手牌；2.获得其未亮出的手牌。"
   },
   {
    "name": "宽释",
    "desc": "结束阶段，你可以选择一名角色。直到你的下回合开始，该角色下一次受到超过1点的伤害时，防止此伤害，然后你跳过下个回合的摸牌阶段。"
   }
  ],
  "lines": [
   {
    "skill": "下书",
    "text": "吾有密信，特来献于将军。",
    "audio": "audio/gv/wu_x_hanze.mp3#t=0.35,3.38"
   },
   {
    "skill": "下书",
    "text": "将军若不信，可亲自验看。",
    "audio": "audio/gv/wu_x_hanze.mp3#t=3.68,6.69"
   },
   {
    "skill": "宽释",
    "text": "不知者无罪。",
    "audio": "audio/gv/wu_x_hanze.mp3#t=6.99,9.92"
   },
   {
    "skill": "宽释",
    "text": "罚酒三杯，下不为例。",
    "audio": "audio/gv/wu_x_hanze.mp3#t=10.22,13.07"
   },
   {
    "skill": "阵亡",
    "text": "我早已做好了牺牲的准备。",
    "audio": "audio/gv/wu_x_hanze.mp3#t=13.37,17.50",
    "death": true
   }
  ]
 },
 {
  "id": "qun_x_wangyun",
  "name": "王允",
  "f": "qun",
  "pack": "说书武将",
  "skills": [
   {
    "name": "连计",
    "desc": "出牌阶段限一次，你可以选择两名其他角色。第一名角色随机使用牌堆中一张武器牌，然后这名角色视为对另一名角色随机使用一张下列的牌名的牌：【决斗】、【火攻】、【南蛮入侵】、【万箭齐发】或普【杀】。然后若此牌造成伤害，你获得X枚“连计”标记（X为此次扣减的体力值点数）。"
   },
   {
    "name": "谋逞",
    "desc": "觉醒技，当一名角色造成伤害后，若你拥有的连计”标记数大于2，你加1点体力上限，回复1点体力，失去【连计】，获得【矜功】（每回合可以用三个随机锦囊中的一个，三个锦囊中有一个是专属锦囊，本回合未造成伤害会失去1点体力）。"
   }
  ],
  "lines": [
   {
    "skill": "连计",
    "text": "连计巧用，以摧强势。",
    "audio": "audio/gv/qun_x_wangyun.mp3#t=0.35,3.72"
   },
   {
    "skill": "连计",
    "text": "容老夫细细思量。",
    "audio": "audio/gv/qun_x_wangyun.mp3#t=4.02,6.38"
   },
   {
    "skill": "谋逞",
    "text": "董贼伏诛，天下太平！",
    "audio": "audio/gv/qun_x_wangyun.mp3#t=6.68,10.05"
   },
   {
    "skill": "谋逞",
    "text": "叫天不应，叫地不灵，今天就是你的死期。",
    "audio": "audio/gv/qun_x_wangyun.mp3#t=10.35,16.17"
   },
   {
    "skill": "阵亡",
    "text": "努力谢关东诸公，勤以国家为念……",
    "audio": "audio/gv/qun_x_wangyun.mp3#t=16.47,21.91",
    "death": true
   }
  ]
 },
 {
  "id": "shu_x_sunqian",
  "name": "孙乾",
  "f": "shu",
  "pack": "说书武将",
  "skills": [
   {
    "name": "谦雅",
    "desc": "当你成为锦囊牌的目标后，你可以将任意张手牌交给一名其他角色。"
   },
   {
    "name": "说盟",
    "desc": "出牌阶段结束时，你可以与一名角色拼点，若你赢，视为你对自己使用【无中生有】；若你没赢，视为该角色对你使用【过河拆桥】。"
   }
  ],
  "lines": [
   {
    "skill": "谦雅",
    "text": "君子不妄动，动必有道。",
    "audio": "audio/gv/shu_x_sunqian.mp3#t=0.35,4.14"
   },
   {
    "skill": "谦雅",
    "text": "哎，将军过誉了。",
    "audio": "audio/gv/shu_x_sunqian.mp3#t=4.44,7.73"
   },
   {
    "skill": "说盟",
    "text": "你我唇齿相依，共御外敌，何如？",
    "audio": "audio/gv/shu_x_sunqian.mp3#t=8.03,13.21"
   },
   {
    "skill": "说盟",
    "text": "今兵微将寡，可遣某为使往说之。",
    "audio": "audio/gv/shu_x_sunqian.mp3#t=13.51,19.80"
   },
   {
    "skill": "阵亡",
    "text": "恨不能得见皇叔早登大宝。",
    "audio": "audio/gv/shu_x_sunqian.mp3#t=20.10,28.93",
    "death": true
   }
  ]
 },
 {
  "id": "shu_x_liyan",
  "name": "李严",
  "f": "shu",
  "pack": "说书武将",
  "skills": [
   {
    "name": "督粮",
    "desc": "出牌阶段限一次，你可以获得一名其他角色的一张手牌，然后选择一项：1.令其观看牌堆顶的两张牌，然后获得其中的基本牌；2.令其于下个摸牌阶段额外摸一张牌。"
   },
   {
    "name": "腹鳞",
    "desc": "锁定技，弃牌阶段内，你于此回合内获得的牌不计入你的手牌数。"
   }
  ],
  "lines": [
   {
    "skill": "督粮",
    "text": "粮草已到，请将军验看。",
    "audio": "audio/gv/shu_x_liyan.mp3#t=0.35,3.36"
   },
   {
    "skill": "督粮",
    "text": "告诉丞相，山路难走，请宽限几天。",
    "audio": "audio/gv/shu_x_liyan.mp3#t=3.66,8.88"
   },
   {
    "skill": "腹鳞",
    "text": "丞相丞相，你们没看见我吗？",
    "audio": "audio/gv/shu_x_liyan.mp3#t=9.18,12.69"
   },
   {
    "skill": "腹鳞",
    "text": "我乃托孤重臣，却在这儿搞什么粮草。",
    "audio": "audio/gv/shu_x_liyan.mp3#t=12.99,18.21"
   },
   {
    "skill": "阵亡",
    "text": "孔明这一走，我算是没指望了。",
    "audio": "audio/gv/shu_x_liyan.mp3#t=18.51,24.50",
    "death": true
   }
  ]
 },
 {
  "id": "shu_x_huanghao",
  "name": "黄皓",
  "f": "shu",
  "pack": "说书武将",
  "skills": [
   {
    "name": "寝情",
    "desc": "结束阶段，你可以选择任意名攻击范围内含有主公的角色，你依次弃置这些角色各一张牌（无牌则不弃），然后这些角色依次摸一张牌。若如此做，你摸X张牌（X为其中手牌比主公多的角色数）"
   },
   {
    "name": "贿生",
    "desc": "当你受到其他角色对你造成的伤害时，你可以令其观看你任意数量的牌并令其选择一项：1.获得这些牌中的一张，防止此伤害，然后你不能再对其发动\"贿生\"；2.弃置等量的牌。"
   }
  ],
  "lines": [
   {
    "skill": "寝情",
    "text": "陛下勿忧，大将军危言耸听。",
    "audio": "audio/gv/shu_x_huanghao.mp3#t=0.35,4.71"
   },
   {
    "skill": "寝情",
    "text": "陛下莫让他人知晓此事。",
    "audio": "audio/gv/shu_x_huanghao.mp3#t=5.01,8.41"
   },
   {
    "skill": "贿生",
    "text": "大人，这些钱够吗？",
    "audio": "audio/gv/shu_x_huanghao.mp3#t=8.71,12.08"
   },
   {
    "skill": "贿生",
    "text": "劳烦大人美言几句。",
    "audio": "audio/gv/shu_x_huanghao.mp3#t=12.38,16.75"
   },
   {
    "skill": "阵亡",
    "text": "魏军竟然真杀来了……",
    "audio": "audio/gv/shu_x_huanghao.mp3#t=17.05,19.32",
    "death": true
   }
  ]
 },
 {
  "id": "qun_x_zhangrang",
  "name": "张让",
  "f": "qun",
  "pack": "说书武将",
  "skills": [
   {
    "name": "滔乱",
    "desc": "你可将一张牌当做任意一张基本牌或普通锦囊牌使用（此牌不得是本局游戏你以此法使用过的牌，且场上所有角色都不能处于濒死状态），然后你令一名其他角色选择一项：1.交给你一张与你以此法使用的牌类别不同的牌；2.你失去1点体力，然后“滔乱”无效直到回合结束。"
   }
  ],
  "lines": [
   {
    "skill": "滔乱",
    "text": "国家承平，神器稳固，陛下勿忧。",
    "audio": "audio/gv/qun_x_zhangrang.mp3#t=0.35,5.89"
   },
   {
    "skill": "滔乱",
    "text": "睁开你的眼睛看看现在是谁说了算。",
    "audio": "audio/gv/qun_x_zhangrang.mp3#t=6.19,11.76"
   },
   {
    "skill": "阵亡",
    "text": "臣等殄灭，唯陛下自爱……",
    "audio": "audio/gv/qun_x_zhangrang.mp3#t=12.06,18.56",
    "death": true
   }
  ]
 },
 {
  "id": "wu_x_xuezong",
  "name": "薛综",
  "f": "wu",
  "pack": "说书武将",
  "skills": [
   {
    "name": "复难",
    "desc": "一级：其他角色使用或打出牌响应你使用的牌时，你可以获得其使用或打出的牌。 二级：其他角色使用或打出牌响应你使用的牌时，你可以获得其使用或打出的牌，且你使用以此法获得的牌结算完成后，若没有其他角色响应此牌，你摸一张牌。"
   },
   {
    "name": "诫训",
    "desc": "结束阶段，你可以选择一种花色，令一名其他角色摸等同于场上此花色牌数量的牌（至多为5），然后其弃置X张牌（X为本技能发动次数）。若其因此弃置了所有手牌，你升级技能”复难”。"
   }
  ],
  "lines": [
   {
    "skill": "复难",
    "text": "以子之矛，攻子之盾。",
    "audio": "audio/gv/wu_x_xuezong.mp3#t=0.35,3.82"
   },
   {
    "skill": "复难",
    "text": "礼尚往来，乃君子风范。",
    "audio": "audio/gv/wu_x_xuezong.mp3#t=4.12,7.81"
   },
   {
    "skill": "诫训",
    "text": "唯望诫戒，只求陛下思虑。",
    "audio": "audio/gv/wu_x_xuezong.mp3#t=8.11,12.42"
   },
   {
    "skill": "诫训",
    "text": "帝王应以社稷为重，以大事为主。",
    "audio": "audio/gv/wu_x_xuezong.mp3#t=12.72,17.45"
   },
   {
    "skill": "阵亡",
    "text": "尔等竟做如此有辱斯文之事。",
    "audio": "audio/gv/wu_x_xuezong.mp3#t=17.75,22.87",
    "death": true
   }
  ]
 },
 {
  "id": "qun_x_liuyan",
  "name": "刘焉",
  "f": "qun",
  "pack": "说书武将",
  "skills": [
   {
    "name": "图射",
    "desc": "当你使用非装备牌指定目标后，若你没有基本牌，则你可以摸X张牌（X为此牌指定的目标数）。"
   },
   {
    "name": "立牧",
    "desc": "出牌阶段，你可以将一张方块牌当【乐不思蜀】对自己使用，然后回复1点体力；你的判定区有牌时，你对攻击范围内的其他角色使用牌没有次数和距离限制。"
   }
  ],
  "lines": [
   {
    "skill": "图射",
    "text": "非英杰不图，吾既谋之且射毕。",
    "audio": "audio/gv/qun_x_liuyan.mp3#t=0.35,6.96"
   },
   {
    "skill": "图射",
    "text": "汉室衰微，朝纲祸乱，必图后福。",
    "audio": "audio/gv/qun_x_liuyan.mp3#t=7.26,13.50"
   },
   {
    "skill": "立牧",
    "text": "米贼作乱，吾必为益州自保。",
    "audio": "audio/gv/qun_x_liuyan.mp3#t=13.80,18.53"
   },
   {
    "skill": "立牧",
    "text": "废史立牧，可得一方安定。",
    "audio": "audio/gv/qun_x_liuyan.mp3#t=18.83,24.19"
   },
   {
    "skill": "阵亡",
    "text": "背疮难治，世子难继……",
    "audio": "audio/gv/qun_x_liuyan.mp3#t=24.49,30.24",
    "death": true
   }
  ]
 },
 {
  "id": "shu_x_dongyun",
  "name": "董允",
  "f": "shu",
  "pack": "说书武将",
  "skills": [
   {
    "name": "秉正",
    "desc": "出牌阶段结束时，你可以令手牌数不等于体力值的一名角色弃置一张手牌或摸一张牌。然后若其手牌数等于体力值，你摸一张牌，且可以交给该角色一张牌。"
   },
   {
    "name": "舍宴",
    "desc": "当你成为一张普通锦囊牌的目标时，你可以为此牌增加一个目标或减少一个目标（目标数至少为一）。"
   }
  ],
  "lines": [
   {
    "skill": "秉正",
    "text": "自古就是邪不胜正。",
    "audio": "audio/gv/shu_x_dongyun.mp3#t=0.35,2.89"
   },
   {
    "skill": "秉正",
    "text": "主公面前，岂容小人搬弄是非？",
    "audio": "audio/gv/shu_x_dongyun.mp3#t=3.19,6.61"
   },
   {
    "skill": "舍宴",
    "text": "公事为重，宴席不去也罢。",
    "audio": "audio/gv/shu_x_dongyun.mp3#t=6.91,10.31"
   },
   {
    "skill": "舍宴",
    "text": "还是改日吧。",
    "audio": "audio/gv/shu_x_dongyun.mp3#t=10.61,11.73"
   },
   {
    "skill": "阵亡",
    "text": "大汉要亡于宦官之手了。",
    "audio": "audio/gv/shu_x_dongyun.mp3#t=12.03,15.85",
    "death": true
   }
  ]
 },
 {
  "id": "wei_x_lvqian",
  "name": "吕虔",
  "f": "wei",
  "pack": "说书武将",
  "skills": [
   {
    "name": "威虏",
    "desc": "锁定技，当你受到其他角色造成的伤害后，伤害来源在你的下回合出牌阶段开始时失去体力值到仅剩1点体力，然后回合结束时回复以此法失去的体力值。"
   },
   {
    "name": "赠刀",
    "desc": "限定技，结束阶段，你可以将装备区内任意数量的牌置于一名其他角色的武将牌旁。该角色每次造成伤害时，移去一张“赠刀”牌 ，然后此伤害+1。"
   }
  ],
  "lines": [
   {
    "skill": "威虏",
    "text": "贼人势大，须从长计议。",
    "audio": "audio/gv/wei_x_lvqian.mp3#t=0.35,3.96"
   },
   {
    "skill": "威虏",
    "text": "时机未到，先行撤退。",
    "audio": "audio/gv/wei_x_lvqian.mp3#t=4.26,7.29"
   },
   {
    "skill": "赠刀",
    "text": "有功赏之，有过罚之。",
    "audio": "audio/gv/wei_x_lvqian.mp3#t=7.59,11.35"
   },
   {
    "skill": "赠刀",
    "text": "治君之道，功过分明。",
    "audio": "audio/gv/wei_x_lvqian.mp3#t=11.65,15.10"
   },
   {
    "skill": "阵亡",
    "text": "我自泰山郡以来，百姓获安，镇军伐贼，此生已无憾……",
    "audio": "audio/gv/wei_x_lvqian.mp3#t=15.40,26.29",
    "death": true
   }
  ]
 },
 {
  "id": "qun_x_zhangliang",
  "name": "张梁",
  "f": "qun",
  "pack": "说书武将",
  "skills": [
   {
    "name": "集军",
    "desc": "当武器牌或不为装备牌的牌于你的出牌阶段内指定第一个目标后，若此牌的使用者为你且你是此牌的目标之一，你可判定。当此次判定的判定牌移至弃牌堆后，你可将此判定牌置于武将牌上（称为“方”）。"
   },
   {
    "name": "方统",
    "desc": "结束阶段开始时，若有“方”，你可弃置一张牌，若如此做，你将至少一张“方”置入弃牌堆。若此牌与你以此法置入弃牌堆的所有“方”的点数之和为36，你对一名其他角色造成3点雷电伤害。"
   }
  ],
  "lines": [
   {
    "skill": "集军",
    "text": "集万千义军定天下大局。",
    "audio": "audio/gv/qun_x_zhangliang.mp3#t=0.35,5.37"
   },
   {
    "skill": "集军",
    "text": "集民力万顷，以为军资。",
    "audio": "audio/gv/qun_x_zhangliang.mp3#t=5.67,10.27"
   },
   {
    "skill": "方统",
    "text": "统领四方，为民意所取。",
    "audio": "audio/gv/qun_x_zhangliang.mp3#t=10.57,15.14"
   },
   {
    "skill": "方统",
    "text": "三十六方，必为大统！",
    "audio": "audio/gv/qun_x_zhangliang.mp3#t=15.44,19.67"
   },
   {
    "skill": "阵亡",
    "text": "人公也难逃，被人所杀……",
    "audio": "audio/gv/qun_x_zhangliang.mp3#t=19.97,25.07",
    "death": true
   }
  ]
 },
 {
  "id": "shu_x_yanyan",
  "name": "严颜",
  "f": "shu",
  "pack": "说书武将",
  "skills": [
   {
    "name": "拒战",
    "desc": "转换技，若你初始势力为蜀，此技能初始状态为阴。阳：你或此状态下第3次有角色成为【杀】目标后，你可与此【杀】使用者各摸一张牌，其本回合不能对你使用牌；阴：你或此状态下第3次有角色使用【杀】指定目标后，你可获得此【杀】目标一张牌，你本回合不能对其使用牌。乘势：你的出【杀】次数+1，并于此【杀】结算后获得之。"
   }
  ],
  "lines": [
   {
    "skill": "拒战",
    "text": "砍头便砍头，何为怒耶？",
    "audio": "audio/gv/shu_x_yanyan.mp3#t=0.35,3.46"
   },
   {
    "skill": "拒战",
    "text": "我州但有断头将军，无降将军也！",
    "audio": "audio/gv/shu_x_yanyan.mp3#t=3.76,8.23"
   },
   {
    "skill": "阵亡",
    "text": "宁可断头死，安能屈膝降……",
    "audio": "audio/gv/shu_x_yanyan.mp3#t=8.53,13.15",
    "death": true
   }
  ],
  "skillsStd": [
   {
    "name": "拒战",
    "desc": "转换技，阳：当你成为其他角色使用【杀】的目标后，你可以与其各摸一张牌，然后其本回合不能再对你使用牌。 阴：当你使用【杀】指定目标后，你可以获得其中一名目标的一张牌，然后你本回合不能再对其使用牌。"
   }
  ]
 },
 {
  "id": "shu_x_wangping",
  "name": "王平",
  "f": "shu",
  "pack": "说书武将",
  "skills": [
   {
    "name": "飞军",
    "desc": "出牌阶段限一次，你可以弃置一张牌，然后选择一项：令一名手牌数大于你的角色交给你一张牌；或令一名装备区里牌数大于你的角色弃置一张装备区里的牌。"
   },
   {
    "name": "兵略",
    "desc": "锁定技，当你发动“飞军”执行效果后，若目标与你之前指定的目标均不相同，或此次为你本局游戏中第一次发动“飞军”执行效果，则你摸两张牌。"
   }
  ],
  "lines": [
   {
    "skill": "飞军",
    "text": "顾荡非军法，叛乱斩蛮夷。",
    "audio": "audio/gv/shu_x_wangping.mp3#t=0.35,4.82"
   },
   {
    "skill": "飞军",
    "text": "山地崎岖，也挡不住飞军破势！",
    "audio": "audio/gv/shu_x_wangping.mp3#t=5.12,9.48"
   },
   {
    "skill": "兵略",
    "text": "兵略神速，敌未能料之。",
    "audio": "audio/gv/shu_x_wangping.mp3#t=9.78,13.41"
   },
   {
    "skill": "兵略",
    "text": "兵略者，明战胜攻取之数，形机之势，诈谲之变。",
    "audio": "audio/gv/shu_x_wangping.mp3#t=13.71,19.90"
   },
   {
    "skill": "阵亡",
    "text": "无当飞军，也有困于山林之时……",
    "audio": "audio/gv/shu_x_wangping.mp3#t=20.20,24.90",
    "death": true
   }
  ]
 },
 {
  "id": "wu_x_luji",
  "name": "陆绩",
  "f": "wu",
  "pack": "说书武将",
  "skills": [
   {
    "name": "怀橘",
    "desc": "锁定技，游戏开始时，你获得3个“橘”标记。（有“橘”的角色受到伤害时，你防止此伤害，然后移去一个“橘”；你令有“橘”的角色摸牌阶段额外摸一张牌）"
   },
   {
    "name": "遗礼",
    "desc": "出牌阶段开始时，你可以失去1点体力或移去一个“橘”，然后令一名其他角色获得一个“橘”。"
   },
   {
    "name": "整论",
    "desc": "若你没有“橘”，你可以跳过摸牌阶段然后获得一个“橘”。"
   }
  ],
  "lines": [
   {
    "skill": "怀橘",
    "text": "袖中怀绿橘，遗母报乳哺。",
    "audio": "audio/gv/wu_x_luji.mp3#t=0.35,5.67"
   },
   {
    "skill": "怀橘",
    "text": "情深舐犊，怀橘遗亲。",
    "audio": "audio/gv/wu_x_luji.mp3#t=5.97,10.02"
   },
   {
    "skill": "遗礼",
    "text": "为臣以礼，则具其非。",
    "audio": "audio/gv/wu_x_luji.mp3#t=10.32,13.54"
   },
   {
    "skill": "遗礼",
    "text": "行以礼之举，于不敬王者。",
    "audio": "audio/gv/wu_x_luji.mp3#t=13.84,18.04"
   },
   {
    "skill": "整论",
    "text": "正论四海未泰，修文德以平。",
    "audio": "audio/gv/wu_x_luji.mp3#t=18.34,23.41"
   },
   {
    "skill": "整论",
    "text": "今论者不务道德怀取之术，而惟尚武，绩所未安。",
    "audio": "audio/gv/wu_x_luji.mp3#t=23.71,30.19"
   },
   {
    "skill": "阵亡",
    "text": "恨不能见，车同轨，书同文……",
    "audio": "audio/gv/wu_x_luji.mp3#t=30.49,37.31",
    "death": true
   }
  ]
 },
 {
  "id": "wu_x_sunliang",
  "name": "孙亮",
  "f": "wu",
  "pack": "说书武将",
  "skills": [
   {
    "name": "溃诛",
    "desc": "弃牌阶段结束后，你可以选择一项：令至多X名角色各摸一张牌；对任意名体力值之和为X的角色造成一点伤害，若不少于2名角色，你失去一点体力（X为你此阶段弃置的牌数）。"
   },
   {
    "name": "掣政",
    "desc": "锁定技，你的出牌阶段内，攻击范围内不包含你的角色不能成为你使用牌的目标。出牌阶段结束时，若你本阶段内使用的牌数小于这些角色数，你弃置其中一名角色一张牌。"
   },
   {
    "name": "立军",
    "desc": "主公技，其他吴势力角色于其出牌阶段使用【杀】结算结束后，其可以将此【杀】交给你，然后你可以令其摸一张牌。"
   }
  ],
  "lines": [
   {
    "skill": "溃诛",
    "text": "子通专恣，必谋而诛之。",
    "audio": "audio/gv/wu_x_sunliang.mp3#t=0.35,4.11"
   },
   {
    "skill": "溃诛",
    "text": "孙綝专恣不可久忍，必溃诛之！",
    "audio": "audio/gv/wu_x_sunliang.mp3#t=4.41,8.02"
   },
   {
    "skill": "掣政",
    "text": "风驰电掣，政权不怠。",
    "audio": "audio/gv/wu_x_sunliang.mp3#t=8.32,11.51"
   },
   {
    "skill": "掣政",
    "text": "哎，廉平掣政，实为监察。",
    "audio": "audio/gv/wu_x_sunliang.mp3#t=11.81,17.53"
   },
   {
    "skill": "立军",
    "text": "立于朝堂，定于军心。",
    "audio": "audio/gv/wu_x_sunliang.mp3#t=17.83,20.91"
   },
   {
    "skill": "立军",
    "text": "君立于朝堂，军策于四方。",
    "audio": "audio/gv/wu_x_sunliang.mp3#t=21.21,25.81"
   },
   {
    "skill": "阵亡",
    "text": "今日欲诛逆臣而不得，方知机事不密则害成……",
    "audio": "audio/gv/wu_x_sunliang.mp3#t=26.11,33.95",
    "death": true
   }
  ]
 },
 {
  "id": "wei_x_kuaiyuekuailiang",
  "name": "蒯越蒯良",
  "f": "wei",
  "pack": "说书武将",
  "skills": [
   {
    "name": "荐降",
    "desc": "当你成为其他角色使用牌的目标后，你可令手牌数最少的一名角色摸一张牌。"
   },
   {
    "name": "审时",
    "desc": "转换技，阳：出牌阶段限一次，你可以将一张牌交给一名手牌数最多的角色，然后对其造成1点伤害。若该角色因此死亡，则你可以令一名角色将手牌摸至四张。 阴：其他角色对你造成伤害后，你可以观看该角色的手牌，然后交给其一张牌，当前回合结束时，若该角色未失去此牌，你将手牌摸至四张。"
   }
  ],
  "lines": [
   {
    "skill": "荐降",
    "text": "得遇曹公，吾之幸也。",
    "audio": "audio/gv/wei_x_kuaiyuekuailiang.mp3#t=0.35,4.11"
   },
   {
    "skill": "荐降",
    "text": "曹公得荆州不喜，喜得吾二人足矣。",
    "audio": "audio/gv/wei_x_kuaiyuekuailiang.mp3#t=4.41,11.02"
   },
   {
    "skill": "审时",
    "text": "深中足智，鉴识审情。",
    "audio": "audio/gv/wei_x_kuaiyuekuailiang.mp3#t=11.32,15.45"
   },
   {
    "skill": "审时",
    "text": "数语之言，审时度势。",
    "audio": "audio/gv/wei_x_kuaiyuekuailiang.mp3#t=15.75,20.22"
   },
   {
    "skill": "阵亡",
    "text": "表不能善用，所憾也……",
    "audio": "audio/gv/wei_x_kuaiyuekuailiang.mp3#t=20.52,25.98",
    "death": true
   }
  ]
 },
 {
  "id": "qun_x_xuyou",
  "name": "许攸",
  "f": "qun",
  "pack": "说书武将",
  "skills": [
   {
    "name": "成略",
    "desc": "转换技，出牌阶段限一次，阳：你可以摸一张牌，然后弃置两张手牌。 阴：你可以摸两张牌，然后弃置一张手牌。 若如此做，直到本回合结束，你使用与弃置牌相同花色的牌无距离和次数限制。"
   },
   {
    "name": "恃才",
    "desc": "当你使用一张牌结算结束后，若此牌与你本回合使用的牌类型均不同（包括装备牌），你可以将此牌置于牌堆顶，然后摸一张牌。"
   },
   {
    "name": "寸目",
    "desc": "锁定技，当你摸牌时，改为从牌堆底摸牌。"
   }
  ],
  "lines": [
   {
    "skill": "成略",
    "text": "成略在胸，良计速出。",
    "audio": "audio/gv/qun_x_xuyou.mp3#t=0.35,3.77"
   },
   {
    "skill": "成略",
    "text": "吾有良略在怀，必为阿瞒所需。",
    "audio": "audio/gv/qun_x_xuyou.mp3#t=4.07,9.01"
   },
   {
    "skill": "恃才",
    "text": "吾才满腹，袁本初竟不从之。",
    "audio": "audio/gv/qun_x_xuyou.mp3#t=9.31,14.30"
   },
   {
    "skill": "恃才",
    "text": "阿瞒有我良计，取冀州便是易如反掌。",
    "audio": "audio/gv/qun_x_xuyou.mp3#t=14.60,20.43"
   },
   {
    "skill": "寸目",
    "text": "哼，目光所及，短寸之间。",
    "audio": "audio/gv/qun_x_xuyou.mp3#t=20.73,25.27"
   },
   {
    "skill": "寸目",
    "text": "狭目之见，只能窥底。",
    "audio": "audio/gv/qun_x_xuyou.mp3#t=25.57,29.31"
   },
   {
    "skill": "阵亡",
    "text": "阿瞒，没有我，你得不到冀州啊……",
    "audio": "audio/gv/qun_x_xuyou.mp3#t=29.61,34.60",
    "death": true
   }
  ]
 },
 {
  "id": "qun_x_luzhi",
  "name": "卢植",
  "f": "qun",
  "pack": "说书武将",
  "skills": [
   {
    "name": "明任",
    "desc": "游戏开始时，你摸一张牌，然后将你的一张手牌置于你的武将牌上，称为“任”。结束阶段，你可以用手牌替换“任”。"
   },
   {
    "name": "贞良",
    "desc": "转换技，阳：出牌阶段限一次，你可以选择一名攻击范围内的其他角色并弃置x张与“任”颜色相同的牌对其造成1点伤害（x为你与其体力值之差且至少为1） 阴：你的回合外，当你使用或打出的牌结算结束后，若此牌与“任”类别相同，则你可令一名角色摸一张牌。"
   }
  ],
  "lines": [
   {
    "skill": "明任",
    "text": "得人真可救，吾任之必尽瘁于国。",
    "audio": "audio/gv/qun_x_luzhi.mp3#t=0.35,5.84"
   },
   {
    "skill": "明任",
    "text": "吾之任，君之明举。",
    "audio": "audio/gv/qun_x_luzhi.mp3#t=6.14,9.27"
   },
   {
    "skill": "贞良",
    "text": "识草木之性，唯乱而见贞良之节。",
    "audio": "audio/gv/qun_x_luzhi.mp3#t=9.57,16.13"
   },
   {
    "skill": "贞良",
    "text": "贞洁贤良，吾之本心。",
    "audio": "audio/gv/qun_x_luzhi.mp3#t=16.43,20.11"
   },
   {
    "skill": "阵亡",
    "text": "泓泓眸子宿渊亭，不见蛾眉只见经……",
    "audio": "audio/gv/qun_x_luzhi.mp3#t=20.41,29.90",
    "death": true
   }
  ]
 },
 {
  "id": "qun_x_liuqi",
  "name": "刘琦",
  "f": "qun",
  "pack": "说书武将",
  "skills": [
   {
    "name": "问计",
    "desc": "出牌阶段开始时，你可以令一名其他角色交给你一张牌。你于本回合内使用与该牌同名的牌不能被其他角色响应。"
   },
   {
    "name": "屯江",
    "desc": "结束阶段，若你未跳过本回合的出牌阶段，且你于本回合出牌阶段内未使用牌指定过其他角色为目标，则你可以摸X张牌（X为全场势力数）。"
   }
  ],
  "lines": [
   {
    "skill": "问计",
    "text": "言出子口，入于吾耳，可以言未？",
    "audio": "audio/gv/qun_x_liuqi.mp3#t=0.35,3.85"
   },
   {
    "skill": "问计",
    "text": "还望先生救我。",
    "audio": "audio/gv/qun_x_liuqi.mp3#t=4.15,5.90"
   },
   {
    "skill": "屯江",
    "text": "皇叔勿惊，吾与关将军已到。",
    "audio": "audio/gv/qun_x_liuqi.mp3#t=6.20,8.94"
   },
   {
    "skill": "屯江",
    "text": "江夏冲要之地，孩儿愿往守之。",
    "audio": "audio/gv/qun_x_liuqi.mp3#t=9.24,12.33"
   },
   {
    "skill": "阵亡",
    "text": "父亲，孩儿来见你了……",
    "audio": "audio/gv/qun_x_liuqi.mp3#t=12.63,17.01",
    "death": true
   }
  ]
 },
 {
  "id": "shu_x_yiji",
  "name": "伊籍",
  "f": "shu",
  "pack": "说书武将",
  "skills": [
   {
    "name": "机捷",
    "desc": "出牌阶段限一次，你可以观看牌堆底的一张牌，然后交给任意角色。"
   },
   {
    "name": "急援",
    "desc": "当一名角色进入濒死状态或你交给一名其他角色牌时，你可以令其摸一张牌。"
   },
   {
    "name": "机捷",
    "desc": ""
   },
   {
    "name": "急援",
    "desc": ""
   }
  ],
  "lines": [
   {
    "skill": "机捷",
    "text": "一拜一起，未足为劳。",
    "audio": "audio/gv/shu_x_yiji.mp3#t=0.35,3.54"
   },
   {
    "skill": "机捷",
    "text": "识言观行，方能雍容风议。",
    "audio": "audio/gv/shu_x_yiji.mp3#t=3.84,8.25"
   },
   {
    "skill": "急援",
    "text": "公若居此，必遭蔡瑁之害矣。",
    "audio": "audio/gv/shu_x_yiji.mp3#t=8.55,11.56"
   },
   {
    "skill": "急援",
    "text": "情势危急，还请速行。",
    "audio": "audio/gv/shu_x_yiji.mp3#t=11.86,14.18"
   },
   {
    "skill": "阵亡",
    "text": "未能救得刘公脱险……",
    "audio": "audio/gv/shu_x_yiji.mp3#t=14.48,18.76",
    "death": true
   }
  ]
 },
 {
  "id": "qun_x_lijue",
  "name": "李傕",
  "f": "qun",
  "pack": "说书武将",
  "skills": [
   {
    "name": "狼袭",
    "desc": "准备阶段，你可以对一名体力不大于你的其他角色造成0-2点随机伤害。"
   },
   {
    "name": "亦算",
    "desc": "出牌阶段限一次，当你使用的锦囊牌进入弃牌堆时，你可以减1点体力上限，从弃牌堆获得之。"
   }
  ],
  "lines": [
   {
    "skill": "狼袭",
    "text": "袭夺之势，如狼噬骨。",
    "audio": "audio/gv/qun_x_lijue.mp3#t=0.35,3.67"
   },
   {
    "skill": "狼袭",
    "text": "欲壑难填，怎能不袭掠之？",
    "audio": "audio/gv/qun_x_lijue.mp3#t=3.97,8.08"
   },
   {
    "skill": "亦算",
    "text": "吾亦能善算谋划。",
    "audio": "audio/gv/qun_x_lijue.mp3#t=8.38,11.37"
   },
   {
    "skill": "亦算",
    "text": "算计人心，我也可略施一二。",
    "audio": "audio/gv/qun_x_lijue.mp3#t=11.67,15.86"
   },
   {
    "skill": "阵亡",
    "text": "若无内讧，也不至如此……",
    "audio": "audio/gv/qun_x_lijue.mp3#t=16.16,21.62",
    "death": true
   }
  ]
 },
 {
  "id": "qun_x_guosi",
  "name": "郭汜",
  "f": "qun",
  "pack": "说书武将",
  "skills": [
   {
    "name": "贪狈",
    "desc": "出牌阶段限一次，你可以令一名其他角色选择一项：1. 令你随机获得其区域内的一张牌，此回合不能再对其使用牌；2. 令你此回合对其使用牌没有次数和距离限制。"
   },
   {
    "name": "伺盗",
    "desc": "出牌阶段限一次，当你对一名其他角色连续使用两张牌后，你可将一张手牌当【顺手牵羊】对其使用。"
   }
  ],
  "lines": [
   {
    "skill": "贪狈",
    "text": "此等良机，我怎么会错失？",
    "audio": "audio/gv/qun_x_guosi.mp3#t=0.35,3.76"
   },
   {
    "skill": "贪狈",
    "text": "你的东西现在是我的了。",
    "audio": "audio/gv/qun_x_guosi.mp3#t=4.06,8.25"
   },
   {
    "skill": "伺盗",
    "text": "连发四动，顺手可得。",
    "audio": "audio/gv/qun_x_guosi.mp3#t=8.55,12.48"
   },
   {
    "skill": "伺盗",
    "text": "伺机而动，此地可窃。",
    "audio": "audio/gv/qun_x_guosi.mp3#t=12.78,16.78"
   },
   {
    "skill": "阵亡",
    "text": "呃……你……",
    "audio": "audio/gv/qun_x_guosi.mp3#t=17.08,18.70",
    "death": true
   }
  ]
 },
 {
  "id": "wei_x_simazhao",
  "name": "司马昭",
  "f": "wei",
  "pack": "说书武将",
  "skills": [
   {
    "name": "挟征",
    "desc": "军争：一级：你的登场势力为魏。结束阶段，你可以令一名角色将随机一张手牌置于牌堆顶，然后你视为使用一张优先指定同势力角色为目标的【兵临城下】。此【兵临城下】结算结束后，若未造成伤害，你失去1点体力。二级：结束阶段，你可以令一名角色将随机一张手牌置于牌堆顶，然后你视为使用一张【兵临城下】。此【兵临城下】结算结束后，若未造成伤害，你失去1点体力。 团战：一级：你的登场势力为魏。结束阶段，你可以令一名角色将随机一张手牌置于牌堆顶，然后你视为使用一张【兵临城下】。此【兵临城下】结算结束后，若未造成伤害，你失去1点体力。二级：结束阶段，你可以令一名角色将随机一张手牌置于牌堆顶，然后你视为使用一张【兵临城下】。此【兵临城下】结算结束后，若未造成伤害，你失去1点体力。斗地主：一级：你的登场势力为魏。每局游戏限一次，结束阶段，你可以令至多两名角色依次将随机一张手牌置于牌堆顶，然后你视为使用一张【兵临城下】。此【兵临城下】结算结束后，若未造成伤害，你失去1点体力。二级：每局游戏限一次，结束阶段，你可以令至多两名角色依次将随机一张手牌置于牌堆顶，然后你视为使用一张【兵临城下】。此【兵临城下】结算结束后，若未造成伤害，你失去1点体力。"
   },
   {
    "name": "谦吞",
    "desc": "军争、团战：魏势力技。出牌阶段限一次，你可以令一名有手牌的其他角色展示至少一张手牌，然后你与该角色拼点，其仅能用展示牌拼点。若你赢，你获得其展示的手牌；若你没赢，你获得其未展示的手牌。此拼点结束后，你展示所有手牌。斗地主：魏势力技。出牌阶段限一次，你可以令一名有手牌的其他角色展示至少一张手牌，然后你与该角色拼点，其仅能用展示牌拼点。若你赢，你获得其两张展示的手牌；若你没赢，你获得其两张未展示的手牌。此拼点结束后，你展示所有手牌。"
   },
   {
    "name": "威肆",
    "desc": "军争、团战：群势力技。出牌阶段限一次，你可以选择一名其他角色，令该角色将任意张手牌扣置于武将牌上直至回合结束，然后你视为对其使用一张【决斗】。此【决斗】对其造成伤害后，你获得其所有手牌。斗地主：群势力技。出牌阶段限一次，你可以选择一名其他角色，令该角色将任意张手牌扣置于武将牌上直至回合结束，然后你视为对其使用一张【决斗】。此【决斗】对其造成伤害后，你获得其一张手牌。"
   },
   {
    "name": "昭凶",
    "desc": "持恒技。限定技。准备阶段，若你已受伤，你可以将势力变更为群，然后你获得技能“荡异”并升级技能“挟征”。"
   }
  ],
  "lines": [
   {
    "skill": "挟征",
    "text": "陛下亲临戎阵，使将士得凭天威。",
    "audio": "audio/gv/wei_x_simazhao.mp3#t=0.35,5.68"
   },
   {
    "skill": "挟征",
    "text": "烈祖明皇帝乘舆仍出，陛下何妨效之？",
    "audio": "audio/gv/wei_x_simazhao.mp3#t=5.98,13.01"
   },
   {
    "skill": "谦吞",
    "text": "蜀贼尚未授首，臣未可受此殊荣。",
    "audio": "audio/gv/wei_x_simazhao.mp3#t=13.31,18.24"
   },
   {
    "skill": "谦吞",
    "text": "辅国，臣之本分，何敢贪天之功？",
    "audio": "audio/gv/wei_x_simazhao.mp3#t=18.54,23.25"
   },
   {
    "skill": "昭凶",
    "text": "已极人臣之贵，当行人主之威。",
    "audio": "audio/gv/wei_x_simazhao.mp3#t=23.55,28.67"
   },
   {
    "skill": "昭凶",
    "text": "若得灭蜀之功，何不可受禅为帝？",
    "audio": "audio/gv/wei_x_simazhao.mp3#t=28.97,34.22"
   },
   {
    "skill": "阵亡",
    "text": "区区小儿竟有如此肝胆，我实不甘……",
    "audio": "audio/gv/wei_x_simazhao.mp3#t=34.52,41.28",
    "death": true
   }
  ]
 },
 {
  "id": "qun_x_zhangji",
  "name": "张济",
  "f": "qun",
  "pack": "说书武将",
  "skills": [
   {
    "name": "掠命",
    "desc": "出牌阶段限一次，你选择一名装备区装备少于你的其他角色，令其选择一个点数，然后你进行判定：若点数相同，你对其造成2点伤害；不同，你随机获得其区域内的一张牌。"
   },
   {
    "name": "屯军",
    "desc": "限定技，出牌阶段，你可以选择一名角色，令其随机使用牌堆中的X张不同类型的装备牌（不替换原有装备，X为你发动掠命的次数）"
   }
  ],
  "lines": [
   {
    "skill": "掠命",
    "text": "劫掠钱财，毫不费力。",
    "audio": "audio/gv/qun_x_zhangji.mp3#t=0.35,3.51"
   },
   {
    "skill": "掠命",
    "text": "人财皆掠之。",
    "audio": "audio/gv/qun_x_zhangji.mp3#t=3.81,7.42"
   },
   {
    "skill": "屯军",
    "text": "得封侯爵，屯军弘农。",
    "audio": "audio/gv/qun_x_zhangji.mp3#t=7.72,10.79"
   },
   {
    "skill": "屯军",
    "text": "屯军弘农，养精蓄锐。",
    "audio": "audio/gv/qun_x_zhangji.mp3#t=11.09,13.96"
   },
   {
    "skill": "阵亡",
    "text": "哪，哪里来的流箭？",
    "audio": "audio/gv/qun_x_zhangji.mp3#t=14.26,16.57",
    "death": true
   }
  ]
 },
 {
  "id": "qun_x_fanchou",
  "name": "樊稠",
  "f": "qun",
  "pack": "说书武将",
  "skills": [
   {
    "name": "兴乱",
    "desc": "出牌阶段限一次，当你使用的仅指定一个目标的牌结算完成后，你可以从牌堆里获得一张点数为6的牌"
   }
  ],
  "lines": [
   {
    "skill": "兴乱",
    "text": "大兴兵争，长安当乱。",
    "audio": "audio/gv/qun_x_fanchou.mp3#t=0.35,3.72"
   },
   {
    "skill": "兴乱",
    "text": "勇猛行军，乱世当立。",
    "audio": "audio/gv/qun_x_fanchou.mp3#t=4.02,7.93"
   },
   {
    "skill": "阵亡",
    "text": "哎，自然疑心深重……",
    "audio": "audio/gv/qun_x_fanchou.mp3#t=8.23,13.23",
    "death": true
   }
  ]
 },
 {
  "id": "qun_x_liuyao",
  "name": "刘繇",
  "f": "qun",
  "pack": "说书武将",
  "skills": [
   {
    "name": "戡难",
    "desc": "出牌阶段，若你于此阶段内发动过此技能的次数小于X（X为你的体力值），你可与你于此阶段内未以此法拼点过的一名角色拼点：若你赢，你使用的下一张【杀】的伤害值基数+1且你于此阶段内不能发动此技能；若其赢，其使用的下一张【杀】的伤害值基数+1。"
   }
  ],
  "lines": [
   {
    "skill": "戡难",
    "text": "俊才之杰，才非堪难。",
    "audio": "audio/gv/qun_x_liuyao.mp3#t=0.35,4.27"
   },
   {
    "skill": "戡难",
    "text": "堪克艰难，攻之。",
    "audio": "audio/gv/qun_x_liuyao.mp3#t=4.57,9.04"
   },
   {
    "skill": "阵亡",
    "text": "伯符小儿，还我州郡……",
    "audio": "audio/gv/qun_x_liuyao.mp3#t=9.34,14.33",
    "death": true
   }
  ]
 },
 {
  "id": "qun_x_shenpei",
  "name": "审配",
  "f": "qun",
  "pack": "说书武将",
  "skills": [
   {
    "name": "守邺",
    "desc": "每回合限一次，当你成为其他角色使用牌的唯一目标后，你可以与其进行对策：若你对策成功，则此牌对你无效，且此牌进入弃牌堆时改为由你获得。"
   },
   {
    "name": "烈直",
    "desc": "准备阶段，你可选择至多两名其他角色，依次弃置其区域内的一张牌；若你受到伤害，则直至你的下个结束阶段时，此技能失效。"
   }
  ],
  "lines": [
   {
    "skill": "守邺",
    "text": "敌军攻势渐怠，还望诸位倚城坚守。",
    "audio": "audio/gv/qun_x_shenpei.mp3#t=0.35,4.35"
   },
   {
    "skill": "守邺",
    "text": "袁幽州不日便至，当献策建功以报之。",
    "audio": "audio/gv/qun_x_shenpei.mp3#t=4.65,8.64"
   },
   {
    "skill": "烈直",
    "text": "只恨箭矢太少，不能射杀汝等！",
    "audio": "audio/gv/qun_x_shenpei.mp3#t=8.94,12.00"
   },
   {
    "skill": "烈直",
    "text": "身陨事小，失节事大。",
    "audio": "audio/gv/qun_x_shenpei.mp3#t=12.30,15.57"
   },
   {
    "skill": "阵亡",
    "text": "吾君在北，但求面北而亡……",
    "audio": "audio/gv/qun_x_shenpei.mp3#t=15.87,19.31",
    "death": true
   }
  ]
 },
 {
  "id": "qun_x_hejin",
  "name": "何进",
  "f": "qun",
  "pack": "说书武将",
  "skills": [
   {
    "name": "谋诛",
    "desc": "出牌阶段限一次，你可令对手将一张手牌交给你，然后若其手牌比你少，则其选择一项：1.视为使用一张【杀】；2.视为使用一张【决斗】。"
   },
   {
    "name": "延祸",
    "desc": "当你死亡时，你可以依次弃置对手的X张牌（X为你的牌的张数）。"
   }
  ],
  "lines": [
   {
    "skill": "谋诛",
    "text": "宦官专权，今必诛之！",
    "audio": "audio/gv/qun_x_hejin.mp3#t=0.35,3.96"
   },
   {
    "skill": "谋诛",
    "text": "汝等罪大恶极，快快伏法。",
    "audio": "audio/gv/qun_x_hejin.mp3#t=4.26,7.66"
   },
   {
    "skill": "延祸",
    "text": "乱世才刚刚开始。",
    "audio": "audio/gv/qun_x_hejin.mp3#t=7.96,12.22"
   },
   {
    "skill": "延祸",
    "text": "你很快就笑不出来了。",
    "audio": "audio/gv/qun_x_hejin.mp3#t=12.52,15.99"
   },
   {
    "skill": "阵亡",
    "text": "不能……亦或是……",
    "audio": "audio/gv/qun_x_hejin.mp3#t=16.29,20.37",
    "death": true
   }
  ]
 },
 {
  "id": "qun_x_hansui",
  "name": "韩遂",
  "f": "qun",
  "pack": "说书武将",
  "skills": [
   {
    "name": "逆乱",
    "desc": "对手的结束阶段，若其体力值大于你，或其于此回合内使用过【杀】，则你可以将一张黑色牌当【杀】使用。"
   },
   {
    "name": "骁袭",
    "desc": "当你登场时，你可以视为使用一张【杀】。"
   }
  ],
  "lines": [
   {
    "skill": "逆乱",
    "text": "如果不能功成名就，那就干脆为祸一方！",
    "audio": "audio/gv/qun_x_hansui.mp3#t=0.35,4.58"
   },
   {
    "skill": "逆乱",
    "text": "哈哈哈哈，天下之事，皆无常！",
    "audio": "audio/gv/qun_x_hansui.mp3#t=4.88,9.46"
   },
   {
    "skill": "骁袭",
    "text": "两军交战，勇者为胜。",
    "audio": "audio/gv/qun_x_hansui.mp3#t=9.76,13.42"
   },
   {
    "skill": "骁袭",
    "text": "打你个措手不及。",
    "audio": "audio/gv/qun_x_hansui.mp3#t=13.72,15.70"
   },
   {
    "skill": "阵亡",
    "text": "嗯？马儿为何……",
    "audio": "audio/gv/qun_x_hansui.mp3#t=16.00,20.03",
    "death": true
   }
  ]
 },
 {
  "id": "qun_x_taoqian",
  "name": "陶谦",
  "f": "qun",
  "pack": "说书武将",
  "skills": [
   {
    "name": "招祸",
    "desc": "锁定技，当其他角色进入濒死状态时，你的体力上限变为1点，你每以此法减少1点体力上限，你摸一张牌。"
   },
   {
    "name": "义襄",
    "desc": "每名角色的回合限一次，当你成为一名角色使用牌的目标后，若其的体力值大于你的体力值，你可以随机获得牌堆里的一张你没有的基本牌。"
   },
   {
    "name": "揖让",
    "desc": "出牌阶段开始时，你可以将所有非基本牌交给一名体力上限大于你的其他角色，然后调整体力上限至与该角色相同，你回复X点体力（X为你以此法交给其的牌的类别数）。"
   }
  ],
  "lines": [
   {
    "skill": "招祸",
    "text": "我获罪于天，只使徐州之民受此大难。",
    "audio": "audio/gv/qun_x_taoqian.mp3#t=0.35,6.88"
   },
   {
    "skill": "招祸",
    "text": "如此一来，徐州危矣。",
    "audio": "audio/gv/qun_x_taoqian.mp3#t=7.18,11.31"
   },
   {
    "skill": "义襄",
    "text": "一方有难，八方应援。",
    "audio": "audio/gv/qun_x_taoqian.mp3#t=11.61,15.19"
   },
   {
    "skill": "义襄",
    "text": "昔日有恩，还望此时来报。",
    "audio": "audio/gv/qun_x_taoqian.mp3#t=15.49,19.47"
   },
   {
    "skill": "揖让",
    "text": "明公切勿推辞。",
    "audio": "audio/gv/qun_x_taoqian.mp3#t=19.77,22.51"
   },
   {
    "skill": "揖让",
    "text": "万望明公以汉家城池为重。",
    "audio": "audio/gv/qun_x_taoqian.mp3#t=22.81,27.91"
   },
   {
    "skill": "阵亡",
    "text": "悔不该差使小人，招此祸患……",
    "audio": "audio/gv/qun_x_taoqian.mp3#t=28.21,35.03",
    "death": true
   }
  ]
 },
 {
  "id": "wei_x_liuye",
  "name": "刘晔",
  "f": "wei",
  "pack": "说书武将",
  "skills": [
   {
    "name": "破橹",
    "desc": "锁定技，回合开始时，若你的装备区里没有【霹雳车】，你使用一张【霹雳车】。当你受到1点伤害后，若你装备区内没有【霹雳车】，你摸一张牌。"
   },
   {
    "name": "筹略",
    "desc": "出牌阶段开始时，你可以令一名其他角色选择是否交给你一张牌，若其选择是，则你视为使用上一张对你造成伤害的不为延时锦囊的牌。"
   }
  ],
  "lines": [
   {
    "skill": "破橹",
    "text": "设此发石车，可破袁军高橹。",
    "audio": "audio/gv/wei_x_liuye.mp3#t=0.35,4.24"
   },
   {
    "skill": "破橹",
    "text": "霹雳之声，震丧敌胆！",
    "audio": "audio/gv/wei_x_liuye.mp3#t=4.54,7.68"
   },
   {
    "skill": "筹略",
    "text": "以此进行可安军心。",
    "audio": "audio/gv/wei_x_liuye.mp3#t=7.98,11.14"
   },
   {
    "skill": "筹略",
    "text": "破袁之策，吾已有计。",
    "audio": "audio/gv/wei_x_liuye.mp3#t=11.44,14.34"
   },
   {
    "skill": "阵亡",
    "text": "哎，于上不得佐君主，于下不得亲同僚，吾愧为佐世人臣……",
    "audio": "audio/gv/wei_x_liuye.mp3#t=14.64,25.17",
    "death": true
   }
  ]
 },
 {
  "id": "qun_x_simahui",
  "name": "司马徽",
  "f": "qun",
  "pack": "说书武将",
  "skills": [
   {
    "name": "荐杰",
    "desc": "你的第一个回合开始后，你令两名不同的其他角色分别获得龙印与凤印；出牌阶段限一次（你的第一个回合除外），或当拥有龙印、凤印的角色死亡时，你可以转移龙印、凤印。 龙印：获得“火计” 凤印：获得“连环”（均一回合限使用三次） 龙凤印齐全：获得“业炎”，“业炎”发动后移除龙凤印"
   },
   {
    "name": "称好",
    "desc": "当一名角色受到属性伤害后，若其处于“连环状态”且是伤害传导的起点，你可以观看牌堆顶的X+1张牌并分配给任意角色（X为处于“连环状态”的角色数量）。"
   },
   {
    "name": "隐士",
    "desc": "锁定技，若你没有龙印、凤印且没装备防具，防止你受到的属性伤害和锦囊牌造成的伤害。"
   }
  ],
  "lines": [
   {
    "skill": "荐杰",
    "text": "卧龙凤雏，二者得一，可安天下。",
    "audio": "audio/gv/qun_x_simahui.mp3#t=0.35,6.83"
   },
   {
    "skill": "荐杰",
    "text": "公怀王佐之才，宜择人而仕。",
    "audio": "audio/gv/qun_x_simahui.mp3#t=7.13,13.03"
   },
   {
    "skill": "称好",
    "text": "好，很好，非常好。",
    "audio": "audio/gv/qun_x_simahui.mp3#t=13.33,17.70"
   },
   {
    "skill": "称好",
    "text": "您的话也很好。",
    "audio": "audio/gv/qun_x_simahui.mp3#t=18.00,21.11"
   },
   {
    "skill": "隐士",
    "text": "山野闲散之人不堪适用。",
    "audio": "audio/gv/qun_x_simahui.mp3#t=21.41,26.48"
   },
   {
    "skill": "隐士",
    "text": "我老了，会有胜我十倍的人来帮助你。",
    "audio": "audio/gv/qun_x_simahui.mp3#t=26.78,32.13"
   },
   {
    "skill": "阵亡",
    "text": "这似乎……没那么好了……",
    "audio": "audio/gv/qun_x_simahui.mp3#t=32.43,37.11",
    "death": true
   }
  ]
 },
 {
  "id": "shu_x_ganfuren",
  "name": "甘夫人",
  "f": "shu",
  "pack": "说书武将",
  "skills": [
   {
    "name": "淑慎",
    "desc": "当你回复1点体力后，你可以令一名其他角色摸一张牌。"
   },
   {
    "name": "神智",
    "desc": "准备阶段，你可以弃置所有手牌，若你以此法弃置的手牌数不小于你的体力值，你回复1点体力。"
   },
   {
    "name": "淑慎",
    "desc": ""
   },
   {
    "name": "神智",
    "desc": ""
   }
  ],
  "lines": [
   {
    "skill": "淑慎",
    "text": "船到桥头自然直。",
    "audio": "audio/gv/shu_x_ganfuren.mp3#t=0.35,3.07"
   },
   {
    "skill": "淑慎",
    "text": "妾身无恙，相公请安心征战。",
    "audio": "audio/gv/shu_x_ganfuren.mp3#t=3.37,7.21"
   },
   {
    "skill": "神智",
    "text": "阿斗相信妈妈，没事的。",
    "audio": "audio/gv/shu_x_ganfuren.mp3#t=7.51,10.93"
   },
   {
    "skill": "神智",
    "text": "子龙将军一切都托付给你了。",
    "audio": "audio/gv/shu_x_ganfuren.mp3#t=11.23,15.09"
   },
   {
    "skill": "阵亡",
    "text": "请替我照顾好阿斗……",
    "audio": "audio/gv/shu_x_ganfuren.mp3#t=15.39,17.93",
    "death": true
   }
  ]
 },
 {
  "id": "qun_x_kongrong",
  "name": "孔融",
  "f": "qun",
  "pack": "说书武将",
  "skills": [
   {
    "name": "名士",
    "desc": "锁定技，当你受到伤害时，若伤害来源有暗置的武将牌，此伤害-1。"
   },
   {
    "name": "礼让",
    "desc": "当你的牌因弃置而置入弃牌堆时，你可以将其中的任意张牌交给其他角色。"
   },
   {
    "name": "名士",
    "desc": ""
   },
   {
    "name": "礼让",
    "desc": ""
   }
  ],
  "lines": [
   {
    "skill": "名士",
    "text": "名士之风，仁义高洁。",
    "audio": "audio/gv/qun_x_kongrong.mp3#t=0.35,3.04"
   },
   {
    "skill": "名士",
    "text": "孔门之后，忠孝为先。",
    "audio": "audio/gv/qun_x_kongrong.mp3#t=3.34,5.77"
   },
   {
    "skill": "礼让",
    "text": "谦者得之平也，让者礼之主也。",
    "audio": "audio/gv/qun_x_kongrong.mp3#t=6.07,10.35"
   },
   {
    "skill": "礼让",
    "text": "夫礼，先王以承天之道，以治人之情。",
    "audio": "audio/gv/qun_x_kongrong.mp3#t=10.65,15.49"
   },
   {
    "skill": "阵亡",
    "text": "覆巢之下，岂有完卵……",
    "audio": "audio/gv/qun_x_kongrong.mp3#t=15.79,19.34",
    "death": true
   }
  ]
 },
 {
  "id": "qun_x_jiling",
  "name": "纪灵",
  "f": "qun",
  "pack": "说书武将",
  "skills": [
   {
    "name": "双刃",
    "desc": "出牌阶段开始时，你可以与一名角色拼点。若你赢，你视为对其或与其势力相同的另一名角色使用一张【杀】（不计次数）；若你没赢，你结束出牌阶段。"
   },
   {
    "name": "双刃",
    "desc": ""
   }
  ],
  "lines": [
   {
    "skill": "双刃",
    "text": "仲国大将纪灵在此！",
    "audio": "audio/gv/qun_x_jiling.mp3#t=0.35,3.01"
   },
   {
    "skill": "双刃",
    "text": "吃我一记三尖两刃刀。",
    "audio": "audio/gv/qun_x_jiling.mp3#t=3.31,5.56"
   },
   {
    "skill": "阵亡",
    "text": "呃……将军为何……咆哮不断……",
    "audio": "audio/gv/qun_x_jiling.mp3#t=5.86,9.26",
    "death": true
   }
  ]
 },
 {
  "id": "qun_x_tianfeng",
  "name": "田丰",
  "f": "qun",
  "pack": "说书武将",
  "skills": [
   {
    "name": "死谏",
    "desc": "当你失去最后的手牌时，你可以弃置一名其他角色的一张牌。"
   },
   {
    "name": "随势",
    "desc": "锁定技，当其他角色进入濒死状态时，若伤害来源与你势力相同，你摸一张牌；当其他角色死亡时，若其与你势力相同，你失去1点体力。"
   },
   {
    "name": "死谏",
    "desc": ""
   },
   {
    "name": "随势",
    "desc": ""
   }
  ],
  "lines": [
   {
    "skill": "死谏",
    "text": "忠言逆耳啊。",
    "audio": "audio/gv/qun_x_tianfeng.mp3#t=0.35,2.31"
   },
   {
    "skill": "死谏",
    "text": "且听我最后一言。",
    "audio": "audio/gv/qun_x_tianfeng.mp3#t=2.61,5.20"
   },
   {
    "skill": "随势",
    "text": "一损俱损。",
    "audio": "audio/gv/qun_x_tianfeng.mp3#t=5.50,8.16"
   },
   {
    "skill": "随势",
    "text": "一荣俱荣。",
    "audio": "audio/gv/qun_x_tianfeng.mp3#t=8.46,9.90"
   },
   {
    "skill": "阵亡",
    "text": "不纳吾言而反诛吾心，奈何，奈何……",
    "audio": "audio/gv/qun_x_tianfeng.mp3#t=10.20,16.23",
    "death": true
   }
  ]
 },
 {
  "id": "qun_x_zoushi",
  "name": "邹氏",
  "f": "qun",
  "pack": "说书武将",
  "skills": [
   {
    "name": "祸水",
    "desc": "出牌阶段，你可以明置此武将牌；你的回合内，其他角色不能明置其武将牌。"
   },
   {
    "name": "倾城",
    "desc": "出牌阶段，你可以弃置一张黑色牌并选择一名武将牌均明置的其他角色，然后你暗置其一张武将牌。然后若你以此法弃置的牌是装备牌，则你可以再选择另一名武将牌均明置的其他角色，暗置其一张武将牌。"
   },
   {
    "name": "祸水",
    "desc": ""
   },
   {
    "name": "倾城",
    "desc": ""
   }
  ],
  "lines": [
   {
    "skill": "祸水",
    "text": "别走了，再玩一会儿嘛。",
    "audio": "audio/gv/qun_x_zoushi.mp3#t=0.35,2.73"
   },
   {
    "skill": "祸水",
    "text": "呵呵走不动了吗？",
    "audio": "audio/gv/qun_x_zoushi.mp3#t=3.03,4.78"
   },
   {
    "skill": "倾城",
    "text": "哼眼睛都直了呀。",
    "audio": "audio/gv/qun_x_zoushi.mp3#t=5.08,7.09"
   },
   {
    "skill": "倾城",
    "text": "我和你们真是投缘呢。",
    "audio": "audio/gv/qun_x_zoushi.mp3#t=7.39,9.35"
   },
   {
    "skill": "阵亡",
    "text": "年老色衰了吗……",
    "audio": "audio/gv/qun_x_zoushi.mp3#t=9.65,12.29",
    "death": true
   }
  ]
 },
 {
  "id": "shu_x_jiangwanfeiyi",
  "name": "蒋琬费祎",
  "f": "shu",
  "pack": "说书武将",
  "skills": [
   {
    "name": "生息",
    "desc": "弃牌阶段开始时，若你未于此回合内造成过伤害，你可以摸两张牌。"
   },
   {
    "name": "守成",
    "desc": "当与你势力相同的一名角色于其回合外失去手牌后，若该角色没有手牌，你可以令其摸一张牌。"
   },
   {
    "name": "生息",
    "desc": ""
   },
   {
    "name": "守成",
    "desc": ""
   }
  ],
  "lines": [
   {
    "skill": "生息",
    "text": "吕布不破，当寻他途。",
    "audio": "audio/gv/shu_x_jiangwanfeiyi.mp3#t=0.35,5.03"
   },
   {
    "skill": "生息",
    "text": "休养生息，方为复兴之道。",
    "audio": "audio/gv/shu_x_jiangwanfeiyi.mp3#t=5.33,10.21"
   },
   {
    "skill": "守成",
    "text": "国库盈余，可助君威。",
    "audio": "audio/gv/shu_x_jiangwanfeiyi.mp3#t=10.51,14.72"
   },
   {
    "skill": "守成",
    "text": "竭谋鉴中，以固先主之业。",
    "audio": "audio/gv/shu_x_jiangwanfeiyi.mp3#t=15.02,19.61"
   },
   {
    "skill": "阵亡",
    "text": "蜀汉国力空虚，恐不能继……",
    "audio": "audio/gv/shu_x_jiangwanfeiyi.mp3#t=19.91,26.03",
    "death": true
   }
  ]
 },
 {
  "id": "shu_x_feiyi",
  "name": "费祎",
  "f": "shu",
  "pack": "说书武将",
  "skills": [
   {
    "name": "谏喻",
    "desc": "每轮限一次。出牌阶段，你可选择两名角色。直至你的下个回合开始时：若其中一人在其的出牌阶段，指定另一人为其使用牌的目标时，你令另一人摸一张牌。"
   },
   {
    "name": "生息",
    "desc": "准备阶段，你可以从游戏外或牌堆中获得一张【调剂盐梅※】。结束阶段，若你于此回合内使用过牌且没有造成过伤害，你可以从牌堆中获得一张智囊或摸一张牌。"
   }
  ],
  "lines": [
   {
    "skill": "谏喻",
    "text": "功以才成，业由才广，若舍才不用，非常理也。",
    "audio": "audio/gv/shu_x_feiyi.mp3#t=0.35,6.65"
   },
   {
    "skill": "谏喻",
    "text": "舍此不忍而防后患，是备风波而废舟楫也。",
    "audio": "audio/gv/shu_x_feiyi.mp3#t=6.95,12.35"
   },
   {
    "skill": "生息",
    "text": "礼至晓之以义，秉拘静之理。",
    "audio": "audio/gv/shu_x_feiyi.mp3#t=12.65,16.75"
   },
   {
    "skill": "生息",
    "text": "外却骆谷之师，内保宁缉之实。",
    "audio": "audio/gv/shu_x_feiyi.mp3#t=17.05,21.94"
   },
   {
    "skill": "阵亡",
    "text": "臣请告陛下，宦官日盛，必乱社稷……",
    "audio": "audio/gv/shu_x_feiyi.mp3#t=22.24,28.35",
    "death": true
   }
  ]
 },
 {
  "id": "shu_x_mifuren",
  "name": "糜夫人",
  "f": "shu",
  "pack": "说书武将",
  "skills": [
   {
    "name": "闺秀",
    "desc": "当你明置此武将牌时，你可以摸两张牌；当你移除此武将牌时，你可以回复1点体力。"
   },
   {
    "name": "存嗣",
    "desc": "出牌阶段，你可以移除此武将牌并选择一名角色，然后其获得技能“勇决”（若与你势力相同的一名角色于其回合内使用的第一张牌为【杀】，则该角色可以在此【杀】结算完成后获得之），若你没有获得“勇决”，则获得“勇决”的角色摸两张牌。"
   },
   {
    "name": "闺秀",
    "desc": ""
   },
   {
    "name": "存嗣",
    "desc": ""
   }
  ],
  "lines": [
   {
    "skill": "闺秀",
    "text": "坐绣闺中，仪明正礼。",
    "audio": "audio/gv/shu_x_mifuren.mp3#t=0.35,3.17"
   },
   {
    "skill": "闺秀",
    "text": "夜倚闺楼月，复影自相怜。",
    "audio": "audio/gv/shu_x_mifuren.mp3#t=3.47,7.83"
   },
   {
    "skill": "存嗣",
    "text": "存亡之际，将军休要迟疑。",
    "audio": "audio/gv/shu_x_mifuren.mp3#t=8.13,10.77"
   },
   {
    "skill": "存嗣",
    "text": "为报汉嗣死而后已。",
    "audio": "audio/gv/shu_x_mifuren.mp3#t=11.07,13.89"
   },
   {
    "skill": "阵亡",
    "text": "子龙将军，请保重……",
    "audio": "audio/gv/shu_x_mifuren.mp3#t=14.19,17.59",
    "death": true
   }
  ]
 },
 {
  "id": "qun_x_zhangren",
  "name": "张任",
  "f": "qun",
  "pack": "说书武将",
  "skills": [
   {
    "name": "穿心",
    "desc": "当你于出牌阶段内使用【杀】或【决斗】对目标角色造成伤害时，若其与你势力不同且有副将，你可以防止此伤害。若如此做，该角色选择一项：1.弃置装备区里的所有牌，若如此做，其失去1点体力；2.移除副将。"
   },
   {
    "name": "锋矢",
    "desc": "阵法技，在同一个围攻关系中，若你是围攻角色，则你或另一名围攻角色使用【杀】指定被围攻角色为目标后，可令该角色弃置装备区里的一张牌。"
   },
   {
    "name": "穿心",
    "desc": ""
   },
   {
    "name": "锋矢",
    "desc": ""
   }
  ],
  "lines": [
   {
    "skill": "穿心",
    "text": "一箭穿心，哪里可逃？",
    "audio": "audio/gv/qun_x_zhangren.mp3#t=0.35,2.70"
   },
   {
    "skill": "穿心",
    "text": "穿心之痛，细细品吧，哈哈哈哈！",
    "audio": "audio/gv/qun_x_zhangren.mp3#t=3.00,6.90"
   },
   {
    "skill": "锋矢",
    "text": "大军压境，还不卸甲受降！",
    "audio": "audio/gv/qun_x_zhangren.mp3#t=7.20,10.18"
   },
   {
    "skill": "锋矢",
    "text": "放下兵器，饶你不死。",
    "audio": "audio/gv/qun_x_zhangren.mp3#t=10.48,12.83"
   },
   {
    "skill": "阵亡",
    "text": "本将军败于诸葛，无憾……",
    "audio": "audio/gv/qun_x_zhangren.mp3#t=13.13,17.18",
    "death": true
   }
  ]
 },
 {
  "id": "wu_x_lvfan",
  "name": "吕范",
  "f": "wu",
  "pack": "说书武将",
  "skills": [
   {
    "name": "调度",
    "desc": "与你势力相同的角色使用装备牌时可以摸一张牌。出牌阶段开始时，你可以获得与你势力相同的一名角色装备区里的一张牌，然后可以将此牌交给另一名角色。"
   },
   {
    "name": "典财",
    "desc": "其他角色的出牌阶段结束时，若你于此阶段失去了X张或更多的牌，则你可以将手牌摸至体力上限，然后你可以变更副将(X为你的体力值)。"
   },
   {
    "name": "调度",
    "desc": ""
   },
   {
    "name": "典财",
    "desc": ""
   }
  ],
  "lines": [
   {
    "skill": "调度",
    "text": "诸军兵器战具，皆由我调配。",
    "audio": "audio/gv/wu_x_lvfan.mp3#t=0.35,3.69"
   },
   {
    "skill": "调度",
    "text": "甲胄兵器，按我所说之法分发。",
    "audio": "audio/gv/wu_x_lvfan.mp3#t=3.99,7.60"
   },
   {
    "skill": "典财",
    "text": "君子之用，不可擅作主张。",
    "audio": "audio/gv/wu_x_lvfan.mp3#t=7.90,10.88"
   },
   {
    "skill": "典财",
    "text": "善用资财，乃为政之法。",
    "audio": "audio/gv/wu_x_lvfan.mp3#t=11.18,15.04"
   },
   {
    "skill": "阵亡",
    "text": "闻主公欲授大司马之职，容臣不能谢恩了……",
    "audio": "audio/gv/wu_x_lvfan.mp3#t=15.34,24.20",
    "death": true
   }
  ]
 },
 {
  "id": "wei_x_guanqiujian",
  "name": "毌丘俭",
  "f": "wei",
  "pack": "说书武将",
  "skills": [
   {
    "name": "征荣",
    "desc": "锁定技，每当你于你的出牌阶段对其他角色使用累计偶数张牌后，你选择一名其他角色，随机将其一张牌置于你的武将牌上，称为“荣”。"
   },
   {
    "name": "鸿举",
    "desc": "觉醒技，准备阶段，若“荣”的数量不小于3且场上有角色死亡，则你摸等于“荣”数量的牌，然后以任意张手牌替换等量的“荣”，之后你扣减1点体力上限并获得技能“清侧※”。"
   }
  ],
  "lines": [
   {
    "skill": "征荣",
    "text": "东征高句丽，保辽东安稳。",
    "audio": "audio/gv/wei_x_guanqiujian.mp3#t=0.35,5.18"
   },
   {
    "skill": "征荣",
    "text": "跨海东征，家国俱荣。",
    "audio": "audio/gv/wei_x_guanqiujian.mp3#t=5.48,9.64"
   },
   {
    "skill": "鸿举",
    "text": "一举拿下，宏图可得。",
    "audio": "audio/gv/wei_x_guanqiujian.mp3#t=9.94,13.83"
   },
   {
    "skill": "鸿举",
    "text": "鸿飞荣升，举重若轻。",
    "audio": "audio/gv/wei_x_guanqiujian.mp3#t=14.13,18.13"
   },
   {
    "skill": "阵亡",
    "text": "峥嵘一生，竟被平民所射杀……",
    "audio": "audio/gv/wei_x_guanqiujian.mp3#t=18.43,23.94",
    "death": true
   }
  ]
 },
 {
  "id": "shu_x_zhugezhan",
  "name": "诸葛瞻",
  "f": "shu",
  "pack": "说书武将",
  "skills": [
   {
    "name": "罪论",
    "desc": "结束阶段，你可以观看牌堆顶三张牌，你每满足以下一项便保留一张，然后以任意顺序放回其余的牌：1.你于此回合内造成过伤害；2.你于此回合内未弃置过牌；3手牌数为全场最少。若均不满足，你与一名其他角色失去1点体力。"
   },
   {
    "name": "父荫",
    "desc": "锁定技，你每回合第一次成为【杀】或【决斗】的目标后，若你的手牌数小于等于此牌的使用者，则此牌对你无效"
   }
  ],
  "lines": [
   {
    "skill": "罪论",
    "text": "吾有三罪，未能除黄皓，遏伯约，守国土。",
    "audio": "audio/gv/shu_x_zhugezhan.mp3#t=0.35,7.09"
   },
   {
    "skill": "罪论",
    "text": "哎，此罪当论，吾愧对先帝恩惠。",
    "audio": "audio/gv/shu_x_zhugezhan.mp3#t=7.39,15.25"
   },
   {
    "skill": "父荫",
    "text": "得父荫庇，平步青云。",
    "audio": "audio/gv/shu_x_zhugezhan.mp3#t=15.55,18.90"
   },
   {
    "skill": "父荫",
    "text": "吾自幼心怀抱负，方不愧父亲荫庇。",
    "audio": "audio/gv/shu_x_zhugezhan.mp3#t=19.20,23.98"
   },
   {
    "skill": "阵亡",
    "text": "临难而死义，无愧先父……",
    "audio": "audio/gv/shu_x_zhugezhan.mp3#t=24.28,29.17",
    "death": true
   }
  ]
 },
 {
  "id": "wu_x_lukang",
  "name": "陆抗",
  "f": "wu",
  "pack": "说书武将",
  "skills": [
   {
    "name": "谦节",
    "desc": "锁定技，你不能进入连环状态，且不能成为延时类锦囊牌或其他角色拼点的目标。"
   },
   {
    "name": "决堰",
    "desc": "出牌阶段限一次，你可以废除你装备区里的一种装备栏，然后执行对应的一项：武器栏，此出牌阶段内你可以多使用三张【杀】；防具栏，摸三张牌，本回合手牌上限+3；坐骑栏，此阶段内你使用牌无距离限制。"
   },
   {
    "name": "破势",
    "desc": "觉醒技，准备阶段，若你所有装备栏均被废除或体力值为1，则你扣减1点体力上限，然后将手牌补至体力上限，失去“决堰”并获得技能“怀柔※”。"
   }
  ],
  "lines": [
   {
    "skill": "谦节",
    "text": "继父之节，谦逊恭毕。",
    "audio": "audio/gv/wu_x_lukang.mp3#t=0.35,3.17"
   },
   {
    "skill": "谦节",
    "text": "谦谦君子，节节卓尔茂。",
    "audio": "audio/gv/wu_x_lukang.mp3#t=3.47,7.52"
   },
   {
    "skill": "决堰",
    "text": "毁堰坝之计，实为阻晋良道。",
    "audio": "audio/gv/wu_x_lukang.mp3#t=7.82,11.14"
   },
   {
    "skill": "决堰",
    "text": "堰坝毁之，可令敌军自退。",
    "audio": "audio/gv/wu_x_lukang.mp3#t=11.44,14.86"
   },
   {
    "skill": "破势",
    "text": "破晋军分进合击之势，牵晋军主力之实。",
    "audio": "audio/gv/wu_x_lukang.mp3#t=15.16,20.13"
   },
   {
    "skill": "破势",
    "text": "破羊祜之策，势在必行。",
    "audio": "audio/gv/wu_x_lukang.mp3#t=20.43,23.41"
   },
   {
    "skill": "阵亡",
    "text": "吾已亡矣，吴又能存几时……",
    "audio": "audio/gv/wu_x_lukang.mp3#t=23.71,29.52",
    "death": true
   }
  ]
 },
 {
  "id": "qun_x_zhangxiu",
  "name": "张绣",
  "f": "qun",
  "pack": "说书武将",
  "skills": [
   {
    "name": "雄乱",
    "desc": "限定技，出牌阶段，你可以废除你的判定区和装备区，然后指定一名其他角色，直到回合结束，你对其使用牌无距离和次数限制，其不能使用和打出手牌。"
   },
   {
    "name": "从谏",
    "desc": "当你成为锦囊牌的目标时，若此牌的目标数大于1，则你可以交给一名其他目标角色一张牌，然后摸一张牌。若你给出的牌是装备牌，改为摸两张牌。"
   }
  ],
  "lines": [
   {
    "skill": "雄乱",
    "text": "雄踞宛城虽乱世可安。",
    "audio": "audio/gv/qun_x_zhangxiu.mp3#t=0.35,4.37"
   },
   {
    "skill": "雄乱",
    "text": "北地枭雄，乱世不败！",
    "audio": "audio/gv/qun_x_zhangxiu.mp3#t=4.67,8.41"
   },
   {
    "skill": "从谏",
    "text": "听君谏言，去危亡，保宗祀。",
    "audio": "audio/gv/qun_x_zhangxiu.mp3#t=8.71,13.39"
   },
   {
    "skill": "从谏",
    "text": "从谏良计，可得自保。",
    "audio": "audio/gv/qun_x_zhangxiu.mp3#t=13.69,17.92"
   },
   {
    "skill": "阵亡",
    "text": "若失文和，吾将何归？",
    "audio": "audio/gv/qun_x_zhangxiu.mp3#t=18.22,22.71",
    "death": true
   }
  ]
 },
 {
  "id": "wei_x_haozhao",
  "name": "郝昭",
  "f": "wei",
  "pack": "说书武将",
  "skills": [
   {
    "name": "镇骨",
    "desc": "结束阶段，你可以选择一名其他角色，你的回合结束后和该角色的下个回合结束后，其将手牌摸至或弃至与你手牌数相同（最多摸至五张）"
   }
  ],
  "lines": [
   {
    "skill": "镇骨",
    "text": "镇守城池，必以骨相拼！",
    "audio": "audio/gv/wei_x_haozhao.mp3#t=0.35,4.03"
   },
   {
    "skill": "镇骨",
    "text": "孔明计虽百算，却难抵吾镇骨千具！",
    "audio": "audio/gv/wei_x_haozhao.mp3#t=4.33,9.53"
   },
   {
    "skill": "阵亡",
    "text": "镇守陈仓，也有一失……",
    "audio": "audio/gv/wei_x_haozhao.mp3#t=9.83,13.49",
    "death": true
   }
  ]
 },
 {
  "id": "wu_x_xugong",
  "name": "许贡",
  "f": "wu",
  "pack": "说书武将",
  "skills": [
   {
    "name": "表召",
    "desc": "结束阶段，你可以将一张牌扣置于武将牌上，称为“表”。当有一张与“表”点数相同的牌进入弃牌堆时，你移去“表”并失去1点体力。准备阶段，若你的武将牌上有“表”，则你移去“表”并选择一名角色，该角色回复1点体力并摸三张牌。"
   },
   {
    "name": "业仇",
    "desc": "你死亡时，可以选择一名已损失体力值大于1的角色。每个回合结束后，该角色失去1点体力直到其回合开始。"
   }
  ],
  "lines": [
   {
    "skill": "表召",
    "text": "此人有祸患之相，望丞相深知。",
    "audio": "audio/gv/wu_x_xugong.mp3#t=0.35,4.64"
   },
   {
    "skill": "表召",
    "text": "孙策宜加贵宠，须召还京邑。",
    "audio": "audio/gv/wu_x_xugong.mp3#t=4.94,9.76"
   },
   {
    "skill": "业仇",
    "text": "会有人替我报仇的。",
    "audio": "audio/gv/wu_x_xugong.mp3#t=10.06,12.67"
   },
   {
    "skill": "业仇",
    "text": "我的门客是不会放过你的。",
    "audio": "audio/gv/wu_x_xugong.mp3#t=12.97,16.77"
   },
   {
    "skill": "阵亡",
    "text": "终究……还是被其所害……",
    "audio": "audio/gv/wu_x_xugong.mp3#t=17.07,21.54",
    "death": true
   }
  ]
 },
 {
  "id": "shu_x_zhangyi2",
  "name": "张翼",
  "f": "shu",
  "pack": "说书武将",
  "skills": [
   {
    "name": "执义",
    "desc": "锁定技，若你于一个回合内使用或打出过基本牌，则本回合的结束阶段，你选择一项：1.视为你使用任意一张你本回合使用或打出过的基本牌2.摸一张牌"
   }
  ],
  "lines": [
   {
    "skill": "执义",
    "text": "岂可擅退而无国家之功？",
    "audio": "audio/gv/shu_x_zhangyi2.mp3#t=0.35,3.43"
   },
   {
    "skill": "执义",
    "text": "同死不惜，只为破敌！",
    "audio": "audio/gv/shu_x_zhangyi2.mp3#t=3.73,6.50"
   },
   {
    "skill": "阵亡",
    "text": "唯愿百姓，不受此乱所害啊……",
    "audio": "audio/gv/shu_x_zhangyi2.mp3#t=6.80,12.78",
    "death": true
   }
  ]
 },
 {
  "id": "qun_x_yangbiao",
  "name": "杨彪",
  "f": "qun",
  "pack": "说书武将",
  "skills": [
   {
    "name": "昭汉",
    "desc": "锁定技，你于游戏的前四个准备阶段增加一点体力上限并回复1点体力；之后的三个准备阶段扣减一点体力上限。"
   },
   {
    "name": "让节",
    "desc": "当你受到1点伤害后，你可以选择一项并摸一张牌：1.移动场上的一张牌；2.从牌堆或弃牌堆中获得一张你指定类型的牌。"
   },
   {
    "name": "义争",
    "desc": "出牌阶段限一次，你可选择一名体力不大于你的角色拼点：若你赢，跳过其下个摸牌阶段；若你没赢，你扣减一点体力上限。"
   }
  ],
  "lines": [
   {
    "skill": "昭汉",
    "text": "天道昭昭，再兴如光，吾亦可期。",
    "audio": "audio/gv/qun_x_yangbiao.mp3#t=0.35,6.78"
   },
   {
    "skill": "昭汉",
    "text": "汉祚将终，我又岂能无憾？",
    "audio": "audio/gv/qun_x_yangbiao.mp3#t=7.08,12.28"
   },
   {
    "skill": "让节",
    "text": "公既执掌权柄，又何必令君臣遭乱？",
    "audio": "audio/gv/qun_x_yangbiao.mp3#t=12.58,18.36"
   },
   {
    "skill": "让节",
    "text": "公虽权倾朝野，亦当遵圣上之意。",
    "audio": "audio/gv/qun_x_yangbiao.mp3#t=18.66,24.15"
   },
   {
    "skill": "义争",
    "text": "一人皆天子，一人至公卿，此可行也。",
    "audio": "audio/gv/qun_x_yangbiao.mp3#t=24.45,30.48"
   },
   {
    "skill": "义争",
    "text": "诸君即事当上顺天心，奈何如是？",
    "audio": "audio/gv/qun_x_yangbiao.mp3#t=30.78,36.44"
   },
   {
    "skill": "阵亡",
    "text": "未能效死，又害……只因宗族之重……",
    "audio": "audio/gv/qun_x_yangbiao.mp3#t=36.74,42.39",
    "death": true
   }
  ]
 },
 {
  "id": "qun_x_chendeng",
  "name": "陈登",
  "f": "qun",
  "pack": "说书武将",
  "skills": [
   {
    "name": "周旋",
    "desc": "出牌阶段限一次，你可以弃一张牌，然后选择一名其他角色并选择一种非基本牌的类型或一种基本牌的牌名，然后若你指定的角色之后使用或打出的第一张牌与你的选择相同时，你观看牌堆顶的三张牌，并分配给任意角色。"
   },
   {
    "name": "丰积",
    "desc": "锁定技，回合开始时，若你的手牌数不小于你上个回合结束后的数量，你摸两张牌且你本回合手牌上限等于你的体力上限。"
   }
  ],
  "lines": [
   {
    "skill": "周旋",
    "text": "循土田之宜，尽凿溉之力。",
    "audio": "audio/gv/qun_x_chendeng.mp3#t=0.35,4.81"
   },
   {
    "skill": "周旋",
    "text": "养其耆孤，视民如伤，以丰定徐州。",
    "audio": "audio/gv/qun_x_chendeng.mp3#t=5.11,10.04"
   },
   {
    "skill": "丰积",
    "text": "孰为虎，孰为鹰，于吾都如棋子。",
    "audio": "audio/gv/qun_x_chendeng.mp3#t=10.34,15.93"
   },
   {
    "skill": "丰积",
    "text": "群雄逐鹿之际，唯有洞明时势，方有所成。",
    "audio": "audio/gv/qun_x_chendeng.mp3#t=16.23,20.73"
   },
   {
    "skill": "阵亡",
    "text": "诸卿何患无令君乎……",
    "audio": "audio/gv/qun_x_chendeng.mp3#t=21.03,24.19",
    "death": true
   }
  ]
 },
 {
  "id": "qun_x_dongcheng",
  "name": "董承",
  "f": "qun",
  "pack": "说书武将",
  "skills": [
   {
    "name": "承诏",
    "desc": "一名角色的结束阶段，若你于此回合获得过两张或更多张手牌，则你可以与一名角色拼点：若你赢，则视为你对其使用一张无视防具的普通【杀】。"
   }
  ],
  "lines": [
   {
    "skill": "承诏",
    "text": "定当为皇上诛杀此贼！",
    "audio": "audio/gv/qun_x_dongcheng.mp3#t=0.35,3.51"
   },
   {
    "skill": "承诏",
    "text": "此诏字字诛心，岂能不斩曹贼！",
    "audio": "audio/gv/qun_x_dongcheng.mp3#t=3.81,7.99"
   },
   {
    "skill": "阵亡",
    "text": "九泉之下，我等着你曹贼到来……",
    "audio": "audio/gv/qun_x_dongcheng.mp3#t=8.29,13.28",
    "death": true
   }
  ]
 },
 {
  "id": "shu_x_yangyi",
  "name": "杨仪",
  "f": "shu",
  "pack": "说书武将",
  "skills": [
   {
    "name": "度断",
    "desc": "每回合限一次，当你成为【杀】的目标后，你可以重铸一张牌。然后你令此【杀】的使用者执行一项：摸两张牌然后此【杀】无效；弃一张牌然后此【杀】不可被响应。"
   },
   {
    "name": "共损",
    "desc": "出牌阶段开始时，你可以弃置两张牌并选择一名其他角色，然后你指定一个基本牌或普通锦囊牌的牌名，直至你的下个回合开始前或你死亡时，你与其均无法使用、打出或弃置该牌名的手牌。"
   }
  ],
  "lines": [
   {
    "skill": "度断",
    "text": "北伐之事，丞相一听我定夺。",
    "audio": "audio/gv/shu_x_yangyi.mp3#t=0.35,4.27"
   },
   {
    "skill": "度断",
    "text": "筹定规划，片刻即定。",
    "audio": "audio/gv/shu_x_yangyi.mp3#t=4.57,7.76"
   },
   {
    "skill": "共损",
    "text": "我岂能与魏延这种莽夫共事？",
    "audio": "audio/gv/shu_x_yangyi.mp3#t=8.06,11.66"
   },
   {
    "skill": "共损",
    "text": "早知如此，投靠魏国又如何？",
    "audio": "audio/gv/shu_x_yangyi.mp3#t=11.96,15.77"
   },
   {
    "skill": "阵亡",
    "text": "我功勋卓著，只为昏君奸臣所害……",
    "audio": "audio/gv/shu_x_yangyi.mp3#t=16.07,23.39",
    "death": true
   }
  ]
 },
 {
  "id": "shu_x_dengzhi",
  "name": "邓芝",
  "f": "shu",
  "pack": "说书武将",
  "skills": [
   {
    "name": "急盟",
    "desc": "出牌阶段开始时，你可以获得一名其他角色的一张牌，然后交给该角色x张牌（x为你当前体力值）。"
   },
   {
    "name": "率言",
    "desc": "弃牌阶段开始时，若你手牌数大于1，则你可以展示所有手牌，然后你令一名其他角色交给你一张牌。"
   }
  ],
  "lines": [
   {
    "skill": "急盟",
    "text": "今日之言，皆是为保两国无虞。",
    "audio": "audio/gv/shu_x_dengzhi.mp3#t=0.35,4.09"
   },
   {
    "skill": "急盟",
    "text": "天下之事已如水火，还望重修盟好。",
    "audio": "audio/gv/shu_x_dengzhi.mp3#t=4.39,8.96"
   },
   {
    "skill": "率言",
    "text": "定魏之日，想来便是两国征战之时。",
    "audio": "audio/gv/shu_x_dengzhi.mp3#t=9.26,13.28"
   },
   {
    "skill": "率言",
    "text": "在下所言，至诚至率。",
    "audio": "audio/gv/shu_x_dengzhi.mp3#t=13.58,16.53"
   },
   {
    "skill": "阵亡",
    "text": "使命既成，虽死无妨……",
    "audio": "audio/gv/shu_x_dengzhi.mp3#t=16.83,20.57",
    "death": true
   }
  ]
 },
 {
  "id": "qun_x_dingyuan",
  "name": "丁原",
  "f": "qun",
  "pack": "说书武将",
  "skills": [
   {
    "name": "备诛",
    "desc": "出牌阶段限一次，你可以指定一名其他角色观看其手牌。若其中没有【杀】，你弃置其一张牌，然后你可令其在牌堆中获得一张【杀】；若其中有【杀】，则其对你依次使用这些【杀】，你每因此受到1点伤害后，便摸一张牌。"
   }
  ],
  "lines": [
   {
    "skill": "备诛",
    "text": "检阅士卒，备讨不臣。",
    "audio": "audio/gv/qun_x_dingyuan.mp3#t=0.35,3.88"
   },
   {
    "skill": "备诛",
    "text": "点选将校，讨乱汉之贼。",
    "audio": "audio/gv/qun_x_dingyuan.mp3#t=4.18,7.44"
   },
   {
    "skill": "阵亡",
    "text": "奉先，何故心变啊……",
    "audio": "audio/gv/qun_x_dingyuan.mp3#t=7.74,11.29",
    "death": true
   }
  ]
 },
 {
  "id": "wei_x_simashi",
  "name": "司马师",
  "f": "wei",
  "pack": "说书武将",
  "skills": [
   {
    "name": "败移",
    "desc": "限定技，出牌阶段若你已受伤，你可以指定两名其他角色，令二者交换座次。"
   },
   {
    "name": "景略",
    "desc": "出牌阶段限一次，若场上没有“死士”牌，则你可以观看一名角色的手牌，标记其中的一张牌作为“死士”。当“死士”牌被该角色使用时，则你令之无效；当“死士”牌非因使用而进入弃牌堆时，或其回合结束后“死士”牌在其区域内，你展示并获得之。"
   },
   {
    "name": "擅立",
    "desc": "觉醒技，准备阶段，若你对至少两名角色发动过“景略”且“败移”已发动，你扣除1点体力上限并选择1名角色，令其获得由你选择的一个主公技（三选一），并令其获得新的专属交互表情。"
   }
  ],
  "lines": [
   {
    "skill": "败移",
    "text": "不听公休之言，以至于行此策。",
    "audio": "audio/gv/wei_x_simashi.mp3#t=0.35,3.54"
   },
   {
    "skill": "败移",
    "text": "诸将无过，且按吾之略再度破敌。",
    "audio": "audio/gv/wei_x_simashi.mp3#t=3.84,7.13"
   },
   {
    "skill": "景略",
    "text": "安待良机，自有舍生报吾之势。",
    "audio": "audio/gv/wei_x_simashi.mp3#t=7.43,10.90"
   },
   {
    "skill": "景略",
    "text": "察举贤才，保诸事不逾。",
    "audio": "audio/gv/wei_x_simashi.mp3#t=11.20,14.36"
   },
   {
    "skill": "擅立",
    "text": "荡除逆乌，重整河山，便在今日！",
    "audio": "audio/gv/wei_x_simashi.mp3#t=14.66,18.92"
   },
   {
    "skill": "擅立",
    "text": "效伊尹霍光，以还天下清明。",
    "audio": "audio/gv/wei_x_simashi.mp3#t=19.22,23.37"
   },
   {
    "skill": "阵亡",
    "text": "吾家夙愿得偿与否，尽看子上……",
    "audio": "audio/gv/wei_x_simashi.mp3#t=23.67,29.97",
    "death": true
   }
  ]
 },
 {
  "id": "qun_x_gongsunkang",
  "name": "公孙康",
  "f": "qun",
  "pack": "说书武将",
  "skills": [
   {
    "name": "据辽",
    "desc": "锁定技，其他角色计算与你的距离始终+x（x为场上势力数-1）。"
   },
   {
    "name": "讨灭",
    "desc": "当你受到伤害后或你造成伤害后，你可以令伤害来源或受伤角色获得“讨灭”标记（如场上已有标记则转移给该角色），你和拥有\"讨灭\"标记的角色互相视为在对方的攻击范围内；当你对有标记的角色造成伤害时，选择一项：1.此伤害+1；2.你获得其区域内的一张牌并可将之交给另一名角色；背水：弃置其“讨灭”标记，且此次伤害不再令其获得“讨灭”标记。"
   }
  ],
  "lines": [
   {
    "skill": "讨灭",
    "text": "犯我辽东疆界，必遭后报！",
    "audio": "audio/gv/qun_x_gongsunkang.mp3#t=0.35,4.09"
   },
   {
    "skill": "讨灭",
    "text": "恒患之乱，再无可生之机。",
    "audio": "audio/gv/qun_x_gongsunkang.mp3#t=4.39,7.96"
   },
   {
    "skill": "阵亡",
    "text": "枭雄已逝，何有所憾……",
    "audio": "audio/gv/qun_x_gongsunkang.mp3#t=8.26,13.31",
    "death": true
   }
  ]
 },
 {
  "id": "qun_x_xunchen",
  "name": "荀谌",
  "f": "qun",
  "pack": "说书武将",
  "skills": [
   {
    "name": "危迫",
    "desc": "每回合限一次，出牌阶段，你可以指定一名角色并指定一张【兵临城下※】或智囊的牌名，然后令其获得一个“危迫”标记。拥有“危迫”标记的角色在其出牌阶段，其可以移去一个“危迫”，并弃置一张【杀】，然后从游戏外或牌堆中随机获得一张你指定的牌名的牌。回合开始时，你移去场上所有“危迫”。"
   },
   {
    "name": "陈势",
    "desc": "当其他角色使用【兵临城下※】指定目标后，其可以交给你一张牌，然后将牌堆顶三张牌中不为【杀】的牌置入弃牌堆；当其他角色成为【兵临城下※】的目标后 ，可以交给你一张牌，然后将牌堆顶三张牌中的【杀】置入弃牌堆。"
   },
   {
    "name": "谋识",
    "desc": "锁定技，当你受到伤害时，若造成伤害的牌与上次对你造成伤害的牌花色相同，防止之。"
   }
  ],
  "lines": [
   {
    "skill": "危迫",
    "text": "想必将军心中已有所计较。",
    "audio": "audio/gv/qun_x_xunchen.mp3#t=0.35,3.80"
   },
   {
    "skill": "危迫",
    "text": "臣言尽于此，采纳与否，还凭将军。",
    "audio": "audio/gv/qun_x_xunchen.mp3#t=4.10,8.23"
   },
   {
    "skill": "陈势",
    "text": "将军以为此二者所为，形势实不容乐观。",
    "audio": "audio/gv/qun_x_xunchen.mp3#t=8.53,13.41"
   },
   {
    "skill": "陈势",
    "text": "此二人若合力攻之，则将军危矣。",
    "audio": "audio/gv/qun_x_xunchen.mp3#t=13.71,17.63"
   },
   {
    "skill": "谋识",
    "text": "谋于无形，胜于不争。",
    "audio": "audio/gv/qun_x_xunchen.mp3#t=17.93,21.72"
   },
   {
    "skill": "谋识",
    "text": "欲思其成，必履其败也。",
    "audio": "audio/gv/qun_x_xunchen.mp3#t=22.02,24.99"
   },
   {
    "skill": "阵亡",
    "text": "袁公不济，吾自当以死弃之……",
    "audio": "audio/gv/qun_x_xunchen.mp3#t=25.29,30.41",
    "death": true
   }
  ]
 },
 {
  "id": "qun_x_nanhualaoxian",
  "name": "南华老仙",
  "f": "qun",
  "pack": "说书武将",
  "skills": [
   {
    "name": "御风",
    "desc": "出牌阶段限一次，你可以进行一次御风飞行。若失败你摸X张牌；若成功，则你可选择至多X名其他角色，其下一个准备阶段进行一次判定：若结果为黑色，其跳过接下来的出牌和弃牌阶段；若结果为红色，其跳过接下来的摸牌阶段(若选择角色数不足X则多余的分数改为摸牌）（X为御风飞行得分）"
   },
   {
    "name": "天书",
    "desc": "出牌阶段开始时，若【太平要术】不在游戏内、在牌堆或弃牌堆中，你可以弃置一张牌，并选择1名角色，其将获得【“太平要术※”】并使用之。"
   }
  ],
  "lines": [
   {
    "skill": "御风",
    "text": "广开兮天门，纷吾乘兮玄云。",
    "audio": "audio/gv/qun_x_nanhualaoxian.mp3#t=0.35,6.04"
   },
   {
    "skill": "御风",
    "text": "高飞兮安翔，乘清气兮御阴阳。",
    "audio": "audio/gv/qun_x_nanhualaoxian.mp3#t=6.34,13.82"
   },
   {
    "skill": "天书",
    "text": "其嗜欲深者，其天机浅。",
    "audio": "audio/gv/qun_x_nanhualaoxian.mp3#t=14.12,19.58"
   },
   {
    "skill": "天书",
    "text": "杀生者不死，生生者不生。",
    "audio": "audio/gv/qun_x_nanhualaoxian.mp3#t=19.88,24.81"
   },
   {
    "skill": "阵亡",
    "text": "天机求而近，执而远……",
    "audio": "audio/gv/qun_x_nanhualaoxian.mp3#t=25.11,29.58",
    "death": true
   }
  ]
 },
 {
  "id": "qun_x_duyu",
  "name": "杜预",
  "f": "qun",
  "pack": "说书武将",
  "skills": [
   {
    "name": "武库",
    "desc": "锁定技，当一名角色使用装备时，你获得一个“武库”标记。(“武库”数量至多为3)"
   },
   {
    "name": "三陈",
    "desc": "觉醒技，结束阶段，若你已有3个“武库”，你增加一点体力上限，回复一点体力，然后获得技能“灭吴※”。"
   }
  ],
  "lines": [
   {
    "skill": "武库",
    "text": "胸藏万书，结世运机。",
    "audio": "audio/gv/qun_x_duyu.mp3#t=0.35,4.22"
   },
   {
    "skill": "武库",
    "text": "胸藏万卷，充盈如库。",
    "audio": "audio/gv/qun_x_duyu.mp3#t=4.52,8.12"
   },
   {
    "skill": "三陈",
    "text": "贼计已穷，阵兵无地，可一鼓而下也。",
    "audio": "audio/gv/qun_x_duyu.mp3#t=8.42,13.43"
   },
   {
    "skill": "三陈",
    "text": "凡吾此举，十有九利，唯陛下察之。",
    "audio": "audio/gv/qun_x_duyu.mp3#t=13.73,17.96"
   },
   {
    "skill": "阵亡",
    "text": "洛水圆石，遂道南向，吾将以俭自完耳……",
    "audio": "audio/gv/qun_x_duyu.mp3#t=18.26,23.69",
    "death": true
   }
  ]
 },
 {
  "id": "wu_x_wujing",
  "name": "吴景",
  "f": "wu",
  "pack": "说书武将",
  "skills": [
   {
    "name": "合击",
    "desc": "若一名角色使用【决斗】或红色【杀】，仅指定了唯一一名其他角色为目标，在此牌结算结束后，你可对同目标使用一张无次数和距离限制的【杀】或【决斗】手牌。若此次你使用的牌为非转化牌，在使用此牌时，你随机获得一张红色牌。"
   }
  ],
  "lines": [
   {
    "skill": "合击",
    "text": "你我合势而击之，区区贼寇，岂会费力？",
    "audio": "audio/gv/wu_x_wujing.mp3#t=0.35,4.61"
   },
   {
    "skill": "合击",
    "text": "伯符，今日之战，务必全力攻之！",
    "audio": "audio/gv/wu_x_wujing.mp3#t=4.91,8.38"
   },
   {
    "skill": "阵亡",
    "text": "贼寇未除，奈何吾身先丧……",
    "audio": "audio/gv/wu_x_wujing.mp3#t=8.68,14.22",
    "death": true
   }
  ]
 },
 {
  "id": "qun_x_yanghu",
  "name": "羊祜",
  "f": "qun",
  "pack": "说书武将",
  "skills": [
   {
    "name": "明伐",
    "desc": "结束阶段，你可以展示一张牌。若如此做，则下回合的出牌阶段开始时，你可以以此牌与一名其他角色进行拼点：若你赢，你获得其一张牌，并随机从牌堆获得一张点数比你亮出的拼点牌牌面点数小1点的牌；若你没赢，本回合你使用牌不能选择其他角色为目标；当你拼点的牌亮出后，你令此牌的点数+2。"
   },
   {
    "name": "戎备",
    "desc": "限定技，出牌阶段，你可选择一名有空置的装备区的角色，令其每个空置的装备区均随机获得并使用一张装备。"
   }
  ],
  "lines": [
   {
    "skill": "明伐",
    "text": "我军素以德信著称，断不行诡诈之策。",
    "audio": "audio/gv/qun_x_yanghu.mp3#t=0.35,4.50"
   },
   {
    "skill": "明伐",
    "text": "吾等不妨克日而战，以行君子之争。",
    "audio": "audio/gv/qun_x_yanghu.mp3#t=4.80,8.25"
   },
   {
    "skill": "戎备",
    "text": "吾等无休之时，速至军资以充戎备。",
    "audio": "audio/gv/qun_x_yanghu.mp3#t=8.55,12.37"
   },
   {
    "skill": "戎备",
    "text": "军饷兵械，多多益善，无需十日之久。",
    "audio": "audio/gv/qun_x_yanghu.mp3#t=12.67,16.09"
   },
   {
    "skill": "阵亡",
    "text": "吾身虽陨，名可垂于竹帛……",
    "audio": "audio/gv/qun_x_yanghu.mp3#t=16.39,20.91",
    "death": true
   }
  ]
 },
 {
  "id": "wei_x_huaxin",
  "name": "华歆",
  "f": "wei",
  "pack": "说书武将",
  "skills": [
   {
    "name": "渊清",
    "desc": "锁定技，出牌阶段结束时，你随机将弃牌堆中你本回合使用过的牌类型的各一张牌置于“仁”中。"
   },
   {
    "name": "疏陈",
    "desc": "锁定技，当有角色进入濒死状态时，若“仁”中至少有四张牌，则你获得所有“仁”牌，令其回复1点体力。"
   }
  ],
  "lines": [
   {
    "skill": "渊清",
    "text": "怀瑾瑜，握兰桂，而心若止水。",
    "audio": "audio/gv/wei_x_huaxin.mp3#t=0.35,5.73"
   },
   {
    "skill": "渊清",
    "text": "嘉言懿行，如渊之清，如玉之洁。",
    "audio": "audio/gv/wei_x_huaxin.mp3#t=6.03,11.73"
   },
   {
    "skill": "疏陈",
    "text": "陛下应先留心于治道，以征伐为后事也。",
    "audio": "audio/gv/wei_x_huaxin.mp3#t=12.03,17.67"
   },
   {
    "skill": "疏陈",
    "text": "陛下若修文德，察民疾苦，则天下幸甚。",
    "audio": "audio/gv/wei_x_huaxin.mp3#t=17.97,24.66"
   },
   {
    "skill": "阵亡",
    "text": "位极人臣，身损何疑……",
    "audio": "audio/gv/wei_x_huaxin.mp3#t=24.96,29.71",
    "death": true
   }
  ]
 },
 {
  "id": "shu_x_xujing",
  "name": "许靖",
  "f": "shu",
  "pack": "说书武将",
  "skills": [
   {
    "name": "博名",
    "desc": "出牌阶段限两次，你可以将一张牌交给一名其他角色。若你于本阶段给出不少于两张“博名”牌，结束阶段，你摸一张牌。"
   },
   {
    "name": "恶荐",
    "desc": "锁定技，其他角色因“博名※”获得牌时，若除此牌以外的牌有与此牌同类型的牌，其选择：1.受到1点伤害 2.展示所有手牌，然后弃掉所有同类型的牌。每名角色限一次。"
   }
  ],
  "lines": [
   {
    "skill": "博名",
    "text": "先在服众，无后行即可。",
    "audio": "audio/gv/shu_x_xujing.mp3#t=0.35,3.35"
   },
   {
    "skill": "博名",
    "text": "诸位速速上传，请随后便知。",
    "audio": "audio/gv/shu_x_xujing.mp3#t=3.65,6.76"
   },
   {
    "skill": "恶荐",
    "text": "为政者当激浊扬清，显拔优秀，以顺民心。",
    "audio": "audio/gv/shu_x_xujing.mp3#t=7.06,12.89"
   },
   {
    "skill": "恶荐",
    "text": "此所谓寡助之治，天下叛之矣。",
    "audio": "audio/gv/shu_x_xujing.mp3#t=13.19,17.45"
   },
   {
    "skill": "阵亡",
    "text": "吾必秉德无怠，以成帝业……",
    "audio": "audio/gv/shu_x_xujing.mp3#t=17.75,22.81",
    "death": true
   }
  ]
 },
 {
  "id": "shu_x_xiangchong",
  "name": "向宠",
  "f": "shu",
  "pack": "说书武将",
  "skills": [
   {
    "name": "固营",
    "desc": "锁定技，每回合限1次，当你于回合外因使用、打出或弃置而一次性失去仅一张牌后，当前角色须选择：随机交给你一张牌；你获得此牌（若为装备则使用之）。准备阶段，你须弃置X张牌（X为此前该技能发动过的次数），并重置该技能发动次数。"
   },
   {
    "name": "睦阵",
    "desc": "出牌阶段各限一次，你可以选择一项执行对应效果：1.交给一名有装备的其他角色两张牌，然后获得其装备区内一张牌；2.将一张装备牌置入其他角色装备区，然后获得其一张手牌。"
   }
  ],
  "lines": [
   {
    "skill": "固营",
    "text": "我军之营，犹如磐石之固。",
    "audio": "audio/gv/shu_x_xiangchong.mp3#t=0.35,3.25"
   },
   {
    "skill": "固营",
    "text": "深壁固垒，敌军莫敢来侵。",
    "audio": "audio/gv/shu_x_xiangchong.mp3#t=3.55,6.76"
   },
   {
    "skill": "睦阵",
    "text": "行阵和睦，方可优劣得所。",
    "audio": "audio/gv/shu_x_xiangchong.mp3#t=7.06,10.30"
   },
   {
    "skill": "睦阵",
    "text": "时时达悟，才可上和下睦。",
    "audio": "audio/gv/shu_x_xiangchong.mp3#t=10.60,14.08"
   },
   {
    "skill": "阵亡",
    "text": "蛮夷怀异，战乱难平……",
    "audio": "audio/gv/shu_x_xiangchong.mp3#t=14.38,18.09",
    "death": true
   }
  ]
 },
 {
  "id": "qun_x_liuzhang",
  "name": "刘璋",
  "f": "qun",
  "pack": "说书武将",
  "skills": [
   {
    "name": "据土",
    "desc": "锁定技。准备阶段，你获得所有你武将牌上的“生”，然后摸X+1张牌，然后将X张牌置于你的武将牌上，称之为“生”（X为你“邀虎”选择势力的角色数量）。"
   },
   {
    "name": "邀虎",
    "desc": "每轮限一次，你的回合开始时，你须选择场上一个势力。被你选择势力的其他角色出牌阶段开始时，其获得你的一张“生”，然后其须选择一项：1. 对你指定的一名其攻击范围内的其他角色使用一张【杀】（此【杀】不计入使用次数）；2. 直到本阶段结束时，其使用伤害类牌指定你为目标时，须交给你两张牌，否则取消之。"
   },
   {
    "name": "怀璧",
    "desc": "主公技，锁定技，你的手牌上限+X（X为你“邀虎”选择势力的角色数量）。"
   }
  ],
  "lines": [
   {
    "skill": "据土",
    "text": "百姓安乐足矣，穷兵黩武，实不可取啊。",
    "audio": "audio/gv/qun_x_liuzhang.mp3#t=0.35,6.62"
   },
   {
    "skill": "据土",
    "text": "内乱初定，更应休养生息。",
    "audio": "audio/gv/qun_x_liuzhang.mp3#t=6.92,10.42"
   },
   {
    "skill": "邀虎",
    "text": "益州疲敝，还望贤兄相助。",
    "audio": "audio/gv/qun_x_liuzhang.mp3#t=10.72,14.53"
   },
   {
    "skill": "邀虎",
    "text": "内有米贼，外惧强曹，璋吾宗兄万万不可呀。",
    "audio": "audio/gv/qun_x_liuzhang.mp3#t=14.83,21.60"
   },
   {
    "skill": "怀璧",
    "text": "哎，匹夫无罪，怀璧其罪呀。",
    "audio": "audio/gv/qun_x_liuzhang.mp3#t=21.90,28.14"
   },
   {
    "skill": "怀璧",
    "text": "粮草尽皆在此，宗兄可自取之。",
    "audio": "audio/gv/qun_x_liuzhang.mp3#t=28.44,32.60"
   },
   {
    "skill": "阵亡",
    "text": "引狼入室，悔之莫及呀……",
    "audio": "audio/gv/qun_x_liuzhang.mp3#t=32.90,38.09",
    "death": true
   }
  ]
 },
 {
  "id": "wu_x_zhangwen",
  "name": "张温",
  "f": "wu",
  "pack": "说书武将",
  "skills": [
   {
    "name": "戈帛",
    "desc": "锁定技，一名角色回复体力后，你从牌堆顶将一张牌置于“仁”中"
   },
   {
    "name": "颂蜀",
    "desc": "一名体力值大于你的其他角色的摸牌阶段开始时，若“仁”区有牌，你可以令其放弃摸牌，然后获得X张”仁“（X为你的体力值,且最大为5）。若如此做，本回合其使用牌时不能指定其他角色为目标。"
   }
  ],
  "lines": [
   {
    "skill": "戈帛",
    "text": "握手言和，永罢刀兵。",
    "audio": "audio/gv/wu_x_zhangwen.mp3#t=0.35,4.03"
   },
   {
    "skill": "戈帛",
    "text": "重归于好，摒弃前仇。",
    "audio": "audio/gv/wu_x_zhangwen.mp3#t=4.33,8.72"
   },
   {
    "skill": "颂蜀",
    "text": "称美蜀政，取其一二之心。",
    "audio": "audio/gv/wu_x_zhangwen.mp3#t=9.02,13.75"
   },
   {
    "skill": "颂蜀",
    "text": "蜀地君明民乐，实乃太平之治。",
    "audio": "audio/gv/wu_x_zhangwen.mp3#t=14.05,19.33"
   },
   {
    "skill": "阵亡",
    "text": "此罪何浅，诚可悲矣……",
    "audio": "audio/gv/wu_x_zhangwen.mp3#t=19.63,24.96",
    "death": true
   }
  ]
 },
 {
  "id": "shu_x_qiaozhou",
  "name": "谯周",
  "f": "shu",
  "pack": "说书武将",
  "skills": [
   {
    "name": "知命",
    "desc": "准备阶段与弃牌阶段结束时，你摸一张牌，然后你可以将一张牌置于牌堆顶。"
   },
   {
    "name": "星卜",
    "desc": "结束阶段，你可以亮出牌堆顶的三张牌，然后你可以根据其中红色牌的数量，令一名你指定的其他角色获得以下效果之一： 3张红色牌：五星连珠，其下个回合摸牌阶段额外摸2张牌、出牌阶段可以额外使用一张【杀】； 2张红色牌：白虹贯日，其下个回合出牌阶段可使用【杀】的次数-1，并跳过弃牌阶段； 不多于1张红色牌：荧惑守心，其下个回合准备阶段弃置一张手牌。"
   }
  ],
  "lines": [
   {
    "skill": "知命",
    "text": "天定人命，今可一窥。",
    "audio": "audio/gv/shu_x_qiaozhou.mp3#t=0.35,5.10"
   },
   {
    "skill": "知命",
    "text": "知命而行，尽诸人事。",
    "audio": "audio/gv/shu_x_qiaozhou.mp3#t=5.40,10.05"
   },
   {
    "skill": "星卜",
    "text": "天现祥瑞，此乃大吉之兆。",
    "audio": "audio/gv/shu_x_qiaozhou.mp3#t=10.35,14.56"
   },
   {
    "skill": "星卜",
    "text": "天象险异，北伐万不可期。",
    "audio": "audio/gv/shu_x_qiaozhou.mp3#t=14.86,19.25"
   },
   {
    "skill": "阵亡",
    "text": "老夫死不足惜，但求蜀地百姓无虞……",
    "audio": "audio/gv/shu_x_qiaozhou.mp3#t=19.55,25.11",
    "death": true
   }
  ]
 },
 {
  "id": "qun_x_gaolan",
  "name": "高览",
  "f": "qun",
  "pack": "说书武将",
  "skills": [
   {
    "name": "峻攻",
    "desc": "出牌阶段，你可以选择一项：1. 弃置X+1张牌；2. 流失X+1点体力（X为你本回合已发动“峻攻”的次数）。若如此做，你视为对一名其他角色使用一张不受次数和距离限制的普通 【杀】。若此【杀】造成伤害，则此技能失效，直到回合结束。"
   },
   {
    "name": "等力",
    "desc": "当你使用【杀】指定其他角色为目标时或当你成为其他角色使用的【杀】的目标时，若你与其体力值相等，则你可以摸一张牌。"
   }
  ],
  "lines": [
   {
    "skill": "峻攻",
    "text": "曹军营守，不能野战，此乃攻敌之机！",
    "audio": "audio/gv/qun_x_gaolan.mp3#t=0.35,4.58"
   },
   {
    "skill": "峻攻",
    "text": "若此营攻之不下，览何颜面见袁公？",
    "audio": "audio/gv/qun_x_gaolan.mp3#t=4.88,9.37"
   },
   {
    "skill": "等力",
    "text": "纵尔勇冠天下，吾亦不退半分！",
    "audio": "audio/gv/qun_x_gaolan.mp3#t=9.67,13.38"
   },
   {
    "skill": "等力",
    "text": "虚名何足夸口，百无一用……",
    "audio": "audio/gv/qun_x_gaolan.mp3#t=13.68,17.26"
   },
   {
    "skill": "阵亡",
    "text": "满腹忠肝，难抵一句谗言，哎……",
    "audio": "audio/gv/qun_x_gaolan.mp3#t=17.56,22.58",
    "death": true
   }
  ]
 },
 {
  "id": "wei_x_maojie",
  "name": "毛玠",
  "f": "wei",
  "pack": "说书武将",
  "skills": [
   {
    "name": "秉清",
    "desc": "你于出牌阶段内使用牌结算结束后，若此牌与你此阶段使用并结算完毕的所有牌的花色均不相同，则记录此牌花色，然后根据记录的花色数，你可以执行对应效果： 两种：令一名角色摸两张牌； 三种：弃置一名角色区域内的一张牌； 四种：对一名其他角色造成1点伤害。"
   }
  ],
  "lines": [
   {
    "skill": "秉清",
    "text": "常怀清廉，以示自立。",
    "audio": "audio/gv/wei_x_maojie.mp3#t=0.35,3.67"
   },
   {
    "skill": "秉清",
    "text": "深受贵宠，不忘初心。",
    "audio": "audio/gv/wei_x_maojie.mp3#t=3.97,7.05"
   },
   {
    "skill": "阵亡",
    "text": "废立大事，公不可不慎……",
    "audio": "audio/gv/wei_x_maojie.mp3#t=7.35,11.35",
    "death": true
   }
  ]
 },
 {
  "id": "wei_x_wangshuang",
  "name": "王双",
  "f": "wei",
  "pack": "说书武将",
  "skills": [
   {
    "name": "异勇",
    "desc": "当你受到其他角色使用【杀】造成的伤害后，若你装备了武器，则你可以获得此【杀】，然后当做无距离限制且不计入次数的普通【杀】对其使用，若其没有装备武器，则此【杀】造成的伤害+1。"
   },
   {
    "name": "擅械",
    "desc": "出牌阶段限一次，你可以从牌堆中获得一张武器牌（若牌堆没有武器牌，则从场上随机获得一张武器区中的牌）。你使用的【杀】其他角色需要使用点数大于你攻击范围两倍的【闪】来抵消。"
   }
  ],
  "lines": [
   {
    "skill": "异勇",
    "text": "这么着急回营，哼，那我就送你一程。",
    "audio": "audio/gv/wei_x_wangshuang.mp3#t=0.35,4.11"
   },
   {
    "skill": "异勇",
    "text": "你的兵器本大爷还给你哈哈哈哈哈哈哈哈。",
    "audio": "audio/gv/wei_x_wangshuang.mp3#t=4.41,9.53"
   },
   {
    "skill": "擅械",
    "text": "快快取我兵器，与我上阵杀敌。",
    "audio": "audio/gv/wei_x_wangshuang.mp3#t=9.83,13.20"
   },
   {
    "skill": "擅械",
    "text": "哈哈还是自己的兵器用着趁手。",
    "audio": "audio/gv/wei_x_wangshuang.mp3#t=13.50,17.24"
   },
   {
    "skill": "阵亡",
    "text": "哼……速回主营……",
    "audio": "audio/gv/wei_x_wangshuang.mp3#t=17.54,20.23",
    "death": true
   }
  ]
 },
 {
  "id": "qun_x_huangfusong",
  "name": "皇甫嵩",
  "f": "qun",
  "pack": "说书武将",
  "skills": [
   {
    "name": "讨乱",
    "desc": "可以打断终止结果为黑桃的判定，并对判定者出杀或你获得判定牌"
   },
   {
    "name": "势击",
    "desc": "造成属性伤害时，若自己手牌不为全场最多，可以查看并弃置目标手牌中所有的红色牌，然后令自己摸牌。"
   },
   {
    "name": "整军",
    "desc": "执行整肃，并令队友也获得奖励。"
   }
  ],
  "lines": [
   {
    "skill": "讨乱",
    "text": "敌军依草结营，正犯兵家大忌！",
    "audio": "audio/gv/qun_x_huangfusong.mp3#t=0.35,4.11"
   },
   {
    "skill": "讨乱",
    "text": "兵法所云火攻之计，正合此时之势。",
    "audio": "audio/gv/qun_x_huangfusong.mp3#t=4.41,8.96"
   },
   {
    "skill": "势击",
    "text": "乱民结营，非威不服。",
    "audio": "audio/gv/qun_x_huangfusong.mp3#t=9.26,12.23"
   },
   {
    "skill": "势击",
    "text": "欲定黄巾，必赖兵革之力。",
    "audio": "audio/gv/qun_x_huangfusong.mp3#t=12.53,15.64"
   },
   {
    "skill": "整军",
    "text": "众将平日随心，战则务尽死力。",
    "audio": "audio/gv/qun_x_huangfusong.mp3#t=15.94,19.99"
   },
   {
    "skill": "整军",
    "text": "汝等不惜余力，皆有平贼之功。",
    "audio": "audio/gv/qun_x_huangfusong.mp3#t=20.29,24.00"
   },
   {
    "skill": "阵亡",
    "text": "力有所能，臣必为也……",
    "audio": "audio/gv/qun_x_huangfusong.mp3#t=24.30,28.01",
    "death": true
   }
  ]
 },
 {
  "id": "qun_x_zhujun",
  "name": "朱儁",
  "f": "qun",
  "pack": "说书武将",
  "skills": [
   {
    "name": "佯解",
    "desc": "出牌阶段限一次，你可以与一名角色拼点，若你没赢，你可以令另一名其他角色视为对与你拼点的角色使用一张无距离限制的火【杀】。"
   },
   {
    "name": "拒降",
    "desc": "限定技，其他角色脱离濒死时，你可以对其造成1点伤害。"
   },
   {
    "name": "厚俸",
    "desc": "每轮限一次，你攻击范围内一名角色出牌阶段开始时，你可以令其进行一次“整肃”，若如此做，其弃牌阶段结束后，若其“整肃”未失败，你与其获得“整肃”奖励。"
   }
  ],
  "lines": [
   {
    "skill": "佯解",
    "text": "全军撤围，待其出城迎战，再攻，敌自散矣。",
    "audio": "audio/gv/qun_x_zhujun.mp3#t=0.35,5.97"
   },
   {
    "skill": "佯解",
    "text": "佯解敌围，而后城外击之，此为破敌之道。",
    "audio": "audio/gv/qun_x_zhujun.mp3#t=6.27,11.57"
   },
   {
    "skill": "拒降",
    "text": "今非秦项之际，如若受之，徒增逆意。",
    "audio": "audio/gv/qun_x_zhujun.mp3#t=11.87,16.78"
   },
   {
    "skill": "拒降",
    "text": "兵有形同而势异者，此次乞降断不可受。",
    "audio": "audio/gv/qun_x_zhujun.mp3#t=17.08,22.32"
   },
   {
    "skill": "厚俸",
    "text": "交汝统领，勿负我望。",
    "audio": "audio/gv/qun_x_zhujun.mp3#t=22.62,25.60"
   },
   {
    "skill": "厚俸",
    "text": "有功自当行赏，来人，呈上！",
    "audio": "audio/gv/qun_x_zhujun.mp3#t=25.90,29.11"
   },
   {
    "skill": "阵亡",
    "text": "郭汜小竖，岂杀我也……",
    "audio": "audio/gv/qun_x_zhujun.mp3#t=29.41,36.28",
    "death": true
   }
  ]
 },
 {
  "id": "qun_x_wangjun",
  "name": "王濬",
  "f": "qun",
  "pack": "说书武将",
  "skills": [
   {
    "name": "筑舰",
    "desc": "出牌阶段限一次，你可选择至少两名装备区有牌的角色，令其各摸一张牌。"
   },
   {
    "name": "断索",
    "desc": "出牌阶段限一次，你可选择任意名处于“连环状态”的角色，解除其连环状态，然后对其各造成1点火焰伤害。"
   },
   {
    "name": "筑舰",
    "desc": ""
   }
  ],
  "lines": [
   {
    "skill": "筑舰",
    "text": "修楼船，筑楼舰，乘风破浪。",
    "audio": "audio/gv/qun_x_wangjun.mp3#t=0.35,4.92"
   },
   {
    "skill": "筑舰",
    "text": "连舫披金甲，王气自可收。",
    "audio": "audio/gv/qun_x_wangjun.mp3#t=5.22,9.40"
   },
   {
    "skill": "断索",
    "text": "吾心如炬，可熔寒江铁索。",
    "audio": "audio/gv/qun_x_wangjun.mp3#t=9.70,13.57"
   },
   {
    "skill": "断索",
    "text": "熔金断锁，克敌建功。",
    "audio": "audio/gv/qun_x_wangjun.mp3#t=13.87,17.11"
   },
   {
    "skill": "阵亡",
    "text": "稳鼎金瓯碎，临江铁索寒……",
    "audio": "audio/gv/qun_x_wangjun.mp3#t=17.41,23.28",
    "death": true
   }
  ]
 },
 {
  "id": "wei_x_caosong",
  "name": "曹嵩",
  "f": "wei",
  "pack": "说书武将",
  "skills": [
   {
    "name": "亿金",
    "desc": "锁定技,游戏开始时，你获得6个“金”标记(每个标记效果不同）。回合开始时，若你没有“金”标记，则你死亡。出牌阶段开始时，你须选择一个“金”标记交给一名没有“金”标记的其他角色并令其获得对应的效果，其下个回合结束后移除此标记。"
   },
   {
    "name": "惯纵",
    "desc": "出牌阶段限一次,你可以选择一名其他角色，并视为对另一名你选择的其他角色造成过1点无属性伤害。"
   },
   {
    "name": "亿金",
    "desc": ""
   },
   {
    "name": "惯纵",
    "desc": ""
   }
  ],
  "lines": [
   {
    "skill": "亿金",
    "text": "吾家之巨万，无非祠两贯三钱。",
    "audio": "audio/gv/wei_x_caosong.mp3#t=0.35,5.08"
   },
   {
    "skill": "亿金",
    "text": "小儿持金过闹市，哼，杀人何须我多劳？",
    "audio": "audio/gv/wei_x_caosong.mp3#t=5.38,11.96"
   },
   {
    "skill": "惯纵",
    "text": "汝为叔父，怎可与小辈计较？",
    "audio": "audio/gv/wei_x_caosong.mp3#t=12.26,16.15"
   },
   {
    "skill": "惯纵",
    "text": "阿瞒生龙活虎，汝切勿胡言。",
    "audio": "audio/gv/wei_x_caosong.mp3#t=16.45,20.35"
   },
   {
    "skill": "阵亡",
    "text": "长恨人心不如水，等闲平地起波澜……",
    "audio": "audio/gv/wei_x_caosong.mp3#t=20.65,29.74",
    "death": true
   }
  ]
 },
 {
  "id": "wei_x_huban",
  "name": "胡班",
  "f": "wei",
  "pack": "说书武将",
  "skills": [
   {
    "name": "义烈",
    "desc": "锁定技。游戏开始时，你选择一名其他角色。其受到伤害时，若你没有“烈”标记，你获得等同此伤害数值数量的“烈”标记，然后防止此伤害；其对其他角色造成伤害后，你回复1点体力。结束阶段，若你有“烈”标记，你摸一张牌并流失X点体力，然后移除所有“烈“标记（X为你拥有的“烈”标记数量）。"
   }
  ],
  "lines": [
   {
    "skill": "义烈",
    "text": "身不若生，宁比泰山之重。",
    "audio": "audio/gv/wei_x_huban.mp3#t=0.35,4.50"
   },
   {
    "skill": "义烈",
    "text": "禽兽尚且知义，而况于人乎？",
    "audio": "audio/gv/wei_x_huban.mp3#t=4.80,8.64"
   },
   {
    "skill": "阵亡",
    "text": "身虽危而志不可改，位虽卑而节不可夺……",
    "audio": "audio/gv/wei_x_huban.mp3#t=8.94,16.73",
    "death": true
   }
  ]
 },
 {
  "id": "wei_x_caomao",
  "name": "曹髦",
  "f": "wei",
  "pack": "说书武将",
  "skills": [
   {
    "name": "潜龙",
    "desc": "持恒技。游戏开始时，你获得20点道心值。如下情况时，你对应获得一定数量的“道心”值：1.你受到1点伤害后——10点；2.你造成1点伤害后——15点；3.你获得牌时——5点。你根据道心值视为拥有如下技能：25点-清正；50点-酒诗；75点-放逐；99点-决进。你的道心值上限为99。清正：持恒技。出牌阶段开始时，你可以弃置手牌中一种花色的所有牌，观看一名其他角色的手牌并弃置其中一种花色的所有牌，若弃置该角色的牌少于弃置你的牌，你对其造成1点伤害。酒诗：持恒技。当你需要使用【酒】时，若你的武将牌正面向上，你可以翻面，视为使用一张【酒】。当你受到伤害后，若你的武将牌背面向上，且你未因此次伤害发动过“酒诗”，你可以翻面。当你翻面时，你随机获得牌堆中的一张锦囊牌。放逐：持恒技。出牌阶段限一次，你可以选择一项令一名其他角色执行（不能选与上次选择相同目标）：1.直到其下个回合结束时，其不能使用锦囊牌外的手牌；2.直到其下个回合结束时，其技能失效。决进：持恒技。限定技。出牌阶段，你可令所有角色依次调整体力值为1并获得x点护甲（x为其因调整减少的体力值，你因此法获得的护甲值额外+2点），令场上获得“向死存魏”光环效果;将牌堆、弃牌堆、场上、所有角色手牌中的【酒】、【桃】、【闪】移出游戏。"
   },
   {
    "name": "卫统",
    "desc": "持恒技。主公技。游戏开始时，若场上有其他魏势力角色且你拥有“潜龙”，则你因“潜龙”于游戏开始时获得的道心值修改为60点。"
   }
  ],
  "lines": [
   {
    "skill": "潜龙",
    "text": "朕为天子，其人威权日去。",
    "audio": "audio/gv/wei_x_caomao.mp3#t=0.35,4.33"
   },
   {
    "skill": "潜龙",
    "text": "朕心意决矣，正使死又何惧？",
    "audio": "audio/gv/wei_x_caomao.mp3#t=4.63,8.55"
   },
   {
    "skill": "卫统",
    "text": "手无实权，难为一统，朦胧成睡，睡去还惊。",
    "audio": "audio/gv/wei_x_caomao.mp3#t=8.85,16.53"
   },
   {
    "skill": "阵亡",
    "text": "宗庙之生死，臣以为太祖子孙，大魏君王……",
    "audio": "audio/gv/wei_x_caomao.mp3#t=16.83,25.15",
    "death": true
   }
  ]
 },
 {
  "id": "wei_x_wenqin",
  "name": "文钦",
  "f": "wei",
  "pack": "说书武将",
  "skills": [
   {
    "name": "孛明",
    "desc": "游戏开始时，你可选择至多两名角色，令其依次获得牌堆中一张攻击范围为X的武器牌（X为其初始手牌的花色数）。"
   },
   {
    "name": "仇铓",
    "desc": "每回合限一次，你使用【杀】指定唯一目标后或成为【杀】的唯一目标后，你可以选择一项：1.令此【杀】伤害+1；2.若此【杀】被【闪】抵消，则你可以获得你与其距离为1以内的一名其他角色区域内的一张牌。背水：弃置你与其装备区的武器牌（你或其装备区有武器牌方可使用）。"
   }
  ],
  "lines": [
   {
    "skill": "孛明",
    "text": "彗星起于吴楚，吾等应举刀兵！",
    "audio": "audio/gv/wei_x_wenqin.mp3#t=0.35,5.00"
   },
   {
    "skill": "孛明",
    "text": "尽点淮南兵马，以讨司马逆臣！",
    "audio": "audio/gv/wei_x_wenqin.mp3#t=5.30,9.24"
   },
   {
    "skill": "仇铓",
    "text": "司马氏之罪，倾弱水亦难清！",
    "audio": "audio/gv/wei_x_wenqin.mp3#t=9.54,13.80"
   },
   {
    "skill": "仇铓",
    "text": "汝司马氏势首尾颜，亲衡者如此。",
    "audio": "audio/gv/wei_x_wenqin.mp3#t=14.10,19.41"
   },
   {
    "skill": "阵亡",
    "text": "此军兵败之日，必报此仇于九泉……",
    "audio": "audio/gv/wei_x_wenqin.mp3#t=19.71,27.05",
    "death": true
   }
  ]
 },
 {
  "id": "qun_x_jiachong",
  "name": "贾充",
  "f": "qun",
  "pack": "说书武将",
  "skills": [
   {
    "name": "悖逆",
    "desc": "出牌阶段限一次，你可以选择一名体力值不小于你的其他角色，令你或其摸两张牌，然后未摸牌的角色选择一项：1. 视为对对方使用一张无距离限制，不计入次数且无次数限制的【杀】；2.获得摸牌的角色场上的一张牌。"
   },
   {
    "name": "定法",
    "desc": "弃牌阶段结束时，若本回合你失去的牌数大于等于4，你可以选择一项：1、回复1点体力；2、弃置一名角色至多两张牌。"
   }
  ],
  "lines": [
   {
    "skill": "悖逆",
    "text": "今日吾吾用情，明朝自得兴盛贾家。",
    "audio": "audio/gv/qun_x_jiachong.mp3#t=0.35,6.34"
   },
   {
    "skill": "悖逆",
    "text": "吾佐凤朝，日暖絮，又何惮落月残灰？",
    "audio": "audio/gv/qun_x_jiachong.mp3#t=6.64,11.14"
   },
   {
    "skill": "定法",
    "text": "峻礼教之防，准五服以制罪。",
    "audio": "audio/gv/qun_x_jiachong.mp3#t=11.44,15.03"
   },
   {
    "skill": "定法",
    "text": "礼律并重，彰善辟恶，宽简必过。",
    "audio": "audio/gv/qun_x_jiachong.mp3#t=15.33,19.94"
   },
   {
    "skill": "阵亡",
    "text": "此生纵是终命，此刻知其不惑恶事……",
    "audio": "audio/gv/qun_x_jiachong.mp3#t=20.24,27.25",
    "death": true
   }
  ]
 },
 {
  "id": "wei_x_wangjing",
  "name": "王经",
  "f": "wei",
  "pack": "说书武将",
  "skills": [
   {
    "name": "阻进",
    "desc": "每回合每种牌名限一次。若你未受伤或体力值不为最低，你可将一张基本牌当做【杀】使用或打出；若你已受伤，你可将一张基本牌当做【闪】或【无懈可击】使用或打出。"
   },
   {
    "name": "节谏",
    "desc": "准备阶段，你可以选择一名其他角色，交给其任意张手牌，然后其获得一个“节谏”标记。每名角色的回合限一次，当拥有“节谏”标记的角色成为非你使用的非装备牌的唯一目标时，你可以取消之，然后你成为此牌目标，并摸一张牌。其回合结束后，移除其“节谏”标记，然后若其体力值大于等于你交给其牌时的体力值，你摸两张牌。"
   }
  ],
  "lines": [
   {
    "skill": "阻进",
    "text": "蜀军远来疲惫，今当一鼓作气。",
    "audio": "audio/gv/wei_x_wangjing.mp3#t=0.35,5.23"
   },
   {
    "skill": "阻进",
    "text": "错估军情，今唯退守狄道矣。",
    "audio": "audio/gv/wei_x_wangjing.mp3#t=5.53,9.87"
   },
   {
    "skill": "节谏",
    "text": "昔鲁昭公败走齐国，陛下因而更宜深虑。",
    "audio": "audio/gv/wei_x_wangjing.mp3#t=10.17,16.10"
   },
   {
    "skill": "节谏",
    "text": "今权在其门，为日已久，陛下何以为抗？",
    "audio": "audio/gv/wei_x_wangjing.mp3#t=16.40,22.49"
   },
   {
    "skill": "阵亡",
    "text": "有母此言，今死之无悔……",
    "audio": "audio/gv/wei_x_wangjing.mp3#t=22.79,27.75",
    "death": true
   }
  ]
 },
 {
  "id": "qun_x_huangzu",
  "name": "黄祖",
  "f": "qun",
  "pack": "说书武将",
  "skills": [
   {
    "name": "鸱张",
    "desc": "你使用伤害类卡牌无距离限制。当你使用手牌中除【闪电】外的伤害类卡牌指定目标后，你可以弃置任意数量的手牌，令其他角色不能使用或打出与你此法弃置牌颜色相同的牌响应此牌。"
   },
   {
    "name": "断鞅",
    "desc": "每回合限一次，当你的手牌不因使用而进入弃牌堆时，你可以将其中随机一张【杀】置于武将牌上，并于本阶段结束时使用之（无次数限制）。你以此法使用的【杀】造成伤害后，你可以重铸受伤角色区域里的至多两张牌，然后你摸四张牌。"
   }
  ],
  "lines": [
   {
    "skill": "鸱张",
    "text": "竖子安敢口出狂言！",
    "audio": "audio/gv/qun_x_huangzu.mp3#t=0.35,3.64"
   },
   {
    "skill": "鸱张",
    "text": "孙权屡屡犯我，必将其生擒泄愤。",
    "audio": "audio/gv/qun_x_huangzu.mp3#t=3.94,8.98"
   },
   {
    "skill": "断鞅",
    "text": "只许向前，退者立斩！",
    "audio": "audio/gv/qun_x_huangzu.mp3#t=9.28,12.99"
   },
   {
    "skill": "断鞅",
    "text": "大胆竖子，安敢乱我军心！",
    "audio": "audio/gv/qun_x_huangzu.mp3#t=13.29,16.48"
   },
   {
    "skill": "阵亡",
    "text": "人马如蜂，坐断西口，奈何不死……",
    "audio": "audio/gv/qun_x_huangzu.mp3#t=16.78,24.20",
    "death": true
   }
  ]
 },
 {
  "id": "qun_x_mengda",
  "name": "孟达",
  "f": "qun",
  "pack": "说书武将",
  "skills": [
   {
    "name": "积戾",
    "desc": "一名其他角色的回合开始时，若其在你攻击范围内，你可以从0~2中秘密选择一个本轮未选择过的数字。若如此做，本回合的结束阶段，若其本回合使用牌指定你为目标的次数：1.小于此数字，你摸4-X张牌（X为你所选数字）；2.等于此数字，你交给其X张牌；3.大于此数字：你可以视为对其使用一张无距离限制的普通【杀】。"
   },
   {
    "name": "恃术",
    "desc": "锁定技，一名其它角色于其回合内获得你的牌后，你令其选择一项：1.弃置这些牌；2.交给你一张与这些牌类别均不相同的牌。"
   }
  ],
  "lines": [
   {
    "skill": "积戾",
    "text": "势利所加改倾为仇，况非亲亲乎？",
    "audio": "audio/gv/qun_x_mengda.mp3#t=0.35,5.34"
   },
   {
    "skill": "积戾",
    "text": "臣委质以来，千里山积，臣犹自知，况于君乎？",
    "audio": "audio/gv/qun_x_mengda.mp3#t=5.64,11.44"
   },
   {
    "skill": "恃术",
    "text": "达为形势所迫，实乃不得不行也。",
    "audio": "audio/gv/qun_x_mengda.mp3#t=11.74,16.39"
   },
   {
    "skill": "恃术",
    "text": "臣闻奉教于君子，愿君王免之也。",
    "audio": "audio/gv/qun_x_mengda.mp3#t=16.69,21.10"
   },
   {
    "skill": "阵亡",
    "text": "啊，司马公何以如此神速……",
    "audio": "audio/gv/qun_x_mengda.mp3#t=21.40,24.43",
    "death": true
   }
  ]
 },
 {
  "id": "shu_x_guoyouzhi",
  "name": "郭攸之",
  "f": "shu",
  "pack": "说书武将",
  "skills": [
   {
    "name": "裨阙",
    "desc": "出牌阶段限一次，你可观看一名其他角色手牌。然后你可交给其任意张其未拥有的牌名的手牌，并可将手牌数调整至你此次交出的牌名数。"
   },
   {
    "name": "忠纯",
    "desc": "一名角色的结束阶段，你可从弃牌堆中选择一张其本回合弃置的牌，令其获得且其可使用之。"
   }
  ],
  "lines": []
 },
 {
  "id": "qun_x_mateng",
  "name": "马腾",
  "f": "qun",
  "pack": "说书武将",
  "skills": [
   {
    "name": "马术",
    "desc": "（概述）锁定技，你计算与其他角色的距离-1。"
   },
   {
    "name": "雄异",
    "desc": "（概述）限定技，出牌阶段，你可以令任意名角色各摸三张牌，然后若你选择的角色数小于存活角色数的一半，你回复1点体力。"
   }
  ],
  "lines": [
   {
    "skill": "雄异",
    "text": "此时不战，更待何时？",
    "audio": "audio/gv/qun_x_mateng.mp3#t=0.35,2.65"
   },
   {
    "skill": "雄异",
    "text": "弟兄们，我们的机会来了。",
    "audio": "audio/gv/qun_x_mateng.mp3#t=2.95,5.22"
   },
   {
    "skill": "阵亡",
    "text": "儿子，为爹报仇啊……",
    "audio": "audio/gv/qun_x_mateng.mp3#t=5.52,8.94",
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
  },
  {
   "g": "击杀播报 · 神声",
   "name": "一破 卧龙出山",
   "src": "audio/sfx/bb01_g.mp3"
  },
  {
   "g": "击杀播报 · 神声",
   "name": "双连 一战成名",
   "src": "audio/sfx/bb02_g.mp3"
  },
  {
   "g": "击杀播报 · 神声",
   "name": "三连 举世皆惊",
   "src": "audio/sfx/bb03_g.mp3"
  },
  {
   "g": "击杀播报 · 神声",
   "name": "四连 天下无敌",
   "src": "audio/sfx/bb04_g.mp3"
  },
  {
   "g": "击杀播报 · 神声",
   "name": "五连 诛天灭地",
   "src": "audio/sfx/bb05_g.mp3"
  },
  {
   "g": "击杀播报 · 神声",
   "name": "六连 诛天灭地",
   "src": "audio/sfx/bb06_g.mp3"
  },
  {
   "g": "击杀播报 · 神声",
   "name": "七连 诛天灭地",
   "src": "audio/sfx/bb07_g.mp3"
  },
  {
   "g": "击杀播报 · 神声",
   "name": "无双 万军取首",
   "src": "audio/sfx/bb08_g.mp3"
  },
  {
   "g": "击杀播报 · 神声",
   "name": "癫狂屠戮",
   "src": "audio/sfx/bb09_g.mp3"
  },
  {
   "g": "击杀播报 · 神声",
   "name": "疯狂杀戮",
   "src": "audio/sfx/bb10_g.mp3"
  },
  {
   "g": "击杀播报 · 神声",
   "name": "妙手回春",
   "src": "audio/sfx/bb11_g.mp3"
  },
  {
   "g": "击杀播报 · 神声",
   "name": "医术高超",
   "src": "audio/sfx/bb12_g.mp3"
  }
 ]
};
