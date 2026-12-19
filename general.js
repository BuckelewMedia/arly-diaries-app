// General 27-day Japan route for testers (no friends). Item: [time, name, japanese, hiragana, note, mapsQuery, links]
const TRIP_GEN=[
{t:'Fly to Japan',o:'In transit ✈️',i:[
 ['Depart','Fly into Kansai International (KIX)','','','Book a one-way into Osaka and home from Tokyo, so you never backtrack.','Kansai International Airport',[['Google Flights','https://www.google.com/travel/flights'],['Skyscanner','https://www.skyscanner.com/']]]]},
{t:'Arrive Osaka',o:'Osaka — Namba',i:[
 ['Arrive','Kansai Airport → Namba','関西国際空港','かんさいこくさいくうこう','Nankai rapi:t to Namba (~34–39 min, about ¥1,490). Pick up Wi-Fi or turn on your eSIM first.','Kansai Airport Station',[['rapi:t','https://www.nankai.co.jp/en_railway/traffic/express/rapit.html']]],
 ['Stay','Base in Namba','難波','なんば','Walkable to food, shopping and trains. Hiyori Hotel Osaka Namba Station is 2 min from Nankai Namba.','Hiyori Hotel Osaka Namba Station',[['Booking.com','https://www.booking.com/searchresults.html?ss=Namba%2C%20Osaka']]],
 ['Evening','Dotonbori','道頓堀','どうとんぼり','Easy first night: canal lights, takoyaki, the Glico sign.','Dotonbori Osaka',[]]]},
{t:'Traditional Osaka',o:'Osaka — Namba',i:[
 ['9:30 AM','Shitennoji Temple','四天王寺','してんのうじ','Five-story pagoda and Gokuraku-jodo Garden. A temple fair is usually held on the 21st and 22nd of each month.','Shitennoji Temple Osaka',[]],
 ['2:00 PM','Keitakuen Garden','慶沢園','けいたくえん','Quiet landscape garden near Tennoji.','Keitakuen Garden Osaka',[]],
 ['4:00 PM','Aizendo & Tennoji slopes','愛染堂','あいぜんどう','Stone-paved slopes of old Osaka.','Aizendo Shoman-in Osaka',[]],
 ['Evening','Hozenji Yokocho','法善寺横丁','ほうぜんじよこちょう','Splash water on the moss-covered Mizukake Fudo, then dinner in the lantern-lit alley.','Hozenji Yokocho',[]]]},
{t:'Osaka Castle & views',o:'Osaka — Namba',i:[
 ['9:00 AM','Osaka Castle','大阪城','おおさかじょう','Walk the moats before the heat. JR Loop Line to Osakajokoen.','Osaka Castle',[]],
 ['Noon','Kuromon Market','黒門市場','くろもんいちば','Street-food lunch near Namba.','Kuromon Market Osaka',[]],
 ['Sunset','Umeda Sky Building','梅田スカイビル','うめだすかいびる','Open-air observatory at golden hour, ~10–15 min walk from JR Osaka.','Umeda Sky Building',[]],
 ['Tip','Pack light for tomorrow','宅急便','たっきゅうびん','Send your big suitcase ahead by takkyubin from your hotel desk and travel west with a small bag.','',[['Yamato hands-free travel','https://www.global-yamato.com/en/hands-free-travel/']]]]},
{t:'Himeji Castle & Tatsuno',o:'Himeji',i:[
 ['Morning','Himeji Castle','姫路城','ひめじじょう','Japan’s most beautiful original castle. Give it 2–2½ hours. JR Special Rapid from Osaka ~60 min.','Himeji Castle',[['Official','https://www.himejicastle.jp/en/']]],
 ['','Kōko-en Garden','好古園','こうこえん','Ponds, koi and a tea house right beside the castle.','Kokoen Garden Himeji',[]],
 ['Afternoon','Tatsuno castle town','龍野伝建地区','たつのでんけんちく','A quiet half-day: machiya streets, the soy sauce museum and Taisho Roman-kan. JR Kishin Line to Hon-Tatsuno ~15 min.','Tatsuno Castle Town Hyogo',[]],
 ['Evening','Back to Himeji','','','Stay near Himeji Station for an easy morning train.','Himeji Station',[['Booking.com','https://www.booking.com/searchresults.html?ss=Himeji']]]]},
{t:'Himeji → Kobe',o:'Kobe — Sannomiya',i:[
 ['Morning','Train to Kobe','神戸','こうべ','JR Special Rapid Himeji → Sannomiya ~40 min.','Sannomiya Station',[]],
 ['','Kitano Ijinkan','北野異人館','きたのいじんかん','Historic foreign residences on the hillside.','Kitano Ijinkan Kobe',[]],
 ['Afternoon','Nunobiki Herb Gardens','布引ハーブ園','ぬのびきはーぶえん','Ropeway up for gardens and city views.','Kobe Nunobiki Herb Gardens',[]],
 ['Evening','Meriken Park & harbor','メリケンパーク','めりけんぱーく','Waterfront at night, then a Kobe beef dinner.','Meriken Park Kobe',[['Tabelog','https://tabelog.com/en/hyogo/']]]]},
{t:'Kobe → Hōzan-ji → Nara',o:'Nara',i:[
 ['Late morning','Hōzan-ji Temple, Ikoma','宝山寺','ほうざんじ','Mountain temple with stone stairs and lanterns, on the way to Nara. Ride the Ikoma cable car up.','Hozanji Temple, 1-1 Monzencho, Ikoma, Nara',[]],
 ['Afternoon','Continue to Nara','奈良','なら','Kintetsu Nara Line from Ikoma ~20 min.','Kintetsu Nara Station',[['Booking.com','https://www.booking.com/searchresults.html?ss=Nara']]],
 ['Evening','Naramachi','ならまち','ならまち','Old merchant streets for a quiet dinner.','Naramachi Nara',[]]]},
{t:'Nara Park & Hasedera',o:'Nara',i:[
 ['8:00 AM','Nara Park','奈良公園','ならこうえん','Deer and calm early mornings.','Nara Park',[]],
 ['9:00 AM','Mt. Wakakusa hike','若草山','わかくさやま','Summit views in about 45 min. Bring water in summer.','Mount Wakakusa',[]],
 ['11:30 AM','Nakatanidou mochi','中谷堂','なかたにどう','Famous fast-pounded mochi.','Nakatanidou Nara',[]],
 ['Afternoon','Hasedera Temple','長谷寺','はせでら','Covered staircase, wooden veranda and a five-story pagoda. Kintetsu train ~1 hr.','Hasedera Nara',[]]]},
{t:'Wazuka tea country → Kyoto',o:'Kyoto',i:[
 ['Morning','Wazuka tea fields','和束','わづか','Rolling tea terraces and hōjicha cafés. JR to Kamo, then a local bus.','Wazuka Kyoto',[]],
 ['Afternoon','Train to Kyoto','京都','きょうと','Base near Kyoto Station or Shijo for easy day trips.','Kyoto Station',[['Booking.com','https://www.booking.com/searchresults.html?ss=Kyoto']]]]},
{t:'Kyoto Higashiyama & Gion',o:'Kyoto',i:[
 ['Morning','Tenjuan','天授庵','てんじゅあん','Garden and koi inside the Nanzen-ji complex.','Tenjuan Nanzenji',[]],
 ['','Kiyomizu-dera','清水寺','きよみずでら','Then down Sannenzaka & Ninenzaka.','Kiyomizu-dera',[]],
 ['Afternoon','Yasaka Pagoda','八坂の塔','やさかのとう','Classic Higashiyama view.','Yasaka Pagoda',[]],
 ['Evening','Yasaka Shrine & Gion','八坂神社・祇園','やさかじんじゃ・ぎおん','Never photograph maiko without asking.','Yasaka Shrine',[]]]},
{t:'Arashiyama & Sagano train',o:'Kyoto',i:[
 ['7:30 AM','Bamboo Forest','竹林の小径','ちくりんのこみち','Arrive early at JR Saga-Arashiyama.','Arashiyama Bamboo Forest',[]],
 ['','Tenryu-ji','天龍寺','てんりゅうじ','Zen garden next to the bamboo grove.','Tenryu-ji',[]],
 ['','Sagano Romantic Train','嵯峨野トロッコ列車','さがのとろっこれっしゃ','~25 min scenic ride. Book ahead in busy seasons.','Torokko Saga Station',[['Official','https://www.sagano-kanko.co.jp/en/']]],
 ['','Togetsukyo Bridge','渡月橋','とげつきょう','River views, cafés and dessert.','Togetsukyo Bridge',[]]]},
{t:'Fushimi Inari & Nishiki',o:'Kyoto',i:[
 ['7:00 AM','Fushimi Inari Taisha','伏見稲荷大社','ふしみいなりたいしゃ','Thousands of torii. Open around the clock; go early.','Fushimi Inari Taisha',[]],
 ['Afternoon','Nishiki Market','錦市場','にしきいちば','Kyoto food market; many stalls close early evening.','Nishiki Market Kyoto',[]],
 ['Evening','Pontocho','先斗町','ぽんとちょう','Narrow alley of riverside restaurants.','Pontocho Kyoto',[]]]},
{t:'Uji tea day',o:'Kyoto',i:[
 ['Morning','Byōdō-in Temple','平等院','びょうどういん','The Phoenix Hall on the ¥10 coin. JR Nara Line from Kyoto ~20 min.','Byodoin Temple',[]],
 ['','Omotesando tea street','','','Uji matcha sweets and tea shops near the temple.','Byodoin Omotesando Uji',[]],
 ['Afternoon','Uji River walk','宇治川','うじがわ','Riverside path and bridges, then back to Kyoto.','Uji River',[]]]},
{t:'Kyoto → Ōhara',o:'Ōhara',i:[
 ['Late morning','Bus to Ōhara','大原','おおはら','About 1 hr by Kyoto Bus. Stay overnight to have the temples nearly to yourself.','Ohara Kyoto',[['Ohara Sensui','https://www.booking.com/hotel/jp/ohara-sensui.html']]],
 ['Afternoon','Hōsen-in','宝泉院','ほうせんいん','Framed garden view with matcha included. Last entry ~4:30.','Hosen-in Ohara',[['Official','http://www.hosenin.net/']]],
 ['','Sanzen-in','三千院','さんぜんいん','Moss gardens and small Buddha statues.','Sanzen-in',[['Official','https://www.sanzenin.or.jp/en/']]],
 ['','Otonashi Waterfall','音無の滝','おとなしのたき','Short forest walk past Raigō-in.','Otonashi Waterfall Ohara Kyoto',[]]]},
{t:'Ōhara → Kibune',o:'Kibune',i:[
 ['Morning','Shōrin-in & village walk','勝林院','しょうりんいん','Quiet temple and rural lanes.','Shorin-in Ohara',[]],
 ['Midday','Taxi to Kibune','貴船','きぶね','20–30 min on mountain roads.','Kibune Kyoto',[]],
 ['Stay','Riverside ryokan','貴船ふじや','きぶねふじや','Summer kawadoko dining over the river. Ask for a river-view room.','Kibune Fujiya',[['Official','https://www.kibune-fujiya.co.jp/']]],
 ['Blue hour','Kifune Shrine lantern stairs','貴船神社','きふねじんじゃ','The red lantern staircase lit up. Main shrine, Yui-no-Yashiro, then Okumiya.','Kifune Shrine',[['Official','https://kifunejinja.jp/en/']]]]},
{t:'Kibune → Kanazawa',o:'Kanazawa',i:[
 ['6:00 AM','Empty lantern stairs','','','Film the shrine before anyone arrives, then breakfast.','Kifune Shrine',[]],
 ['Travel','Kyoto → Kanazawa','金沢','かなざわ','Thunderbird to Tsuruga, then the Hokuriku Shinkansen, about 2–2½ hrs.','Kanazawa Station',[['Route on NAVITIME','https://japantravel.navitime.com/en/']]],
 ['Evening','Higashi Chaya District','ひがし茶屋街','ひがしちゃやがい','Old teahouse streets, best after day visitors leave.','Higashi Chaya District',[]]]},
{t:'Kanazawa → Ainokura',o:'Ainokura (gassho farmhouse)',i:[
 ['Morning','Kenroku-en Garden','兼六園','けんろくえん','One of Japan’s three great gardens.','Kenrokuen Garden',[]],
 ['Lunch','Omicho Market','近江町市場','おうみちょういちば','Seafood bowls.','Omicho Market',[]],
 ['Travel','Shinkansen to Shin-Takaoka + World Heritage Bus','相倉口','あいのくらぐち','Get off at Ainokura-guchi; listen for 次は、相倉口です。','Ainokura-guchi bus stop',[['Timetable','https://www.kaetsunou.co.jp/ol/regular/sekaiisan.html']]],
 ['Stay','Gassho farmhouse minshuku','','','Dinner and breakfast included. Book months ahead through the Gokayama Tourist Info Center (English).','Ainokura Gassho Village',[['Gokayama info','https://gokayama-info.jp/en/']]]]},
{t:'Ainokura → Shirakawa-go',o:'Shirakawa-go (gassho farmhouse)',i:[
 ['6:00 AM','Quiet village walk','相倉合掌造り集落','あいのくらがっしょうづくりしゅうらく','Rice terraces and thatched roofs in morning light.','Ainokura Gassho Village',[]],
 ['Travel','World Heritage Bus','白川郷','しらかわごう','Ainokura-guchi → Shirakawa-go Bus Terminal. Mobile ticket: buy on WILLER (sales open 2 weeks before), take a numbered ticket (整理券) when you board, and show the reservation in WILLER “My Page” to the crew when you get off. On the booking page choose boarding 相倉口 (Ainokura-guchi) and getting off 白川郷 (Shirakawa-go): about ¥1,400 per adult (Dec 2026 fare).','Shirakawa-go Bus Terminal',[['Timetable','https://www.kaetsunou.co.jp/ol/regular/sekaiisan.html'],['Book ticket (WILLER)','https://travel.willer.co.jp/bus_search/toyama/all/gifu/all/operation_931/?simpleRouteCode=2620002'],['How the mobile ticket works','https://travel.willer.co.jp/guide/participate/non-reserved/?mid=1453']]],
 ['Afternoon','Kanda House & Three Houses','神田家','かんだけ','Go inside a gassho house, then the classic Three Houses view over the rice fields.','Shirakawago Three Houses',[]],
 ['Evening','Blue-hour streets','','','After day-trippers leave. Stay in a minshuku such as Shimizu.','Ogimachi Shirakawa-go',[['Minshuku Shimizu','https://shimizu-inn.com/']]]]},
{t:'Shirakawa-go → Takayama',o:'Takayama · 1 night',i:[["Morning", "Shiroyama Observatory", "城山天守閣展望台", "しろやまてんしゅかくてんぼうだい", "Panorama of the whole village, ~20 min uphill.", "城山天守閣展望台", []], ["12:00–1:30 PM", "Nōhi Bus to Takayama", "高山", "たかやま", "About 1 hr. Many runs need a reservation.", "Takayama Nohi Bus Center", [["Nōhi Bus", "https://www.nouhibus.co.jp/english/"]]], ["Stay · 1 night", "Takayama ryokan or hotel", "", "", "Stay near Takayama Station so you can drop your bag and walk everywhere. A ryokan with dinner and an onsen bath is the classic choice.", "Takayama Station", [["Booking.com", "https://www.booking.com/searchresults.html?ss=Takayama%2C%20Gifu"], ["Klook", "https://www.klook.com/"]]], ["~1:30–2:30 PM", "Arrive at Takayama Nōhi Bus Center", "高山濃飛バスセンター", "たかやま のうひばすせんたー", "Right next to JR Takayama Station. From here everything is on foot: the old town is about 10 minutes east.", "Takayama Nohi Bus Center", []], ["Next", "Drop your bag at your hotel", "", "", "Check in early or ask your hotel to hold your bag so you can explore light. Ask what time dinner and the bath are, and whether they close the doors at night.", "Takayama Station", []], ["By 3:00 PM", "1. Takayama Jinya", "高山陣屋", "たかやまじんや", "1-5 Hachikenmachi, Takayama 506-0012 · ~10 min walk east of the station. Japan’s only surviving Edo-period regional government office: tatami halls, a courtroom, the rice storehouse and a small garden. Shoes come off inside. Apr–Oct 8:45 AM–5 PM, ticket window closes 30 min before, so arrive by 4:30 at the latest. About ¥440. Closed the 26th of each month (except August), so Jul 28 is fine. Allow about 1 hour.", "Takayama Jinya", [["Official", "https://jinya.gifu.jp/en/guide/info"]]], ["~4:00 PM", "2. Nakabashi Bridge", "中橋", "なかばし", "2 min from the Jinya. The red bridge over the Miyagawa River and Takayama’s classic photo spot. Film the river and the bridge from the bank.", "Nakabashi Bridge Takayama", []], ["~4:15 PM", "3. Sanmachi Suji old town (Kamisannomachi)", "さんまち", "さんまち", "Kamisannomachi, Takayama 506-0846. Cross Nakabashi and turn into the old merchant streets: dark wooden houses, low eaves, water channels. Walk slowly north. Many shops close around 5 PM, so snack first and film after.", "Sanmachi Suji Takayama", []], ["", "4. Hida Gyuman Honpo", "飛騨牛まん本舗", "ひだぎゅうまん ほんぽ", "24 Kamisannomachi. Steamed buns filled with Hida beef, the town’s famous wagyu. Eat it on the spot.", "Hida Gyuman Honpo", []], ["", "5. Senbeidou", "煎餅堂", "せんべいどう", "85 Kamisannomachi. Rice-cracker shop; try one fresh and pick up a pack for later.", "Senbeidou Takayama", []], ["", "6. Sake breweries", "酒蔵", "さかぐら", "Look for the big cedar balls (sugidama) hanging over doorways: they mark sake breweries, several right on Kamisannomachi. Many offer tastings for a small fee.", "Takayama sake brewery Kamisannomachi", []], ["", "7. Local shops: Kamininomachi → Kamiichinomachi", "", "", "Walk one street over and keep heading north: lacquerware, Hida crafts, sarubobo charms, miso and pickles.", "Kamininomachi Takayama", []], ["~5:00 PM", "8. Falò Coffee Brewers", "", "", "45-2 Kamiichinomachi, Takayama 506-0844, at the north end of the old town. Coffee break before the evening walk. Check the closing time before you go.", "Falò Coffee Brewers Takayama", []], ["Evening", "9. Evening streets + dinner", "", "", "Walk back south through Sanmachi Suji when the day-trippers are gone: quiet lanes, lantern light, blue-hour footage. Dinner: Hida beef (sushi, steak or a set meal), unless your hotel includes dinner. Then ~10–15 min walk back to your hotel.", "Sanmachi Suji Takayama", [["Tabelog", "https://tabelog.com/en/gifu/"]]]]},
{t:'Takayama → Tokyo',o:'Tokyo',i:[["7:00 AM", "1. Miyagawa Morning Market", "宮川朝市", "みやがわあさいち", "Along the east bank of the Miyagawa River between Kajibashi and Yayoibashi bridges, about 10 min walk from the station. Daily 7:00 AM–noon. Fruit, pickles, miso, crafts and street snacks. Go early, before tour groups.", "Miyagawa Morning Market", []], ["", "2. Koma Coffee", "", "", "Inside or next to the morning market. Coffee and breakfast with a river view.", "Koma Coffee Takayama", []], ["", "3. Miyagawa riverside walk", "鍛冶橋", "かじばし", "Kajibashi Bridge → Yayoibashi Bridge: koi in the river, red railings, morning light.", "Kajibashi Bridge Takayama", []], ["Optional", "4. Jinya-mae Morning Market", "陣屋前朝市", "じんやまえ あさいち", "Smaller farmers’ market in front of Takayama Jinya, also mornings until noon. Cross Nakabashi to reach it.", "Jinya-mae Morning Market Takayama", []], ["", "5. Hie Shrine", "日枝神社", "ひえじんじゃ", "156 Shiroyama, Takayama 506-0822. Quiet shrine in tall cedars on the south-east edge of town, about a 15–20 min walk from the river. Then head back to your hotel for your bag (or take a taxi) and on to the station.", "Hie Shrine Takayama", []], ["Late morning", "Takayama → Nagoya → Tokyo", "東京", "とうきょう", "Hida limited express to Nagoya, then the Shinkansen, about 4½ hrs total.", "Tokyo Station", [["smart EX", "https://smart-ex.jp/en/"]]], ["Stay", "Tokyo base", "", "", "Pick an area with easy trains to Asakusa, Kamakura and your departure airport.", "Tokyo hotels", [["Booking.com", "https://www.booking.com/searchresults.html?ss=Tokyo"]]]]},
{t:'Yanaka & Ueno',o:'Tokyo',i:[
 ['Morning','Yanaka old town','谷中','やなか','Quiet temple streets and Yanaka Ginza, one of Tokyo’s most nostalgic neighborhoods.','Yanaka Ginza',[]],
 ['Afternoon','Ueno Park','上野公園','うえのこうえん','Museums, ponds and shrines.','Ueno Park',[]],
 ['Evening','Ameyoko','アメ横','あめよこ','Lively street-food market under the train tracks.','Ameyoko',[]]]},
{t:'Meiji Jingu & Harajuku',o:'Tokyo',i:[
 ['Morning','Meiji Jingu','明治神宮','めいじじんぐう','Forest shrine in the middle of the city. Go early for the calm.','Meiji Jingu',[]],
 ['Afternoon','Harajuku & Omotesando','表参道','おもてさんどう','Cafés, boutiques and side streets.','Omotesando',[]],
 ['Evening','Shibuya Crossing','渋谷','しぶや','See the scramble from street level.','Shibuya Crossing',[]]]},
{t:'Tokyo + Hamamatsuchō sunset',o:'Tokyo',i:[
 ['Daytime','Your choice','','','Ginza, Harajuku or a museum. Keep it flexible.','Ginza',[]],
 ['Sunset −1 hr','Hamamatsuchō pedestrian deck','浜松町駅〜竹芝ふ頭 歩行者デッキ','はままつちょうえき〜たけしばふとう ほこうしゃでっき','Tokyo Tower framed with passing trains.','Hamamatsucho Station Takeshiba Pier Pedestrian Deck',[]],
 ['Dinner','Shibadaimon yakitori','','','Small charcoal yakitori spots in the back streets.','Shibadaimon Tokyo yakitori',[]]]},
{t:'Kamakura + Enoden + Asakusa',o:'Tokyo',i:[
 ['Early','Inamuragasaki & Shichirigahama','稲村ヶ崎','いなむらがさき','Mt. Fuji on clear mornings, Enoshima and the sea.','Inamuragasaki Park',[]],
 ['Morning','Kamakurakōkō-mae crossing','鎌倉高校前駅','かまくらこうこうまええき','Famous Enoden crossing. Be respectful of residents.','Kamakurakokomae Station',[]],
 ['Midday','Hasedera & Great Buddha','高徳院・大仏','こうとくいん・だいぶつ','Ocean views, then the Daibutsu. Lunch: shirasu.','Kotoku-in',[]],
 ['Night','Asakusa & Sensō-ji','浅草寺','せんそうじ','Free 8F terrace at the Asakusa Culture Tourist Info Center, then Sensō-ji after dark.','Asakusa Culture Tourist Information Center',[]]]},
{t:'Rest & laundry day',o:'Tokyo',i:[
 ['All day','Slow day','','','Sleep in, do laundry at a coin laundry, repack, and charge cameras. A long trip needs a reset day.','coin laundry near me',[]],
 ['Evening','Neighborhood dinner','','','Try whatever is closest to your hotel.','restaurants near me',[['Tabelog','https://tabelog.com/en/tokyo/']]]]},
{t:'Tokyo shopping & Shibuya Sky',o:'Tokyo',i:[
 ['Daytime','Last shopping','','','Drugstores and Don Quijote for your “buy before you go home” list. Ask about tax-free.','Don Quijote Shibuya',[]],
 ['Sunset','Shibuya Sky','渋谷スカイ','しぶやすかい','Book the sunset slot as soon as sales open.','Shibuya Sky',[['Official','https://www.shibuya-scramble-square.com/sky/']]],
 ['Tip','Pack & ship','','','Send heavy bottles home or to the airport by takkyubin.','',[]]]},
{t:'Fly home from Tokyo',o:'Home',i:[
 ['Morning','Last konbini run','','','Then Haneda or Narita. Allow plenty of time.','Haneda Airport',[['Google Flights','https://www.google.com/travel/flights']]]]}
];
