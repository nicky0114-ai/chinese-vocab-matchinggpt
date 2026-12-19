import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js';
import { getDatabase, onValue, ref, runTransaction, set, remove } from 'https://www.gstatic.com/firebasejs/10.12.0/firebase-database.js';
import { firebaseConfig } from './firebase-config.js';

const ROOM_KEY = 'vocab-bright-room-v1';
const LESSONS_KEY = 'vocab-lessons-v1';
const firebaseApp = initializeApp(firebaseConfig);
const database = getDatabase(firebaseApp);
const roomRef = ref(database, 'vocab_rooms/room603/state');
const DEFAULT_GROUPS = 7;

const lessonL3 = {
  id: 'l3',
  title: '六年級國語 L3',
  words: [
    {char:'舍',terms:[['宿舍','供人員居住的房屋。'],['房舍','房屋。'],['寒舍','對人謙稱自己的家。'],['舍弟','對人謙稱自己的弟弟。'],['舍棄','拋棄、放棄。'],['退避三舍','比喻主動讓步，主動迴避或妥協，避免發生衝突。']]},
    {char:'皆',terms:[['皆可','全部都可以。'],['人皆有之','所有人都有這種特質或情感。'],['眾所皆知','大家都知道。'],['比比皆是','屢屢可見，極多。'],['皆大歡喜','大家都高興滿意。']]},
    {char:'緣',terms:[['緣分','人與人之間建立良好關係的偶然機會或命定聯繫。'],['緣由','原由、原因。'],['無緣','沒有機會或緣分。'],['邊緣','事物最外側的部分，或比喻臨界狀態。'],['機緣','好的機會與緣分。'],['緣木求魚','爬上樹去抓魚。比喻方向或方法不對，不可能達到目的。']]},
    {char:'蓬',terms:[['蓬勃','繁榮、旺盛的樣子，如「蓬勃發展」。'],['蓬鬆','形容頭髮或毛髮鬆散柔軟。'],['蓬門','用柴草做成的門，比喻簡陋的房屋。'],['蓬萊','傳說中的海上仙山。'],['蓬頭','頭髮散亂的樣子。'],['朝氣蓬勃','形容精神振作，充滿生機與活力。']]},
    {char:'飧',terms:[['盤飧','盤中的飯菜食物。'],['飧飯','熟飯菜。'],['夕飧','晚飯。'],['野飧','在郊野享用飯菜。'],['聚飧','聚在一起用餐。'],['饔飧不繼','饔，早餐；飧，晚餐。早餐和晚餐都無法按時接續。形容生活極其貧困，三餐不繼。']]},
    {char:'兼',terms:[['兼任','同時擔任多項職務。'],['兼顧','同時照顧或考慮到多個方面。'],['兼具','同時具備。'],['兼職','正職之外兼任的職務。'],['德才兼備','品德與才幹兩者同時具備。']]},
    {char:'樽',terms:[['樽酒','杯中的酒。'],['酒樽','盛酒的器具。'],['金樽','精美的金質酒杯。'],['舉樽','舉起酒杯。'],['移樽就教','端著酒杯親自前往請教。比喻親自去向他人請教。']]},
    {char:'酒',terms:[['酒席','設酒招待賓客的宴席。'],['酒吧','供人飲酒休閒的場所。'],['酒鬼','沉溺於飲酒的人。'],['酒精','乙醇，常用於消毒或工業用途。'],['葡萄酒','用葡萄發酵釀成的酒。'],['燈紅酒綠','形容繁華熱鬧、奢靡享樂的夜生活場面。']]},
    {char:'舊',terms:[['舊識','過去就認識的朋友。'],['舊友','老朋友。'],['舊地','過去曾經去過的地方。'],['懷舊','懷念過去的人事物或歲月。'],['舊地重遊','重新回到過去曾經遊覽或居住過的地方。']]},
    {char:'醅',terms:[['舊醅','陳年或家常未過濾的酒。'],['濁醅','未過濾的渾濁釀酒。'],['新醅','新釀造、尚未過濾的酒。'],['醅酒','未經濾過的粗酒。'],['釀醅','釀造粗酒。'],['覆醬覆醅','覆，蓋。指著作或手稿被用來蓋醬缸或酒缸，比喻著述毫無價值、不受重視而被廢棄。']]},
    {char:'籬',terms:[['籬笆','用竹子、木條或樹枝編成的圍牆。'],['竹籬','用竹子編成的籬笆。'],['藩籬','籬笆，比喻屏障、限制或界限。'],['圍籬','圍繞在周圍的防護籬笆。'],['寄人籬下','寄居在別人的籬笆下。比喻依附他人生活，不能獨立自主。']]},
    {char:'簡',terms:[['簡陋','房屋或設備簡單粗陋。'],['簡潔','說話或文章簡明乾淨，不拖泥帶水。'],['簡單','結構不複雜、容易明白。'],['竹簡','古代寫字用的竹片。'],['簡短','篇幅或時間短暫。'],['言簡意賅','賅，完備。言語簡練而意思完備。']]},
    {char:'陋',terms:[['僻陋','偏僻而落後的地方。'],['醜陋','外表不美觀，或指心靈骯髒。'],['陋習','不良的習俗或壞習慣。'],['孤陋寡聞','形容學識淺薄，見聞不廣。']]},
    {char:'鎮',terms:[['鎮定','情緒穩定不慌張。'],['鄉鎮','地方行政區劃單位。'],['冰鎮','將食物放進冰櫃降溫以保持涼爽。'],['鎮壓','壓制、強行平息。'],['坐鎮','親自駐守、親自指揮。'],['鎮定自若','在危急或緊張的情況下，態度依然沉著冷靜，完全不慌張。']]},
    {char:'濾',terms:[['過濾','使液體或氣體通過濾材以除去雜質。'],['濾紙','用來過濾液體雜質的特殊紙張。'],['濾水器','淨化水質的設備。'],['濾網','攔截雜質的網狀結構。'],['濾過','指通過過濾裝置。']]},
    {char:'潺',terms:[['潺潺','水流的聲響，或形容水流動不息的樣子。'],['潺湲','水流緩慢流動的樣子。'],['潺潺流水','不停流淌的小溪水。']]},
    {char:'笆',terms:[['笆斗','用竹子或柳條編成的盛物器具。'],['圍笆','圍在周圍的防護竹籬。'],['築籬編笆','編織竹籬與防護柵欄。比喻建立防護措施或整理家園。']]},
    {char:'寂',terms:[['寂靜','非常安靜、沒有聲音。'],['寂寞','孤單冷清、沒有依靠的感覺。'],['寂然','安靜無聲的樣子。'],['沉寂','聲音或活動完全平息下來。'],['寂遼','空曠而冷清。'],['萬籟俱寂','萬籟，自然界中的萬物發出的聲音。形容四周環境非常安靜，一點聲音也沒有。']]},
    {char:'陳',terms:[['陳列','擺設、排列出來供人觀看。'],['陳舊','過時、老舊的。'],['陳述','詳細地說明事理或經過。'],['新陳代謝','指生物體內舊物質不斷分解、新物質不斷生成的過程，也比喻事物不斷更新。'],['陳設','房間內擺設的家具與裝飾物。'],['推陳出新','除去舊的，創造出新的。比喻在舊有的基礎上創新、發展。']]}
  ]
};

const lessonL4 = {
  id: 'l4',
  title: '六年級國語 L4',
  words: [
    {char:'衫',terms:[['襯衫','穿在裡面的單衣。'],['汗衫','吸汗的內衣。'],['衣衫','衣服的統稱。'],['長衫','傳統男子穿的長袍。'],['青衫','青色的衣服，舊時多為低階官員或讀書人所穿。'],['衣衫襤褸','藍縷，破爛的衣服。形容衣服極其破舊。']]},
    {char:'肌',terms:[['肌肉','人體與動物體內能收縮產生運動的組織。'],['肌膚','皮膚或體表。'],['心肌','構成心臟壁的肌肉。'],['肌理','皮膚的紋理，或指文章、藝術創作的結構脈絡。'],['胸肌','胸部兩側的肌肉。'],['冰肌玉骨','形容女子肌膚潔白晶瑩，氣質高潔。']]},
    {char:'沸',terms:[['沸騰','液體達到沸點而翻滾發氣，比喻情緒極度高漲或場面熱烈。'],['沸點','液體沸騰時的溫度。'],['沸水','煮開的水。'],['人聲鼎沸','人群發出的聲音熱烈喧鬧，像水開了一樣。'],['熱血沸騰','形容激動得情緒高漲。']]},
    {char:'騰',terms:[['飛騰','飛翔升騰。'],['奔騰','快速奔跑或洶湧奔流。'],['騰空','升入空中，或清空空間。'],['歡騰','熱烈高興的場面。'],['萬馬奔騰','無數匹馬共同奔跑。形容氣勢浩大、雄偉壯觀。']]},
    {char:'兀',terms:[['兀立','高高地直立著。'],['兀自','副詞，依然、還是、自顧自地。'],['突兀','突然、出乎意料，或指高聳出眾。'],['兀兀','勤奮不懈、專心致志的樣子。'],['孤兀','孤單高聳的樣子。'],['突兀森郁','形容山峰高聳凸出，樹木繁茂鬱鬱蔥蔥。']]},
    {char:'唯',terms:[['唯一','獨一無二，沒有其他的。'],['唯有','只有。'],['唯美','追求極致的美感與藝術價值。'],['唯恐','只怕、唯獨擔心。'],['唯唯諾諾','形容連連答應，不敢抗拒，態度順從。'],['唯妙唯肖','形容模仿得非常逼真、生動傳神。']]},
    {char:'勺',terms:[['勺子','舀取食物或液體的工具。'],['飯勺','用來舀飯的勺子。'],['湯勺','用來舀湯的大匙。'],['大勺','烹飪時使用的大型炒鍋或大舀匙。'],['後腦勺','人頭部後方的下半部分。'],['一勺之水','比喻微少的水量，引申為極微小或有限的事物。']]},
    {char:'吶',terms:[['吶喊','大聲呼喊以助威氣或抒發情緒。'],['搖旗吶喊','比喻在旁為他人加油打氣或聲援。'],['吶吶','說話遲鈍不流利的樣子（通「訥」）。'],['吐吶','呼氣吸氣的養生功法。'],['吶聲','大聲呼叫的聲音。']]},
    {char:'握',terms:[['握手','互相拉手以示友好或禮貌。'],['掌握','掌控、理解並能運用。'],['握力','手掌抓握東西的力量。'],['把握','抓住機會，或成功的勝算。'],['緊握','用力抓緊。'],['勝券在握','券，契約憑證。比喻非常有把握取得勝利。']]},
    {char:'抵',terms:[['抵達','到達目的地。'],['抵抗','抗拒、阻止敵人的進攻或疾病的侵襲。'],['抵押','用物品做擔保以借取財物。'],['抵銷','互相抵消、相抵。'],['抵擋','擋住、抵抗。'],['矢口抵賴','矢口，發誓開口；抵賴，否認。一口咬定，死不承認錯誤。']]},
    {char:'置',terms:[['位置','所在的地方或職務。'],['設置','設立、安裝。'],['處置','處理、處罰。'],['佈置','安排、陳列。'],['添置','購買增加。'],['置之不理','放在一旁不予理睬。形容態度冷漠或漠不關心。']]},
    {char:'頒',terms:[['頒發','授予獎狀、獎牌或證書。'],['頒布','公布命令、法律或條例。'],['頒獎','公開頒發獎勵給獲獎者。'],['頒行','頒布施行。'],['頒賜','賞賜、賜予。']]},
    {char:'屬',terms:[['親屬','有血緣或婚姻關係的人。'],['專屬','獨家擁有、特別屬於某一特定對象。'],['金屬','具有光澤、導電導熱良好的物質。'],['下屬','職務較低、受領導的部員。'],['屬意','傾心、中意，或是將意念集中在某人事物上。'],['屬望殷切','殷切，熱烈而切實。對某人寄予極大的厚望與期待。']]},
    {char:'榮',terms:[['榮譽','良好的名譽與光榮。'],['榮幸','光榮而幸運。'],['繁榮','經濟昌盛、熱鬧發展。'],['欣欣向榮','草木生長茂盛，或比喻事業蓬勃發展。'],['榮耀','光彩與榮譽。']]},
    {char:'搞',terms:[['搞定','順利完成、處理好。'],['搞錯','弄錯、理解錯誤。'],['搞鬼','暗中耍手段、作祟。'],['搞笑','幽默風趣、逗人發笑。'],['搞通','弄懂、明白道理。'],['搞鬼搞怪','暗中玩弄花樣、耍小聰明或搗亂。']]},
    {char:'襯',terms:[['襯託','用背景或對立事物來凸顯主體。'],['襯裙','穿在裙子內部的襯衣。'],['墊襯','在下方或內部加上墊物。'],['反襯','修辭手法，用相反的事物來凸顯本體。'],['相映成襯','互相映照、烘托，使雙方的主體更加突出美麗。']]},
    {char:'惹',terms:[['惹事','招惹是非、引起麻煩。'],['惹人喜愛','引起大家的喜愛與歡心。'],['招惹','引誘、觸怒他人。'],['惹禍','招來禍患。'],['惹眼','引人注目、顯眼。'],['惹是生非','招惹是非，引起麻煩或糾紛。']]},
    {char:'摟',terms:[['摟抱','雙臂合抱。'],['摟肩','用手臂搭在他人肩上。'],['摟腰','用手臂抱住腰部。'],['摟錢','聚攏、搜刮錢財。'],['摟袖子','挽起袖子準備動手做某事。'],['摟肩抱背','相互擁抱、搭肩，形容關係極其親密。']]},
    {char:'黝',terms:[['黝黑','微青黑色。'],['黝暗','黑暗。']]}
  ]
};

