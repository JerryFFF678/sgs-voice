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
