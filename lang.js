// 語言：0 中文、1 英文、2 日文，在「電腦」分頁最下面切換。程式裡的字都是中文，畫面出現時才查這裡的對照表換成英文或日文
"use strict";
const LANG=(()=>{try{const v=JSON.parse(localStorage.getItem("lw_lang"));return v===1||v===2?v:0}catch(e){return 0}})();
// 對照表：中文|英文|日文。# 是數字，{} 是其他文字，{2} 是第 2 個空格的內容
const WORDS=`LILWIZ 手機版|LILWIZ Mobile|LILWIZ モバイル版
接下來 24 小時|Next 24 hours|これから24時間
10 天天氣（點一天看詳細）|10-day forecast (tap a day)|10日間の天気（日をタップで詳細）
雷達和衛星雲圖|Radar and satellite|レーダーと衛星雲画像
地圖（點一個地方看資訊）|Map (tap a place for info)|地図（場所をタップで情報）
現在（點一下看詳細）|Right now (tap for details)|現在（タップで詳細）
現在該怎麼做|What to do now|今どうすればいい？
最近的避難所|Nearest shelters|近くの避難所
用我的位置找最近的|Use my location|現在地から探す
官方資訊|Official information|公式情報
沒有網路時|When you are offline|ネットがないとき
連到電腦|Connect to the PC|パソコンにつなぐ
翻譯、字幕、鏡頭、麥克風和遙控都要開著電腦，手機和電腦要在同一個 Wi-Fi。|Translation, captions, camera, microphone and remote control need the PC to be on, with the phone and PC on the same Wi-Fi.|翻訳・字幕・カメラ・マイク・リモコンはパソコンの起動が必要です。スマホとパソコンは同じ Wi-Fi につないでください。
連線到電腦|Connect to the PC|パソコンに接続
電腦會跳出新的 QR 碼，用 iPhone 的相機掃。自己的手機先在電腦上按「記住這支手機」再掃，以後就直接連。電腦的「手機遙控」要開著。|The PC shows a new QR code. Scan it with the iPhone camera. For your own phone, press “Remember this phone” on the PC before scanning and it will connect directly next time. “Phone remote” must be on.|パソコンに新しい QR コードが出るので、iPhone のカメラで読み取ります。自分のスマホなら、先にパソコンで「このスマホを記憶」を押してから読み取ると、次から直接つながります。「スマホで操作」をオンにしておいてください。
第一次要先貼電腦的網址。在電腦的設定 → 手機，QR 碼旁邊有寫。貼一次就會記住。|The first time, paste the PC's address. It is next to the QR code in Settings → Phone on the PC. You only need to do this once.|初回はパソコンのアドレスを貼り付けます。パソコンの設定 → 携帯電話の QR コードの横に書いてあります。一度貼れば記憶します。
電腦的網址：|PC address:|パソコンのアドレス：
語言|Language|言語
造型|Skin|デザイン
這個網頁|About this page|このページについて
城市|City|都市
災害種類|Type of disaster|災害の種類
城市或地區|City or area|都市・地域
歷史上最冷的今天|Coldest on this date|この日の過去最低
歷史上最冷的今天（{}）：|Coldest on this date ({}):|この日の過去最低（{}）：
歷史上最冷的 #：|Coldest on #:|# の過去最低：
{}，# 年|{}, #|{}、#年
紀錄從 # 年開始|Records start in #|記録は#年から
推算值|estimated|推定値
看歷史上最冷的今天|Show the coldest on this date|この日の過去最低を見る
讀取 1940 年到現在的資料…|Loading data since 1940…|1940年からのデータを読み込み中…
讀不到，過一分鐘再按一次|Could not load. Try again in a minute|読み込めません。1分後にもう一度押してください
體感 {} ~ {}|Feels like {} ~ {}|体感 {} ~ {}
雨 {}|Rain {}|雨 {}
機率 #|Chance #|確率 #
風 {} m/s|Wind {} m/s|風 {} m/s
陣風 {} m/s|Gusts {} m/s|最大瞬間 {} m/s
紫外線 #|UV #|紫外線 #
日出 {}|Sunrise {}|日の出 {}
日落 {}|Sunset {}|日の入 {}
每小時氣溫和雨量（手指滑過看數字）|Hourly temperature and rain (slide to read)|1時間ごとの気温と雨量（なぞると数字）
最熱 {}（{}）|High {} ({})|最高 {}（{}）
最冷 {}（{}）|Low {} ({})|最低 {}（{}）
最熱 {}|High {}|最高 {}
最冷 {}|Low {}|最低 {}
＜ 前一天|＜ Back|＜ 前日
後一天 ＞|Next ＞|翌日 ＞
這裡有 # 次地震|# earthquakes here|ここで#回の地震
{}{}方 # 公里|# km {2} of {1}|{1}の{2} # km
{}附近|Near {}|{}付近
規模 #|M#|M#
深度 # 公里|Depth # km|深さ # km
離{} # 公里|# km from {1}|{1}から # km
離{} # 公里內|Within # km of {1}|{1}から # km以内
離{} # 公里內，# 小時內規模 # 以上 # 次|{5} quakes of M{4}+ within {2} km of {1} in {3} h|{1}から{2} km以内、{3}時間にM{4}以上が{5}回
全球，# 小時內規模 # 以上 # 次|{3} quakes of M{2}+ worldwide in {1} h|全世界、{1}時間にM{2}以上が{3}回
連不上地震資料，會自動再試|No earthquake data. Will retry|地震データに接続できません。自動で再試行します
連不上，這是 {} 的資料|Offline. Data from {}|接続できません。{} のデータです
連不上，這是 {} 存的資料|Offline. Data saved {}|接続できません。{} に保存したデータです
更新 {}|Updated {}|更新 {}
連不上颱風資料，會自動再試|No storm data. Will retry|台風データに接続できません。自動で再試行します
現在有 # 個風暴|# active storms|現在#個の台風・熱帯低気圧
現在沒有活動中的颱風或風暴|No active typhoons or storms|現在、活動中の台風や熱帯低気圧はありません
來源：{}|Source: {}|出典：{}
最大風速曾到 # km/h|Peak wind # km/h|最大風速 # km/h
水災|Flood|水害
震災|Earthquake|地震災害
土石流|Debris flow|土石流
坡地災害|Landslide|土砂災害
核子事故|Nuclear accident|原子力事故
海嘯|Tsunami|津波
所有災害都列|All disasters|すべての災害
適用：{}|For: {}|対応：{}
你的位置|your location|現在地
{}市中心附近的參考點|a reference point near central {}|{}中心部付近の基準点
避難所只有台灣的資料。換成台灣的城市，或按上面的按鈕用你的位置。|Shelter data covers Taiwan only. Pick a city in Taiwan, or use your location with the button above.|避難所は台湾のデータだけです。台湾の都市に変えるか、上のボタンで現在地を使ってください。
離{}最近的 # 個|The # nearest to {1}|{1}に近い#か所
離{}最近的 # 個。位置只在手機裡計算，不會傳出去。實際有沒有開放，以當地政府公告為準。|The # nearest to {1}. Your location is only used on this phone and never sent. Check local government notices for which ones are open.|{1}に近い#か所。位置はスマホの中だけで計算し、送信しません。実際に開いているかは自治体の発表を確認してください。
# 公尺|# m|# m
# 公里|# km|# km
直線|straight line|直線距離
{}登記的收容所|shelter registered by {}|{}登録の避難所
沒寫適用哪種災害|Disaster type not stated|対応する災害の記載なし
約 # 人|about # people|約#人
室內|Indoor|屋内
室外|Outdoor|屋外
適合避難弱者|Suitable for vulnerable people|要配慮者向け
用地圖帶路|Directions|地図で案内
氣象署警特報|CWA warnings (Taiwan)|台湾気象署の警報・注意報
氣象署地震報告|CWA earthquake reports|台湾気象署の地震情報
災害示警|Disaster alerts|災害アラート
消防署防災|Fire Agency: be prepared|消防署の防災
・手機的緊急警報（細胞廣播）不用網路，只要還收得到電信訊號就會響，不要關掉。|・Emergency alerts on your phone (cell broadcast) work without internet as long as there is a signal. Keep them on.|・スマホの緊急速報はネットがなくても、電波が届けば鳴ります。オフにしないでください。
・準備一台用電池的收音機，停電斷網時聽廣播。|・Keep a battery-powered radio for power cuts and network outages.|・電池式のラジオを用意して、停電や通信障害のときに聴きましょう。
・出事先打 119（消防救護）、110（警察）。手機沒有訊號時可以試 112。|・In Taiwan, call 119 (fire and ambulance) or 110 (police). With no signal, try 112.|・台湾では 119（消防・救急）、110（警察）へ。電波がないときは 112 を試してください。
・打開過這個網頁之後，避難所名單和上次的天氣、地震資料會留在手機裡，沒有網路也看得到。|・Once this page has been opened, the shelter list and the last weather and earthquake data stay on the phone and work offline.|・一度このページを開けば、避難所の一覧と前回の天気・地震データがスマホに残り、ネットがなくても見られます。
記住了，只存在這支手機裡。|Saved on this phone only.|記憶しました。このスマホの中だけに保存されます。
這不是家裡電腦的網址，應該像 https://192.168…|That is not a home PC address. It should look like https://192.168…|家のパソコンのアドレスではありません。https://192.168… のような形です
先把電腦的網址貼到下面。|Paste the PC's address below first.|先に下の欄へパソコンのアドレスを貼ってください。
作者 LILWIZ 應用 CLAUDE 製作|By LILWIZ, made with CLAUDE|作者 LILWIZ、CLAUDE を使って制作
天氣和空氣品質：Open-Meteo（空氣品質是 CAMS 模式推算）。雷達：中央氣象署、RainViewer。衛星雲圖：日本氣象廳（向日葵）、NASA GIBS（GOES）、EUMETSAT（Meteosat）。警特報、雨量圖和鄉鎮實測：中央氣象署。地震：EMSC、USGS。日本震度和海嘯：氣象廳（經 P2P地震情報）。震度推估和到達時間是用公式算的，不是官方資料。避難建議：氣象署、消防署、國防部、災防科技中心、核安會，2027/1/1 整理。颱風：GDACS。字型：俐方體 11 號（Cubic 11）。避難所：內政部消防署，2027/1/1 下載。AED：衛生福利部，2027/1/1 下載。|Weather and air quality: Open-Meteo (air quality is a CAMS model estimate). Radar: Taiwan CWA, RainViewer. Satellite: JMA (Himawari), NASA GIBS (GOES), EUMETSAT (Meteosat). Warnings, rain maps and town readings: Taiwan CWA. Earthquakes: EMSC, USGS. Japan intensity and tsunami: JMA (via P2P Quake). Intensity estimates and arrival times are calculated, not official. Safety advice: Taiwan CWA, Fire Agency, Ministry of National Defense, NCDR and Nuclear Safety Commission, compiled 2027/1/1. Typhoons: GDACS. Font: Cubic 11. Shelters: Taiwan Fire Agency, downloaded 2027/1/1. AED: Taiwan Ministry of Health and Welfare, downloaded 2027/1/1.|天気と大気質：Open-Meteo（大気質は CAMS モデルの推定）。レーダー：台湾中央気象署、RainViewer。衛星雲画像：日本の気象庁（ひまわり）、NASA GIBS（GOES）、EUMETSAT（Meteosat）。警報・雨量図・町ごとの実測：台湾中央気象署。地震：EMSC、USGS。日本の震度と津波：気象庁（P2P地震情報経由）。震度の推定と到達時刻は計算値で、公式情報ではありません。避難の案内：台湾の気象署・消防署・国防部・災害防救科技センター・核能安全委員会、2027/1/1 整理。台風：GDACS。フォント：Cubic 11。避難所：台湾消防署、2027/1/1 取得。AED：台湾衛生福利部、2027/1/1 取得。
地區搜尋：維基百科、Open-Meteo（GeoNames）。你打的地名會送到這兩個網站，你的位置不會。|Place search: Wikipedia, Open-Meteo (GeoNames). The names you type are sent to these two sites; your location is not.|地域の検索：ウィキペディア、Open-Meteo（GeoNames）。入力した地名はこの2つのサイトに送られますが、現在地は送られません。
地圖：你點的座標會送到 Open-Meteo 查天氣；台灣、日本以外的地名另外送到 OpenStreetMap 查，四捨五入到大約 100 公尺。地名資料 © OpenStreetMap contributors。按「用 Google 地圖打開」才會連到 Google。|Map: the point you tap is sent to Open-Meteo for weather, and to OpenStreetMap for the place name, rounded to about 100 m. Place names © OpenStreetMap contributors. Google is only opened when you press “Open in Google Maps”.|地図：タップした座標は天気のため Open-Meteo に送られます。台湾・日本以外の地名は OpenStreetMap にも送って調べます（約100 m に丸めます）。地名データ © OpenStreetMap contributors。「Google マップで開く」を押したときだけ Google につながります。
星空：用 NASA JPL 公布的軌道公式在手機上計算。太陽系數據和探測器位置：NASA JPL，2027/1/1 整理。介紹和照片：維基百科。|Sky: calculated on the phone with NASA JPL's orbit formulas. Solar System data and probe positions: NASA JPL, compiled 2027/1/1. Articles and photos: Wikipedia.|星空：NASA JPL の軌道公式を使ってスマホで計算。太陽系のデータと探査機の位置：NASA JPL、2027/1/1 整理。解説と写真：ウィキペディア。
歷史最低溫：中央氣象署（經 Raingel/historical_weather）、香港天文台、NOAA，2027/1/1 整理。|Record lows: Taiwan CWA (via Raingel/historical_weather), Hong Kong Observatory, NOAA, compiled 2027/1/1.|過去の最低気温：台湾中央気象署（Raingel/historical_weather 経由）、香港天文台、NOAA、2027/1/1 整理。
歷史氣溫和雨量：中央氣象署、香港天文台、NOAA，2027/1/1 整理。歷史地震：USGS。死亡人數和海嘯：NOAA NCEI。歷史颱風：NOAA IBTrACS。衛星雲圖：NASA GIBS。|Past temperature and rain: Taiwan CWA, Hong Kong Observatory, NOAA, compiled 2027/1/1. Past earthquakes: USGS. Deaths and tsunamis: NOAA NCEI. Past typhoons: NOAA IBTrACS. Satellite: NASA GIBS.|過去の気温と雨量：台湾中央気象署、香港天文台、NOAA、2027/1/1 整理。過去の地震：USGS。死者数と津波：NOAA NCEI。過去の台風：NOAA IBTrACS。衛星雲画像：NASA GIBS。
只會送出所選城市的座標、地圖上看到的那一塊範圍、你在地圖上點的地方，和你點開的天體名稱，不會送出你的位置。|Only the chosen city's coordinates, the area shown on the map, the points you tap and the names of objects you open are sent. Your own location is never sent.|送信するのは、選んだ都市の座標、地図に表示中の範囲、タップした地点、開いた天体の名前だけです。現在地は送信しません。
# 日|# Sun|# 日
# 一|# Mon|# 月
# 二|# Tue|# 火
# 三|# Wed|# 水
# 四|# Thu|# 木
# 五|# Fri|# 金
# 六|# Sat|# 土
# 星期日|# Sun|# 日曜日
# 星期一|# Mon|# 月曜日
# 星期二|# Tue|# 火曜日
# 星期三|# Wed|# 水曜日
# 星期四|# Thu|# 木曜日
# 星期五|# Fri|# 金曜日
# 星期六|# Sat|# 土曜日
星空|Sky|星空
避難|Safety|避難
番茄|Timer|タイマー
電腦|PC|PC
地震|Quakes|地震
颱風|Storms|台風
天氣|Weather|天気
附近|Nearby|付近
全球|World|全世界
關閉|Close|閉じる
讀取中…|Loading…|読み込み中…
連不上|No connection|接続できません
離你的位置 # 公里|# km from you|現在地から # km
＋ 增加地區|＋ Add a place|＋ 地域を追加
我的地區|My places|マイ地域
{}（另一個）|{} (2)|{}（別）
有測站歷史紀錄|has station history|観測所の過去記録あり
座標 {}|Coordinates {}|座標 {}
加入離我最近的|Add the one nearest me|一番近い地域を追加
搜尋|Search|検索
搜尋城市，例如 板橋、京都|Search, e.g. Kyoto, Paris|都市を検索（例：京都、パリ）
找地區|Find a place|地域を探す
{}　現在看的|{}  viewing|{}　表示中
最高 #° 最低 #°|High #° Low #°|最高 #° 最低 #°
最高 #°|High #°|最高 #°
最低 #°|Low #°|最低 #°
編輯|Edit|編集
完成|Done|完了
刪除|Delete|削除
刪除{}|Delete {}|{}を削除
拖著排順序，或用上下鍵：{}|Drag to reorder, or use the arrow keys: {}|ドラッグまたは上下キーで並べ替え：{}
更新 #。按住左邊的圖示拖著排順序|Updated #. Hold the left icon and drag to reorder|更新 #。左のアイコンを押したままドラッグで並べ替え
更新 #。點一張切換，往左滑可以刪除|Updated #. Tap to switch, swipe left to delete|更新 #。タップで切り替え、左にスワイプで削除
搜尋中…|Searching…|検索中…
點一個加進清單|Tap one to add it|タップでリストに追加
連不上網路，只找台灣和內建城市|offline: Taiwan and built-in cities only|オフライン：台湾と内蔵の都市だけ
連不上搜尋資料，檢查網路後再試|Search is not available. Check the network and try again|検索に接続できません。ネットを確認してください
找不到「{}」，換個寫法或用英文試試|No match for “{}”. Try another spelling|「{}」は見つかりません。別の書き方や英語で試してください
加不進去，檢查網路後再按一次|Could not add it. Check the network and try again|追加できません。ネットを確認してもう一度押してください
已經在清單裡|already in the list|追加済み
這個瀏覽器不能讀位置|This browser cannot read your location|このブラウザでは位置を取得できません
讀取位置中…|Finding your location…|位置を取得中…
讀不到位置，檢查定位有沒有允許|No location. Check that location access is allowed|位置を取得できません。位置情報の許可を確認してください
連不上天氣資料|Weather not available|天気データに接続できません
＜ 前一張|＜ Earlier|＜ 前へ
後一張 ＞|Later ＞|次へ ＞
累積雨量圖|Rain total map|積算雨量図
今天累積雨量（氣象署）|Rain so far today (CWA)|今日の積算雨量（台湾気象署）
從半夜 0 點到 {} 下了多少|Total from midnight to {}|0時から {} までの雨量
{} 的圖讀不到|The {} map could not be loaded|{} の図を読み込めません
讀不到氣象署的雨量圖，等一下再試|The CWA rain map could not be loaded. Try again later|台湾気象署の雨量図を読み込めません。後でもう一度
今天累積雨量圖|Today's rain total map|今日の積算雨量図
最近的 AED|Nearest AED|近くの AED
AED 只有台灣的資料|AED data covers Taiwan only|AED は台湾のデータだけです
讀不到，檢查網路後再按一次|Could not load. Check the network and try again|読み込めません。ネットを確認してもう一度押してください
離{}最近的 10 個|The 10 nearest to {}|{}に近い10か所
按「用我的位置找最近的」會更準|Press “Use my location” for better results|「現在地から探す」を押すとより正確です
有人沒有呼吸：先打 119，再請旁邊的人去拿 AED|If someone is not breathing: call 119 first, then ask someone nearby to fetch the AED|呼吸がない人がいたら：まず 119 に電話し、近くの人に AED を取ってきてもらってください
位置只在手機裡計算，不會傳出去|Your location is only used on this phone and never sent|位置はスマホの中だけで計算し、送信しません
放在：{}|Kept at: {}|場所：{}
沒有寫|not stated|記載なし
來源：衛生福利部，{} 下載。晚上或假日，大樓可能沒開。|Source: Ministry of Health and Welfare, downloaded {}. Buildings may be closed at night or on holidays.|出典：台湾衛生福利部、{} 取得。夜間や休日は建物が閉まっていることがあります。
找最近的 AED（電擊器）|Find the nearest AED|近くの AED を探す
# 級以上|force #+|風力#以上
{}風　# 級，陣風 #|{1} wind  force {2}, gusts {3}|{1}の風　風力{2}、最大瞬間 {3}
{}風　12 級以上，陣風 #|{1} wind  force 12+, gusts {2}|{1}の風　風力12以上、最大瞬間 {2}
# m/s（# 級）　{}風　陣風 #|{1} m/s (force {2})  {3} wind  gusts {4}|{1} m/s（風力{2}）　{3}の風　最大瞬間 {4}
低量級|Low|弱い
中量級|Moderate|中程度
高量級|High|強い
過量級|Very high|非常に強い
危險級|Extreme|極端に強い
良好|Good|良好
普通|Moderate|普通
對敏感族群不健康|Unhealthy for sensitive groups|敏感な人に不健康
對所有人不健康|Unhealthy|不健康
非常不健康|Very unhealthy|非常に不健康
危害|Hazardous|危険
連不上天氣資料，會自動再試|No weather data. Will retry|天気データに接続できません。自動で再試行します
體感 #°|Feels like #°|体感 #°
體感 #℃|Feels like #℃|体感 #℃
體感 #℃　氣溫 #℃|Feels like #℃  Actual #℃|体感 #℃　気温 #℃
#時|#:00|#時
現在溫度：{}|Current temperature: {}|現在の気温：{}
預報：{}|Forecast: {}|予報：{}
Open-Meteo 推算|Open-Meteo estimate|Open-Meteo の推定
氣象署實測|CWA reading|台湾気象署の実測
日本氣象廳最近的測站|nearest JMA station|最寄りのアメダス
！ {}|！ {}|！ {}
氣象署 {} 發布，點一下看全文|Issued by CWA {}. Tap to read (in Chinese)|台湾気象署 {} 発表。タップで全文（中国語）
氣象署 {} 發布，到 {}|CWA, issued {}, until {}|台湾気象署 {} 発表、{} まで
氣象署 {} 發布，有寫到{}|CWA, issued {}, includes {}|台湾気象署 {} 発表、{}を含む
氣象署 {} 發布|CWA, issued {}|台湾気象署 {} 発表
新月|New moon|新月
眉月|Waxing crescent|三日月
上弦月|First quarter|上弦の月
盈凸月|Waxing gibbous|十三夜月
滿月|Full moon|満月
虧凸月|Waning gibbous|寝待月
下弦月|Last quarter|下弦の月
殘月|Waning crescent|有明月
空氣品質|Air quality|大気質
模式推算的 AQI，不是測站|AQI from a model, not a station|モデル推定の AQI（観測所ではありません）
附近實測（氣象署）|Measured nearby (CWA)|付近の実測（台湾気象署）
#℃　濕度 #|#℃  Humidity #|#℃　湿度 #
今天雨量 {}|Rain today {}|今日の雨量 {}
紫外線|UV index|紫外線
今天最高 #（{}）|Today's peak # ({})|今日の最高 #（{}）
明天。今天日落 #|Tomorrow. Sunset today #|明日。今日の日の入 #
風|Wind|風
雨量|Rain|雨量
今天到現在。接下來 24 小時 {}|So far today. Next 24 hours: {}|今日これまで。今後24時間 {}
體感溫度|Feels like|体感温度
比實際冷 # 度，風吹的|# degrees colder than actual, from wind|実際より#度低い（風のため）
比實際冷 # 度|# degrees colder than actual|実際より#度低い
比實際熱 # 度，因為潮濕|# degrees warmer than actual, from humidity|実際より#度高い（湿気のため）
比實際熱 # 度|# degrees warmer than actual|実際より#度高い
跟實際氣溫差不多|About the same as actual|実際の気温とほぼ同じ
濕度|Humidity|湿度
露點 #℃|Dew point #℃|露点 #℃
#%　露點 #℃|#%  Dew point #℃|#%　露点 #℃
能見度|Visibility|視程
非常清楚|Very clear|とても良い
清楚|Clear|良い
不太清楚|Hazy|やや悪い
很差，開車小心|Poor. Drive with care|悪い。運転に注意
氣壓|Pressure|気圧
海平面氣壓|Sea-level pressure|海面気圧
↑ 上升中|↑ Rising|↑ 上昇中
↓ 下降中|↓ Falling|↓ 下降中
＝ 沒什麼變|＝ Steady|＝ ほぼ変化なし
月相|Moon|月
大約 # 天後滿月|Full moon in about # days|約#日後に満月
今天滿月|Full moon today|今日は満月
跟平常比|Compared with normal|平年との比較
今天最高 #℃，# 月平均最高 #℃|High today {1}℃, month {2} average high {3}℃|今日の最高 {1}℃、{2}月の平均最高 {3}℃
6 以上要戴帽子、擦防曬，中午盡量待在陰影處。手指滑過看每小時。|At 6 or more, wear a hat and sunscreen and stay in the shade at midday. Slide to read each hour.|6以上なら帽子と日焼け止めを。昼は日陰で過ごしましょう。なぞると1時間ごと。
白色是平均風，橘色是陣風。手指滑過看每小時。|White is average wind, orange is gusts. Slide to read each hour.|白は平均風速、オレンジは最大瞬間風速。なぞると1時間ごと。
白色是平均風，{}是陣風。手指滑過看每小時。|White is average wind, {} is gusts. Slide to read each hour.|白は平均風速、{}は最大瞬間風速。なぞると1時間ごと。
每一小時下多少雨。手指滑過看每小時。|Rain in each hour. Slide to read each hour.|1時間ごとの雨量。なぞると1時間ごと。
白色是氣溫，橘色是體感。手指滑過看每小時。|White is temperature, orange is feels-like. Slide to read each hour.|白は気温、オレンジは体感。なぞると1時間ごと。
露點 20℃ 以上會覺得悶。手指滑過看每小時。|A dew point of 20℃ or more feels muggy. Slide to read each hour.|露点が20℃以上だと蒸し暑く感じます。なぞると1時間ごと。
數字越大看得越遠。手指滑過看每小時。|The higher the number, the farther you can see. Slide to read each hour.|数字が大きいほど遠くまで見えます。なぞると1時間ごと。
海平面氣壓。降很快時，常常是天氣要變了。手指滑過看每小時。|Sea-level pressure. A fast drop often means the weather is changing. Slide to read each hour.|海面気圧。急に下がるときは天気が変わりやすいです。なぞると1時間ごと。
今天|Today|今日
沒有資料|No data|データなし
#:00　{}|#:00  {}|#:00　{}
# mm　機率 #|# mm  Chance #|# mm　確率 #
臭氧|Ozone|オゾン
二氧化氮|NO₂|二酸化窒素
二氧化硫|SO₂|二酸化硫黄
一氧化碳|CO|一酸化炭素
空氣品質 #　{}|Air quality #  {}|大気質 #　{}
可以放心出門。|Fine for going out.|安心して外出できます。
一般人沒問題，很敏感的人少做激烈運動。|Fine for most people. Very sensitive people should avoid hard exercise.|ほとんどの人は問題ありません。とても敏感な人は激しい運動を控えてください。
有氣喘、心臟或呼吸道疾病的人、小孩和長輩，少在戶外劇烈運動。|People with asthma, heart or lung disease, children and older people should avoid hard exercise outdoors.|ぜんそく・心臓・呼吸器の病気がある人、子ども、高齢者は屋外での激しい運動を控えてください。
大家都少在戶外久待。|Everyone should avoid long periods outdoors.|全員、屋外に長くいるのは控えてください。
盡量留在室內，關好窗戶，出門戴口罩。|Stay indoors, keep windows closed and wear a mask outside.|できるだけ屋内で過ごし、窓を閉め、外出時はマスクを。
美國標準的 AQI，由歐洲 CAMS 模式推算，不是測站量的，可能跟環境部的數字不一樣。資料：Open-Meteo|US AQI estimated by the European CAMS model, not measured at a station. It may differ from official local figures. Data: Open-Meteo|米国基準の AQI。欧州 CAMS モデルの推定で、観測値ではないため、公式の数字と違うことがあります。データ：Open-Meteo
環境部空氣品質|Taiwan air quality site|台湾環境部の大気質
回到原來的位置|Back to the start|元の位置に戻る
全螢幕|Full screen|全画面
關閉全螢幕|Exit full screen|全画面を閉じる
我的位置|My location|現在地
讀不到位置。到 iPhone 設定 → 隱私權與安全性 → 定位服務，允許 Safari 使用|No location. In iPhone Settings → Privacy & Security → Location Services, allow Safari|位置を取得できません。iPhone の設定 → プライバシーとセキュリティ → 位置情報サービスで Safari を許可してください
讀不到位置。到 iPhone 設定 → 隱私權與安全性 → 定位服務，允許 Safari 使用。先改用上面選的城市。|No location. In iPhone Settings → Privacy & Security → Location Services, allow Safari. Using the city chosen above for now.|位置を取得できません。iPhone の設定 → プライバシーとセキュリティ → 位置情報サービスで Safari を許可してください。今は上で選んだ都市を使います。
放大|Zoom in|拡大
縮小|Zoom out|縮小
溫度|Temp|気温
雷達|Radar|レーダー
雲圖|Clouds|雲
都看|Both|両方
地圖|Map|地図
圖例|Key|凡例
時間|Time|時刻
播放最近 2 小時|Play the last 2 hours|直近2時間を再生
暫停|Pause|一時停止
觀測 {}|Observed {}|観測 {}
# 分鐘前 #|# min ago #|#分前 #
現在 #|Now #|現在 #
雷達 {}（{}）|Radar {} ({})|レーダー {}（{}）
雲圖 {}（{}）|Clouds {} ({})|雲 {}（{}）
雷達讀取中…|Loading radar…|レーダー読み込み中…
雲圖讀取中…|Loading clouds…|雲画像読み込み中…
連不上雷達|Radar not available|レーダーに接続できません
連不上雲圖|Clouds not available|雲画像に接続できません
沒有雷達資料|No radar data|レーダーのデータなし
藍色小雨，黃色紅色大雨|Blue: light rain. Yellow and red: heavy rain|青は弱い雨、黄・赤は強い雨
小雨|Light|弱い雨
大雨|Heavy rain|強い雨
日本氣象廳|JMA|気象庁
氣象署|CWA|台湾気象署
向日葵衛星|Himawari|ひまわり
GOES-West 衛星|GOES-West|GOES-West
GOES-East 衛星|GOES-East|GOES-East
Meteosat 衛星|Meteosat|Meteosat
現在溫度 {}（氣象署）、{}（日本氣象廳）|Temperature now {} (CWA), {} (JMA)|現在の気温 {}（台湾気象署）、{}（気象庁）
現在溫度 {}|Temperature now {}|現在の気温 {}
#（氣象署）|# (CWA)|#（台湾気象署）
#（日本氣象廳）|# (JMA)|#（気象庁）
連不上氣象署|CWA not available|台湾気象署に接続できません
連不上日本氣象廳|JMA not available|気象庁に接続できません
其他城市|Other cities|ほかの都市
AI 註解|AI notes|AI 解説
AI 註解：為什麼是這種天氣|AI notes: why is the weather like this?|AI 解説：なぜこの天気？
{}　{} 寫的（電腦）|{}  written {} (PC)|{}　{} 作成（パソコン）
{}　{} 寫的（手機）|{}  written {} (phone)|{}　{} 作成（スマホ）
現在為什麼這樣|Why it is like this now|今こうなっている理由
接下來會怎樣|What comes next|これからどうなる
生活提醒|Tips for the day|暮らしのヒント
氣象小知識|Weather fact|気象豆知識
重寫一次|Write it again|書き直す
這是 AI（Claude Sonnet 5.6）看預報數字推論的，可能有錯，不是官方預報。警報和災害以氣象署公告為準。資料：Open-Meteo，台灣另外加氣象署的實測和特報。|Written by AI (Claude Sonnet 5.6) from forecast numbers. It may be wrong and is not an official forecast. Follow official notices for warnings and disasters. Data: Open-Meteo, plus CWA readings and warnings for Taiwan.|AI（Claude Sonnet 5.6）が予報の数字から推論したものです。間違いの可能性があり、公式予報ではありません。警報や災害は公式発表に従ってください。データ：Open-Meteo、台湾は気象署の実測と特報も使用。
在家：請電腦寫|At home: let the PC write it|家にいる：パソコンに頼む
在外面：用手機的金鑰寫|Outside: use the key on this phone|外出中：スマホのキーで書く
換掉或刪除手機的金鑰|Replace or delete the phone's key|スマホのキーを変更・削除
貼上手機的金鑰|Paste a key for the phone|スマホ用のキーを貼る
{}現在的天氣，請 AI 說明為什麼會這樣、接下來會怎樣、生活上要注意什麼，再加一個氣象小知識。|The AI explains the weather in {} now: why it is like this, what comes next, what to watch out for, plus a weather fact.|{}の今の天気について、なぜこうなのか、これからどうなるか、気をつけること、気象豆知識を AI が説明します。
電腦的程式要開著，手機要連同一個 Wi-Fi。會先跳到電腦的頁面，寫好自動回來。金鑰留在電腦裡。|The PC app must be running and the phone on the same Wi-Fi. It opens the PC's page and comes back when done. The key stays on the PC.|パソコンのアプリを起動し、同じ Wi-Fi につないでください。パソコンのページに移り、書き終わると自動で戻ります。キーはパソコンの中に残ります。
直接從手機問 Claude，會用你手機裡那把金鑰的餘額。|Asks Claude directly from the phone, using the credit of the key on this phone.|スマホから直接 Claude に聞きます。スマホに保存したキーの残高を使います。
還沒貼金鑰，第一次按會請你貼。|No key yet. You will be asked for one the first time.|キーがまだありません。最初に押したときに貼り付けます。
可以先關掉這個視窗，寫好再按「AI 註解」就看得到。手機不要鎖住，也不要離開這個網頁。|You can close this window and press “AI notes” later to read it. Keep the phone unlocked and stay on this page.|この画面は閉じてもかまいません。書き終わったら「AI 解説」で読めます。スマホをロックせず、このページを離れないでください。
{}　看資料寫註解中，大約半分鐘…|{}  Writing notes, about half a minute…|{}　解説を作成中。約30秒…
連不上天氣資料，沒有送給 AI。等一下再按一次|No weather data, so nothing was sent to the AI. Try again later|天気データに接続できず、AI には送っていません。後でもう一度押してください
還沒貼電腦的網址。到下面的「電腦」分頁貼一次，之後就會記住。|No PC address yet. Paste it once in the “PC” tab below and it will be remembered.|パソコンのアドレスがまだありません。下の「PC」タブで一度貼れば記憶します。
整理天氣資料中…|Preparing weather data…|天気データを準備中…
連不上天氣資料，沒有送給電腦。等一下再按一次|No weather data, so nothing was sent to the PC. Try again later|天気データに接続できず、パソコンには送っていません。後でもう一度押してください
電腦的「手機遙控」關著，打開後再按一次。|“Phone remote” is off on the PC. Turn it on and try again.|パソコンの「スマホで操作」がオフです。オンにしてもう一度押してください。
電腦寫太久沒有回應，請再按一次。|The PC took too long. Please try again.|パソコンの応答に時間がかかりすぎました。もう一度押してください。
電腦的程式是舊的，關掉重開後再按一次。|The PC app is an old version. Restart it and try again.|パソコンのアプリが古い版です。再起動してもう一度押してください。
電腦說：{}|The PC says: {}|パソコンから：{}
沒有寫出來|nothing was written|書けませんでした
用 Google 地圖打開|Open in Google Maps|Google マップで開く
加進我的地區|Add to my places|マイ地域に追加
已經在我的地區|In my places|追加済み
加不進去，再按一次|Could not add. Try again|追加できません。もう一度
全世界|World|全世界
地圖上的點|Map point|地図の地点
海上或沒有地名的地方|At sea or an unnamed place|海上または地名のない場所
當地時間 {}|Local time {}|現地時間 {}
讀不到地震資料|Earthquake data not available|地震データを取得できません
讀不到颱風資料|Storm data not available|台風データを取得できません
地震讀取中…|Loading earthquakes…|地震を読み込み中…
颱風讀取中…|Loading storms…|台風を読み込み中…
附近 500 公里，24 小時內沒有規模 4 以上的地震|No M4+ earthquake within 500 km in 24 hours|500 km以内、24時間以内にM4以上の地震なし
附近 1000 公里沒有颱風|No storm within 1000 km|1000 km以内に台風なし
地震 規模 #|Earthquake M#|地震 M#
距離 # 公里|# km away|距離 # km
還有 # 次地震|# more earthquakes|ほかに#回の地震
颱風 {}|Typhoon {}|台風 {}
{} 颱風|Typhoon {}|台風 {}
溫度：{}|Temperature: {}|気温：{}
地名：{}|Names: {}|地名：{}
內政部鄉鎮界線|Taiwan MOI|台湾内政部
國土交通省|Japan MLIT|国土交通省
等太久沒有回應，請再試一次|No reply for too long. Please try again|応答がありません。もう一度試してください
AI 的回答讀不出來，請再試一次|The AI's reply could not be read. Please try again|AI の回答を読み取れません。もう一度試してください
連不上 Claude，檢查網路後再試一次|Claude is not reachable. Check the network and try again|Claude に接続できません。ネットを確認してください
金鑰不對或已經停用，請重新貼一次|The key is wrong or disabled. Please paste it again|キーが正しくないか無効です。もう一度貼ってください
Claude 帳戶沒有餘額，要到 Console 的 Billing 儲值|The Claude account has no credit. Add some in Billing on the Console|Claude アカウントの残高がありません。Console の Billing でチャージしてください
太頻繁或已達用量上限，等一下再試|Too many requests or usage limit reached. Try again later|回数が多いか利用上限に達しました。後で試してください
Claude 現在很忙，等一下再試|Claude is busy. Try again later|Claude が混み合っています。後で試してください
AI 沒有回答（{}）|The AI did not reply ({})|AI の回答がありません（{}）
AI 拒絕回答這段內容|The AI declined to answer this|AI がこの内容への回答を断りました
這次沒有寫完，請再試一次|It was cut off. Please try again|途中で終わりました。もう一度試してください
存起來|Save|保存
刪除金鑰|Delete the key|キーを削除
已經有金鑰，貼新的會換掉|A key is saved. Pasting replaces it|キーは保存済み。新しく貼ると置き換わります
Claude API 金鑰|Claude API key|Claude API キー
這不像 Claude 的金鑰，應該是 sk-ant- 開頭的一長串|That does not look like a Claude key. It should start with sk-ant-|Claude のキーではないようです。sk-ant- で始まる長い文字列です
這個瀏覽器不能存東西（可能是私密瀏覽），金鑰沒有存起來|This browser cannot save data (maybe private browsing), so the key was not saved|このブラウザは保存できません（プライベートブラウズかもしれません）。キーは保存されていません
用鏡頭掃電腦的 QR 碼|Scan the PC's QR code|カメラでパソコンの QR コードを読む
電腦：設定 → 手機 →「手機金鑰」，會顯示 QR 碼。或是在這裡貼上你自己的 Claude API 金鑰。|On the PC: Settings → Phone → “Phone key” shows a QR code. Or paste your own Claude API key here.|パソコンの 設定 → 携帯電話 →「スマホ用キー」で QR コードが出ます。または自分の Claude API キーをここに貼ってください。
金鑰只存在這支手機的這個瀏覽器裡，只會送到 Claude 的伺服器（api.anthropic.com），不會放到網站上。拿到你手機的人用得到它，所以建議到 Claude Console 另外開一把手機專用的金鑰並設定花費上限，手機掉了就把那一把停用。|The key is stored only in this browser on this phone and sent only to Claude's server (api.anthropic.com), never to this website. Anyone holding your phone could use it, so create a separate phone-only key with a spending limit in the Claude Console, and disable it if you lose the phone.|キーはこのスマホのこのブラウザだけに保存し、Claude のサーバー（api.anthropic.com）にだけ送ります。このサイトには置きません。スマホを手にした人は使えてしまうので、Claude Console でスマホ専用のキーを作って利用上限を設定し、なくしたら無効にしてください。
正在打開鏡頭…|Opening the camera…|カメラを起動中…
改用拍照|Take a photo instead|写真で読み取る
返回|Back|戻る
鏡頭畫面|Camera view|カメラの映像
這不是電腦「手機金鑰」的 QR 碼|That is not the PC's “Phone key” QR code|パソコンの「スマホ用キー」の QR コードではありません
讀照片中…|Reading the photo…|写真を読み取り中…
照片裡讀不到 QR 碼。靠近一點、拍正、不要反光，再拍一次|No QR code found. Move closer, keep it straight, avoid glare and try again|写真から QR コードを読めません。近づいて、まっすぐ、反射を避けて撮り直してください
這張照片打不開，再拍一次|This photo cannot be opened. Take another|この写真は開けません。撮り直してください
對準電腦上的 QR 碼，讓它佔滿畫面的一半以上|Point at the QR code on the PC so it fills more than half the view|パソコンの QR コードに向け、画面の半分以上に映してください
沒有鏡頭的權限。可以按「改用拍照」，拍一張 QR 碼也行|No camera permission. You can press “Take a photo instead”|カメラの許可がありません。「写真で読み取る」でも読めます
鏡頭打不開。可以按「改用拍照」，拍一張 QR 碼也行|The camera cannot be opened. You can press “Take a photo instead”|カメラを起動できません。「写真で読み取る」でも読めます
番茄鐘|Focus timer|作業タイマー
累計|Total|合計
連續|Streak|連続
最長連續|Best streak|最長連続
# 天|# days|#日
# 小時|# h|#時間
# 分|# min|#分
# 小時 # 分|# h # min|#時間#分
還沒有紀錄。每做一輪作業就會記一筆（不到 10 秒的不記）。|No records yet. Each round is saved (rounds under 10 seconds are not).|まだ記録がありません。作業1回ごとに記録します（10秒未満は除く）。
看一個月|Month|1か月
看一週|Week|1週間
每天做了多久|Time per day|1日ごとの時間
每天做了多久（小時）|Hours per day|1日ごとの時間（時間）
每個任務|By task|作業内容ごと
每一輪|Each round|1回ごと
這段時間沒有紀錄|No records in this period|この期間の記録はありません
沒有寫任務|no task name|作業名なし
做完|done|完了
沒做完|stopped early|途中まで
手機|phone|スマホ
# 分　×#|# min  ×#|#分　×#
重來|Reset|やり直す
現在要做什麼（可以留空）|What are you working on? (optional)|今やること（空欄でも可）
任務|Task|作業内容
{}減少|Less {}|{}を減らす
{}增加|More {}|{}を増やす
作業|Work|作業
休息|Break|休憩
歷史紀錄|History|過去の記録
跟電腦同步|Sync with the PC|パソコンと同期
跟電腦連動|PC sync|パソコンとの連動
休息完了|Break is over|休憩終了
時間到，休息一下|Time's up. Take a break|時間です。休憩しましょう
休息中|On a break|休憩中
作業中|Working|作業中
休息暫停|Break paused|休憩 一時停止
作業暫停|Work paused|作業 一時停止
電腦：休息中 {}|PC: on a break {}|パソコン：休憩中 {}
電腦：作業中 {}|PC: working {}|パソコン：作業中 {}
開始作業|Start work|作業開始
去休息|Take a break|休憩する
繼續|Resume|再開
換作業|Switch to work|作業に切り替え
換休息|Switch to break|休憩に切り替え
作業 # 分|Work # min|作業 #分
休息 # 分|Break # min|休憩 #分
有 # 筆還沒傳到電腦|# not yet sent to the PC|パソコンに未送信 #件
每次從這裡連線到電腦，手機的紀錄和正在倒數的時間都會自動匯入電腦|Each time you connect to the PC from here, the phone's records and the running timer are copied to the PC|ここからパソコンに接続するたびに、スマホの記録と進行中の時間が自動でパソコンに入ります
跟電腦同步好了|Synced with the PC|パソコンと同期しました
搖晃時：趴下、掩護、穩住，護住頭和脖子。|During shaking: drop, cover, hold on, and protect your head and neck.|揺れたら：低く、隠れて、動かない。頭と首を守る。
・室內：趴低，躲到穩固的桌子下，抓緊桌腳。沒有桌子就離開窗戶、吊燈、櫥櫃，用雙手護住頭和脖子|・Indoors: get low under a sturdy table and hold its leg. With no table, move away from windows, lamps and cabinets and cover your head and neck|・屋内：低い姿勢で丈夫な机の下に入り、脚をつかむ。机がなければ窓・照明・棚から離れ、両手で頭と首を守る
・在床上：留在床上趴著，用枕頭護住頭|・In bed: stay there face down and protect your head with a pillow|・ベッド：うつ伏せのまま、枕で頭を守る
・在廚房：手邊關得到才關火，關不到就先保護自己|・In the kitchen: turn off the stove only if it is within reach. Otherwise protect yourself first|・台所：手が届くときだけ火を消す。届かなければまず身を守る
・在戶外：不要跑進室內。離開建築物旁、招牌、樹下|・Outdoors: do not run inside. Move away from buildings, signs and trees|・屋外：建物に駆け込まない。建物・看板・木から離れる
・開車：減速、開警示燈，停到空曠的地方，留在車裡等搖完|・Driving: slow down, turn on hazard lights, stop in an open area and stay in the car|・運転中：減速してハザードをつけ、開けた場所に停めて車内で待つ
・在電梯旁：不要進電梯|・Near a lift: do not get in|・エレベーターの近く：乗らない
・搖完以後：走樓梯，不搭電梯。房子有裂痕就到外面去|・Afterwards: use the stairs, not the lift. Go outside if the building is cracked|・揺れの後：エレベーターではなく階段で。建物にひびがあれば外へ
・在海邊、河口：馬上離開，往高處走|・On the coast or at a river mouth: leave at once for high ground|・海辺や河口：すぐ離れて高い所へ
來源：全民安全指引|Source: public safety guide|出典：台湾 全民安全指引
來源：氣象署|Source: CWA|出典：台湾気象署
來源：消防署|Source: Fire Agency|出典：台湾消防署
來源：災防科技中心|Source: NCDR|出典：台湾災害防救科技センター
來源：農村水保署警戒|Source: debris flow alerts|出典：台湾 土石流警戒
來源：核安會|Source: Nuclear Safety Commission|出典：台湾核能安全委員会
馬上離開海邊，往 3 樓以上的高處走，不要開車。|Leave the coast at once and go up to the 3rd floor or higher. Do not drive.|すぐ海辺を離れ、3階以上の高い所へ。車は使わない。
・往內陸、往高處走，堅固建築物的 3 樓以上|・Go inland and uphill, or to the 3rd floor or higher of a strong building|・内陸へ、高い所へ。丈夫な建物の3階以上
・看到海水突然後退，或遠處有一排白浪過來：馬上往高處跑|・If the sea suddenly pulls back or a line of white waves approaches: run to high ground|・海水が急に引いたり、遠くから白波の列が来たら：すぐ高い所へ走る
・不要開車，會塞住，也可能連車一起被沖走|・Do not drive. You may get stuck or be swept away with the car|・車は使わない。渋滞したり、車ごと流されることがある
・來不及跑到高處：抓緊大樹、鋼筋這類固定的東西|・If you cannot reach high ground: hold on to something fixed, such as a large tree|・高い所に間に合わないとき：大木や鉄筋など固定された物につかまる
・第一波過後不要回去，後面可能還有。聽到長聲 90 秒才是警報解除|・Do not go back after the first wave; more may follow. In Taiwan a 90-second long tone means all clear|・第1波の後も戻らない。続けて来ることがある。台湾では90秒の長いサイレンが警報解除の合図
待在家裡，不要外出。|Stay at home.|家にいて、外出しない。
・早點回家，不要外出。登山、露營取消或趕快下山|・Go home early and stay in. Cancel hiking or camping, or come down quickly|・早めに帰宅し外出しない。登山やキャンプは中止、または急いで下山
・關好門窗，收起陽台的花盆和會被吹走的東西|・Close doors and windows, and bring in plant pots and anything that could blow away|・戸や窓を閉め、ベランダの鉢など飛ばされる物をしまう
・準備手電筒、電池、行動電源、水和幾天的食物|・Prepare a torch, batteries, a power bank, water and a few days of food|・懐中電灯、電池、モバイルバッテリー、水、数日分の食料を用意
・住在低窪的地方：提早搬到高處|・In low-lying areas: move to higher ground early|・低い土地：早めに高い所へ移る
・住在山坡地：政府通知撤離就走，不要等|・On hillsides: leave as soon as you are told to evacuate|・山の斜面：避難の知らせがあったら待たずに出る
・颱風過後：積水下面可能有水溝、坑洞，不要硬闖|・After the typhoon: floodwater can hide ditches and holes. Do not wade through|・台風の後：水の下に溝や穴があるかもしれない。無理に進まない
淹水|Flooding|浸水
往高處走，不要硬闖積水。|Go to higher ground. Do not wade through floodwater.|高い所へ。水の中を無理に進まない。
・淹水二級警戒：再下雨，3 小時內可能開始淹|・Flood alert level 2: with more rain, flooding may start within 3 hours|・浸水2級警戒：雨が続くと3時間以内に浸水の恐れ
・淹水一級警戒：再下雨，可能已經開始淹|・Flood alert level 1: with more rain, flooding may already have started|・浸水1級警戒：雨が続けばすでに浸水が始まっている恐れ
・會淹進屋子時：先關掉電源|・If water may enter the house: switch off the power first|・家に水が入りそうなとき：まず電源を切る
・盡量不要外出，車子先移到安全的地方|・Avoid going out, and move the car somewhere safe first|・なるべく外出せず、車は先に安全な場所へ
・積水下面可能有水溝、坑洞，不要硬闖|・Floodwater can hide ditches and holes. Do not wade through|・水の下に溝や穴があるかもしれない。無理に進まない
往高處走，不要順著溪流的方向跑。|Go to higher ground. Do not run along the stream.|高い所へ。沢の流れに沿って逃げない。
・黃色警戒：準備好避難包和證件，隨時可以走|・Yellow alert: have your go-bag and ID ready to leave at any time|・黄色警戒：避難袋と身分証を用意し、いつでも出られるように
・紅色警戒：照公所和警消的指示，盡早撤離|・Red alert: follow officials' instructions and evacuate early|・赤色警戒：役所や警察・消防の指示に従い、早めに避難
・看到這些就馬上走：樹或電線桿傾斜、地面裂開、山上傳來隆隆聲、河水變濁夾著木頭|・Leave at once if you see: leaning trees or poles, cracks in the ground, rumbling from the hills, muddy water carrying wood|・次の兆候があればすぐ避難：木や電柱の傾き、地割れ、山鳴り、濁った川に流木
・往高處跑，不要順著溪流或土石流的方向跑|・Run uphill, not in the direction of the stream or debris flow|・高い所へ走る。沢や土石流の方向には逃げない
・離開溪流、山坡、排水溝和橋|・Keep away from streams, slopes, drains and bridges|・沢、斜面、排水溝、橋から離れる
核災|Nuclear|原子力
進到室內，關好門窗，等政府通知。|Go indoors, close doors and windows, and wait for official notices.|屋内に入り、戸や窓を閉め、政府の知らせを待つ。
・在室內：留在屋裡，關好門窗和通風設備，看電視或聽廣播|・Indoors: stay in, shut doors, windows and ventilation, and follow TV or radio|・屋内：家にとどまり、戸・窓・換気を閉め、テレビやラジオを確認
・在戶外：回家或進到最近的建築物，鋼筋水泥的最好|・Outdoors: go home or into the nearest building, ideally concrete|・屋外：帰宅するか最寄りの建物へ。鉄筋コンクリートが最適
・在車上：關上車窗，聽廣播|・In a car: close the windows and listen to the radio|・車内：窓を閉めてラジオを聴く
・碘片：政府通知才吃，不要自己先吃|・Iodine tablets: take them only when told to by the government|・ヨウ素剤：政府の指示があってから飲む。自己判断で飲まない
・通知疏散才走：關掉瓦斯和電器，帶簡單行李到指定地點|・Leave only when told to evacuate: turn off gas and appliances and take a small bag to the assigned place|・避難の指示が出たら移動：ガスと電気を切り、簡単な荷物で指定場所へ
下面只列適用{}的避難所。政府的通知跟這裡不一樣時，照政府的。|Only shelters for {} are listed below. If official instructions differ, follow them.|下には{}に対応する避難所だけを表示しています。政府の指示と違うときは政府に従ってください。
選一種災害，看該怎麼做和適合的避難所。沒有網路也能看。|Pick a disaster to see what to do and which shelters fit. Works offline.|災害を選ぶと、とるべき行動と合う避難所が見られます。ネットがなくても使えます。
相關報導|News|関連ニュース
連不上氣象署，會自動再試|CWA not available. Will retry|台湾気象署に接続できません。自動で再試行します
有寫到{}|Includes {}|{}を含む
沒有寫到{}|Does not include {}|{}は含まない
{} 發布|issued {}|{} 発表
現在沒有警特報|No warnings right now|現在、警報・注意報はありません
該怎麼做|What to do|どうすればいい？
大津波警報（最嚴重）|Major tsunami warning|大津波警報
津波警報|Tsunami warning|津波警報
津波注意報|Tsunami advisory|津波注意報
日本氣象廳發布海嘯警報|JMA has issued a tsunami warning|気象庁が津波警報を発表
# 級|intensity #|震度#
# 弱|# lower|#弱
# 強|# upper|#強
大約 # 秒後搖到{}|Shaking reaches {2} in about {1} s|約{1}秒後に{2}へ到達
大約 # 搖到{}|Shaking reached {2} at about {1}|{1} ごろ{2}へ到達
{}震度推估約 {}|Estimated intensity at {}: {}|{}の推定震度 約{}
資料通常晚幾分鐘，不是預警，以氣象署公布的為準|Data is usually a few minutes late. This is not an early warning; follow official reports|データは通常数分遅れます。緊急速報ではありません。公式発表に従ってください
地震　規模 #|Earthquake  M#|地震　M#
知道了|OK|OK
看詳細|Details|詳細
該怎麼做，去哪避難|What to do and where to go|行動と避難先を見る
日本發布海嘯警報|Tsunami warning in Japan|日本で津波警報
這是日本的警報。台灣有沒有，以氣象署公布的為準。|This warning is for Japan. For Taiwan, follow CWA.|これは日本の警報です。台湾については台湾気象署の発表に従ってください。
{}（手機時間）|{} (phone time)|{}（スマホの時刻）
深度|Depth|深さ
距離|Distance|距離
搖晃|Shaking|揺れ
震度|Intensity|震度
推估約 {}，實際可能差一兩級|About {} (estimate, may be off by 1–2)|推定 約{}（実際は1〜2違うことがあります）
日本氣象廳有發布海嘯警報|JMA has issued a tsunami warning|気象庁が津波警報を発表中
連不上，查不到。看官方公告|Not available. Check official notices|接続できません。公式発表を確認してください
日本氣象廳現在沒有海嘯警報|No JMA tsunami warning now|気象庁の津波警報は現在なし
台灣看氣象署|For Taiwan see CWA|台湾は台湾気象署へ
看下面的海嘯警報中心|See the Tsunami Warning Center below|下の津波警報センターを確認
重播地震波（10 倍速）|Replay the waves (10× speed)|地震波を再生（10倍速）
橘色是主要的搖晃，白色是先到的小震動。用距離推算，不是官方資料|Orange is the main shaking, white the small first tremor. Calculated from distance, not official data|オレンジは主な揺れ、白は先に来る小さな揺れ。距離からの計算で、公式情報ではありません
地震後 # 秒|# s after the quake|地震の#秒後
地震後 # 秒（現在）|# s after the quake (live)|地震の#秒後（現在）
海嘯警報中心|Tsunami Warning Center|津波警報センター
日本公布|JMA report|気象庁発表
最大震度 {}|Max intensity {}|最大震度 {}
{}內最大震度 {}|Max intensity in {}: {}|{}の最大震度 {}
改回用{}|Back to {}|{}に戻す
地震提醒和避難所都用你的位置算。下次打開會自動再讀一次，位置本身不會存起來。|Earthquake alerts and shelters use your location. It is read again next time and never stored.|地震の通知と避難所は現在地で計算します。次回開くと自動で再取得し、位置そのものは保存しません。
低溫特報|Cold warning|低温特報
高溫資訊|Heat advisory|高温情報
大雨特報|Heavy rain advisory|大雨特報
豪雨特報|Torrential rain warning|豪雨特報
濃霧特報|Dense fog warning|濃霧特報
陸上強風特報|Strong wind warning|陸上強風特報
長浪即時訊息|Swell notice|うねり情報
大雷雨即時訊息|Severe thunderstorm notice|激しい雷雨情報
海上颱風警報|Sea typhoon warning|海上台風警報
海上陸上颱風警報|Sea and land typhoon warning|海上・陸上台風警報
陸上颱風警報|Land typhoon warning|陸上台風警報
熱帶性低氣壓特報|Tropical depression advisory|熱帯低気圧特報
在電腦的頁面按「回手機版」，電腦的紀錄也會帶回來|Press “Back to phone version” on the PC's page to bring the PC's records back|パソコンのページで「スマホ版に戻る」を押すと、パソコンの記録も戻ってきます
讀不到歷史資料。剛看過別的地區時，要等一分鐘再按|History not available. If you just viewed another place, wait a minute|過去のデータを読めません。別の地域を見た直後は1分待ってください
這支手機的 iOS 太舊，看歷史資料要 iOS 16.4 以上|This iOS is too old. History needs iOS 16.4 or later|iOS が古すぎます。過去データには iOS 16.4 以上が必要です
讀不到歷史資料，檢查網路後再按一次|History not available. Check the network and try again|過去のデータを読めません。ネットを確認してもう一度
請輸入 # 到 # 的年份|Enter a year from # to #|# から # までの年を入力してください
歷史|History|過去
現在|Now|現在
{}　歷史氣溫和雨量|{}  Past temperature and rain|{}　過去の気温と雨量
歷史氣溫和雨量|Past temperature and rain|過去の気温と雨量
這個城市沒有歷史資料|No history for this city|この都市の過去データはありません
不比較|No comparison|比較しない
全部|All|すべて
全部年份|All years|全期間
# 年|#|#年
年份|Year|年
比較的年份|Year to compare|比較する年
一天最多雨|Wettest day|1日の最大雨量
雨最多的月|Wettest month|最多雨の月
整年雨量|Year total|年間雨量
最冷|Coldest|最低
最熱|Hottest|最高
最多 {}|max {}|最大 {}
# 個月不全|# months incomplete|#か月分が不完全
#（# 個月不全）|# (# months incomplete)|#（#か月分が不完全）
橘色是右邊那一欄|Orange is the right-hand column|オレンジは右の列
每個月的最高、最低（亮的是平均高低溫）和雨量，點月份看數字|Monthly high and low (bright = average range) and rain. Tap a month for numbers|月ごとの最高・最低（明るい部分は平均）と雨量。月をタップで数字
{} # 月|{} month #|{}#月
全部年份 # 月|All years, month #|全期間 #月
最高 {}|High {}|最高 {}
最低 {}|Low {}|最低 {}
平均 {} ~ {}|Average {} ~ {}|平均 {} ~ {}
跟另一年比較|Compare with another year|別の年と比べる
紀錄 {} ~ {}|Records {} ~ {}|記録 {} ~ {}
推算值，極端值可能差好幾度|Estimated. Extremes may be off by several degrees|推定値。極端な値は数度違うことがあります
測站資料|Station data|観測値
最早|Oldest|古い順
最新|Newest|新しい順
最強|Strongest|強い順
最弱|Weakest|弱い順
死亡最多|Most deaths|死者の多い順
有海嘯的|With tsunami|津波あり
排序|Sort|並べ替え
台灣附近|Near Taiwan|台湾付近
# 年 台灣附近規模 # 以上 # 次|#: {3} quakes of M{2}+ near Taiwan|{1}年 台湾付近 M{2}以上 {3}回
# 年 全球規模 # 以上 # 次|{1}: {3} quakes of M{2}+ worldwide|{1}年 全世界 M{2}以上 {3}回
6 以上 #|M6+: #|M6以上 #
7 以上 #|M7+: #|M7以上 #
有海嘯紀錄的 # 次|# with tsunami records|津波の記録あり #回
死亡和海嘯的資料沒有連上|Deaths and tsunami data not available|死者と津波のデータに接続できません
沒有海嘯紀錄|No tsunami records|津波の記録なし
這一年沒有紀錄|No records for this year|この年の記録はありません
死亡 # 人|# deaths|死者 #人
死亡|Deaths|死者
# 人|# people|#人
海嘯 # m|Tsunami # m|津波 # m
連不上地震歷史資料|Earthquake history not available|過去の地震データに接続できません
再試一次|Try again|もう一度
規模|Magnitude|規模
#（{}）|# ({})|#（{}）
芮氏規模|Richter|リヒター
矩規模|moment|モーメント
體波規模|body wave|実体波
表面波規模|surface wave|表面波
最大震度|Max intensity|最大震度
約 {} 級（國際 # 級換算，大約值）|About {} (from MMI #, approximate)|約{}（国際震度{2}から換算、概算）
約 {}（國際 # 級換算，大約值）|About {} (from MMI #, approximate)|約{}（国際震度{2}から換算、概算）
沒有紀錄|No record|記録なし
最高 # m，# 筆紀錄|Max # m, # records|最大 # m、記録#件
最高 # m，# 筆紀錄（抽樣顯示）|Max # m, # records (sampled)|最大 # m、記録#件（抜粋）
有，沒有浪高紀錄|Yes, no wave height recorded|あり（波高の記録なし）
震央|Epicenter|震央
各地測到的浪高：紅 3 m 以上，橘 1 m 以上，黃 0.3 m 以上|Measured wave heights: red 3 m+, orange 1 m+, yellow 0.3 m+|各地の波高：赤 3 m以上、オレンジ 1 m以上、黄 0.3 m以上
線是搖晃的範圍（國際震度 # 到 # 級），顏色越紅越強|Lines show shaking (MMI # to #); redder is stronger|線は揺れの範囲（国際震度 # から #）。赤いほど強い
海嘯測到的地方|Where the tsunami was measured|津波が観測された場所
# 時 # 分|# h # min|#時間#分
只列浪高最高的 60 個|Only the 60 highest are listed|波高の高い60件だけ表示
震度範圍|Shaking|震度の範囲
海嘯浪高|Wave heights|津波の高さ
資料：USGS、NOAA NCEI。地名是原始紀錄的英文|Data: USGS, NOAA NCEI|データ：USGS、NOAA NCEI。地名は元の記録の英語です
溫帶氣旋|Extratropical|温帯低気圧
強度不明|Unknown strength|強さ不明
熱帶低壓|Tropical depression|熱帯低気圧
熱帶風暴|Tropical storm|熱帯暴風雨
# 級颶風|Category # hurricane|カテゴリー#ハリケーン
輕度颱風|Tropical storm|台風
中度颱風|Typhoon|強い台風
強烈颱風|Strong typhoon|猛烈な台風
17 級以上|Force 17+|風力17以上
# 級風|Force #|風力#
未命名|Unnamed|名前なし
沒有風速紀錄|No wind record|風速の記録なし
西北太平洋|NW Pacific|北西太平洋
這一年還沒有紀錄|No records for this year yet|この年の記録はまだありません
路徑更新到 #|Tracks updated to #|進路は # まで更新済み
路徑整理到 2027/1/1|Tracks compiled to 2027/1/1|進路は 2027/1/1 まで整理済み
下載最新路徑（約 12 MB）|Download latest tracks (about 12 MB)|最新の進路をダウンロード（約12 MB）
下載中…|Downloading…|ダウンロード中…
下載失敗，再試一次|Download failed. Try again|ダウンロード失敗。もう一度
# 年 西北太平洋 # 個，中度以上 #，強烈 #|{1}, NW Pacific: {2} storms, {3} typhoons, {4} strong|{1}年 北西太平洋 {2}個、強い以上 {3}、猛烈 {4}
# 年 全球 # 個，中度以上 #，強烈 #|{1}, worldwide: {2} storms, {3} typhoons, {4} strong|{1}年 全世界 {2}個、強い以上 {3}、猛烈 {4}
最強 {}|Strongest: {}|最強 {}
前 6 小時|6 hours earlier|6時間前
後 6 小時|6 hours later|6時間後
前一年|Previous year|前の年
後一年|Next year|次の年
2000 年 2 月以前沒有彩色衛星雲圖|No colour satellite images before Feb 2000|2000年2月より前のカラー衛星画像はありません
看這時候的衛星雲圖|See the satellite image for this time|この時の衛星画像を見る
沒有拿到雲圖，再試一次|No image received. Try again|画像を取得できません。もう一度
可以滑動和放大。拍攝大約 {}（手機時間），一天一張。黑色的地方那天沒拍到。圖：NASA GIBS|Drag and zoom. Taken about {} (phone time), one per day. Black areas were not captured that day. Image: NASA GIBS|動かして拡大できます。撮影は {} ごろ（スマホの時刻）、1日1枚。黒い部分はその日撮影されていません。画像：NASA GIBS
點路徑上的點，或按左右鍵看每 6 小時（手機時間）|Tap a point on the track, or use the buttons, to see every 6 hours (phone time)|進路上の点をタップするか、左右のボタンで6時間ごとに表示（スマホの時刻）
全部時間|All times|すべての時刻
資料：NOAA IBTrACS|Data: NOAA IBTrACS|データ：NOAA IBTrACS
方位|Compass|方位
俯視|Top view|俯瞰
日出|Sunrise|日の出
日落|Sunset|日の入
太陽系|Solar Sys|太陽系
北|N|北
東北|NE|北東
東|E|東
東南|SE|南東
南|S|南
西南|SW|南西
西|W|西
西北|NW|北西
北北東|NNE|北北東
東北東|ENE|東北東
東南東|ESE|東南東
南南東|SSE|南南東
南南西|SSW|南南西
西南西|WSW|西南西
西北西|WNW|西北西
北北西|NNW|北北西
往前 {}|Back {}|{} 前へ
往後 {}|Forward {}|{} 後へ
回到現在|Back to now|現在に戻る
日期和時間|Date and time|日付と時刻
只能算 1800 到 2050 年|Only 1800 to 2050 can be calculated|計算できるのは1800年から2050年まで
{}時間，左右鍵一次 {}，點中間改日期。|{} time. The side buttons move {}; tap the middle to change the date.|{}の時刻。左右のボタンで{}ずつ、中央をタップで日付変更。
{}的星星|A star in {}|{}の星
{} 已經落到地平線下|{} is below the horizon|{} は地平線の下です
{}（{}）　{}方　高度 # 度|{} ({})  {}, altitude #°|{}（{}）　{}の方角　高度#度
{}　{}方　高度 # 度|{}  {}, altitude #°|{}　{}の方角　高度#度
現在是白天，要晚上才看得到|It is daytime now. Stars are visible at night|今は昼です。夜になると見えます
這時候是白天|It is daytime at this time|この時刻は昼です
現在{}，可能看不到。點星星看名字|{} now, so stars may be hidden. Tap a star for its name|今は{}なので見えないかもしれません。星をタップで名前
點星星看名字|Tap a star for its name|星をタップで名前
抬頭看天空的樣子：圓心是頭頂，邊緣是地平線，左邊是東。|The sky as you look up: the centre is overhead, the edge is the horizon, and east is on the left.|見上げた空：中心が頭の真上、端が地平線、左が東です。
行星的方位（點一下看詳細）|Where the planets are (tap for details)|惑星の方角（タップで詳細）
地平線上|above horizon|地平線の上
地平線下|below horizon|地平線の下
{} #°|{} #°|{} #°
從北方往下看，逆時針繞太陽。距離沒有照比例。點行星看詳細。|Seen from the north, orbiting the Sun anticlockwise. Distances are not to scale. Tap a planet for details.|北から見下ろした図。太陽を反時計回りに回ります。距離は縮尺通りではありません。惑星をタップで詳細。
隔天 #|next day #|翌日 #
{}　亮 #|{}  # lit|{}　輝面 #
農曆月的|Lunar day|旧暦の日付
第 # 天（約）|Day # (approx.)|#日ごろ
月出|Moonrise|月の出
月落|Moonset|月の入
下次滿月|Next full moon|次の満月
下次新月|Next new moon|次の新月
現在位置|Position now|現在の位置
這時位置|Position then|この時の位置
{}方 高度 # 度|{}, altitude #°|{}の方角 高度#度
在地平線下|Below the horizon|地平線の下
點小月亮換日期。時間可能差幾分鐘。|Tap a small moon to change the date. Times may be off by a few minutes.|小さな月をタップで日付変更。時刻は数分ずれることがあります。
離日出還有 {}|{} until sunrise|日の出まで {}
離日落還有 {}|{} until sunset|日の入まで {}
日期|Date|日付
天亮|Dawn|夜明け
天黑|Dusk|日暮れ
太陽最高|Sun highest|南中
#，# 度|#, #°|#、#度
白天|Daylight|昼の長さ
天亮、天黑是太陽在地平線下 6 度的時候。跟實際大約差一、兩分鐘，山和高樓擋住的不算。|Dawn and dusk are when the Sun is 6° below the horizon. Accurate to a minute or two, ignoring hills and buildings.|夜明けと日暮れは太陽が地平線の下6度のとき。誤差は1〜2分ほどで、山や建物の影は含みません。
# 兆公里|# trillion km|#兆 km
# 億公里|#00 million km|#億 km
# 萬公里|#0,000 km|#万 km
# AU（{}）|# AU ({})|# AU（{}）
地球的 # 倍|# × Earth|地球の#倍
# 公克/立方公分|# g/cm³|# g/cm³
直徑|Diameter|直径
質量|Mass|質量
表面重力|Surface gravity|表面重力
密度|Density|密度
自轉一圈|One rotation|自転周期
{}（反方向）|{} (retrograde)|{}（逆回転）
公轉一圈|One orbit|公転周期
逃逸速度|Escape velocity|脱出速度
# 公里/秒|# km/s|# km/s
平均離太陽|Mean distance from Sun|太陽からの平均距離
現在離太陽|Distance from Sun now|太陽からの現在の距離
現在離地球|Distance from Earth now|地球からの現在の距離
已知衛星|Known moons|既知の衛星
# 顆|#|#個
繞著|Orbits|公転の中心
平均距離|Mean distance|平均距離
發現年份|Discovered|発見年
發現者|Discovered by|発見者
暫定編號|Provisional name|仮符号
離太陽|Distance from Sun|太陽からの距離
50～約 1,000 AU|50 to ~1,000 AU|50～約1,000 AU
約 120 AU 以內|within ~120 AU|約120 AU 以内
約 2,000～100,000 AU|~2,000 to 100,000 AU|約2,000～100,000 AU
注意|Note|注意
這是理論，還沒有人直接看到過|This is a theory; no one has seen it directly|理論上の存在で、まだ直接観測されていません
狀態|Status|状態
已結束|Ended|終了
運作中|Operating|運用中
{}（{} 核對）|{} (checked {})|{}（{} 確認）
位置|Position|位置
在地球軌道上|In Earth orbit|地球周回軌道上
NASA 的資料只到 {}|NASA data ends {}|NASA のデータは {} まで
約 {}|about {}|約 {}
訊號走到地球|Signal time to Earth|地球への信号の到達
# 秒|# s|#秒
# 分鐘|# min|#分
速度|Speed|速度
約 # 公里/秒（對太陽）|about # km/s (relative to the Sun)|約 # km/s（太陽に対して）
位置日期|Position date|位置の日付
{}（之後沒有資料）|{} (no data after)|{}（以降データなし）
內側|Inner|内側
外側|Outer|外側
奧爾特雲（理論）|Oort cloud (theory)|オールトの雲（理論）
太陽圈|Heliosphere|太陽圏
這附近有|Near here|この付近
點圖上的點看詳細。綠色十字是運作中的探測器，暗色是已結束；紫色是矮行星。一片小點是示意圖，距離照比例。|Tap a dot for details. Green crosses are working probes, dim ones have ended; purple marks dwarf planets. Clouds of small dots are illustrative. Distances are to scale.|点をタップで詳細。緑の十字は運用中の探査機、暗いものは終了、紫は準惑星。小さな点の集まりはイメージです。距離は縮尺通り。
點圖上的點看詳細。綠色十字是運作中的探測器，暗色是已結束；紫色是矮行星。一片小點是示意圖，越外面壓縮越多。|Tap a dot for details. Green crosses are working probes, dim ones have ended; purple marks dwarf planets. Clouds of small dots are illustrative. Outer distances are compressed.|点をタップで詳細。緑の十字は運用中の探査機、暗いものは終了、紫は準惑星。小さな点の集まりはイメージです。外側ほど縮めてあります。
點圖上的點看詳細。綠色十字是運作中的探測器，暗色是已結束；紫色是矮行星。一片小點是示意圖，越外面壓縮很多；奧爾特雲還沒有人直接看到過。|Tap a dot for details. Green crosses are working probes, dim ones have ended; purple marks dwarf planets. Clouds of small dots are illustrative. Outer distances are heavily compressed; no one has seen the Oort cloud directly.|点をタップで詳細。緑の十字は運用中の探査機、暗いものは終了、紫は準惑星。小さな点の集まりはイメージです。外側ほど大きく縮めてあり、オールトの雲はまだ直接観測されていません。
太陽和行星|Sun and planets|太陽と惑星
矮行星|Dwarf planets|準惑星
區域|Regions|領域
探測器|Probes|探査機
主要|Main|主なもの
全部 #|All #|すべて #
直徑 {}|Diameter {}|直径 {}
照片讀取中…|Loading photo…|写真を読み込み中…
介紹讀取中…|Loading article…|解説を読み込み中…
數據：NASA JPL，{} 整理|Data: NASA JPL, compiled {}|データ：NASA JPL、{} 整理
衛星（#）|Moons (#)|衛星（#）
衛星|Moon|衛星
{}的衛星|Moons of {}|{}の衛星
連不上維基百科，介紹和照片要有網路才看得到。|Wikipedia is not available. Articles and photos need a network.|ウィキペディアに接続できません。解説と写真にはネットが必要です。
沒有照片|No photo|写真なし
維基百科沒有它的介紹。|Wikipedia has no article about it.|ウィキペディアに解説がありません。
照片讀不到，等一下再打開看看|The photo could not be loaded. Try again later|写真を読み込めません。後でもう一度
點一下看清楚的原圖|Tap for the clear original|タップで元の画像
點一下變回像素風|Tap for pixel style|タップでピクセル風に戻す
圖：{}|Image: {}|画像：{}
它沒有自己的條目，這是「{}」的介紹。|It has no article of its own. This is the article on “{}”.|単独の記事がないため、「{}」の解説です。
沒有中文介紹，這是英文版。|No article in your language. This is the English one.|日本語の解説がないため、英語版です。
介紹：維基百科（CC BY-SA 4.0）|Article: Wikipedia (CC BY-SA 4.0)|解説：ウィキペディア（CC BY-SA 4.0）
{} 編輯|edited {}|{} 編集
看原文|Read the original|元の記事
照片出處|Photo source|写真の出典
月亮|Moon|月
經典|Classic|クラシック
晴天|Sunny|晴れ
多雲|Cloudy|くもり
陰天|Overcast|曇天
起霧|Fog|霧
降雨|Rain|雨
下雪|Snow|雪
雷雨|Thunder|雷雨
毛毛雨|Drizzle|霧雨
基隆市|Keelung|基隆市
台北市|Taipei|台北市
新北市|New Taipei|新北市
桃園市|Taoyuan|桃園市
新竹市|Hsinchu City|新竹市
新竹縣|Hsinchu County|新竹県
苗栗縣|Miaoli|苗栗県
台中市|Taichung|台中市
彰化縣|Changhua|彰化県
南投縣|Nantou|南投県
雲林縣|Yunlin|雲林県
嘉義市|Chiayi City|嘉義市
嘉義縣|Chiayi County|嘉義県
台南市|Tainan|台南市
高雄市|Kaohsiung|高雄市
屏東縣|Pingtung|屏東県
宜蘭縣|Yilan|宜蘭県
花蓮縣|Hualien|花蓮県
台東縣|Taitung|台東県
澎湖縣|Penghu|澎湖県
金門縣|Kinmen|金門県
連江縣|Lienchiang|連江県
連江|Lienchiang|連江
東京都|Tokyo|東京都
大阪府|Osaka|大阪府
福岡県|Fukuoka|福岡県
北海道|Hokkaido|北海道
沖縄県|Okinawa|沖縄県
1 天|1 day|1日
氣溫 {}|Temperature {}|気温 {}
# m/s（# 級）|# m/s (force #)|# m/s（風力#）
# m/s（12 級以上）|# m/s (force 12+)|# m/s（風力12以上）
陣風 {}|Gusts {}|最大瞬間 {}
陣風|Gusts|最大瞬間風速
北風|N wind|北の風
北北東風|NNE wind|北北東の風
東北風|NE wind|北東の風
東北東風|ENE wind|東北東の風
東風|E wind|東の風
東南東風|ESE wind|東南東の風
東南風|SE wind|南東の風
南南東風|SSE wind|南南東の風
南風|S wind|南の風
南南西風|SSW wind|南南西の風
西南風|SW wind|南西の風
西南西風|WSW wind|西南西の風
西風|W wind|西の風
西北西風|WNW wind|西北西の風
西北風|NW wind|北西の風
北北西風|NNW wind|北北西の風
沒有可靠資料|no reliable data|信頼できる記録なし
觀星|Sky|星空
風暴|TC|台風
中文|Chinese|中国語
行星|Plan|惑星
（已經在清單裡）|(already in your list)|（追加済み）
播放|Play|再生
其他城市（Open-Meteo 推算）|Other cities (Open-Meteo estimate)|ほかの都市（Open-Meteo の推定）
（沒有寫任務）|(no task)|（作業名なし）
增加|more|増やす
減少|less|減らす
台北|Taipei|台北
新北|New Taipei|新北
基隆|Keelung|基隆
桃園|Taoyuan|桃園
新竹|Hsinchu|新竹
苗栗|Miaoli|苗栗
台中|Taichung|台中
彰化|Changhua|彰化
南投|Nantou|南投
雲林|Yunlin|雲林
嘉義|Chiayi|嘉義
台南|Tainan|台南
高雄|Kaohsiung|高雄
屏東|Pingtung|屏東
宜蘭|Yilan|宜蘭
花蓮|Hualien|花蓮
台東|Taitung|台東
澎湖|Penghu|澎湖
金門|Kinmen|金門
馬祖|Matsu|馬祖
東京|Tokyo|東京
大阪|Osaka|大阪
福岡|Fukuoka|福岡
札幌|Sapporo|札幌
沖繩|Okinawa|沖縄
首爾|Seoul|ソウル
香港|Hong Kong|香港
新加坡|Singapore|シンガポール
曼谷|Bangkok|バンコク
洛杉磯|Los Angeles|ロサンゼルス
紐約|New York|ニューヨーク
倫敦|London|ロンドン
雪梨|Sydney|シドニー
奧克蘭|Auckland|オークランド
墨爾本|Melbourne|メルボルン
檀香山|Honolulu|ホノルル
溫哥華|Vancouver|バンクーバー
巴黎|Paris|パリ
柏林|Berlin|ベルリン
冰島|Reykjavik|アイスランド
杜拜|Dubai|ドバイ
開羅|Cairo|カイロ
開普敦|Cape Town|ケープタウン
聖保羅|Sao Paulo|サンパウロ
利馬|Lima|リマ
獵戶座|Orion|オリオン座
北斗七星|Big Dipper|北斗七星
小熊座|Little Dipper|こぐま座
仙后座|Cassiopeia|カシオペヤ座
天鵝座|Cygnus|はくちょう座
天琴座|Lyra|こと座
天鷹座|Aquila|わし座
天蠍座|Scorpius|さそり座
人馬座|Sagittarius|いて座
獅子座|Leo|しし座
室女座|Virgo|おとめ座
牧夫座|Bootes|うしかい座
北冕座|Corona Borealis|かんむり座
雙子座|Gemini|ふたご座
金牛座|Taurus|おうし座
御夫座|Auriga|ぎょしゃ座
大犬座|Canis Major|おおいぬ座
小犬座|Canis Minor|こいぬ座
飛馬座|Pegasus|ペガスス座
仙女座|Andromeda|アンドロメダ座
英仙座|Perseus|ペルセウス座
白羊座|Aries|おひつじ座
南十字座|Southern Cross|みなみじゅうじ座
半人馬座|Centaurus|ケンタウルス座
烏鴉座|Corvus|からす座
船底座|Carina|りゅうこつ座
波江座|Eridanus|エリダヌス座
南魚座|Piscis Austrinus|みなみのうお座
長蛇座|Hydra|うみへび座
鯨魚座|Cetus|くじら座
蛇夫座|Ophiuchus|へびつかい座
天鶴座|Grus|つる座
孔雀座|Pavo|くじゃく座
參宿四|Betelgeuse|ベテルギウス
參宿七|Rigel|リゲル
參宿五|Bellatrix|ベラトリックス
參宿二|Alnilam|アルニラム
天樞|Dubhe|ドゥーベ
玉衡|Alioth|アリオト
開陽|Mizar|ミザール
搖光|Alkaid|アルカイド
北極星|Polaris|北極星
帝星|Kochab|コカブ
王良四|Schedar|シェダル
天津四|Deneb|デネブ
輦道增七|Albireo|アルビレオ
織女星|Vega|ベガ
牛郎星|Altair|アルタイル
心宿二|Antares|アンタレス
尾宿八|Shaula|シャウラ
箕宿三|Kaus Australis|カウス・アウストラリス
斗宿四|Nunki|ヌンキ
軒轅十四|Regulus|レグルス
五帝座一|Denebola|デネボラ
角宿一|Spica|スピカ
大角星|Arcturus|アークトゥルス
北河二|Castor|カストル
北河三|Pollux|ポルックス
畢宿五|Aldebaran|アルデバラン
五車五|Elnath|エルナト
昴宿星團|Pleiades|すばる
五車二|Capella|カペラ
天狼星|Sirius|シリウス
弧矢七|Adhara|アダラ
南河三|Procyon|プロキオン
室宿一|Markab|マルカブ
危宿三|Enif|エニフ
壁宿二|Alpheratz|アルフェラッツ
天船三|Mirfak|ミルファク
大陵五|Algol|アルゴル
婁宿三|Hamal|ハマル
十字架二|Acrux|アクルックス
南門二|Alpha Centauri|アルファ・ケンタウリ
馬腹一|Hadar|ハダル
老人星|Canopus|カノープス
水委一|Achernar|アケルナル
北落師門|Fomalhaut|フォーマルハウト
星宿一|Alphard|アルファルド
土司空|Diphda|ディフダ
候|Rasalhague|ラスアルハゲ
鶴一|Alnair|アルナイル
孔雀十一|Peacock|ピーコック
太陽|Sun|太陽
水星|Mercury|水星
金星|Venus|金星
地球|Earth|地球
火星|Mars|火星
木星|Jupiter|木星
土星|Saturn|土星
天王星|Uranus|天王星
海王星|Neptune|海王星`;
// 太陽系天體的日文：英文|日文|日文維基百科的條目（跟名字相同就不寫）
const JASKY=`sunSun|太陽
planetMercury|水星
planetVenus|金星
planetEarth|地球
planetMars|火星
planetJupiter|木星
planetSaturn|土星
planetUranus|天王星
planetNeptune|海王星
dwarfCeres|ケレス|ケレス (準惑星)
dwarfPluto|冥王星
dwarfHaumea|ハウメア|ハウメア (準惑星)
dwarfMakemake|マケマケ|マケマケ (準惑星)
dwarfEris|エリス|エリス (準惑星)
regionAsteroid belt|小惑星帯
regionJupiter trojans|木星トロヤ群|木星のトロヤ群
regionKuiper belt|カイパーベルト|エッジワース・カイパーベルト
regionScattered disc|散乱円盤|散乱円盤天体
regionHeliosphere|太陽圏
regionOort cloud|オールトの雲
probeVoyager 1|ボイジャー1号
probeVoyager 2|ボイジャー2号
probeNew Horizons|ニューホライズンズ|ニュー・ホライズンズ
probePioneer 10|パイオニア10号
probePioneer 11|パイオニア11号
probeParker Solar Probe|パーカー太陽探査機|パーカー・ソーラー・プローブ
probeSolar Orbiter|ソーラー・オービター
probeSTEREO-A|STEREO-A|STEREO
probeBepiColombo|ベピコロンボ|ベピ・コロンボ
probeJuno|ジュノー|ジュノー (探査機)
probeJUICE|JUICE|木星氷衛星探査計画
probeEuropa Clipper|エウロパ・クリッパー
probeLucy|ルーシー|ルーシー (探査機)
probePsyche|サイキ|サイキ (宇宙機)
probeHera|ヘラ|Hera (探査機)
probeOSIRIS-APEX|オサイリス・エイペックス|オサイリス・レックス
probeHayabusa2|はやぶさ2
probeMars Reconnaissance Orbiter|MRO|マーズ・リコネッサンス・オービター
probeMars Express|マーズ・エクスプレス
probeTrace Gas Orbiter|TGO
probeCuriosity|キュリオシティ|キュリオシティ (探査車)
probePerseverance|パーサヴィアランス
probeJames Webb Space Telescope|ウェッブ宇宙望遠鏡|ジェイムズ・ウェッブ宇宙望遠鏡
probeEuclid|ユークリッド|ユークリッド (宇宙望遠鏡)
probeSOHO|SOHO|SOHO (探査機)
probeHubble Space Telescope|ハッブル宇宙望遠鏡
probeLunar Reconnaissance Orbiter|LRO|ルナー・リコネサンス・オービター
probeDawn|ドーン|ドーン (探査機)
probeKepler|ケプラー|ケプラー (探査機)
probeSpitzer|スピッツァー|スピッツァー宇宙望遠鏡
probeUlysses|ユリシーズ|ユリシーズ (探査機)
probeGaia|ガイア|ガイア計画
probeInSight|インサイト|インサイト (探査機)
probe2001 Mars Odyssey|2001マーズ・オデッセイ
probeMAVEN|MAVEN
moonDysnomia|ディスノミア|ディスノミア (衛星)
moonMoon|月
moonKerberos|ケルベロス|ケルベロス (衛星)
moonNix|ニクス|ニクス (衛星)
moonHydra|ヒドラ|ヒドラ (衛星)
moonHermippe|ヘルミッペ|ヘルミッペ (衛星)
moonThyone|スィオネ|スィオネ (衛星)
moonIo|イオ|イオ (衛星)
moonCallisto|カリスト|カリスト (衛星)
moonSycorax|シコラクス|シコラクス (衛星)
moonMargaret|マーガレット|マーガレット (衛星)
moonProspero|プロスペロー|プロスペロー (衛星)
moonSetebos|セティボス|セティボス (衛星)
moonEupheme|S/2003 J 3|Eupheme (衛星)
moonS/2003 J 18||S/2003 J 18
moonS/2003 J 10||S/2003 J 10
moonTitan|タイタン|タイタン (衛星)
moonThemisto|テミスト|テミスト (衛星)
moonFrancisco|フランシスコ|フランシスコ (衛星)
moonCaliban|キャリバン|キャリバン (衛星)
moonStephano|ステファノー|ステファノー (衛星)
moonTrinculo|トリンキュロー|トリンキュロー (衛星)
moonStyx|ステュクス|ステュクス (衛星)
moonDia|ディア|ディア (衛星)
moonS/2003 J 12||S/2003 J 12
moonMetis|メティス|メティス (衛星)
moonAdrastea|アドラステア|アドラステア (衛星)
moonThebe|テーベ|テーベ (衛星)
moonS/2004 S 6||S/2004 S 6
moonS/2004 S 4||S/2004 S 4
moonS/2004 S 3||S/2004 S 3
moonAnanke|アナンケ|アナンケ (衛星)
moonEnceladus|エンケラドゥス|エンケラドゥス (衛星)
moonTitania|チタニア|チタニア (衛星)
moonOberon|オベロン|オベロン (衛星)
moonLysithea|リシテア|リシテア (衛星)
moonElara|エララ|エララ (衛星)
moonCarpo|カルポ|カルポ (衛星)
moonEuanthe|エウアンテ|エウアンテ (衛星)
moonEuporie|エウポリエ|エウポリエ (衛星)
moonThelxinoe|テルクシノエ|テルクシノエ (衛星)
moonHalimede|ハリメデ|ハリメデ (衛星)
moonSao|サオ|サオ (衛星)
moonLaomedeia|ラオメデイア|ラオメデイア (衛星)
moonPsamathe|プサマテ|プサマテ (衛星)
moonNeso|ネソ|ネソ (衛星)
moonS/2003 J 9||S/2003 J 9
moonEirene|S/2003 J 5|Eirene (衛星)
moonJupiter LXXIII|S/2003 J 2
moonS/2003 J 4||S/2003 J 4
moonS/2003 J 19||S/2003 J 19
moonS/2003 J 16||S/2003 J 16
moonEuropa|エウロパ|エウロパ (衛星)
moonGanymede|ガニメデ|ガニメデ (衛星)
moonAmalthea|アマルテア|アマルテア (衛星)
moonLeda|レダ|レダ (衛星)
moonHimalia|ヒマリア|ヒマリア (衛星)
moonFerdinand|ファーディナンド|ファーディナンド (衛星)
moonThalassa|タラッサ|タラッサ (衛星)
moonDespina|デスピナ|デスピナ (衛星)
moonGalatea|ガラテア|ガラテア (衛星)
moonLarissa|ラリッサ|ラリッサ (衛星)
moonS/2017 J 5||S/2017 J 5
moonS/2017 J 8||S/2017 J 8
moonS/2017 J 3||S/2017 J 3
moonS/2017 J 6||S/2017 J 6
moonS/2017 J 7||S/2017 J 7
moonGridr|S/2004 S 20|Gridr (衛星)
moonS/2004 S 21||S/2004 S 21
moonAngrboda|S/2004 S 22|Angrboda (衛星)
moonSkrymir|S/2004 S 23|Skrymir (衛星)
moonS/2004 S 24||S/2004 S 24
moonGerd|S/2004 S 25|Gerd (衛星)
moonHyperion|ヒペリオン|ヒペリオン (衛星)
moonKalyke|カリュケ|カリュケ (衛星)
moonPhilophrosyne|S/2003 J 15|Philophrosyne (衛星)
moonS/2003 J 23||S/2003 J 23
moonJupiter LI|S/2010 J 1
moonJupiter LII|S/2010 J 2
moonS/2011 J 1||S/2011 J 1
moonS/2011 J 2||S/2011 J 2
moonThemis|テミス|テミス (衛星)
moonUmbriel|ウンブリエル
moonAriel|アリエル|アリエル (衛星)
moonMiranda|ミランダ|ミランダ (衛星)
moonTriton|トリトン|トリトン (衛星)
moonCharon|カロン|カロン (衛星)
moonHelike|ヘリケ|ヘリケ (衛星)
moonOrthosie|オーソシエ|オーソシエ (衛星)
moonIocaste|イオカステ|イオカステ (衛星)
moonPraxidike|プラクシディケ|プラクシディケ (衛星)
moonHarpalyke|ハルパリケ|ハルパリケ (衛星)
moonMneme|ムネメ|ムネメ (衛星)
moonS/2009 S 1||S/2009 S 1
moonS/2007 S 2||S/2007 S 2
moonS/2007 S 3||S/2007 S 3
moonS/2018 J 4||S/2018 J 4
moonS/2004 S 43||S/2004 S 43
moonBianca|ビアンカ|ビアンカ (衛星)
moonCressida|クレシダ|クレシダ (衛星)
moonDesdemona|デズデモーナ|デズデモーナ (衛星)
moonJuliet|ジュリエット|ジュリエット (衛星)
moonRosalind|ロザリンド|ロザリンド (衛星)
moonPortia|ポーシャ|ポーシャ (衛星)
moonCupid|キューピッド|キューピッド (衛星)
moonArche|アーケ|アルケ (衛星)
moonIsonoe|イソノエ|イソノエ (衛星)
moonSinope|シノーペ|シノーペ (衛星)
moonAutonoe|アウトノエ|アウトノエ (衛星)
moonSponde|スポンデ|スポンデ (衛星)
moonKore|コレ|コレ (衛星)
moonMegaclite|メガクリテ|メガクリテ (衛星)
moonS/2004 S 26||S/2004 S 26
moonEggther|S/2004 S 27|Eggther (衛星)
moonS/2004 S 28||S/2004 S 28
moonS/2004 S 29||S/2004 S 29
moonBeli|S/2004 S 30|Beli (衛星)
moonS/2004 S 31||S/2004 S 31
moonGunnlod|S/2004 S 32|Gunnlod (衛星)
moonThiazzi|S/2004 S 33|Thiazzi (衛星)
moonS/2004 S 34||S/2004 S 34
moonAlvaldi|S/2004 S 35|Alvaldi (衛星)
moonS/2004 S 36||S/2004 S 36
moonS/2004 S 37||S/2004 S 37
moonGeirrod|S/2004 S 38|Geirrod (衛星)
moonS/2004 S 39||S/2004 S 39
moonS/2003 J 24||S/2003 J 24
moonS/2019 S 1||S/2019 S 1
moonDione|ディオネ|ディオネ (衛星)
moonTethys|テティス|テティス (衛星)
moonRhea|レア|レア (衛星)
moonCordelia|コーディリア|コーディリア (衛星)
moonOphelia|オフィーリア|オフィーリア (衛星)
moonCarme|カルメ|カルメ (衛星)
moonCallirrhoe|カリロエ|カリロエ (衛星)
moonEurydome|エウリドメ|エウリドメ (衛星)
moonPasithee|パシテー|パシテー (衛星)
moonCyllene|キレーネ|キレーネ (衛星)
moonEukelade|エウケラデ|エウケラデ (衛星)
moonHegemone|ヘゲモネ|ヘゲモネ (衛星)
moonPasiphae|パシファエ|パシファエ (衛星)
moonHippocamp|ヒッポカンプ|ヒッポカンプ (衛星)
moonS/2015 (136472) 1||S/2015 (136472) 1
moonS/2016 J 1||S/2016 J 1
moonS/2017 J 1||S/2017 J 1
moonValetudo|S/2016 J 2|バレトゥードー (衛星)
moonPandia|S/2017 J 4|Pandia (衛星)
moonErsa|S/2018 J 1|Ersa (衛星)
moonS/2017 J 9||S/2017 J 9
moonS/2017 J 2||S/2017 J 2
moonPhobos|フォボス|フォボス (衛星)
moonDeimos|ダイモス|ダイモス (衛星)
moonMimas|ミマス|ミマス (衛星)
moonHerse|ヘルセ|ヘルセ (衛星)
moonAitne|アイトネ|アイトネ (衛星)
moonKale|カレ|カレ (衛星)
moonTaygete|タイゲテ|タイゲテ (衛星)
moonChaldene|カルデネ|カルデネ (衛星)
moonErinome|エリノメ|エリノメ (衛星)
moonAoede|アオエデ|アオエデ (衛星)
moonKallichore|カリコレ|カリコレ (衛星)
moonBelinda|ベリンダ|ベリンダ (衛星)
moonPuck|パック|パック (衛星)
moonPerdita|ペルディータ|ペルディータ (衛星)
moonMab|マブ|マブ (衛星)
moonNaiad|ナイアド|ナイアド (衛星)
moonNereid|ネレイド|ネレイド (衛星)
moonDaphnis|ダフニス|ダフニス (衛星)
moonAtlas|アトラス|アトラス (衛星)
moonPan|パン|パン (衛星)
moonPrometheus|プロメテウス|プロメテウス (衛星)
moonPandora|パンドラ|パンドラ (衛星)
moonEpimetheus|エピメテウス|エピメテウス (衛星)
moonThrymr|スリュムル|スリュムル (衛星)
moonHati|ハティ|ハティ (衛星)
moonS/2006 S 3||S/2006 S 3
moonFenrir|フェンリル|フェンリル (衛星)
moonFornjot|フォルニョート|フォルニョート (衛星)
moonSurtur|スルト|スルト (衛星)
moonYmir|ユミル|ユミル (衛星)
moonLoge|ロゲ|ロゲ (衛星)
moonKari|カーリ|カーリ (衛星)
moonS/2004 S 46||S/2004 S 46
moonS/2002 N 5||S/2002 N 5
moonS/2023 U 1||S/2023 U 1
moonS/2021 N 1||S/2021 N 1
moonProteus|プロテウス|プロテウス (衛星)
moonJanus|ヤヌス|ヤヌス (衛星)
moonAegaeon|アイガイオン|アイガイオン (衛星)
moonMethone|メトネ|メトネ (衛星)
moonAnthe|アンテ|アンテ (衛星)
moonPallene|パレネ|パレネ (衛星)
moonTelesto|テレスト|テレスト (衛星)
moonCalypso|カリプソ|カリプソ (衛星)
moonHelene|ヘレネ|ヘレネ (衛星)
moonPolydeuces|ポリデウケス|ポリデウケス (衛星)
moonIapetus|イアペトゥス|イアペトゥス (衛星)
moonKiviuq|キビウク|キビウク (衛星)
moonIjiraq|イジラク|イジラク (衛星)
moonPhoebe|フェーベ|フェーベ (衛星)
moonHinkler|ヒンクラー
moonPaaliaq|パーリアク|パーリアク (衛星)
moonSkathi|スカジ|スカジ (衛星)
moonAlbiorix|アルビオリックス|アルビオリックス (衛星)
moonBebhionn|ベビォン|ベブヒオン (衛星)
moonSkoll|スコル|スコル (衛星)
moonErriapus|エリアポ|エリアポ (衛星)
moonTarqeq|タルクェク|タルクェク (衛星)
moonGreip|グレイプ|グレイプ (衛星)
moonSiarnaq|シャルナク|シャルナク (衛星)
moonHyrrokkin|ヒュロッキン|ヒュロッキン (衛星)
moonTarvos|タルボス|タルボス (衛星)
moonS/2004 S 13||S/2004 S 13
moonJarnsaxa|ヤルンサクサ|ヤルンサクサ (衛星)
moonS/2004 S 17||S/2004 S 17
moonMundilfari|ムンディルファリ|ムンディルファリ (衛星)
moonBergelmir|ベルゲルミル|ベルゲルミル (衛星)
moonS/2006 S 1||S/2006 S 1
moonAegir|エーギル|エーギル (衛星)
moonNarvi|ナルビ|ナルビ (衛星)
moonS/2004 S 12||S/2004 S 12
moonSuttungr|スットゥングル|スットゥングル (衛星)
moonBestla|ベストラ|ベストラ (衛星)
moonS/2004 S 7||S/2004 S 7
moonFarbauti|ファールバウティ|ファールバウティ (衛星)
moonHiʻiaka|ヒイアカ|ヒイアカ (衛星)
moonNamaka|ナマカ|ナマカ (衛星)`;
const TR=LANG?(()=>{
 const sure=new Map(),pats=[],kept=new Map(),bad=new Set(),H=/[\u3001-\u30ff\u4e00-\u9fff\uff01-\uff5e\u3000]/,key=s=>s.replace(/臺/g,"台").replace(/。$/,"");
 const quote=s=>s.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");
 for(const l of WORDS.split("\n")){const p=l.split("|");if(p.length<3)continue;const z=key(p[0]),o=LANG===1?p[1].replace(/ {2,}/g,"\u2003"):key(p[2]);if(!/#|\{\}/.test(z)){sure.set(z,o.replace(/\.$/,m=>/。$/.test(p[0])?"":m));continue}
  const kind=[],r=z.split(/(#|\{\})/).map(x=>x==="#"?(kind.push(1),"([-−+]?\\d[\\d.,:/]*%?)"):x==="{}"?(kind.push(0),"([^。\\n　，]+?)"):quote(x)).join("");pats.push({r:new RegExp("^"+r+"$"),kind,o:/。$/.test(p[0])?o.replace(/\.$/,""):o,n:z.replace(/\{\}/g,"").replace(/#/g,"").length*2+kind.filter(k=>k).length,w:z.split(/#|\{\}/).sort((a,b)=>b.length-a.length)[0]})}
 pats.sort((a,b)=>b.n-a.n);
 const E=LANG===1,fill=(p,m)=>{const q=[[],[]];p.kind.forEach((k,i)=>q[k].push(m[i+1]));const t=v=>v==null?"":tr(v);return p.o.replace(/#|\{(\d?)\}/g,(x,n)=>n?t(m[+n]):t(q[x==="#"?1:0].shift()))};
 // 整句 → 有空格的句型 → 拆開再查
 const one=s=>{const k=key(s);if(sure.has(k))return sure.get(k);for(const p of pats){if(!k.includes(p.w))continue;const m=p.r.exec(k);if(m)return fill(p,m)}return null};
 const cut=(s,c,j)=>s.split(c).map(tr).join(j);
 function tr(s){if(!H.test(s))return s;const a=/^[ \t]*/.exec(s)[0],z=s.length>a.length?/[ \t]*$/.exec(s)[0]:"",t=s.slice(a.length,s.length-z.length);return a+mid(t)+z}
 function mid(s){const dot=/。$/.test(s),e=dot?E?".":"。":"",r=one(s);if(r!=null)return r+(r&&!/[.!?]$/.test(r)?e:"");let m;
  if(s.includes("\n"))return cut(s,"\n","\n");
  const b=dot?s.slice(0,-1):s;if(b.includes("。"))return b.split("。").map(x=>tr(x)).join(E?". ":"。")+e;
  if(s.includes("　"))return cut(s,"　",E?"\u2003":"　");if(b.includes("，"))return cut(b,"，",E?", ":"、")+e;
  if(m=/^(.*?)（([^（）]*)）(.*)$/.exec(b))return tr(m[1])+(E?(m[1]?" (":"("):"（")+tr(m[2])+(E?")":"）")+tr(m[3])+e;
  if(b.includes("、"))return cut(b,"、",E?", ":"、")+e;
  if(m=/^([^：]+)：(.*)$/.exec(b))return tr(m[1])+(E?": ":"：")+tr(m[2])+e;
  if(b.includes(" "))return cut(b," "," ")+e;
  if(/[\u4e00-\u9fff]/.test(b)&&bad.size<500)bad.add(b);return b+e}
 const f=s=>{s=String(s);if(!H.test(s))return s;let r=kept.get(s);if(r==null){r=tr(s);if(kept.size>4000)kept.clear();kept.set(s,r)}return r};f.bad=bad;
 // 畫在圖上的字
 const C=CanvasRenderingContext2D.prototype;for(const k of["fillText","strokeText","measureText"]){const was=C[k];C[k]=function(s,...a){return was.call(this,f(s),...a)}}
 // 網頁上的字：一出現就換，畫面還沒畫出來之前就換好。標了 data-raw 的不換（使用者寫的、外面來的文章）
 const A=["placeholder","aria-label","title","alt"],last=new WeakMap(),done=new WeakMap(),raw=n=>{const e=n.nodeType===1?n:n.parentElement;return!e||e.closest("[data-raw],script,style,textarea")};
 const text=n=>{const v=n.nodeValue;if(last.get(n)===v||!H.test(v)||raw(n))return;const r=f(v);last.set(n,r);if(r!==v)n.nodeValue=r};
 const attr=(e,k)=>{const v=e.getAttribute(k);let o=done.get(e);if(!o)done.set(e,o={});if(!v||o[k]===v||!H.test(v)||raw(e))return;const r=o[k]=f(v);if(r!==v)e.setAttribute(k,r)};
 const all=n=>{if(n.nodeType===3)return text(n);if(n.nodeType!==1)return;const w=document.createTreeWalker(n,5);for(let x=n;x;x=w.nextNode()){if(x.nodeType===3)text(x);else for(const k of A)if(x.hasAttribute(k))attr(x,k)}};
 new MutationObserver(l=>{for(const m of l)if(m.type==="characterData")text(m.target);else if(m.type==="attributes")attr(m.target,m.attributeName);else m.addedNodes.forEach(all)}).observe(document.documentElement,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:A});
 document.documentElement.lang=E?"en":"ja";all(document.documentElement);return f})():s=>s;