const lessonL5 = {
  id: 'l5',
  title: '六年級國語 L5',
  words: [
    {char:'載',terms:[['載運','用車船等交通工具運送。'],['承載','承受負載。'],['刊載','在報刊雜誌等出版品上登載。'],['載歌載舞','一邊唱歌，一邊跳舞，形容盡情歡樂。'],['千載難逢','千年也難以碰到一次，形容機會極其難得。'],['滿載而歸','裝得滿滿的歸來。比喻收穫豐碩，成果豐沛。']]},
    {char:'益',terms:[['利益','好處。'],['有益','有幫助、有好處。'],['收益','獲得的利益或收穫。'],['良師益友','能給予良好教導與幫助的師長和朋友。'],['精益求精','比喻已經很好了，還要追求更加完美。']]},
    {char:'副',terms:[['副本','正式文件的抄本或影印本。'],['副手','輔助主要負責人工作的人。'],['副業','主要工作之外兼營的事業。'],['副作用','伴隨主要作用而產生的不良反應。'],['名副其實','名聲或名稱與實際情況完全相符。']]},
    {char:'監',terms:[['監督','監察並督導。'],['監考','在考場監察考生作答。'],['監獄','拘留、關押犯罪者的場所。'],['監理','監督管理。'],['太監','古代宮廷中侍奉皇帝及皇族的宦官。'],['監守自盜','竊取公務或業務上自己所主管保護的財物。']]},
    {char:'噪',terms:[['噪音','吵鬧刺耳的聲音。'],['噪聲','繁雜紛亂的聲響。'],['聒噪','說話聲音雜亂刺耳。'],['鼓噪','大聲喧嚷以助聲勢。'],['名噪一時','名聲在某個時期內極為響亮，廣為人知。']]},
    {char:'避',terms:[['避難','逃避災難或危險。'],['迴避','設法避開、躲避。'],['逃避','不敢面對而躲避。'],['躲避','隱蔽起來以防被發現或遭受危險。'],['避重就輕','避開艱難或主要的問題，只處理輕鬆或次要的部分。']]},
    {char:'迅',terms:[['迅速','非常快速。'],['迅捷','動作敏捷迅速。'],['迅猛','速度快且氣勢猛烈。'],['迅疾','迅速快捷。'],['迅雷不及掩耳','雷聲來得極快，連掩住耳朵都來不及。比喻事發突然迅速，使人防備不及。']]},
    {char:'滅',terms:[['消滅','消除除去，使其不存在。'],['滅火','撲滅火災。'],['熄滅','火焰或燈火停止燃燒。'],['毀滅','徹底破壞消滅。'],['自生自滅','自然產生，自然消滅。比喻不予理會，放任其自行發展或毀滅。']]},
    {char:'援',terms:[['救援','救助處於險境的人。'],['援助','給予支援和幫助。'],['馳援','奔馳前往救助。'],['援引','引用法令、事例或前例。'],['孤立無援','單獨一人或一方，得不到任何支援與幫助。']]},
    {char:'燒',terms:[['燃燒','物體起火發光發熱。'],['發燒','體溫高於正常範圍。'],['燒烤','將食物放在火上炙烤。'],['燒毀','被火焚毀。'],['火燒眉毛','火燒到了眉毛。比喻形勢極其緊迫危急。']]},
    {char:'液',terms:[['液體','有流動性、體積固定但形狀隨容器改變的物質。'],['血液','在人體血管內流動的紅色液體。'],['溶液','溶質分散於溶劑中形成的均勻混合物。'],['體液','人體或動物體內的液體總稱。'],['金漿玉液','原指神仙的飲料，後比喻極為甘美珍貴的漿液或佳釀。']]},
    {char:'蝕',terms:[['侵蝕','逐漸侵害、削弱。'],['腐蝕','受酸鹼等化學物質作用而受損破壞。'],['日蝕','月球運行到太陽與地球之間遮蔽陽光的現象。'],['風蝕','岩石受風沙吹拂吹刮而逐漸磨損的現象。'],['蠶食鯨吞','比喻用各種手段逐漸侵占或大規模吞併。']]},
    {char:'觸',terms:[['接觸','挨上、碰著，或發生交際往來。'],['觸摸','用手撫摸、碰觸。'],['觸動','碰動，或指因受刺激而引發某種思緒情感。'],['觸角','昆蟲等頭部的感覺器官，也比喻探尋的途徑。'],['觸類旁通','理解了某一事物的道理，進而推知其他同類事物的道理。']]},
    {char:'承',terms:[['承擔','負起責任或工作。'],['承認','表示認可、同意事實。'],['承受','接受、經受考驗或重擔。'],['繼承','接受前人的財產、事業或傳統。'],['承先啟後','繼承前人的事業，並為後人開闢未來的道路。']]},
    {char:'陌',terms:[['陌生','生疏、不熟悉。'],['陌生人','不相識的人。'],['陌路','不相識的人，或比喻關係疏遠。'],['阡陌','田間交錯的小路。'],['視同陌路','看作路上不相識的人。比喻關係冷淡，不再親近往來。']]},
    {char:'攝',terms:[['攝影','使用相機記錄影像。'],['攝取','吸收、吸納（如：攝取營養）。'],['攝政','代理君主掌管國政。'],['拍攝','用攝影機或相機拍下畫面。'],['勾魂攝魄','形容事物極具魅力與吸引力，令人心神迷醉。']]},
    {char:'檔',terms:[['檔案','分類保存備查的文件圖表等資料。'],['檔期','戲劇、電影或展覽上映展出的期間。'],['搭檔','合作的夥伴，或指一同工作。'],['空檔','事情銜接間的空閒時間。'],['最佳拍檔','形容配合得最默契、合作成效最好的夥伴。']]},
    {char:'撈',terms:[['打撈','從水底或液體中撈取東西。'],['撈取','撈出取回，或指藉機謀取利益。'],['捕撈','捕抓打撈水產。'],['撈油水','利用職務之便獲取不正當的好處。'],['撈什子','指惹人討厭或繁瑣無用的事物。'],['大海撈針','在大海中撈取一根針。比喻極難找到或極難實現的事情。']]},
    {char:'註',terms:[['附註','在文章或表冊末尾附加的說明文字。'],['註冊','登記立案，取得資格。'],['備註','供參考說明的文字或欄位。'],['註解','解釋字句含義的文字。'],['命中註定','指命運由天意預先注定。也比喻事物的發展與結果是必然的。']]}
  ]
};

const lessonL6 = {
  id: 'l6',
  title: '六年級國語 L6',
  words: [
    {char:'艇',terms:[['快艇','速度很快的小型汽艇。'],['潛水艇','能在水下潛航的軍用或科研船艦。'],['遊艇','用於休閒、觀光或水上娛樂的中小型船隻。'],['艦艇','軍用船艦與巡邏艇的統稱。'],['賽艇','體育划船競賽所使用的專用輕型舟艇。'],['中流孤艇','在急流中的孤單小船。比喻處境孤立險惡，面臨嚴峻挑戰。']]},
    {char:'劃',terms:[['劃分','分割區別。'],['籌劃','籌謀規劃。'],['策劃','謀劃策定方案。'],['劃破','用刀或尖銳物在物體表面割開口子。'],['整齊劃一','形容非常有秩序、有條理。'],['劃時代','開創新時代。形容對歷史或某一領域產生極其重大且深遠的影響。']]},
    {char:'荒',terms:[['荒涼','荒蕪冷落、人煙稀少。'],['荒廢','因廢棄或怠惰而未加利用經營。'],['荒謬','極端荒唐且不合情理。'],['荒野','未經開發的荒涼原野。'],['破天荒','形容從來沒有過的事，或第一次出現的事。'],['天荒地老','歷經極長的時間。比喻時間長久或感情堅貞不渝、永恆不變。']]},
    {char:'垠',terms:[['無垠','沒有邊界，極為遼闊廣大。'],['浩瀚無垠','廣大繁多，無邊無際。'],['垠涯','邊際、極限。'],['一望無垠','一眼望去看不見邊際。形容極為廣大遼闊。']]},
    {char:'宇',terms:[['屋宇','房屋建築。'],['氣宇','人的胸襟與風度氣質。'],['器宇不凡','風度氣概與眾不同，非同凡響。'],['宇內','天下、四海之內。'],['氣宇軒昂','形容人神采奕奕，氣度豪邁，儀表非凡。']]},
    {char:'宙',terms:[['宇宙','天地萬物存在的時間與空間總和。'],['世宙','人世間的時間跨度或世代。'],['宙始','宇宙萬物的開端。'],['眼空宇宙','眼睛裡容不下整個宇宙。形容自視甚高，目空一切，自負高傲。']]},
    {char:'朽',terms:[['腐朽','腐爛敗壞，也比喻思想陳舊陳腐。'],['不朽','永不磨滅，流傳久遠。'],['朽木','腐爛的木頭，比喻不可造就之人。'],['殘朽','殘破腐朽的事物。'],['永垂不朽','光輝的事蹟或崇高的精神永遠流傳，永不磨滅。']]},
    {char:'誌',terms:[['雜誌','定期出版發行的刊物。'],['標誌','表明特徵的符號或記號。'],['墓誌','刻在石碑上記述死者生平的文字。'],['日誌','每日記錄工作、活動或生活的手冊。'],['永誌不忘','永遠記在心裡，永不忘懷。']]},
    {char:'系',terms:[['系統','依一定順序、規則組成的整體結構。'],['系列','一連串成套的事物或作品。'],['品系','動植物中具特定遺傳特徵的分類群體。'],['太陽系','以太陽為中心的天體運行系統。']]},
    {char:'訓',terms:[['訓練','有計畫地操練與培養技能。'],['教訓','指點告誡，或指從錯誤中學到的經驗。'],['訓示','上級對下級的教導指示。'],['家訓','長輩留給子孫為人處世的訓誡格言。'],['不足為訓','訓，準則、法則。不能作為效法學習的範例或準則。']]},
    {char:'械',terms:[['機械','能轉換能量以代替人力運作的裝置結構。'],['器械','器具、設備，多指專業用具。'],['械鬥','聚眾持武器爭鬥。'],['軍械','軍事作戰所使用的武器與裝備。'],['束手繳械','繳出武器，雙手束縛。比喻完全放棄反抗，徹底投降。']]},
    {char:'艙',terms:[['船艙','船隻內部的空間隔間。'],['機艙','飛機內部供人員搭乘或放置機具的空間。'],['客艙','交通工具中專門提供乘客乘坐的艙室。'],['貨艙','船隻或飛機中專門堆放貨物的隔間。'],['滿艙而歸','船艙裝得滿滿的歸航。比喻收穫豐富、成果極為豐碩。']]},
    {char:'駕',terms:[['駕駛','操縱把控交通工具的行進。'],['駕馭','驅使車馬，引申為掌控、支配。'],['勞駕','客套話，麻煩他人之辭。'],['駕照','駕駛交通工具的許可證照。'],['駕輕就熟','比喻對事情很熟悉，做起來很輕鬆。'],['並駕齊驅','並排行駛，速度相等。比喻彼此實力相當，不分高下。']]},
    {char:'凌',terms:[['凌空','升上高空，高懸在空中。'],['凌霄','直上雲霄，形容極高。'],['凌厲','氣勢猛烈逼人。'],['欺凌','以強欺弱，仗勢欺壓。'],['壯志凌雲','志向高遠，直上雲霄。形容抱負極其遠大宏偉。']]},
    {char:'隕',terms:[['隕石','從外太空墜落到地球表面的流星體殘餘物。'],['隕落','從高空墜落，也比喻偉人或傑出人才的逝世。'],['隕星','墜落的流星。'],['隕滅','毀滅、消亡。'],['星隕如雨','流星紛紛墜落，有如落雨一般。形容流星雨壯觀的景象。']]},
    {char:'眺',terms:[['遠眺','向遠方看。'],['登高遠眺','爬到高處向遠方眺望。'],['眺望','從高處往遠處看。'],['俯眺','從高處往下看。'],['極目遠眺','用盡目力向遠方眺望。形容視野開闊廣大。']]},
    {char:'奪',terms:[['奪冠','在比賽中奪得冠軍。'],['爭奪','互相爭搶競爭。'],['掠奪','以暴力搶奪財物。'],['剝奪','依法律或權力取消權益資格。'],['光彩奪目','色彩光芒極其耀眼奪目。'],['強詞奪理','形容沒有道理卻強為狡辯，硬說成有理。']]},
    {char:'億',terms:[['億萬','形容數目極其龐大繁多。'],['數以億計','以億為單位來計算，數量極多。'],['億兆','形容極多極廣，泛指天下百姓。'],['億萬富翁','家財極其豐厚、擁有上億財富的人。'],['億萬斯年','斯，語助詞。形容年代悠遠長久，永世長存。']]},
    {char:'征',terms:[['征戰','長途遠征作戰。'],['長征','長距離遠征旅行或軍事行動。'],['征途','遠行的路途，也比喻奮鬥的歷程。'],['出征','軍隊出發前往戰場作戰。'],['南征北討','向南征伐，向北討伐。形容經歷多次戰事，奔波征戰。']]}
  ]
};

const lessonL7 = {
  id: 'l7',
  title: '六年級國語 L7',
  words: [
    {char:'勞',terms:[['勞動','付出體力或腦力以從事工作。'],['勤勞','努力工作，不偷懶鬆懈。'],['辛勞','辛苦勞累。'],['疲勞','因過度消耗體力或精神而感到困倦憊弱。'],['慰勞','以言語或物資慰問辛苦工作或立功的人。'],['任勞任怨','任，承受、擔當。做事能承受勞苦，也能承受別人的埋怨而不退縮。']]},
    {char:'抉',terms:[['抉擇','經過深思熟慮後所作出的挑選與決定。'],['抉挑','挑選、選拔人才。'],['抉摘','摘取挑選，或指揭發指出缺失弊病。'],['抉剔','剔除雜質、排除壞的留存好的。'],['鉤抉','深入探索、挖掘深奧的事理。']]},
    {char:'擇',terms:[['選擇','挑選。'],['抉擇','挑選判定。'],['物競天擇','大自然對生物適者生存的淘汰篩選法則。'],['擇優','挑選最優秀的。'],['擇期','挑選合適的日期。'],['擇善固執','選擇正確、良善的事物，並堅定不移地實踐到底。']]},
    {char:'跆',terms:[['跆拳','踢踏、踐踏，也指以腳踢為主的防衛招式。'],['跆拳道','源自朝鮮半島、強調以腳部踢擊為主的傳統現代體育武術。'],['跆擊','以腿部快速踢擊對手得分的動作。'],['跆踐','踩踏、踐踏地面或物體。']]},
    {char:'抽',terms:[['抽象','不具體、抽取本質特徵而非具體形態的思維概念。'],['抽屜','桌子或櫥櫃中可拉出推入以盛放物件的箱型木盒。'],['抽空','在忙碌中擠出時間。'],['抽查','從全體對象中隨機挑選一部分進行檢驗。'],['抽籤','抽取籤條以公平決定順序或人選。'],['抽絲剝繭','比喻依照線索細密有序地推敲分析，逐步追查出事實真相。']]},
    {char:'叢',terms:[['叢林','樹木茂密聚集的廣大森林。'],['草叢','聚生密茂的野草堆。'],['叢生','草木聚集生長，也比喻缺點、弊病繁多紛呈。'],['叢書','依據一定規範與主題整套編輯出版的多冊書籍。'],['叢聚','聚合聚集在一起。'],['叢林法則','弱肉強食、優勝劣汰的殘酷自然競爭規律。']]},
    {char:'履',terms:[['履行','落實實踐自己答應的諾言、約定或合約義務。'],['履歷','個人學習、工作與經歷的詳細記錄。'],['草履','用稻草編織成的簡便鞋子。'],['履勘','親自到實地勘查考察。'],['如履薄冰','比喻處事極為謹慎小心，戒懼戒恐，唯恐發生差錯。']]},
    {char:'蹣',terms:[['蹣跚','形容步伐搖晃不穩、走路歪斜緩慢的樣子。'],['蹣步','搖搖晃晃、步伐不穩地走路。'],['蹣行','搖擺前行。'],['步蹣','腳步搖晃蹣跚。'],['步履蹣跚','步履，腳步步伐。形容走路歪歪斜斜、搖晃遲緩的樣子。']]},
    {char:'跚',terms:[['蹣跚','走路歪斜不穩、搖晃遲緩。'],['跚跚','行走緩慢悠緩的姿態。'],['跚行','緩步搖擺前進。'],['步跚','步伐晃動不穩。'],['跚步','放慢腳步緩行。']]},
    {char:'灶',terms:[['爐灶','生火煮飯做菜的炊具設施。'],['柴灶','以木柴枯枝作為主要燃料的傳統磚灶。'],['灶神','道教與民間信仰中掌管廚房家事的司命真君神明。'],['掌灶','負責掌廚料理烹調工作。'],['另起爐灶','比喻脫離原來的組織架構，重新開闢全新的局面或另作安排。']]},
    {char:'搔',terms:[['搔癢','抓抓皮膚以消除止癢感。'],['搔首','抓抓頭髮，多形容焦急苦思冥想的模樣。'],['隔靴搔癢','隔著靴子抓癢。比喻說話或辦事未切中關鍵要點，無法解決核心問題。']]},
    {char:'壤',terms:[['土壤','陸地表面具肥力、適合植物生長的疏鬆土層。'],['沃壤','肥沃且利於農作物生長的良田泥土。'],['接壤','兩地或兩國在疆界邊緣互相連接近鄰。'],['霄壤','天與地，常比喻差別極端巨大懸殊。'],['天壤之別','天和地之間的距離。比喻兩者之間的差距極為懸殊巨大。']]},
    {char:'苞',terms:[['花苞','含蕾未放的花朵構造。'],['苞片','生在花序或花梗基部、保護花蕾的葉狀構造。'],['含苞待放','形容花朵含蓄結蕾、即將綻放的優美姿態。也比喻青少年人才潛力無限、蓄勢待發。']]},
    {char:'芽',terms:[['嫩芽','初生初長出來的鮮綠柔軟葉芽。'],['發芽','種子吸收水分養分後開始萌發新芽苗。'],['萌芽','植物初生發芽，比喻新事物或思潮剛剛產生出現。'],['豆芽','黃豆、綠豆等種子萌發出的幼嫩食用菜芽。'],['胚芽','植物種子內部將來發育成根莖葉的核心構造。'],['枯木生芽','枯乾的樹木重新長出新芽。比喻在絕境中迎來轉機、重獲新生與希望。']]},
    {char:'衡',terms:[['衡量','評量、考慮判斷各種利弊關係。'],['平衡','各方力量或重心維持均等穩定、不傾斜倒塌。'],['均衡','分佈平均平衡、沒有偏差偏頗。'],['權衡','秤錘與秤桿，引申為細心權度、評估事情利害關鍵。'],['度量衡','衡量長短、容積、輕重的總稱。'],['權衡輕重','仔細評量各項事情的利弊得失與重要急迫程度。']]},
    {char:'維',terms:[['維護','保護保全，使其免受破壞干擾。'],['維持','保持現狀並使之平穩延續不中斷。'],['維繫','牽繫維持人際情感或組織結構。'],['思維','大腦進行思考分析、推理判斷的心智活動。'],['恭維','刻意說好話討好稱讚他人。'],['進退維谷','谷，比喻困境險阻。向前進或向後退都陷於險境之中。形容進退兩難、處境尷尬困頓。']]},
    {char:'犧',terms:[['犧牲','為了正義宗旨、國家或他人利益而放棄個人私利甚至生命。'],['犧牲品','為了某種目的而被迫蒙受損害、被捨棄的人事物。']]},
    {char:'牲',terms:[['牲畜','人類馴養飼育的牛、羊、豬、馬等家畜總稱。'],['牲口','供耕作、馱運或食用的家畜動物。'],['三牲','祭祀神明祖先時必備的豬肉、雞肉、魚肉等三種祭品。'],['犧牲','祭神用的純色整牲，引申為成全大義而付出私利生命。'],['全牲','祭祀所用未加分割切割的整隻牲畜。'],['犧牲小我','放棄個人的小利益或舒適，以成全團體或國家社會的大局目標。']]}
  ]
};

