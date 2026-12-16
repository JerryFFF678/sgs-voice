// 自创武将。放在单独的文件里，重新生成 data.js 时不会被覆盖。
// 原始技能描述（Jeffrey 提供）保留在 orig 字段，页面显示的是润色后的 desc。
(function(){
  var S=window.SGS=window.SGS||{generals:[],cards:[],sfx:[]};
  S.generals.unshift({
    id:"shen_lai",name:"神・赖",f:"shen",pack:"真神",
    skills:[
      {name:"加练",desc:"其他角色的弃牌阶段结束时，你可以用一张手牌替换其本阶段弃置的一张牌。——“诸君歇息，吾独加练。”",
       orig:"在其他玩家的弃牌阶段结束后，你可以用自己的一张手牌替换一张弃牌"},
      {name:"撸铁",desc:"结束阶段，你可以摸两张牌，然后将武将牌翻面，此后可以一直保持背面朝上。你的武将牌每连续两轮背面朝上，你加1点体力上限。——“千斤在肩，筋骨自成。”",
       orig:"摸两张牌后将自己的牌翻面，可以持续保持翻面状态，每持续翻面状态两轮可增加一点体力上限。"},
      {name:"刻滑",desc:"限定技，出牌阶段，你以疾驰之刃引发雪崩：所有角色（包括你）依次选择一项：1.弃置两张牌；2.失去1点体力。——“一刃破雪，万山皆崩。”",
       orig:"限定技，高速的刻画引发了雪崩，每位玩家包括自己必须选择扔2张牌或者扣一点体力。"},
      {name:"成神",desc:"觉醒技，当你的体力值为1时，你可以将体力上限改为1（此后不能再增加）。然后你每轮摸四张牌且无需弃牌，并且每轮有三分钟时间可以向自己的 Agent 问计。——“凡躯已尽，神机自现。”",
       orig:"觉醒技，当体力为1时可发动，体力上限变为1（且不可增加），之后每轮可抽4张并不用弃牌，并且每轮有3分钟时间可以询问自己的Agent"}
    ],
    lines:[
      {skill:"加练",text:"诸君歇息，吾独加练。",audio:"audio/lai/1_jialian_v2.mp3"},
      {skill:"撸铁",text:"千斤在肩，筋骨自成。",audio:"audio/lai/2_lutie_v2.mp3"},
      {skill:"刻滑",text:"一刃破雪，万山皆崩。",audio:"audio/lai/3_kehua_v2.mp3"},
      {skill:"成神",text:"凡躯已尽，神机自现。",audio:"audio/lai/4_chengshen_v2.mp3"},
      {skill:"阵亡",text:"神机已尽……且容我，再练一组。",audio:"audio/lai/5_zhenwang_v2.mp3",death:true}
    ]
  });
  var L=window.SGS_LORE=window.SGS_LORE||{generals:{},equips:{}};
  L.generals["神・赖"]="当世奇人，不见于正史与演义。相传他白日加练不辍，入夜撸铁不止，雪落则踏板刻滑，一刃引得万山雪崩；到了山穷水尽之时，还能唤出随身的 Agent 问计，于是一朝成神。";
})();