const lessonL8 = {
  id: 'l8',
  title: '六年級國語 L8',
  words: [
    {char:'怨',terms:[['怨恨','對人或事心懷不滿與憤恨。'],['抱怨','心中不滿而訴說發牢騷。'],['埋怨','因事情不如意而責怪他人或命運。'],['任勞任怨','做事能承受辛勞也能承擔別人的埋怨。'],['以德報怨','不記仇恨，反過來用恩德善待得罪自己的人。']]},
    {char:'艾',terms:[['艾草','一種具香氣、可用於驅蟲或藥用的多年生草本植物。'],['艾絨','艾葉曬乾揉碎製成的絨絮，常用於灸療法或印泥。'],['方興未艾','形容事物正蓬勃發展，勢頭絲毫沒有停歇。'],['艾葉','艾草的葉片。'],['自怨自艾','原指悔改自己的過錯，後多指自我悔恨與埋怨。']]},
    {char:'枕',terms:[['枕頭','睡覺時墊在頭頸下的用品。'],['枕木','鋪設在鐵軌下方用以固定軌距、分散壓力的木塊或水泥塊。'],['枕巾','鋪在枕頭上的保護布巾。'],['涼枕','夏天使用、質地清涼透氣的枕頭。'],['枕戈待旦','枕著兵器等待天明，形容時刻保持戒備、隨時準備戰鬥。'],['高枕無憂','墊高枕頭安心睡覺。形容無憂無慮，平安無事。']]},
    {char:'臂',terms:[['手臂','肩膀到手腕的整個上肢部位。'],['臂膀','手臂與肩膀連接的部位，引申為得力助手。'],['臂力','手臂的肌肉力量。'],['臂章','佩戴在手臂袖子上的徽章或標誌。'],['失之交臂','指錯失機會。']]},
    {char:'膝',terms:[['膝蓋','大腿與小腿相連的關節部位。'],['屈膝','彎曲膝蓋下跪，比喻屈服投降。'],['膝下','膝蓋之下，借指父母身邊或指幼小的子女。'],['膝跳','敲擊膝蓋韌帶引起的反射性踢腿動作。'],['促膝長談','膝蓋靠著膝蓋談話。形容雙方親切深談，相談甚歡。']]},
    {char:'焰',terms:[['火焰','燃燒時發出的光和熱氣。'],['氣焰','傲慢囂張的氣勢。'],['烈焰','熾熱猛烈的大火。'],['焰火','煙火，燃放時發出五彩光芒的火花。'],['氣焰囂張','形容人氣勢傲慢狂妄，極端放肆放縱。']]},
    {char:'熄',terms:[['熄滅','火焰停止燃燒，或燈火滅掉。'],['熄火','引擎停止運轉，或爐火滅掉。'],['熄燈','關掉電燈或吹滅燈火。'],['漸熄','火光或聲響漸漸減弱平息。'],['煙消火熄','比喻紛爭、禍患或風波徹底平息消失。']]},
    {char:'惱',terms:[['煩惱','心中煩亂憂愁。'],['苦惱','因遭遇困難不如意而感到痛苦鬱悶。'],['惱怒','氣惱憤怒。'],['惹惱','招引觸怒他人。'],['惱羞成怒','因羞愧難堪而轉化為極度的憤怒。']]},
    {char:'跌',terms:[['跌倒','身體失衡摔在地上。'],['跌落','從高處掉落，也比喻名次或聲譽急劇下滑。'],['跌價','價格大幅下降。'],['跌跤','失足摔倒，也比喻在生活或事業上遭受挫折。'],['跌破眼鏡','比喻出人意料的結果，讓人大吃一驚。']]},
    {char:'鬚',terms:[['鬍鬚','生長在下巴、嘴唇周圍與臉頰上的毛髮。'],['觸鬚','某些昆蟲或水生動物頭部具感覺功能的細長毛狀物。'],['龍鬚','傳說中龍的鬍鬚，也指一種常見的野菜。'],['鬚毛','動物或植物身上的細長毛狀構造。'],['巾幗鬚眉','巾幗指女性，鬚眉指男性。形容女子具有男子的剛烈氣魄與非凡作為。']]},
    {char:'剝',terms:[['剝奪','依法或以強權取消、奪去原有的權利資格。'],['剝削','憑藉權力或不正當手段掠奪他人的勞動成果。'],['剝落','表層物體乾裂脫落。'],['剝皮','除去果皮、樹皮或外層表皮。'],['抽絲剝繭','比喻依照線索細密有序地推敲分析，逐步追查出事實真相。']]},
    {char:'竄',terms:[['逃竄','驚慌失措地四處奔逃躲避。'],['竄改','暗中改動文字、數據以作弊欺騙。'],['抱頭鼠竄','形容極端狼狽恐懼地逃跑。'],['流竄','到處亂跑、沒有固定方向地逃避躲藏。']]},
    {char:'瞬',terms:[['瞬間','極短暫的一剎那時間。'],['轉瞬','轉動眼珠的短暫片刻，形容時間過得極快。'],['瞬息','眨眼或呼吸一次的片刻時光。'],['瞬變','在極短時間內發生急劇變化。'],['瞬息萬變','在極短的時間內產生千變萬化的變化。形容形勢變化極其迅速。']]},
    {char:'頹',terms:[['頹廢','意志消沉、頹靡不思進取。'],['頹喪','精神委靡、失落沮喪。'],['頹勢','衰落走下坡的勢頭。'],['頹然','衰弱無力、沮喪垂頭的樣子。'],['坍頹','建築物倒塌破敗。'],['頹垣斷壁','倒塌殘破的牆壁。形容建築荒涼殘破的景象。']]},
    {char:'熾',terms:[['熾熱','溫度極高、熱度極強，也形容感情熱烈。'],['熾烈','火勢猛烈旺盛，或指戰事競爭激烈。'],['繁熾','繁多興旺。'],['熾盛','強盛興盛。'],['心如火熾','內心像燃燒著烈火一般。形容情緒急切渴望或極度焦躁。']]},
    {char:'炭',terms:[['木炭','木材經高溫乾餾後製成的固體燃料。'],['炭火','燃燒中的木炭火球。'],['活性炭','具高度微孔吸附功能的特殊碳質材料。'],['生靈塗炭','形容人民處於極端艱苦的困境。'],['雪中送炭','在寒冬下雪時送木炭給人取暖。比喻在他人急難困頓時及時給予幫助。']]},
    {char:'飢',terms:[['畫餅充飢','比喻徒具虛名而無益於實際。'],['飢渴','飢餓與口渴，也比喻求知或某種渴望極為迫切。'],['飢荒','因自然災害導致糧食極度短缺。'],['飢民','遭受飢荒、缺少食物的災民。'],['飢腸轆轆','肚子餓得發出咕嚕咕嚕的響聲。'],['飢不擇食','飢餓時顧不得挑選食物好壞。比喻迫切需要時顧不得選擇挑剔。']]},
    {char:'裊',terms:[['裊裊','煙氣輕柔旋轉上升的樣子，或形容歌聲柔美迴旋。'],['裊娜','形容女子體態或花木枝條輕盈柔美搖曳。'],['裊婷','體態輕柔優美的樣子。'],['炊煙裊裊','傍晚做飯時，煙囪冒出的輕煙緩緩繚繞上升。形容農村安詳寧靜的生活景象。']]},
    {char:'緒',terms:[['情緒','人對客觀事物所產生的心理喜怒哀樂狀態。'],['思緒','思想頭緒與思考脈絡。'],['頭緒','事情的端倪、開端或線索。'],['愁緒','憂愁悲傷的心緒。'],['千頭萬緒','比喻事情紛繁複雜，難以理清開端與端倪。']]}
  ]
};

const lessonL9 = {
  id: 'l9',
  title: '六年級國語 L9',
  words: [
    {char:'懸',terms:[['懸掛','高高掛在空中或牆上。'],['懸念','心中掛念擔憂。'],['懸殊','相差極大，距離很遠。'],['懸崖','高聳陡峭的山崖石壁。'],['懸賞','用重金或其他代價徵求破案線索或尋找人事物。'],['懸崖勒馬','在懸崖邊緣勒住馬繮。比喻到了極其危險的邊緣時，及時省悟回頭。']]},
    {char:'寡',terms:[['寡言','平時說話很少。'],['寡婦','死了丈夫的婦女。'],['多寡','數量的多少。'],['清心寡欲','心情清靜，極少貪求欲念。'],['優柔寡斷','做事猶豫不決，缺乏果斷力。'],['寡不敵眾','人數少的一方敵不過人數多的一方。']]},
    {char:'勃',terms:[['蓬勃','旺盛繁榮的樣子。'],['生機勃勃','充滿生命力與活力的熱鬧景象。'],['勃然大怒','突然大發脾氣，極度憤怒。'],['雄心勃勃','抱負遠大，精神振奮。']]},
    {char:'棍',terms:[['木棍','木質的棍棒。'],['惡棍','欺壓百姓、品行惡劣的流氓無賴。'],['拐棍','供年老或行動不便者支撐走路的拐杖。'],['警棍','警察執勤時隨身配備的防衛器具。'],['一棍打死','比喻不加分析與區別，一概予以否定或嚴厲打擊。']]},
    {char:'糧',terms:[['糧食','人維持生命所食用的米、麥、雜糧等食物總稱。'],['糧草','古代軍隊中士兵的口糧與戰馬飼草。'],['彈盡糧絕','子彈打光，糧食吃盡。形容處境極其艱困絕望。'],['乾糧','便於攜帶保存的乾燥熟食乾點。']]},
    {char:'顛',terms:[['顛倒','上下、前後或是非位置翻轉混淆。'],['顛簸','上下劇烈震盪搖晃。'],['顛沛','流離失所，生活困頓艱難。'],['顛峰','山峰最高處，比喻事物達到的最高極致狀態。'],['神魂顛倒','心神迷亂，不能自主。'],['顛倒是非','顛倒黑白，混淆對錯。把對的說成錯的，錯的說成對的。']]},
    {char:'簸',terms:[['顛簸','上下劇烈震動搖擺。'],['簸弄','擺布、搖動，引申為搬弄是非。'],['簸揚','搖動器具使米穀上下拋動以除糠屑雜物。'],['簸箕','用竹篾或藤條編成用以揚糠或掃除垃圾的器具。']]},
    {char:'獻',terms:[['貢獻','對國家、社會或集體事業所付出的力量與成果。'],['奉獻','恭敬地供奉、無私地付出。'],['獻策','提出謀略與好建議。'],['借花獻佛','拿別人的東西來討好做人情。']]},
    {char:'艘',terms:[['船艘','船隻的統稱。'],['百艘競發','形容許多船隻同時揚帆出發的壯觀場面。'],['彩艘','裝飾華美五彩的遊賞船隻。'],['龍艘','華麗的皇帝座船或龍舟賽艇。']]},
    {char:'鎖',terms:[['門鎖','裝在門上的防護鎖具。'],['枷鎖','古代套在犯人頸部與手上的刑具，比喻束縛。'],['鎖定','緊密跟蹤並固定目標不放。'],['封鎖','切斷通道或聯繫，阻絕外界往來。'],['名韁利鎖','比喻人受名利的羈絆而不得自由。']]},
    {char:'策',terms:[['政策','國家或政黨為達到一定目標所制定的行動方針與規範。'],['策略','為達成特定目的所採取的具體計謀方法。'],['決策','決定重大策略方針的心智過程。'],['計策','計謀與策略方案。'],['束手無策','捆綁雙手般毫無辦法應對。'],['群策群力','聚合眾人的智慧和能力。']]},
    {char:'否',terms:[['否定','表示不認可、不贊同。'],['否認','不承認事實。'],['否決','在會議中表決不予通過。'],['否極泰來','逆境壞運到了極點，好運勢便隨之而來。'],['不置可否','形容不表示任何意見。']]},
    {char:'欠',terms:[['虧欠','在道義、金錢或人情上對不起他人。'],['欠缺','缺少、不足夠。'],['拖欠','拖延延宕、未按期清償。'],['哈欠','疲勞或缺氧時張口深呼吸排氣的生理反應。']]},
    {char:'江',terms:[['江河','大河川的總稱。'],['長江','發源自青藏高原、流入東海的中國第一大河。'],['江山','江河與山岳，引申借指國家的領土政權。'],['江郎才盡','比喻文思衰竭或才華退步大不如前。'],['江河日下','比喻情況日漸敗壞。']]},
    {char:'瀰',terms:[['瀰漫','煙霧、氣味或氛圍充滿擴散在整個空間中。'],['煙霧瀰漫','煙氣濃霧瀰散充斥在四周。'],['瀰天','滿天、廣布於天地之間。']]},
    {char:'倉',terms:[['倉庫','儲存各類貨品、物資的專用庫房建築。'],['倉促','時間急迫匆忙，來不及從容準備。'],['倉皇失措','匆忙慌張，不知如何是好。'],['穀倉','專門存放收割稻穀的儲藏室。'],['暗度陳倉','比喻出其不意、從旁突擊的戰略。後比喻暗中進行的活動。']]},
    {char:'鞏',terms:[['鞏固','堅固牢靠，不易動搖破壞。'],['鞏膜','眼球最外層由緻密結締組織構成的白色保護膜。']]},
    {char:'固',terms:[['固定','穩定不移動，或約定不變更。'],['堅固','結實牢固，不容易損壞破裂。'],['固執','堅持自己的想法不肯變通。'],['固然','雖然如此。'],['凝固','液體冷卻或發生反應變成固體。'],['固若金湯','金，金屬城牆；湯，沸騰的熱水護城河。形容防禦防線無比堅固，難以攻破摧毀。']]},
    {char:'鼎',terms:[['鼎立','三方力量如同三足鼎立般勢均力敵。'],['鼎盛','興盛旺盛到了最高極致。'],['人聲鼎沸','形容人群會聚喧譁。'],['大名鼎鼎','形容人的名氣聲望很大。'],['一言九鼎','一句話的分量如同九隻大鼎一樣沉重。比喻說話極有分量，信用卓著、一諾千金。']]}
  ]
};

const lessonL10 = {
  id: 'l10',
  title: '六年級國語 L10',
  words: [
    {char:'亦',terms:[['亦然','也是這樣、同樣如此。'],['亦即','也就是、即為。'],['亦或','或是、或者。'],['亦師亦友','既是敬重的師長，也是親近的朋友。'],['亦步亦趨','比喻事事模仿跟隨他人，缺乏自己的主見。'],['人云亦云','別人怎麼說，自己也跟著怎麼說。形容沒有獨立思考能力與主見，只會盲目附和。']]},
    {char:'傾',terms:[['傾斜','偏向一側、不垂直平整。'],['傾聽','細心專注地聆聽。'],['傾瀉','液體或光線如瀑布般大量急速流下。'],['傾訴','毫無保留地把內心想法與情感說出來。'],['傾囊相授','把袋子裡所有的東西都倒出來交給別人。比喻將畢生所學毫無保留地傳授給他人。']]},
    {char:'頃',terms:[['頃刻','極短的時間、一眨眼的功夫。'],['公頃','公制面積單位，一公頃等於一萬平方公尺。'],['俄頃','很短的時間、轉眼之間。'],['碧波萬頃','碧綠清澈的水波綿延萬頃。形容湖泊或海洋水勢極為廣大遼闊、清澈動人。']]},
    {char:'猶',terms:[['猶豫','拿不定主意、遲疑不決。'],['猶如','好像、如同。'],['猶疑','懷疑不定、心存猶豫。'],['記憶猶新','過去經歷過的事情，至今在記憶中依然清晰，就像剛發生過一樣。']]},
    {char:'墊',terms:[['墊底','在比賽或排名中位居最後一名。'],['墊付','暫時替別人代為支付款項。'],['鋪墊','寫作時為了引出主要情節或高潮而預先作的伏筆與襯托。'],['墊檔','填補節目或活動之間的空缺時段。']]},
    {char:'舀',terms:[['舀水','用瓢或杓子盛水。'],['舀子','用來汲水或盛湯的長柄器具。'],['舀取','用杓子等器具盛取液體或穀物。'],['舀湯盛飯','用杓子舀湯、用飯匙盛飯。形容細心張羅三餐、體貼照顧家人的溫馨日常畫面。']]},
    {char:'複',terms:[['複選','從多個選項中選出一個以上的答案。'],['複習','再次溫習已經學過的課業內容。'],['重複','同樣的事物或動作再次出現。'],['繁複','繁雜重複、花樣眾多。'],['錯綜複雜','形容頭緒紛亂、線索交錯重疊，情況非常複雜難以理清。']]},
    {char:'蕩',terms:[['坦蕩','胸懷寬廣平坦，光明磊落不藏私心。'],['動蕩','動搖不安、局勢不穩定。'],['掃蕩','徹底清除、消滅殘餘勢力。'],['浩蕩','水勢廣大或隊伍氣勢雄偉盛大。'],['蕩然無存','原有的事物完全毀損、消失殆盡的樣子。'],['浩浩蕩蕩','原形容水勢廣大壯闊，後多用來形容隊伍龐大、氣勢雄偉壯觀。']]},
    {char:'勾',terms:[['勾勒','用簡潔的線條畫出輪廓，或用精練文字概述輪廓。'],['勾（ㄍㄡˋ）當','事情、行徑，今多指見不得人的壞事。'],['勾選','用打勾符號圈選出項目。'],['勾結','為了不良目的而暗中互相串通。'],['一筆勾銷','用筆一劃全部抹掉。比喻把過去的恩怨、帳目或過錯全部取消，不再追究。']]},
    {char:'篇',terms:[['篇章','文章的結構與段落，泛指書文著作。'],['篇幅','文章的長短或報刊版面的大小空間。'],['詩篇','詩歌作品，也用來比喻優美動人的事蹟。'],['千篇一律','一千篇文章都是同一個格式。比喻事物或作品呆板單調、缺乏變化與創意。']]},
    {char:'鉅',terms:[['鉅款','數目非常龐大的金錢款項。'],['鉅著','篇幅宏大且極具價值的著名著作。'],['艱鉅','極為艱難且任務繁重。'],['鉅額','非常龐大的數額。'],['鉅細靡遺','無論大事或小細節都沒有遺漏。形容做事或敘述非常仔細周密。']]},
    {char:'靡',terms:[['風靡','草木隨風傾倒，比喻事物極為流行、轟動一時。'],['奢靡','奢侈華麗、揮霍不知節制。'],['委靡','精神頹喪、消沉不振作。'],['靡（ㄇㄧˊ）費','過度消耗、浪費財物。'],['所向披靡','大軍所到之處，敵人像草木遇風般紛紛倒下。比喻力量強大，無往不勝。']]},
    {char:'嘖',terms:[['嘖嘖','模擬咂嘴發出讚嘆、驚奇的聲音，或形容蟲鳥鳴叫。'],['嘖有煩言','眾人議論紛紛，充滿許多怨言與不滿。'],['嘖嘖稱奇','不停地發出讚嘆的聲音，稱讚事物非常奇妙精彩。']]},
    {char:'述',terms:[['敘述','有條理地將事情的經過說出來或寫出來。'],['描述','用生動的語言或文字刻畫人、事、物的樣貌。'],['詳述','詳細具體地說明經過。'],['闡述','深入詳盡地解釋說明道理。'],['述而不作','只整理闡述前人的學說思想，而不自行創作新說。原指孔子謙稱自己致力於傳承古籍文化。']]},
    {char:'鑼',terms:[['鑼鼓','銅鑼與鼓的合稱，常用於節慶與傳統戲劇伴奏。'],['開鑼','戲曲或慶典活動敲響鑼聲，表示正式開始。'],['緊鑼密鼓','戲劇開場前鑼鼓聲敲得既急促又密集。比喻正式活動展開前緊張而密集的籌備工作。']]},
    {char:'俐',terms:[['乾淨俐落','形容做事迅速爽快、條理分明，絕不拖延。'],['伶俐','聰明機靈、口齒清楚靈活。'],['聰明伶俐','形容人天資聰穎、反應機靈敏捷。'],['伶牙俐齒','形容口才極佳，說話流利敏捷、機智動聽。']]},
    {char:'詫',terms:[['詫異','感到十分驚訝與奇怪。'],['詫嘆','驚訝讚嘆。'],['詫怪','驚訝而覺得奇特古怪。'],['詫為奇觀','感到非常驚訝，認為是難得一見的奇特景觀。']]},
    {char:'莫',terms:[['莫非','副詞，表示揣測或反問，意為「難道不是」。'],['莫逆之交','心意相投的朋友。'],['莫測','無法預測、深奧難以捉摸。'],['莫名','無法用言語形容或說不出緣由。'],['莫（ㄇㄨˋ）春','春季的末尾，即農曆三月，同「暮春」。'],['愛莫能助','指內心雖然同情，想要幫助卻無能為力。']]}
  ]
};

const defaultLesson = lessonL3;

const defaultLessons = {
  [lessonL3.id]: lessonL3,
  [lessonL4.id]: lessonL4,
  [lessonL5.id]: lessonL5,
  [lessonL6.id]: lessonL6,
  [lessonL7.id]: lessonL7,
  [lessonL8.id]: lessonL8,
  [lessonL9.id]: lessonL9,
  [lessonL10.id]: lessonL10
};

const IGNORED_LESSON_IDS = new Set(['l2', 'lesson_1790952296280', 'lesson_1792418522445']);

function getStoredLessons() {
  const result = {};
  try {
    const raw = localStorage.getItem(LESSONS_KEY);
    if (raw) {
      const custom = JSON.parse(raw);
      if (custom && typeof custom === 'object') {
        const items = Array.isArray(custom) ? custom : Object.values(custom);
        items.forEach(item => {
          if (item && item.id && item.title && Array.isArray(item.words) && item.words.length > 0) {
            if (IGNORED_LESSON_IDS.has(item.id)) return;
            if (item.id.startsWith('lesson_') && item.words.length < 5) return;
            result[item.id] = item;
          }
        });
      }
    }
  } catch (e) {}
  result[lessonL3.id] = lessonL3;
  result[lessonL4.id] = lessonL4;
  result[lessonL5.id] = lessonL5;
  result[lessonL6.id] = lessonL6;
  result[lessonL7.id] = lessonL7;
  result[lessonL8.id] = lessonL8;
  result[lessonL9.id] = lessonL9;
  result[lessonL10.id] = lessonL10;
  return result;
}

function saveStoredLessons(lessons) {
  try {
    localStorage.setItem(LESSONS_KEY, JSON.stringify(lessons));
  } catch {}
}

function baseState() {
  return {
    command: 'waiting',
    groupCount: DEFAULT_GROUPS,
    currentLessonId: 'l10',
    wordIndex: 0,
    duration: 60,
    endsAt: null,
    presence: {},
    answers: {},
    lessons: getStoredLessons(),
    selfPracticeConfig: {
      enabled: true,
      startTime: "08:00",
      endTime: "17:00",
      allowedLessons: ["l10", "l9", "l8", "l7", "l6", "l5", "l4", "l3"]
    },
    selfPracticeRecords: {},
    updatedAt: Date.now()
  };
}

let roomState = (() => {
  try {
    const local = JSON.parse(localStorage.getItem(ROOM_KEY)) || baseState();
    return { ...baseState(), ...local };
  } catch {
    return baseState();
  }
})();

function read() { return structuredClone(roomState); }

function notify() {
  localStorage.setItem(ROOM_KEY, JSON.stringify(roomState));
  if (channel) channel.postMessage(roomState);
  window.dispatchEvent(new Event('roomchange'));
}

function write(next) {
  next.updatedAt = Date.now();
  roomState = next;
  notify();
  runTransaction(roomRef, current => {
    const prior = current || baseState();
    const shouldClearAnswers = (next.command === 'waiting' || next.command === 'stopped' || (next.command === 'playing' && Object.keys(next.answers || {}).length === 0)) && Object.keys(next.answers || {}).length === 0;
    const mergedLessons = { ...getStoredLessons(), ...(prior.lessons || {}), ...(next.lessons || {}), [lessonL3.id]: lessonL3, [lessonL4.id]: lessonL4, [lessonL5.id]: lessonL5, [lessonL6.id]: lessonL6, [lessonL7.id]: lessonL7, [lessonL8.id]: lessonL8, [lessonL9.id]: lessonL9, [lessonL10.id]: lessonL10 };
    IGNORED_LESSON_IDS.forEach(id => delete mergedLessons[id]);
    return {
      ...prior,
      ...next,
      lessons: mergedLessons,
      presence: { ...(prior.presence || {}), ...(next.presence || {}) },
      answers: shouldClearAnswers ? {} : { ...(prior.answers || {}), ...(next.answers || {}) }
    };
  }).catch(() => {
    document.querySelectorAll('.cloud-status').forEach(el => el.textContent = '● Firebase 連線失敗，使用本機暫存');
  });
}

const channel = 'BroadcastChannel' in window ? new BroadcastChannel(ROOM_KEY) : null;
channel?.addEventListener('message', () => window.dispatchEvent(new Event('roomchange')));
window.addEventListener('storage', e => { if (e.key === ROOM_KEY || e.key === LESSONS_KEY) window.dispatchEvent(new Event('roomchange')); });

onValue(roomRef, snapshot => {
  const val = snapshot.val() || {};
  const serverLessons = val.lessons || {};
  const localLessons = getStoredLessons();
  const validServer = {};
  const serverItems = Array.isArray(serverLessons) ? serverLessons : Object.values(serverLessons);
  serverItems.forEach(item => {
    if (item && item.id && item.title && Array.isArray(item.words) && item.words.length > 0) {
      if (IGNORED_LESSON_IDS.has(item.id)) return;
      if (item.id.startsWith('lesson_') && item.words.length < 5) return;
      validServer[item.id] = item;
    }
  });
  const allLessons = { ...localLessons, ...validServer, [lessonL3.id]: lessonL3, [lessonL4.id]: lessonL4, [lessonL5.id]: lessonL5, [lessonL6.id]: lessonL6, [lessonL7.id]: lessonL7, [lessonL8.id]: lessonL8, [lessonL9.id]: lessonL9, [lessonL10.id]: lessonL10 };
  IGNORED_LESSON_IDS.forEach(id => delete allLessons[id]);
  saveStoredLessons(allLessons);
  roomState = { ...baseState(), ...val, lessons: allLessons };
  notify();
  document.querySelectorAll('.cloud-status').forEach(el => el.textContent = '● Firebase 即時同步已連線');
}, () => {
  document.querySelectorAll('.cloud-status').forEach(el => el.textContent = '● Firebase 連線失敗，使用本機暫存');
});

// Sync server time offset for accurate timer comparison between machines
onValue(ref(database, '.info/serverTimeOffset'), snapshot => {
  window._serverTimeDelta = +(snapshot.val() || 0);
});

function shuffle(a) { return [...a].sort(() => Math.random() - .5); }
function seconds(s) {
  if (!s || s < 0) return '--:--';
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(Math.ceil(s % 60)).padStart(2, '0')}`;
}

function isGroupOnline(presence, groupId) {
  if (!presence) return false;
  const ts = presence[groupId] ?? presence[String(groupId)] ?? 0;
  if (typeof ts !== 'number' || ts <= 0) return false;
  const serverNow = Date.now() + (window._serverTimeDelta || 0);
  const diff = serverNow - ts;
  return diff < 45000 && diff > -45000;
}

function isGroupOccupied(occupancy, groupId) {
  if (!occupancy) return false;
  const ts = occupancy[groupId] ?? occupancy[String(groupId)] ?? 0;
  if (typeof ts !== 'number' || ts <= 0) return false;
  const serverNow = Date.now() + (window._serverTimeDelta || 0);
  const diff = serverNow - ts;
  return diff < 45000 && diff > -45000;
}

function getAllLessons(state) {
  const s = state || read();
  const validMap = getStoredLessons();

  let server = s?.lessons || {};
  if (server) {
    const serverItems = Array.isArray(server) ? server : Object.values(server);
    serverItems.forEach(item => {
      if (item && item.id && item.title && Array.isArray(item.words) && item.words.length > 0) {
        if (IGNORED_LESSON_IDS.has(item.id)) return;
        if (item.id.startsWith('lesson_') && item.words.length < 5) return;
        validMap[item.id] = item;
      }
    });
  }
  IGNORED_LESSON_IDS.forEach(id => delete validMap[id]);
  validMap[lessonL3.id] = lessonL3;
  validMap[lessonL4.id] = lessonL4;
  validMap[lessonL5.id] = lessonL5;
  validMap[lessonL6.id] = lessonL6;
  validMap[lessonL7.id] = lessonL7;
  validMap[lessonL8.id] = lessonL8;
  validMap[lessonL9.id] = lessonL9;
  validMap[lessonL10.id] = lessonL10;

  const list = Object.values(validMap);
  return list.length ? list : [lessonL3, lessonL4, lessonL5, lessonL6, lessonL7, lessonL8, lessonL9, lessonL10];
}

function getActiveLesson(state) {
  const s = state || read();
  const all = getAllLessons(s);
  const targetId = s?.currentLessonId;
  return all.find(l => l.id === targetId) || all.find(l => l.id === 'l10') || all.find(l => l.id === 'l9') || all.find(l => l.id === 'l8') || all.find(l => l.id === 'l7') || all.find(l => l.id === 'l6') || all.find(l => l.id === 'l5') || all.find(l => l.id === 'l4') || all.find(l => l.id === 'l3') || all[0] || lessonL10;
}

function activeWord(state) {
  const lesson = getActiveLesson(state);
  const words = (lesson && Array.isArray(lesson.words) && lesson.words.length) ? lesson.words : lessonL3.words;
  const idx = (state && state.wordIndex >= 0 && state.wordIndex < words.length) ? state.wordIndex : 0;
  return words[idx] || words[0];
}

/* Audio Synthesizer */
function playTone(type) {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    if (!window.sharedAudioCtx) {
      window.sharedAudioCtx = new AudioCtx();
    }
    const ctx = window.sharedAudioCtx;
    if (ctx.state === 'suspended') {
      ctx.resume();
    }

    const now = ctx.currentTime;
    if (type === 'click') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.type = 'sine';
      osc.frequency.setValueAtTime(523.25, now);
      gain.gain.setValueAtTime(0.15, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
      osc.start(now);
      osc.stop(now + 0.08);
    } else if (type === 'unlock') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.type = 'sine';
      osc.frequency.setValueAtTime(440, now);
      osc.frequency.setValueAtTime(554.37, now + 0.1);
      osc.frequency.setValueAtTime(659.25, now + 0.2);
      gain.gain.setValueAtTime(0.25, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.4);
      osc.start(now);
      osc.stop(now + 0.4);
    } else if (type === 'victory') {
      const notes = [523.25, 659.25, 783.99, 1046.50];
      notes.forEach((freq, idx) => {
        const noteOsc = ctx.createOscillator();
        const noteGain = ctx.createGain();
        noteOsc.type = 'triangle';
        noteOsc.frequency.setValueAtTime(freq, now + idx * 0.12);
        noteGain.gain.setValueAtTime(0.25, now + idx * 0.12);
        noteGain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.12 + 0.3);
        noteOsc.connect(noteGain);
        noteGain.connect(ctx.destination);
        noteOsc.start(now + idx * 0.12);
        noteOsc.stop(now + idx * 0.12 + 0.3);
      });
    }
  } catch (e) {
    console.warn('Audio play error:', e);
  }
}

/* Confetti Animation */
function triggerConfetti() {
  const canvas = document.querySelector('#confettiCanvas');
  if (!canvas) return;
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const particles = Array.from({ length: 120 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height * 0.3,
    size: Math.random() * 8 + 6,
    color: ['#ff595e', '#ffca3a', '#8ac926', '#1982c4', '#6a4c93', '#ff924c', '#52b788'][Math.floor(Math.random() * 7)],
    vx: (Math.random() - 0.5) * 6,
    vy: Math.random() * 4 + 3,
    rot: Math.random() * 360,
    vRot: (Math.random() - 0.5) * 10
  }));

  let duration = 180;
  canvas.style.display = 'block';

  function animate() {
    if (duration <= 0) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      canvas.style.display = 'none';
      return;
    }
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vRot;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rot * Math.PI) / 180);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
      ctx.restore();
    });
    duration--;
    requestAnimationFrame(animate);
  }
  animate();
}

function parseLineForTermMeaning(line) {
  const cleaned = line.replace(/^\s*(?:[0-9]+\.|\([0-9]+\)|[①-⑩]|[\u4e00-\u4e5d]、|[•\-\*])\s*/, '').trim();
  if (!cleaned) return null;

  if (/^(生字|注音|釋義|語詞|成語|造句|名稱|意思|解釋)\s*[：:]?$/.test(cleaned) || /^【.*】$/.test(cleaned)) {
    return null;
  }

  const colonMatch = cleaned.match(/^([^\s：:]+)\s*[：:]\s*(.+)$/);
  if (colonMatch) {
    const rawTerm = colonMatch[1].trim();
    const meaning = colonMatch[2].trim();
    if (!['生字', '注音與釋義', '注音', '釋義', '語詞', '成語', '名稱', '意思', '解釋', '造句'].includes(rawTerm)) {
      const cleanTerm = rawTerm.replace(/[\u3100-\u312f\u02ca\u02c7\u02cb\u02d9]+/g, '').trim();
      if (cleanTerm && meaning) return { term: cleanTerm, meaning };
    }
  }

  const parenMatch = cleaned.match(/^([^\s（(]+)\s*[（(]([^）)]+)[）)]$/);
  if (parenMatch) {
    const rawTerm = parenMatch[1].trim();
    const meaning = parenMatch[2].trim();
    if (!['生字', '注音與釋義', '注音', '釋義', '語詞', '成語', '名稱', '意思', '解釋', '造句'].includes(rawTerm)) {
      const cleanTerm = rawTerm.replace(/[\u3100-\u312f\u02ca\u02c7\u02cb\u02d9]+/g, '').trim();
      if (cleanTerm && meaning) return { term: cleanTerm, meaning };
    }
  }

  const dashMatch = cleaned.match(/^([^\s\-—=]+)\s*[\-—=]\s*(.+)$/);
  if (dashMatch) {
    const rawTerm = dashMatch[1].trim();
    const meaning = dashMatch[2].trim();
    if (!['生字', '注音與釋義', '注音', '釋義', '語詞', '成語', '名稱', '意思', '解釋', '造句'].includes(rawTerm)) {
      const cleanTerm = rawTerm.replace(/[\u3100-\u312f\u02ca\u02c7\u02cb\u02d9]+/g, '').trim();
      if (cleanTerm && meaning) return { term: cleanTerm, meaning };
    }
  }

  const spaceMatch = cleaned.match(/^([\u3400-\u9fff]{2,8})\s{2,}(.+)$/);
  if (spaceMatch) {
    const cleanTerm = spaceMatch[1].trim();
    const meaning = spaceMatch[2].trim();
    if (cleanTerm && meaning) return { term: cleanTerm, meaning };
  }

  return null;
}

function parseTextToLesson(title, text) {
  const lines = text.split('\n').map(l => l.trim()).filter(Boolean);
  const wordsMap = new Map();
  let currentChar = null;
  let currentIdiomName = null;

  for (let line of lines) {
    const charMatch = line.match(/^生字\s*[：:\s]\s*([\u3400-\u9fff])/) ||
                      line.match(/^【\s*([\u3400-\u9fff])\s*】/) ||
                      line.match(/^字\s*[：:\s]\s*([\u3400-\u9fff])/);
    if (charMatch) {
      currentChar = charMatch[1];
      if (!wordsMap.has(currentChar)) {
        wordsMap.set(currentChar, { char: currentChar, terms: [] });
      }
      currentIdiomName = null;
      continue;
    }

    if (/^[\u3400-\u9fff]$/.test(line)) {
      currentChar = line;
      if (!wordsMap.has(currentChar)) {
        wordsMap.set(currentChar, { char: currentChar, terms: [] });
      }
      currentIdiomName = null;
      continue;
    }

    const idiomNameMatch = line.match(/^(?:名稱|成語)\s*[：:]\s*(.+)$/);
    if (idiomNameMatch) {
      currentIdiomName = idiomNameMatch[1].trim().replace(/[\u3100-\u312f\u02ca\u02c7\u02cb\u02d9]+/g, '');
      continue;
    }

    const idiomMeanMatch = line.match(/^(?:意思|解釋|釋義)\s*[：:]\s*(.+)$/);
    if (idiomMeanMatch && currentIdiomName && currentChar) {
      const wordObj = wordsMap.get(currentChar);
      if (wordObj) {
        const meaning = idiomMeanMatch[1].trim();
        if (!wordObj.terms.some(t => t[0] === currentIdiomName)) {
          wordObj.terms.push([currentIdiomName, meaning]);
        }
      }
      currentIdiomName = null;
      continue;
    }

    const parsedPair = parseLineForTermMeaning(line);
    if (parsedPair) {
      if (!currentChar && /^[\u3400-\u9fff]/.test(parsedPair.term)) {
        currentChar = parsedPair.term[0];
        if (!wordsMap.has(currentChar)) {
          wordsMap.set(currentChar, { char: currentChar, terms: [] });
        }
      }

      if (currentChar && wordsMap.has(currentChar)) {
        const wordObj = wordsMap.get(currentChar);
        if (!wordObj.terms.some(t => t[0] === parsedPair.term)) {
          wordObj.terms.push([parsedPair.term, parsedPair.meaning]);
        }
      }
    }
  }

  const words = Array.from(wordsMap.values()).map(w => {
    if (!w.terms || w.terms.length === 0) {
      w.terms = [[w.char + '字', '請在校對文字中補充【語詞：詞義解釋】']];
    }
    return w;
  });

  const lessonId = 'lesson_' + Date.now();
  return {
    id: lessonId,
    title: title || '自訂課別',
    words: words.length ? words : [
      { char: '無', terms: [['無內容', '請檢視 PDF 文字並設定語詞與釋義']] }
    ]
  };
}

if (document.body.dataset.page === 'teacher') teacherApp();
else if (document.body.dataset.page === 'student') studentApp();
else if (document.body.dataset.page === 'practice') practiceApp();

function teacherApp() {
  const lessonSelect = document.querySelector('#lessonSelect'),
    wordSelect = document.querySelector('#wordSelect'),
    timeSelect = document.querySelector('#timeSelect'),
    groupCountSelect = document.querySelector('#groupCountSelect');

  function populateLessons() {
    const s = read();
    const lessons = getAllLessons(s);
    if (!lessons || !lessons.length) return;

    const html = lessons.map(l => `<option value="${l.id}">${l.title} (${l.words ? l.words.length : 0}字)</option>`).join('');
    if (lessonSelect.innerHTML !== html) {
      lessonSelect.innerHTML = html;
    }

    let activeLesson = getActiveLesson(s);
    if (!activeLesson || IGNORED_LESSON_IDS.has(activeLesson.id) || (activeLesson.id.startsWith('lesson_') && activeLesson.words.length <= 4)) {
      s.currentLessonId = 'l5';
      s.wordIndex = 0;
      write(s);
      activeLesson = lessons.find(l => l.id === 'l5') || lessons[0];
    }

    if (activeLesson && lessons.some(l => l.id === activeLesson.id)) {
      lessonSelect.value = activeLesson.id;
    } else if (lessons.length > 0) {
      lessonSelect.value = lessons[0].id;
    }
  }

  function populateWords() {
    const s = read();
    const lesson = getActiveLesson(s);
    const words = (lesson && Array.isArray(lesson.words) && lesson.words.length) ? lesson.words : lessonL3.words;
    if (!words || !words.length) return;

    const html = words.map((w, i) => `<option value="${i}">【${w?.char || '?'}】字生字配對 (${(w?.terms || []).length}詞)</option>`).join('');
    if (wordSelect.innerHTML !== html) {
      wordSelect.innerHTML = html;
    }

    const targetIndex = (s.wordIndex >= 0 && s.wordIndex < words.length) ? s.wordIndex : 0;
    wordSelect.value = targetIndex;
    if (timeSelect) timeSelect.value = s.duration || 60;
    if (groupCountSelect) groupCountSelect.value = s.groupCount || 7;
  }

  populateLessons();
  populateWords();

  try {
    const teacherLogin = document.querySelector('#teacherLogin'),
      teacherLoginForm = document.querySelector('#teacherLoginForm'),
      teacherPassword = document.querySelector('#teacherPassword'),
      loginError = document.querySelector('#loginError');

    if (teacherLogin && sessionStorage.getItem('vocab-teacher-authorized') !== 'yes') {
      if (typeof teacherLogin.showModal === 'function' && !teacherLogin.open) {
        teacherLogin.showModal();
      }
      if (teacherLoginForm) {
        teacherLoginForm.onsubmit = e => {
          e.preventDefault();
          if (teacherPassword && teacherPassword.value === '0603') {
            sessionStorage.setItem('vocab-teacher-authorized', 'yes');
            if (teacherLogin && teacherLogin.open) teacherLogin.close();
          } else if (loginError) {
            loginError.textContent = '密碼不正確，請再試一次。';
            if (teacherPassword) teacherPassword.select();
          }
        };
      }
    }
  } catch (err) {
    console.warn('Login modal warning:', err);
  }

  lessonSelect.onchange = () => {
    const s = read();
    s.currentLessonId = lessonSelect.value;
    s.wordIndex = 0;
    s.answers = {};
    write(s);
    populateWords();
  };

  wordSelect.onchange = () => {
    const s = read();
    s.wordIndex = +wordSelect.value;
    s.answers = {};
    write(s);
  };

  if (groupCountSelect) {
    groupCountSelect.onchange = () => {
      const s = read();
      s.groupCount = +groupCountSelect.value;
      write(s);
    };
  }

  const importDialog = document.querySelector('#importDialog'),
    pdfInput = document.querySelector('#pdfInput'),
    pdfName = document.querySelector('#pdfName'),
    importName = document.querySelector('#importLessonName'),
    createImport = document.querySelector('#createImportBtn'),
    importReview = document.querySelector('#importReview'),
    importReviewTitle = document.querySelector('#importReviewTitle'),
    importReviewStatus = document.querySelector('#importReviewStatus'),
    extractedWords = document.querySelector('#extractedWords'),
    extractedText = document.querySelector('#extractedText');

  function updateReviewCards() {
    const name = importReviewTitle.textContent || '待校對課別';
    const text = extractedText.value;
    if (!text.trim()) {
      extractedWords.innerHTML = '<p class="muted">尚未貼上或校對文字。</p>';
      return;
    }
    const parsed = parseTextToLesson(name, text);
    if (parsed.words.length) {
      extractedWords.innerHTML = parsed.words.map(w =>
        `<article class="extracted-word">
          <strong>${w.char}</strong>
          <p>已解析 <strong>${w.terms.length}</strong> 個語詞<br>
          <small>${w.terms.map(t => `<span class="term-tag">${t[0]}</span>`).join(' ')}</small>
          </p>
        </article>`
      ).join('');
      const totalTerms = parsed.words.reduce((acc, w) => acc + w.terms.length, 0);
      importReviewStatus.textContent = `即時校對：已解析 ${parsed.words.length} 個生字與 ${totalTerms} 個語詞！確認無誤後請點擊「儲存為課別題庫」。`;
    } else {
      extractedWords.innerHTML = '<p class="muted">未能辨識生字格式。請確保文字包含「生字：字」或「語詞：解釋」。</p>';
      importReviewStatus.textContent = '未能辨識生字格式，請在下方文字區輸入如「生字：皆」或「皆大歡喜：大家都很滿意」。';
    }
  }

  extractedText.oninput = updateReviewCards;
  extractedText.onchange = updateReviewCards;

  document.querySelector('#importBtn').onclick = () => importDialog.showModal();

  pdfInput.onchange = () => {
    const file = pdfInput.files?.[0];
    pdfName.textContent = file ? `已選擇：${file.name}` : '尚未選擇檔案';
    createImport.disabled = !file;
    if (file && !importName.value) importName.value = file.name.replace(/\.pdf$/i, '');
  };

  createImport.onclick = async () => {
    const file = pdfInput.files?.[0];
    if (!file) return;
    const name = importName.value || file.name.replace(/\.pdf$/i, '');
    importDialog.close();
    importReview.hidden = false;
    importReviewTitle.textContent = name;
    importReviewStatus.textContent = '正在從 PDF 擷取文字…';
    extractedWords.innerHTML = '';
    extractedText.value = '';

    try {
      if (window.pdfjsLib) {
        window.pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
        const pdf = await window.pdfjsLib.getDocument({ data: new Uint8Array(await file.arrayBuffer()) }).promise;
        let text = '';
        for (let pageNo = 1; pageNo <= pdf.numPages; pageNo++) {
          const page = await pdf.getPage(pageNo), content = await page.getTextContent();
          text += content.items.map(item => item.str).join(' ') + '\n';
        }
        extractedText.value = text;
        updateReviewCards();
      } else {
        const pdfjs = await import('https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.10.38/pdf.min.mjs');
        pdfjs.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.10.38/pdf.worker.min.mjs';
        const pdf = await pdfjs.getDocument({ data: new Uint8Array(await file.arrayBuffer()) }).promise;
        let text = '';
        for (let pageNo = 1; pageNo <= pdf.numPages; pageNo++) {
          const page = await pdf.getPage(pageNo), content = await page.getTextContent();
          text += content.items.map(item => item.str).join(' ') + '\n';
        }
        extractedText.value = text;
        updateReviewCards();
      }
    } catch (error) {
      console.error(error);
      importReviewStatus.textContent = 'PDF 已開啟。若未能自動文字辨識，請直接在下方文字框貼上或修改文字進行校對。';
    }
    importReview.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  document.querySelector('#saveImportBtn').onclick = () => {
    const title = importReviewTitle.textContent || '新課別';
    const text = extractedText.value;
    if (!text.trim()) {
      alert('請先擷取或貼上 PDF 文字');
      return;
    }
    const newLesson = parseTextToLesson(title, text);
    const totalTerms = newLesson.words.reduce((acc, w) => acc + w.terms.length, 0);

    const currentLessons = getStoredLessons();
    currentLessons[newLesson.id] = newLesson;
    saveStoredLessons(currentLessons);

    const s = read();
    s.lessons = s.lessons || {};
    s.lessons[newLesson.id] = newLesson;
    s.currentLessonId = newLesson.id;
    s.wordIndex = 0;
    s.answers = {};
    write(s);

    populateLessons();
    populateWords();

    alert(`🎉 已成功將校對資料轉為課別【${newLesson.title}】！\n共包含 ${newLesson.words.length} 個生字與 ${totalTerms} 個語詞配對，已自動切換為當前派送課別。`);
    importReviewStatus.textContent = `✅ 已將校對資料轉為可派送課別【${newLesson.title}】（${newLesson.words.length}個生字、${totalTerms}個語詞），已切換至主控台！`;
    
    document.querySelector('.control-panel').scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  document.querySelector('#startBtn').onclick = () => {
    const s = read();
    s.currentLessonId = lessonSelect.value;
    s.wordIndex = +wordSelect.value;
    s.duration = +(timeSelect ? timeSelect.value : 60);
    s.groupCount = +(groupCountSelect ? groupCountSelect.value : 7);
    s.command = 'playing';
    s.endsAt = Date.now() + (window._serverTimeDelta || 0) + s.duration * 1000;
    s.answers = {};
    write(s);
  };

  document.querySelector('#stopBtn').onclick = () => {
    const s = read();
    s.command = 'stopped';
    s.endsAt = null;
    write(s);
  };

  document.querySelector('#resetBtn').onclick = () => {
    const s = read();
    s.command = 'waiting';
    s.endsAt = null;
    s.answers = {};
    write(s);
  };

  function render() {
    const s = read(), w = activeWord(s), left = Math.max(0, ((s.endsAt || 0) - Date.now()) / 1000);
    const totalGroups = s.groupCount || 7;

    if (groupCountSelect && +groupCountSelect.value !== totalGroups) {
      groupCountSelect.value = totalGroups;
    }

    document.querySelector('#countdown').textContent = seconds(s.command === 'playing' ? left : null);
    document.querySelector('#reviewTitle').textContent = s.command === 'waiting' ? '等待派送任務' : `【${w ? w.char : '?'}】字 全班 ${totalGroups} 組作答結果對比與檢討`;
    document.querySelector('#reviewSub').textContent = s.command === 'playing' ? '大螢幕同步對比各組即時選答！學生在手邊平板作答時不會顯示即時對錯。' : s.command === 'stopped' ? '⏰ 作答結束！大螢幕呈現全班各組配對詳情與檢討標的。' : '先選擇生字與時間，再發布任務。';

    document.querySelector('#presence').innerHTML = Array.from({ length: totalGroups }, (_, i) => {
      const id = i + 1;
      const on = isGroupOnline(s.presence, id);
      return `<span class="presence-chip ${on ? 'online' : ''}" data-group="${id}">第 ${id} 組 ${on ? '🟢 已連線' : '⚪ 未連線'}${on ? ` <button class="kick-btn" data-group="${id}" title="老師移除此組連線">✕</button>` : ''}</span>`;
    }).join('');
    document.querySelectorAll('.kick-btn').forEach(btn => {
      btn.onclick = e => {
        e.stopPropagation();
        const gid = btn.dataset.group;
        remove(ref(database, `vocab_rooms/room603/state/presence/${gid}`)).catch(() => {});
        remove(ref(database, `vocab_rooms/room603/state/groupOccupancy/${gid}`)).catch(() => {});
      };
    });

    const results = Object.values(s.answers || {});
    const errors = {};
    results.forEach(a => a.wrong?.forEach(x => errors[x] = (errors[x] || 0) + 1));
    const top = Object.entries(errors).sort((a, b) => b[1] - a[1])[0];

    document.querySelector('#insight').innerHTML = top ? `
      <div class="insight-alert">
        <span style="font-size:28px">🔥</span>
        <div>
          <strong>課堂核心檢討標的：【${top[0]}】（全班共 ${top[1]} 組在此題發生迷思）</strong>
          <p>請老師引導全班針對【${top[0]}】的詞義概念進行辨析與說明！</p>
        </div>
      </div>
    ` : `
      <div class="insight-hint">
        <span style="font-size:26px">🔎</span>
        <div>
          <strong>課堂檢討提示</strong>
          <p>開始作答後，系統會自動整理全班最常被混淆的語詞。</p>
        </div>
      </div>
    `;

    document.querySelector('#groupGrid').innerHTML = Array.from({ length: totalGroups }, (_, i) => {
      const id = i + 1, a = s.answers ? s.answers[id] : null, on = isGroupOnline(s.presence, id);
      const totalTerms = w ? (w.terms || []).length : 0;
      const pairs = a?.pairs || {};

      let answerItemsHtml = '';
      if (w && w.terms) {
        answerItemsHtml = w.terms.map(([term, correctMeaning]) => {
          const userChoice = pairs[term];
          if (!userChoice) {
            return `<li class="unanswered">⚪ <strong>${term}</strong><div class="sub-text">尚未配對</div></li>`;
          } else if (userChoice === correctMeaning) {
            return `<li class="correct">✓ <strong>${term}</strong><div class="sub-text">對應：${correctMeaning}</div></li>`;
          } else {
            return `<li class="wrong">✕ <strong>${term}</strong><div class="sub-text">錯選：${userChoice}</div></li>`;
          }
        }).join('');
      }

      return `<article class="group-card ${on ? 'online' : ''}">
        <div class="group-card-header">
          <h3>第 ${id} 組 ${on ? '<small style="color:#10b981;font-size:12px">● 在線</small>' : ''}</h3>
          ${a ? `<span class="score-tag ${a.correct === totalTerms ? '' : (a.correct > 0 ? '' : 'quiet')}">答對 ${a.correct || 0}/${totalTerms} 題</span>` : '<span class="score-tag quiet">未連線</span>'}
        </div>
        ${a ? `
          <ul class="answer-list">
            ${answerItemsHtml}
          </ul>
        ` : `<p class="muted">${on ? '🟢 等待小組在平板上開始自由連線配對…' : '⚪ 尚未連線報到'}</p>`}
      </article>`;
    }).join('');

    renderSelfPracticeConfigInputs();
    renderSelfPracticeDashboard();
  }

  // Mode Tab Switcher
  const tabSyncMode = document.querySelector('#tabSyncMode');
  const tabSelfMode = document.querySelector('#tabSelfMode');
  const sectionSyncMode = document.querySelector('#sectionSyncMode');
  const sectionSelfMode = document.querySelector('#sectionSelfMode');

  if (tabSyncMode && tabSelfMode && sectionSyncMode && sectionSelfMode) {
    tabSyncMode.onclick = () => {
      tabSyncMode.classList.add('active');
      tabSyncMode.style.background = 'var(--card)';
      tabSyncMode.style.color = 'var(--ink)';
      tabSelfMode.classList.remove('active');
      tabSelfMode.style.background = 'transparent';
      tabSelfMode.style.color = 'var(--muted)';
      sectionSyncMode.style.display = 'block';
      sectionSelfMode.style.display = 'none';
    };

    tabSelfMode.onclick = () => {
      tabSelfMode.classList.add('active');
      tabSelfMode.style.background = 'var(--card)';
      tabSelfMode.style.color = 'var(--ink)';
      tabSyncMode.classList.remove('active');
      tabSyncMode.style.background = 'transparent';
      tabSyncMode.style.color = 'var(--muted)';
      sectionSelfMode.style.display = 'block';
      sectionSyncMode.style.display = 'none';
    };
  }

  // Self Practice Config Handlers
  const selfPracticeEnabled = document.querySelector('#selfPracticeEnabled');
  const selfPracticeStartTime = document.querySelector('#selfPracticeStartTime');
  const selfPracticeEndTime = document.querySelector('#selfPracticeEndTime');
  const saveSelfPracticeConfigBtn = document.querySelector('#saveSelfPracticeConfigBtn');
  const selfPracticeLessonCheckboxes = document.querySelector('#selfPracticeLessonCheckboxes');

  function renderSelfPracticeConfigInputs() {
    const s = read();
    const cfg = s.selfPracticeConfig || { enabled: true, startTime: '08:00', endTime: '17:00', allowedLessons: ['l10', 'l9', 'l8', 'l7', 'l6', 'l5', 'l4', 'l3'] };
    if (selfPracticeEnabled) selfPracticeEnabled.value = String(cfg.enabled !== false);
    if (selfPracticeStartTime && document.activeElement !== selfPracticeStartTime) selfPracticeStartTime.value = cfg.startTime || '08:00';
    if (selfPracticeEndTime && document.activeElement !== selfPracticeEndTime) selfPracticeEndTime.value = cfg.endTime || '17:00';

    if (selfPracticeLessonCheckboxes && !selfPracticeLessonCheckboxes.dataset.rendered) {
      const lessons = getAllLessons(s);
      const allowed = cfg.allowedLessons || lessons.map(l => l.id);
      selfPracticeLessonCheckboxes.innerHTML = lessons.map(l => `
        <label style="display:inline-flex;align-items:center;gap:6px;background:var(--bg);padding:8px 14px;border-radius:12px;border:1px solid var(--line);cursor:pointer;font-weight:700;">
          <input type="checkbox" class="self-lesson-cb" value="${l.id}" ${allowed.includes(l.id) ? 'checked' : ''}>
          <span>${l.title} (${l.words ? l.words.length : 0}字)</span>
        </label>
      `).join('');
      selfPracticeLessonCheckboxes.dataset.rendered = 'true';
    }
  }

  if (saveSelfPracticeConfigBtn) {
    saveSelfPracticeConfigBtn.onclick = () => {
      const selectedLessons = Array.from(document.querySelectorAll('.self-lesson-cb:checked')).map(cb => cb.value);
      const newCfg = {
        enabled: selfPracticeEnabled.value === 'true',
        startTime: selfPracticeStartTime.value || '08:00',
        endTime: selfPracticeEndTime.value || '17:00',
        allowedLessons: selectedLessons
      };
      const cfgRef = ref(database, 'vocab_rooms/room603/state/selfPracticeConfig');
      set(cfgRef, newCfg).then(() => {
        alert('🎉 已成功儲存學生自主練習開放設定！');
      }).catch(err => {
        console.error(err);
        alert('儲存失敗，請檢查網路。');
      });
    };
  }

  function renderSelfPracticeDashboard() {
    const s = read();
    const recordsObj = s.selfPracticeRecords || {};
    const students = Object.values(recordsObj);

    students.sort((a, b) => {
      if ((a.className || '') !== (b.className || '')) {
        return (a.className || '').localeCompare(b.className || '');
      }
      return (+a.seat || 0) - (+b.seat || 0);
    });

    const countEl = document.querySelector('#selfPracticeStudentCount');
    if (countEl) countEl.textContent = `(${students.length} 人已登入練習)`;

    const errorMap = {};
    students.forEach(st => {
      const history = st.history || {};
      Object.values(history).forEach(rec => {
        (rec.wrong || []).forEach(t => {
          errorMap[t] = (errorMap[t] || 0) + 1;
        });
      });
    });

    const topErrors = Object.entries(errorMap).sort((a, b) => b[1] - a[1]).slice(0, 3);
    const insightEl = document.querySelector('#selfPracticeInsight');
    if (insightEl) {
      if (topErrors.length > 0) {
        insightEl.innerHTML = `
          <div class="insight-alert" style="width:100%;">
            <span style="font-size:32px">🔥</span>
            <div>
              <strong>自主練習全班迷思語詞 Top ${topErrors.length} 排行榜：</strong>
              <div style="margin-top:6px;display:flex;flex-wrap:wrap;gap:10px;">
                ${topErrors.map(([term, count], idx) => `
                  <span style="background:rgba(239,68,68,0.2);color:#fca5a5;padding:4px 12px;border-radius:20px;font-weight:800;border:1px solid rgba(239,68,68,0.4);">
                    第 ${idx + 1} 名：【${term}】（全班累計 ${count} 人次出錯）
                  </span>
                `).join('')}
              </div>
              <p style="margin-top:8px;font-size:13px;color:var(--muted);">引導說明：此榜單即時統計自所有獨立自主練習學生作答結果。</p>
            </div>
          </div>
        `;
      } else {
        insightEl.innerHTML = `
          <div class="insight-hint" style="width:100%;">
            <span style="font-size:26px">🔎</span>
            <div>
              <strong>全班自主練習檢討提示</strong>
              <p>學生進行自主練習後，系統會在此自動彙整並提煉全班出錯率最高的迷思語詞。</p>
            </div>
          </div>
        `;
      }
    }

    const gridEl = document.querySelector('#selfPracticeStudentGrid');
    if (gridEl) {
      if (!students.length) {
        gridEl.innerHTML = '<p class="muted" style="grid-column:1/-1;text-align:center;padding:36px;background:var(--card);border-radius:18px;border:1px solid var(--line);">目前尚無學生登入進行自主練習。</p>';
        return;
      }

      gridEl.innerHTML = students.map(st => {
        const completedWords = st.completedWords || 0;
        const totalCorrect = st.totalCorrect || 0;
        const totalWrong = st.totalWrong || 0;
        const totalAttempts = totalCorrect + totalWrong;
        const accuracy = totalAttempts > 0 ? Math.round((totalCorrect / totalAttempts) * 100) : 100;

        return `
          <article class="group-card online" style="padding:16px;">
            <div class="group-card-header" style="margin-bottom:10px;">
              <h3 style="font-size:17px;margin:0;">
                <span style="background:var(--blue);color:#fff;padding:2px 8px;border-radius:8px;font-size:13px;margin-right:6px;">${st.seat || '?'}號</span>
                ${st.name || '未命名'}
                <small style="color:var(--muted);font-size:12px;display:block;margin-top:2px;">${st.className || ''} 班</small>
              </h3>
              <span class="score-tag ${accuracy >= 80 ? '' : 'quiet'}" style="font-size:12px;">正確率 ${accuracy}%</span>
            </div>
            <div style="font-size:13px;color:var(--muted);display:flex;justify-content:space-between;margin-bottom:8px;">
              <span>已完成字數：<strong style="color:var(--ink);">${completedWords} 字</strong></span>
              <span>累計答對：<strong style="color:#10b981;">${totalCorrect} 題</strong></span>
            </div>
          </article>
        `;
      }).join('');
    }
  }

  window.addEventListener('roomchange', () => {
    populateLessons();
    populateWords();
    render();
    populateEditorLessons();
  });
  setInterval(render, 500);
  render();

  // ==================== TAB 3: 詞庫手動編輯器 ====================
  const tabEditorMode = document.querySelector('#tabEditorMode');
  const sectionEditorMode = document.querySelector('#sectionEditorMode');

  if (tabEditorMode && sectionEditorMode) {
    const allTabBtns = [tabSyncMode, tabSelfMode, tabEditorMode];
    const allSections = [sectionSyncMode, sectionSelfMode, sectionEditorMode];
    function switchTab(activeIdx) {
      allTabBtns.forEach((btn, i) => {
        if (!btn) return;
        const isActive = i === activeIdx;
        btn.classList.toggle('active', isActive);
        btn.style.background = isActive ? 'var(--card)' : 'transparent';
        btn.style.color = isActive ? 'var(--ink)' : 'var(--muted)';
      });
      allSections.forEach((sec, i) => {
        if (!sec) return;
        sec.style.display = i === activeIdx ? 'block' : 'none';
      });
    }
    tabSyncMode.onclick = () => switchTab(0);
    tabSelfMode.onclick = () => switchTab(1);
    tabEditorMode.onclick = () => { switchTab(2); populateEditorLessons(); };
  }

  let editorCurrentLessonId = null;
  let editorCurrentCharIndex = null;
  let editorEditingLesson = null;

  const editorLessonSelect = document.querySelector('#editorLessonSelect');
  const editorCharList = document.querySelector('#editorCharList');
  const editorTermSection = document.querySelector('#editorTermSection');
  const editorCharTitle = document.querySelector('#editorCharTitle');
  const editorTermCount = document.querySelector('#editorTermCount');
  const editorTermList = document.querySelector('#editorTermList');
  const editorSaveBtn = document.querySelector('#editorSaveBtn');
  const editorNewTerm = document.querySelector('#editorNewTerm');
  const editorNewMeaning = document.querySelector('#editorNewMeaning');
  const editorAddTermBtn = document.querySelector('#editorAddTermBtn');

  function populateEditorLessons() {
    if (!editorLessonSelect) return;
    const s = read();
    const lessons = getAllLessons(s);
    const currentVal = editorLessonSelect.value || editorCurrentLessonId;
    editorLessonSelect.innerHTML = lessons.map(l => `<option value="${l.id}">${l.title} (${l.words ? l.words.length : 0}字)</option>`).join('');
    if (currentVal && lessons.some(l => l.id === currentVal)) {
      editorLessonSelect.value = currentVal;
      editorCurrentLessonId = currentVal;
    } else if (lessons.length) {
      editorCurrentLessonId = lessons[0].id;
      editorLessonSelect.value = editorCurrentLessonId;
    }
    renderEditorCharList();
  }

  function renderEditorCharList() {
    if (!editorCharList) return;
    const s = read();
    const lessons = getAllLessons(s);
    const lesson = lessons.find(l => l.id === editorCurrentLessonId) || lessons[0];
    if (!lesson) return;
    editorEditingLesson = JSON.parse(JSON.stringify(lesson));
    editorCharList.innerHTML = (lesson.words || []).map((w, i) =>
      `<button class="word-chip ${editorCurrentCharIndex === i ? 'active' : ''}" data-char-index="${i}" style="cursor:pointer;padding:10px 18px;font-size:18px;font-weight:900;">${w.char}</button>`
    ).join('');
    editorCharList.querySelectorAll('[data-char-index]').forEach(btn => {
      btn.onclick = () => {
        editorCurrentCharIndex = +btn.dataset.charIndex;
        renderEditorCharList();
        renderEditorTerms();
      };
    });
    if (editorCurrentCharIndex !== null && editorCurrentCharIndex < (lesson.words || []).length) {
      renderEditorTerms();
    } else if (editorTermSection) {
      editorTermSection.style.display = 'none';
    }
  }

  function renderEditorTerms() {
    if (!editorTermSection || editorCurrentCharIndex === null || !editorEditingLesson) return;
    const word = editorEditingLesson.words[editorCurrentCharIndex];
    if (!word) return;
    editorTermSection.style.display = 'block';
    if (editorCharTitle) editorCharTitle.textContent = `【${word.char}】字的語詞配對`;
    if (editorTermCount) editorTermCount.textContent = `目前共 ${word.terms.length} 個語詞配對`;
    if (!editorTermList) return;
    editorTermList.innerHTML = (word.terms || []).map((pair, idx) => `
      <div class="editor-term-row" data-term-idx="${idx}">
        <span class="editor-row-num">${idx + 1}</span>
        <input class="editor-term-input editor-input" type="text" value="${pair[0].replaceAll('"', '&quot;')}" data-idx="${idx}" data-field="0" placeholder="語詞名稱">
        <input class="editor-meaning-input editor-input" type="text" value="${pair[1].replaceAll('"', '&quot;')}" data-idx="${idx}" data-field="1" placeholder="詞義解釋">
        <button class="editor-del-btn" data-idx="${idx}" title="刪除此語詞">🗑</button>
      </div>
    `).join('');
    editorTermList.querySelectorAll('.editor-term-input, .editor-meaning-input').forEach(inp => {
      inp.oninput = () => {
        const idx = +inp.dataset.idx;
        const field = +inp.dataset.field;
        if (editorEditingLesson.words[editorCurrentCharIndex]) {
          editorEditingLesson.words[editorCurrentCharIndex].terms[idx][field] = inp.value;
        }
      };
    });
    editorTermList.querySelectorAll('.editor-del-btn').forEach(btn => {
      btn.onclick = () => {
        const idx = +btn.dataset.idx;
        editorEditingLesson.words[editorCurrentCharIndex].terms.splice(idx, 1);
        renderEditorTerms();
      };
    });
  }

  if (editorLessonSelect) {
    editorLessonSelect.onchange = () => {
      editorCurrentLessonId = editorLessonSelect.value;
      editorCurrentCharIndex = null;
      if (editorTermSection) editorTermSection.style.display = 'none';
      renderEditorCharList();
    };
  }

  if (editorAddTermBtn) {
    editorAddTermBtn.onclick = () => {
      if (!editorEditingLesson || editorCurrentCharIndex === null) { alert('請先選擇要編輯的生字'); return; }
      const term = editorNewTerm?.value.trim();
      const meaning = editorNewMeaning?.value.trim();
      if (!term || !meaning) { alert('請填入語詞名稱與詞義解釋'); return; }
      editorEditingLesson.words[editorCurrentCharIndex].terms.push([term, meaning]);
      if (editorNewTerm) editorNewTerm.value = '';
      if (editorNewMeaning) editorNewMeaning.value = '';
      renderEditorTerms();
    };
  }

  if (editorSaveBtn) {
    editorSaveBtn.onclick = () => {
      if (!editorEditingLesson) { alert('請先選擇生字'); return; }
      const currentLessons = getStoredLessons();
      currentLessons[editorEditingLesson.id] = editorEditingLesson;
      saveStoredLessons(currentLessons);
      const s = read();
      s.lessons = s.lessons || {};
      s.lessons[editorEditingLesson.id] = editorEditingLesson;
      write(s);
      const lessonRef = ref(database, `vocab_rooms/room603/state/lessons/${editorEditingLesson.id}`);
      set(lessonRef, editorEditingLesson).then(() => {
        alert(`✅ 已成功儲存【${editorEditingLesson.title}】語詞修改！`);
      }).catch(err => {
        console.error(err);
        alert('儲存失敗，請確認網路連線。');
      });
      populateLessons();
      populateWords();
    };
  }

  populateEditorLessons();
}

function studentApp() {
  let group = 0, selected = null, termOrder = [];
  let lastCommand = 'waiting';
  let celebratedWord = '';

  const dialog = document.querySelector('#groupDialog');
  const changeBtn = document.querySelector('#changeGroupBtn');

  function renderGroupChoices() {
    const s = read();
    const totalGroups = s.groupCount || 7;
    const choicesEl = document.querySelector('#groupChoices');
    if (!choicesEl) return;
    const occupancy = s.groupOccupancy || {};
    choicesEl.innerHTML = Array.from({ length: totalGroups }, (_, i) => {
      const id = i + 1;
      const isMyGroup = group === id;
      const occupied = isGroupOccupied(occupancy, id) && !isMyGroup;
      return `<button class="group-choice ${isMyGroup ? 'selected' : ''} ${occupied ? 'occupied' : ''}" value="${id}" ${occupied ? 'disabled' : ''}>${occupied ? '🔒 ' : ''}第 ${id} 組${occupied ? '<br><small style="font-size:11px;font-weight:600;">已被佔用</small>' : ''}</button>`;
    }).join('');
    choicesEl.querySelectorAll('.group-choice:not([disabled])').forEach(b => {
      b.onclick = () => {
        group = +b.value;
        if (dialog.open) dialog.close();
        presence();
        render();
      };
    });
  }

  renderGroupChoices();

  if (changeBtn) {
    changeBtn.onclick = () => {
      renderGroupChoices();
      if (typeof dialog.showModal === 'function') dialog.showModal();
    };
  }

  if (!group && typeof dialog.showModal === 'function') {
    dialog.showModal();
  }

  let firebaseConnected = true;
  function presence() {
    if (!group) return;
    const now = Date.now() + (window._serverTimeDelta || 0);
    const pRef = ref(database, `vocab_rooms/room603/state/presence/${group}`);
    const occRef = ref(database, `vocab_rooms/room603/state/groupOccupancy/${group}`);
    set(pRef, now).then(() => {
      firebaseConnected = true;
    }).catch(err => {
      firebaseConnected = false;
      console.warn('Firebase presence write failed:', err);
    });
    set(occRef, now).catch(() => {});
  }
  setInterval(presence, 3000);
  presence();

  function render() {
    const s = read(), w = activeWord(s), serverNow = Date.now() + (window._serverTimeDelta || 0), playing = s.command === 'playing' && !!s.endsAt && serverNow < s.endsAt;
    const activeLesson = getActiveLesson(s);
    const words = activeLesson.words || [];

    renderGroupChoices();

    if (lastCommand !== 'playing' && s.command === 'playing') {
      playTone('unlock');
      celebratedWord = '';
    }
    lastCommand = s.command;

    const statusEl = document.querySelector('#studentStatus');
    if (statusEl) {
      if (!group) {
        statusEl.textContent = '等待加入小組';
      } else if (!firebaseConnected) {
        statusEl.textContent = `第 ${group} 組 (連線受阻，點擊檢查)`;
      } else {
        statusEl.textContent = `第 ${group} 組已連線`;
      }
    }

    document.querySelector('#wordChips').innerHTML = words.map((x, i) => `<span class="word-chip ${i === s.wordIndex ? 'active' : ''}">${x.char}</span>`).join('');
    document.querySelector('#charBadge').textContent = w ? w.char : '?';
    document.querySelector('#studentTimer').textContent = seconds(playing ? (s.endsAt - serverNow) / 1000 : null);
    document.querySelector('#taskPanel').classList.toggle('locked', !playing);
    document.querySelector('#taskTitle').textContent = playing ? `【第 ${group} 組】生字【${w ? w.char : '?'}】配對任務` : (s.command === 'stopped' ? '本輪作答已結束（鎖定中）' : '已連線報到，等待老師發布任務');
    document.querySelector('#taskHint').textContent = playing ? '老師發布開始後即可作答！連線結果同步至大螢幕。' : '請先選擇組別，並留意教師大螢幕指令。';

    if (w && (!termOrder.length || termOrder[0]?.word !== w.char)) {
      termOrder = shuffle((w.terms || []).map(([term, meaning]) => ({ word: w.char, term, meaning })));
      selected = null;
    }
    drawCards(s, w, playing);
  }

  function drawCards(s, w, playing) {
    if (!w || !w.terms) return;
    const prior = (s.answers && s.answers[group]) || { pairs: {}, complete: false, correct: 0 };
    const leftTerms = (w.terms || []).map(t => t[0]);
    const right = termOrder;

    const pairedCount = Object.keys(prior.pairs || {}).length;
    const totalCount = leftTerms.length;

    if (prior.complete && (s.command === 'stopped' || Date.now() >= (s.endsAt || 0)) && celebratedWord !== w.char && prior.correct === totalCount) {
      celebratedWord = w.char;
      triggerConfetti();
      playTone('victory');
    }

    // Render left column (Terms)
    const leftHtml = leftTerms.map((term, idx) => {
      const isPaired = !!(prior.pairs && prior.pairs[term]);
      const isSelected = selected?.type === 'term' && selected.value === term;
      return `<button class="match-card ${isSelected ? 'selected' : ''} ${isPaired ? 'paired' : ''}" data-type="term" data-value="${term}">
        <span>${term}</span>
        ${isPaired ? '<span class="check-badge">✓</span>' : ''}
      </button>`;
    }).join('');

    // Render right column (Meanings)
    const rightHtml = right.map(x => {
      const meaning = x.meaning;
      const pairedTerm = Object.keys(prior.pairs || {}).find(t => prior.pairs[t] === meaning);
      const pairedTermIndex = pairedTerm ? leftTerms.indexOf(pairedTerm) + 1 : 0;
      const isSelected = selected?.type === 'meaning' && selected.value === meaning;

      return `<button class="match-card ${isSelected ? 'selected' : ''} ${pairedTermIndex > 0 ? 'paired' : ''}" data-type="meaning" data-value="${meaning.replaceAll('&', '&amp;').replaceAll('"', '&quot;')}">
        <span class="meaning-text">${meaning}</span>
        ${pairedTermIndex > 0 ? `<span class="badge-num">${pairedTermIndex}</span>` : ''}
      </button>`;
    }).join('');

    document.querySelector('#matchingGrid').innerHTML = `<div>${leftHtml}</div><div>${rightHtml}</div>`;

    // Feedback badge prompt
    const feedbackEl = document.querySelector('#feedback');
    if (pairedCount === totalCount && totalCount > 0) {
      feedbackEl.innerHTML = `<div class="status-badge success">已完成全數配對 (${pairedCount}/${totalCount})！若需修改：點語詞再點新解釋可直接換配；點相同配對可取消。</div>`;
    } else if (pairedCount > 0) {
      feedbackEl.innerHTML = `<div class="status-badge warning">已配對 ${pairedCount}/${totalCount} 題！若選錯：點語詞再點新解釋可直接換配；點相同配對可取消。</div>`;
    } else {
      feedbackEl.innerHTML = `<div class="status-badge info">💡 點擊左側「語詞」與右側「詞義解釋」卡片配對（選錯時點新卡片直接換配，點同一組可取消）</div>`;
    }

    document.querySelectorAll('.match-card').forEach(b => {
      b.onclick = () => {
        playTone('click');
        choose(b.dataset.value, b.dataset.type);
      };
    });
  }

  function choose(value, type) {
    const s = read(), w = activeWord(s);
    if (!w || s.command !== 'playing') return;
    if (!group) {
      renderGroupChoices();
      dialog.showModal();
      return;
    }

    if (!selected) {
      selected = { value, type };
      render();
      return;
    }
    if (selected.type === type) {
      selected = { value, type };
      render();
      return;
    }

    const term = selected.type === 'term' ? selected.value : value;
    const meaning = selected.type === 'meaning' ? selected.value : value;

    const a = (s.answers && s.answers[group]) || { pairs: {}, correct: 0, wrong: [], complete: false };
    a.pairs = a.pairs || {};
    if (a.pairs[term] === meaning) {
      // 點擊同一組已配對的項目 -> 解除配對（取消）
      delete a.pairs[term];
    } else {
      // 1對1配對保障：若該詞義之前已被其他語詞配對，先解除舊語詞的配對
      for (const t of Object.keys(a.pairs)) {
        if (a.pairs[t] === meaning) {
          delete a.pairs[t];
        }
      }
      a.pairs[term] = meaning;
    }

    // Evaluate answers silently for teacher's real-time dashboard analytics
    let correctCount = 0;
    const wrongTerms = [];
    w.terms.forEach(([t, m]) => {
      const userChoice = a.pairs[t];
      if (userChoice === m) {
        correctCount++;
      } else if (userChoice && userChoice !== m) {
        wrongTerms.push(t);
      }
    });

    a.correct = correctCount;
    a.wrong = wrongTerms;
    a.complete = Object.keys(a.pairs).length === w.terms.length;

    s.answers = s.answers || {};
    s.answers[group] = a;
    const aRef = ref(database, `vocab_rooms/room603/state/answers/${group}`);
    set(aRef, a).catch(() => {});
    selected = null;
    render();
  }

  window.addEventListener('roomchange', () => {
    renderGroupChoices();
    render();
  });
  setInterval(render, 500);
  render();
}

function practiceApp() {
  let profile = JSON.parse(localStorage.getItem('vocab-self-profile')) || null;
  let activeLessonId = 'l10';
  let activeWordIndex = 0;
  let selected = null;
  let termOrder = [];
  let celebratedWord = '';

  const dialog = document.querySelector('#studentProfileDialog');
  const profileForm = document.querySelector('#profileForm');
  const changeProfileBtn = document.querySelector('#changeProfileBtn');
  const studentInfoBadge = document.querySelector('#studentInfoBadge');

  function updateProfileBadge() {
    if (studentInfoBadge) {
      studentInfoBadge.textContent = profile ? `${profile.className}班 ${profile.seat}號 ${profile.name}` : '未填寫身分';
    }
  }
  updateProfileBadge();

  if (!profile && dialog && typeof dialog.showModal === 'function') {
    dialog.showModal();
  }

  if (changeProfileBtn && dialog) {
    changeProfileBtn.onclick = () => {
      if (profile) {
        document.querySelector('#inputClass').value = profile.className || '';
        document.querySelector('#inputSeat').value = profile.seat || '';
        document.querySelector('#inputName').value = profile.name || '';
      }
      if (typeof dialog.showModal === 'function') dialog.showModal();
    };
  }

  if (profileForm) {
    profileForm.onsubmit = e => {
      e.preventDefault();
      profile = {
        className: document.querySelector('#inputClass').value.trim(),
        seat: +document.querySelector('#inputSeat').value,
        name: document.querySelector('#inputName').value.trim()
      };
      localStorage.setItem('vocab-self-profile', JSON.stringify(profile));
      updateProfileBadge();
      if (dialog.open) dialog.close();
      render();
    };
  }

  const practiceLessonSelect = document.querySelector('#practiceLessonSelect');
  const practiceWordSelect = document.querySelector('#practiceWordSelect');

  if (practiceLessonSelect) {
    practiceLessonSelect.onchange = () => {
      activeLessonId = practiceLessonSelect.value;
      activeWordIndex = 0;
      termOrder = [];
      selected = null;
      render();
    };
  }

  if (practiceWordSelect) {
    practiceWordSelect.onchange = () => {
      activeWordIndex = +practiceWordSelect.value;
      termOrder = [];
      selected = null;
      render();
    };
  }

  function render() {
    const s = read();
    const cfg = s.selfPracticeConfig || { enabled: true, startTime: '08:00', endTime: '17:00', allowedLessons: ['l10', 'l9', 'l8', 'l7', 'l6', 'l5', 'l4', 'l3'] };

    const timeStatusEl = document.querySelector('#timeWindowStatus');
    const now = new Date();
    const curTimeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    const startStr = cfg.startTime || '08:00';
    const endStr = cfg.endTime || '17:00';

    const isEnabled = cfg.enabled !== false;
    const inTimeWindow = curTimeStr >= startStr && curTimeStr <= endStr;
    const isUnlocked = isEnabled && inTimeWindow;

    if (timeStatusEl) {
      if (!isEnabled) {
        timeStatusEl.className = 'status-badge warning';
        timeStatusEl.textContent = '🔴 目前自主練習已暫停開放';
      } else if (!inTimeWindow) {
        timeStatusEl.className = 'status-badge warning';
        timeStatusEl.textContent = `⏰ 非開放時間（每日開放：${startStr} - ${endStr}）`;
      } else {
        timeStatusEl.className = 'status-badge success';
        timeStatusEl.textContent = `🟢 自主練習開放中（時段：${startStr} - ${endStr}）`;
      }
    }

    const allLessons = getAllLessons(s);
    const allowedIds = cfg.allowedLessons || allLessons.map(l => l.id);
    const availableLessons = allLessons.filter(l => allowedIds.includes(l.id));
    const lessonsToUse = availableLessons.length ? availableLessons : allLessons;

    if (practiceLessonSelect) {
      const lessonHtml = lessonsToUse.map(l => `<option value="${l.id}">${l.title} (${l.words ? l.words.length : 0}字)</option>`).join('');
      if (practiceLessonSelect.innerHTML !== lessonHtml) {
        practiceLessonSelect.innerHTML = lessonHtml;
      }
      if (lessonsToUse.some(l => l.id === activeLessonId)) {
        practiceLessonSelect.value = activeLessonId;
      } else {
        activeLessonId = lessonsToUse[0].id;
        practiceLessonSelect.value = activeLessonId;
      }
    }

    const currentLesson = lessonsToUse.find(l => l.id === activeLessonId) || lessonsToUse[0];
    const words = (currentLesson && currentLesson.words) ? currentLesson.words : [];

    if (practiceWordSelect) {
      const wordHtml = words.map((w, i) => `<option value="${i}">【${w.char}】字生字配對 (${(w.terms || []).length}詞)</option>`).join('');
      if (practiceWordSelect.innerHTML !== wordHtml) {
        practiceWordSelect.innerHTML = wordHtml;
      }
      practiceWordSelect.value = activeWordIndex < words.length ? activeWordIndex : 0;
    }

    const chipsEl = document.querySelector('#practiceWordChips');
    if (chipsEl) {
      chipsEl.innerHTML = words.map((x, i) =>
        `<span class="word-chip ${i === activeWordIndex ? 'active' : ''}">${x.char}</span>`
      ).join('');
      chipsEl.querySelectorAll('.word-chip').forEach((chip, i) => {
        chip.onclick = () => {
          activeWordIndex = i;
          termOrder = [];
          selected = null;
          render();
        };
      });
    }

    const w = words[activeWordIndex] || words[0];
    const charBadge = document.querySelector('#practiceCharBadge');
    if (charBadge) charBadge.textContent = w ? w.char : '?';

    const titleEl = document.querySelector('#practiceTaskTitle');
    if (titleEl) titleEl.textContent = isUnlocked ? `【${profile ? profile.name : '自主'}】生字【${w ? w.char : '?'}】個人配對練習` : '目前非開放練習時間';

    const hintEl = document.querySelector('#practiceTaskHint');
    if (hintEl) hintEl.textContent = isUnlocked ? '點擊左側「語詞」與右側「詞義解釋」卡片進行配對，紀錄將同步提供全班檢討。' : `請在開放時間（${startStr} - ${endStr}）內進行練習。`;

    const taskPanel = document.querySelector('#practiceTaskPanel');
    if (taskPanel) taskPanel.classList.toggle('locked', !isUnlocked);

    if (w && (!termOrder.length || termOrder[0]?.word !== w.char)) {
      termOrder = shuffle((w.terms || []).map(([term, meaning]) => ({ word: w.char, term, meaning })));
      selected = null;
    }

    drawPracticeCards(w, isUnlocked);
  }

  function drawPracticeCards(w, isUnlocked) {
    if (!w || !w.terms) return;
    const studentKey = profile ? `${profile.className}_${profile.seat}` : 'anonymous';
    const s = read();
    const stRecord = (s.selfPracticeRecords && s.selfPracticeRecords[studentKey]) || {};
    const wordHistory = (stRecord.history && stRecord.history[w.char]) || { pairs: {}, correct: 0, wrong: [], complete: false };

    const leftTerms = (w.terms || []).map(t => t[0]);
    const right = termOrder;

    const pairedCount = Object.keys(wordHistory.pairs || {}).length;
    const totalCount = leftTerms.length;

    if (wordHistory.complete && celebratedWord !== w.char && wordHistory.correct === totalCount) {
      celebratedWord = w.char;
      triggerConfetti();
      playTone('victory');
    }

    const leftHtml = leftTerms.map(term => {
      const isPaired = !!(wordHistory.pairs && wordHistory.pairs[term]);
      const isSelected = selected?.type === 'term' && selected.value === term;
      return `<button class="match-card ${isSelected ? 'selected' : ''} ${isPaired ? 'paired' : ''}" data-type="term" data-value="${term}">
        <span>${term}</span>
        ${isPaired ? '<span class="check-badge">✓</span>' : ''}
      </button>`;
    }).join('');

    const rightHtml = right.map(x => {
      const meaning = x.meaning;
      const pairedTerm = Object.keys(wordHistory.pairs || {}).find(t => wordHistory.pairs[t] === meaning);
      const pairedTermIndex = pairedTerm ? leftTerms.indexOf(pairedTerm) + 1 : 0;
      const isSelected = selected?.type === 'meaning' && selected.value === meaning;

      return `<button class="match-card ${isSelected ? 'selected' : ''} ${pairedTermIndex > 0 ? 'paired' : ''}" data-type="meaning" data-value="${meaning.replaceAll('&', '&amp;').replaceAll('"', '&quot;')}">
        <span class="meaning-text">${meaning}</span>
        ${pairedTermIndex > 0 ? `<span class="badge-num">${pairedTermIndex}</span>` : ''}
      </button>`;
    }).join('');

    const gridEl = document.querySelector('#practiceMatchingGrid');
    if (gridEl) gridEl.innerHTML = `<div>${leftHtml}</div><div>${rightHtml}</div>`;

    const feedbackEl = document.querySelector('#practiceFeedback');
    if (feedbackEl) {
      if (pairedCount === totalCount && totalCount > 0) {
        feedbackEl.innerHTML = `<div class="status-badge success">🎉 太棒了！已完成全數配對 (${pairedCount}/${totalCount})！若需修改：點語詞再點新解釋可直接換配；點相同配對可取消。</div>`;
      } else if (pairedCount > 0) {
        feedbackEl.innerHTML = `<div class="status-badge warning">已配對 ${pairedCount}/${totalCount} 題！若選錯：點語詞再點新解釋可直接換配；點相同配對可取消。</div>`;
      } else {
        feedbackEl.innerHTML = `<div class="status-badge info">💡 點擊左側「語詞」與右側「詞義解釋」卡片配對（選錯時點新卡片直接換配，點同一組可取消）</div>`;
      }
    }

    if (isUnlocked) {
      document.querySelectorAll('#practiceMatchingGrid .match-card').forEach(b => {
        b.onclick = () => {
          playTone('click');
          choosePractice(b.dataset.value, b.dataset.type, w);
        };
      });
    }
  }

  function choosePractice(value, type, w) {
    if (!profile) {
      if (dialog && typeof dialog.showModal === 'function') dialog.showModal();
      return;
    }
    if (!selected) {
      selected = { value, type };
      render();
      return;
    }
    if (selected.type === type) {
      selected = { value, type };
      render();
      return;
    }

    const term = selected.type === 'term' ? selected.value : value;
    const meaning = selected.type === 'meaning' ? selected.value : value;

    const studentKey = `${profile.className}_${profile.seat}`;
    const s = read();
    s.selfPracticeRecords = s.selfPracticeRecords || {};
    const stRecord = s.selfPracticeRecords[studentKey] || {
      className: profile.className,
      seat: profile.seat,
      name: profile.name,
      completedWords: 0,
      totalCorrect: 0,
      totalWrong: 0,
      history: {}
    };

    stRecord.history = stRecord.history || {};
    const wordHistory = stRecord.history[w.char] || { pairs: {}, correct: 0, wrong: [], complete: false };
    wordHistory.pairs = wordHistory.pairs || {};
    if (wordHistory.pairs[term] === meaning) {
      // 點擊同一組已配對的項目 -> 解除配對（取消）
      delete wordHistory.pairs[term];
    } else {
      // 1對1配對保障：若該詞義之前已被其他語詞配對，先解除舊語詞的配對
      for (const t of Object.keys(wordHistory.pairs)) {
        if (wordHistory.pairs[t] === meaning) {
          delete wordHistory.pairs[t];
        }
      }
      wordHistory.pairs[term] = meaning;
    }

    let correctCount = 0;
    const wrongTerms = [];
    w.terms.forEach(([t, m]) => {
      const userChoice = wordHistory.pairs[t];
      if (userChoice === m) correctCount++;
      else if (userChoice && userChoice !== m) wrongTerms.push(t);
    });

    wordHistory.correct = correctCount;
    wordHistory.wrong = wrongTerms;
    wordHistory.complete = Object.keys(wordHistory.pairs).length === w.terms.length;

    stRecord.history[w.char] = wordHistory;

    let compCount = 0, totCorr = 0, totWrng = 0;
    Object.values(stRecord.history).forEach(h => {
      if (h.complete) compCount++;
      totCorr += (h.correct || 0);
      totWrng += ((h.wrong && h.wrong.length) || 0);
    });

    stRecord.completedWords = compCount;
    stRecord.totalCorrect = totCorr;
    stRecord.totalWrong = totWrng;
    stRecord.updatedAt = Date.now();

    const recordRef = ref(database, `vocab_rooms/room603/state/selfPracticeRecords/${studentKey}`);
    set(recordRef, stRecord).catch(err => console.error(err));

    selected = null;
    render();
  }

  window.addEventListener('roomchange', render);
  render();
}
