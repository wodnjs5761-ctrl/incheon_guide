const T = {
ko: {
 back:'스마트 가이드 홈', title:'타이어 공기압 경고등이 켜졌나요?',
 lead:'추우면 공기압이 낮아져 경고등이 켜질 수 있습니다. 차 안의 공기 압축기나 휴게소에서 공기를 넣어 주세요.',
 stop_h:'타이어가 주저앉았거나 차가 흔들리면 운전하지 마세요',
 call:'긴급출동 1588-1230 (1번)',
 find_h:'📍 휴게소 찾기', locate:'내 위치에서 가까운 곳 찾기', road:'고속도로 선택', all:'전체 고속도로',
 scope:'한국도로공사 휴게소만 표시됩니다. 민자고속도로 휴게소는 나오지 않습니다.',
 tab_route:'내 경로로 찾기', tab_near:'내 주변에서 찾기', from:'출발', to:'도착', here:'📍 내 위치', pick:'선택', s_same:'출발지와 도착지를 다르게 선택해 주세요.', s_none:'이 경로에는 표시할 휴게소가 없습니다. 다른 경로를 선택하거나 내 주변에서 찾아 주세요.', s_route:n=>'가는 방향의 휴게소 '+n+'곳을 지나는 순서대로 보여드립니다.',
 total:(k,n)=>'약 '+k+'km · 휴게소 '+n+'곳',

 dir_warn:'고속도로 휴게소는 대부분 가는 방향에 따라 따로 있습니다. 내비게이션이 멀리 돌아가거나 가까운데도 시간이 오래 걸리면 반대 방향 휴게소일 수 있습니다. 목록에서 다른 휴게소를 선택하세요.',

 s_wait:'위치를 확인하고 있습니다…', s_ok:'내 위치에서 가까운 순서입니다.', s_deny:'위치 권한이 꺼져 있습니다. 브라우저 설정에서 위치를 허용하거나 출발지나 고속도로를 직접 선택해 주세요.', s_fail:'위치를 확인하지 못했습니다. 다시 누르거나 출발지나 고속도로를 직접 선택해 주세요.', s_far:'현재 위치가 한국이 아닌 것으로 보입니다. 출발지나 고속도로를 직접 선택해 주세요.',
 naver:'네이버지도', kakaomap:'카카오맵', tel:'전화', toward:d=>d+' 방향', both:'양방향', sa:n=>n+'휴게소', roadn:(no,n)=>n+' ('+no+'번)', roadno:no=>no+'번', me:'내 위치',
 pump_h:"🧰 차 안의 공기 압축기 쓰기", p_yes:"공기 압축기 사용", p_no:"흰색 통 사용 금지", p_clamp:"전원선 끝이 빨간색·검은색 집게라면(신형 싼타페 등) 직접 연결하지 말고 전화해 주세요.", p_w:"공기를 넣어도 29psi 이하이거나 계속 빠지면 운전하지 말고 전화해 주세요.", p_src:"현대자동차 공식 취급설명서(그랜저·쏘나타·싼타페) 기준입니다. 차종에 따라 모양이 다를 수 있습니다.", p_warm:"주행 직후에는 타이어가 따뜻해 숫자가 4~6psi 높게 나옵니다. 공기를 넣기 전부터 스티커 숫자보다 높다면 빼지 말고 그대로 두세요.", p1:"도로를 피해 단단하고 평평한 곳에 세우고 주차 브레이크를 거세요. 트렁크 매트 아래에서 공기 압축기만 꺼내세요. 가방이나 비닐 포장에 들어 있습니다. 흰색 통(펑크 봉합제)은 쓰지 마세요.", p2:"노란색 연결부가 있으면 압축기에 딸깍 소리가 날 때까지 밀어 넣으세요. 없으면 다음으로 넘어가세요.", p3:"타이어 공기 주입구의 뚜껑을 돌려 빼고, 압축기 호스를 돌려 끼우세요.", p4:"전원선을 차 안의 12V 소켓에 꽂고 시동을 거세요.", p5:"스위치를 ON으로 켜고 운전석 문 옆 스티커의 숫자(psi)까지 넣으세요. 압력계의 빨간색 숫자가 psi입니다. 10분 넘게 켜 두지 마세요.", p6:"스위치를 OFF로 끄고 눈금을 확인하세요. 공기를 너무 많이 넣었으면 압력 조절 버튼을 눌러 낮추세요.", p7:"다른 타이어도 같은 방법으로 넣고 뚜껑을 닫으세요. 압축기는 제자리에 넣어 주세요. 사용 직후에는 호스가 뜨거울 수 있습니다.", p_call:"📞 압축기가 없거나 안 되면 1588-1230 (1번)", how_h:"🔧 휴게소에서 공기 넣기", h1:"'셀프 서비스 코너' 간판을 찾으세요. 주유소 옆에 있는 경우가 많습니다. 둥근 기계가 공기 주입기이며, 모양은 휴게소마다 다를 수 있습니다.", h2:"운전석 문을 열고 스티커에서 공기압(psi)을 확인하세요.", h3:"− / + 버튼으로 그 숫자를 맞추세요.", h4:"타이어 뚜껑을 돌려 빼고 호스를 꾹 끼우세요. 공기가 자동으로 들어가고, 소리가 나면 끝입니다.", h5:"네 바퀴 모두 넣고 뚜껑을 닫으세요. 잠시 달려도 경고등이 안 꺼지면 연락해 주세요.", ask:"",
 how_w:'주행 직후에는 타이어가 따뜻해 실제보다 4~6psi 높게 표시됩니다. 숫자가 높아 보여도 공기를 빼지 마세요. 기계마다 사용법이 조금 다를 수 있습니다.',
 car_h:'🚗 내 차 공기압', car_ph:'차량 이름 입력 (예: K5)', none:'목록에 없는 차량입니다. 운전석 문 옆 스티커를 확인해 주세요.',
 summer:'봄·여름·가을', winter:'겨울', front:'앞', rear:'뒤', wheel:w=>'휠 '+w,
 car_note:'타이어가 식은 상태 기준입니다. 운전석 문 옆 스티커와 다르면 스티커를 따라 주세요.',
 sticker:'운전석 문을 열면 문 옆 기둥에 적정 공기압 스티커가 있습니다. 스티커 숫자에 맞춰 주세요. 겨울에는 그 숫자보다 최대 3psi까지 더 넣을 수 있습니다.',
 help_h:'💬 도움이 필요하신가요?', help_p:'경고등이 꺼지지 않거나 사용이 어려우면 차량 번호와 계기판 사진을 보내 주세요.', kakao:'카카오톡',
 wa:'안녕하세요. 스마트 가이드 보고 연락드립니다. 타이어 공기압 경고등이 켜졌습니다.',
 src:'출처: 한국도로공사 휴게소 차량정비 시설 현황(2026.7.31), 전국휴게소정보표준데이터(2026.9.17), 현대·기아 취급설명서'
},
en: {
 back:'Smart Guide home', title:'Is the tire pressure warning light on?',
 lead:'Cold weather lowers tire pressure. Add air with the pump in your car or at a rest area.',
 stop_h:'Flat tire or shaking? Do not drive',
 call:'Call roadside assistance 1588-1230 (press 1)',
 find_h:'📍 Find a rest area', locate:'Find the nearest from my location', road:'Choose your expressway', all:'All expressways',
 scope:'Rest areas on privately operated expressways are not shown.',
 tab_route:'Along my route', tab_near:'Near me', from:'From', to:'To', here:'📍 My location', pick:'Select', s_same:'Choose two different places.', s_none:'There are no rest areas to show on this route. Choose another route or search near you.', s_route:n=>n+' rest area(s) in your direction, in the order you will pass them.',
 total:(k,n)=>'About '+k+' km · '+n+' rest area(s)',

 dir_warn:'Most rest areas serve only one side of the highway. If navigation shows a long detour, or a long time for a short distance, it may be on the opposite side. Choose another rest area from the list.',

 s_wait:'Checking your location…', s_ok:'Sorted by distance from you.', s_deny:'Location access is off. Allow it in your browser settings, or choose a starting city or expressway instead.', s_fail:'We could not get your location. Try again, or choose a starting city or expressway instead.', s_far:'You do not seem to be in Korea right now. Choose a starting city or expressway instead.',
 naver:'Naver Map', kakaomap:'KakaoMap', tel:'Call', toward:d=>'Toward '+rom(d)+' ('+d+')', both:'Both directions', sa:n=>rom(n)+' Rest Area ('+n+')', roadn:(no,n)=>'Route '+no+' · '+rom(n.replace(/선$/,''))+' Line', roadno:no=>'Route '+no, me:'You',
 pump_h:"🧰 Use the air pump in your car", p_yes:"Use the air pump", p_no:"Do NOT use the white bottle", p_clamp:"If the cable ends in red and black clamps (for example, the new Santa Fe), do not connect it yourself. Call us.", p_w:"If a tire stays at 29 psi or below, or keeps losing air, do not drive. Call us.", p_src:"Based on Hyundai’s official owner’s manuals (Grandeur, Sonata, Santa Fe). The pump may look different in other cars.", p_warm:"Right after driving, tires are warm and read 4–6 psi higher. If the number is already above the sticker before you add air, leave it as it is.", p1:"Park away from the road on firm, flat ground and set the parking brake. Take only the air pump from under the trunk floor. It is in a bag or bubble wrap. Do not use the white bottle (puncture sealant).", p2:"If your pump has a yellow connector, push it into the pump until it clicks. If not, go to the next step.", p3:"Unscrew the cap on the tire valve, then screw on the pump hose.", p4:"Plug the cable into the 12V socket in the car and start the engine.", p5:"Switch the pump ON and fill to the psi number on the sticker by the driver’s door. The red numbers on the gauge are psi. Do not run it for more than 10 minutes.", p6:"Switch the pump OFF to read the pressure. If you added too much air, press the pressure release button.", p7:"Do the other tires the same way and put the caps back. Return the pump to the trunk. The hose may be hot right after use.", p_call:"📞 No pump or not working? 1588-1230 (press 1)", how_h:"🔧 Add air at a rest area", h1:"Look for this sign: 셀프 서비스 코너 (Self-Service Corner). It is often next to the gas station. The round machine is the tire inflator. It may look different at each rest area.", h2:"Open the driver’s door and find the psi number on the sticker.", h3:"Press − / + to set that number.", h4:"Unscrew the valve cap and push the hose on firmly. It fills automatically and beeps when done.", h5:"Do all 4 tires and put the caps back. If the light stays on after a short drive, contact us.", ask:"Can’t find it? Show this to the staff",
 how_w:'Right after driving, tires are warm and read 4–6 psi higher than they really are. Do not let air out even if the number looks high. Machines may differ slightly.',
 car_h:'🚗 Pressure for my car', car_ph:'Car name (e.g. K5)', none:'This car is not on our list. Check the sticker next to the driver’s door.',
 summer:'Spring–Autumn', winter:'Winter', front:'Front', rear:'Rear', wheel:w=>w+' wheels',
 car_note:'For cold tires. If the sticker next to the driver’s door is different, follow the sticker.',
 sticker:'Open the driver’s door: the recommended pressure is on the sticker on the door pillar. Fill to that number. In winter you may add up to 3 psi more.',
 help_h:'💬 Need help?', help_p:'If the light stays on or you are not sure what to do, send us your plate number and a photo of the dashboard.', kakao:'KakaoTalk',
 wa:'Hello, I am contacting you from the Smart Guide. My tire pressure warning light is on.',
 src:'Sources: Korea Expressway Corporation rest area facilities (31 Jul 2026), national rest area standard data (17 Sep 2026), Hyundai and Kia owner’s manuals'
},
ja: {
 back:'スマートガイド ホーム', title:'タイヤ空気圧の警告灯が点灯しましたか？',
 lead:'寒いと空気圧が下がり、警告灯が点灯することがあります。車内の空気入れ、またはサービスエリアで空気を入れてください。',
 stop_h:'タイヤがつぶれている・車が揺れる場合は運転しないでください',
 call:'緊急出動 1588-1230（1番）',
 find_h:'📍 サービスエリアを探す', locate:'現在地から近い場所を探す', road:'高速道路を選択', all:'すべての高速道路',
 scope:'民間運営の高速道路のサービスエリアは表示されません。',
 tab_route:'ルートから探す', tab_near:'現在地から探す', from:'出発', to:'到着', here:'📍 現在地', pick:'選択', s_same:'出発地と到着地は別の場所を選んでください。', s_none:'このルートには表示できるサービスエリアがありません。別のルートを選ぶか、現在地から探してください。', s_route:n=>'進行方向のサービスエリア'+n+'か所を、通過する順に表示しています。',
 total:(k,n)=>'約'+k+'km・サービスエリア'+n+'か所',

 dir_warn:'サービスエリアの多くは進行方向ごとに分かれています。ナビが大きく遠回りする場合や、近いのに時間がかかる場合は、反対方向の可能性があります。リストから別の場所を選んでください。',

 s_wait:'現在地を確認しています…', s_ok:'現在地から近い順です。', s_deny:'位置情報がオフになっています。ブラウザの設定で許可するか、出発地または高速道路を直接選んでください。', s_fail:'現在地を確認できませんでした。もう一度押すか、出発地または高速道路を直接選んでください。', s_far:'現在地が韓国ではないようです。出発地または高速道路を直接選んでください。',
 naver:'NAVERマップ', kakaomap:'カカオマップ', tel:'電話', toward:d=>rom(d)+'（'+d+'）方面', both:'両方向', sa:n=>rom(n)+' サービスエリア（'+n+'）', roadn:(no,n)=>'高速'+no+'号線・'+rom(n.replace(/선$/,''))+'線', roadno:no=>'高速'+no+'号線', me:'現在地',
 pump_h:"🧰 車内の空気入れを使う", p_yes:"空気入れを使う", p_no:"白いボトルは使用禁止", p_clamp:"電源コードの先が赤と黒のクリップの場合（新型サンタフェなど）は、ご自身で接続せずお電話ください。", p_w:"空気を入れても29psi以下のまま、または抜け続ける場合は、運転せずにお電話ください。", p_src:"現代自動車の公式取扱説明書（グレンジャー・ソナタ・サンタフェ）に基づいています。車種により形が異なる場合があります。", p_warm:"走行直後はタイヤが温かく、4～6psi高く表示されます。空気を入れる前からステッカーの数値より高い場合は、抜かずにそのままにしてください。", p1:"道路を避け、固く平らな場所に停めてパーキングブレーキをかけます。トランクの床下から空気入れだけを取り出してください。バッグまたは気泡緩衝材に入っています。白いボトル（パンク修理剤）は使わないでください。", p2:"黄色いコネクターがある場合は、カチッと音がするまで空気入れに差し込みます。ない場合は次へ進んでください。", p3:"タイヤのバルブキャップを回して外し、空気入れのホースを回して取り付けます。", p4:"電源コードを車内の12Vソケットに差し、エンジンをかけます。", p5:"スイッチをONにし、運転席ドア横のステッカーの数値（psi）まで入れます。圧力計の赤い数字がpsiです。10分以上動かさないでください。", p6:"スイッチをOFFにして目盛りを確認します。空気を入れすぎた場合は、圧力調整ボタンを押して下げます。", p7:"ほかのタイヤも同じ手順で入れ、キャップを閉めます。空気入れはトランクに戻してください。使用直後はホースが熱い場合があります。", p_call:"📞 空気入れがない・動かない場合 1588-1230（1番）", how_h:"🔧 サービスエリアで空気を入れる", h1:"「셀프 서비스 코너」（セルフサービスコーナー）の看板を探してください。ガソリンスタンドの横にあることが多いです。丸い機械が空気入れです。形は場所により異なります。", h2:"運転席のドアを開け、ステッカーの空気圧（psi）を確認します。", h3:"−／＋ボタンでその数値に合わせます。", h4:"バルブキャップを外し、ホースをしっかり差し込みます。自動で空気が入り、音が鳴ったら完了です。", h5:"4本とも入れてキャップを閉めます。少し走っても警告灯が消えない場合はご連絡ください。", ask:"見つからない場合は、スタッフにこの画面を見せてください",
 how_w:'走行直後はタイヤが温まっているため、実際より4〜6psi高く表示されます。数値が高く見えても空気を抜かないでください。機械により操作が多少異なる場合があります。',
 car_h:'🚗 お車の適正空気圧', car_ph:'車種名（例：K5）', none:'一覧にない車種です。運転席ドア横のステッカーをご確認ください。',
 summer:'春・夏・秋', winter:'冬', front:'前', rear:'後', wheel:w=>'ホイール '+w,
 car_note:'タイヤが冷えた状態の基準です。運転席ドア横のステッカーと異なる場合は、ステッカーに従ってください。',
 sticker:'運転席のドアを開けると、ドア横の柱に適正空気圧のステッカーがあります。その数値に合わせてください。冬は最大3psiまで多く入れられます。',
 help_h:'💬 お困りですか？', help_p:'警告灯が消えない場合や操作が難しい場合は、車両番号とメーターの写真をお送りください。', kakao:'カカオトーク',
 wa:'こんにちは。スマートガイドを見て連絡しました。タイヤ空気圧の警告灯が点灯しています。',
 src:'出典：韓国道路公社 サービスエリア車両整備施設現況（2026.7.31）、全国サービスエリア標準データ（2026.9.17）、現代・起亜 取扱説明書'
},
zh: {
 back:'智慧指南首頁', title:'胎壓警示燈亮了嗎？',
 lead:'天冷時胎壓會下降。請使用車內的打氣機，或到休息站打氣。',
 stop_h:'輪胎塌陷或車身晃動時，請勿行駛',
 call:'撥打道路救援 1588-1230（按1）',
 find_h:'📍 尋找休息站', locate:'從我的位置尋找最近的休息站', road:'選擇高速公路', all:'所有高速公路',
 scope:'不顯示民營高速公路的休息站。',
 tab_route:'依路線尋找', tab_near:'在我附近尋找', from:'出發', to:'抵達', here:'📍 我的位置', pick:'請選擇', s_same:'請選擇不同的出發地與目的地。', s_none:'此路線沒有可顯示的休息站。請選擇其他路線，或在您附近尋找。', s_route:n=>'依經過順序顯示行駛方向的 '+n+' 個休息站。',
 total:(k,n)=>'約 '+k+' 公里・'+n+' 個休息站',

 dir_warn:'高速公路休息站大多依行駛方向分開設置。若導航繞了一大圈，或距離很近卻要很久，可能是對向的休息站，請從清單中選擇其他休息站。',

 s_wait:'正在確認您的位置…', s_ok:'依距離由近到遠排列。', s_deny:'定位權限已關閉。請在瀏覽器設定中允許定位，或直接選擇出發地或高速公路。', s_fail:'無法取得您的位置。請再試一次，或直接選擇出發地或高速公路。', s_far:'您目前似乎不在韓國。請直接選擇出發地或高速公路。',
 naver:'NAVER 地圖', kakaomap:'KakaoMap', tel:'電話', toward:d=>'往 '+rom(d)+'（'+d+'）方向', both:'雙向', sa:n=>rom(n)+' 休息站（'+n+'）', roadn:(no,n)=>'高速公路 '+no+' 號・'+rom(n.replace(/선$/,''))+' 線', roadno:no=>'高速公路 '+no+' 號', me:'我的位置',
 pump_h:"🧰 使用車內的打氣機", p_yes:"使用打氣機", p_no:"請勿使用白色瓶子", p_clamp:"若電源線末端為紅色與黑色夾子（例如新款 Santa Fe），請勿自行連接，並來電聯絡。", p_w:"若打氣後仍在 29 psi 以下或持續漏氣，請勿行駛，並來電聯絡。", p_src:"依據現代汽車官方使用手冊（Grandeur、Sonata、Santa Fe）。不同車款的外觀可能不同。", p_warm:"剛行駛後輪胎較熱，數值會高出 4～6 psi。若打氣前就已高於貼紙上的數字，請勿放氣，維持原狀即可。", p1:"請停在遠離道路、堅固平坦的地方，並拉起駐車煞車。從後車廂底板下只取出打氣機，打氣機裝在袋子或氣泡袋中。請勿使用白色瓶子（補胎劑）。", p2:"若有黃色接頭，請插入打氣機直到聽見喀一聲。沒有的話請直接進行下一步。", p3:"轉開輪胎氣嘴蓋，再將打氣機的氣管旋緊接上。", p4:"將電源線插入車內的 12V 插座，並發動引擎。", p5:"將開關切到 ON，打到駕駛座車門旁貼紙上的數字（psi）。壓力表上的紅色數字為 psi。請勿連續運轉超過 10 分鐘。", p6:"將開關切到 OFF 後查看壓力。若打入過多空氣，請按洩壓按鈕降低。", p7:"其他輪胎也以相同方式打氣，並蓋回氣嘴蓋，再將打氣機放回後車廂。剛使用完時氣管可能會燙。", p_call:"📞 沒有打氣機或無法使用？1588-1230（按1）", how_h:"🔧 在休息站打氣", h1:"請找「셀프 서비스 코너」（自助服務區）招牌，通常在加油站旁。圓形機器就是打氣機，各休息站的外觀可能不同。", h2:"打開駕駛座車門，查看貼紙上的胎壓（psi）。", h3:"按 − / + 設定該數字。", h4:"轉開氣嘴蓋，將氣管用力壓緊。機器會自動打氣，發出聲音即完成。", h5:"四個輪胎都打好後蓋回氣嘴蓋。行駛一小段路後警示燈仍未熄滅，請與我們聯絡。", ask:"找不到嗎？請出示此畫面給工作人員",
 how_w:'剛行駛完輪胎較熱，顯示的數值會比實際高 4~6 psi。即使數字看起來偏高，也請勿放氣。各機器的操作方式可能略有不同。',
 car_h:'🚗 我的車建議胎壓', car_ph:'輸入車名（例：K5）', none:'此車款不在清單中，請查看駕駛座車門旁的貼紙。',
 summer:'春・夏・秋', winter:'冬季', front:'前', rear:'後', wheel:w=>'輪圈 '+w,
 car_note:'以輪胎冷卻狀態為準。若與駕駛座車門旁的貼紙不同，請以貼紙為準。',
 sticker:'打開駕駛座車門，門旁柱子上有建議胎壓貼紙，請依該數字打氣。冬季最多可再多打 3 psi。',
 help_h:'💬 需要協助嗎？', help_p:'若警示燈未熄滅或不知如何操作，請將車牌號碼與儀表板照片傳給我們。', kakao:'KakaoTalk',
 wa:'您好，我是看到智慧指南後與您聯絡的。胎壓警示燈亮了。',
 src:'資料來源：韓國道路公社休息站車輛維修設施現況（2026.7.31）、全國休息站標準資料（2026.9.17）、現代・起亞使用手冊'
}};

/* 휴게소 이름 로마자 표기 (국어의 로마자 표기법의 주요 규칙) */
function rom(s) {
  const L = ['g','kk','n','d','tt','r','m','b','pp','s','ss','','j','jj','ch','k','t','p','h'];
  const V = ['a','ae','ya','yae','eo','e','yeo','ye','o','wa','wae','oe','yo','u','wo','we','wi','yu','eu','ui','i'];
  const F = ['','k','k','k','n','n','n','t','l','k','m','l','l','l','p','l','m','p','p','t','t','ng','t','t','k','t','p','t'];
  const LINK = {1:'g',2:'kk',4:'n',7:'d',8:'r',16:'m',17:'b',19:'s',20:'ss',21:'ng',22:'j',23:'ch',24:'k',25:'t',26:'p',27:''};
  const c = [...s].map(ch => { const n = ch.charCodeAt(0) - 0xAC00; return n >= 0 && n < 11172 ? [Math.floor(n / 588), Math.floor(n % 588 / 28), n % 28] : ch; });
  let out = '', carry = null;
  for (let i = 0; i < c.length; i++) {
    const x = c[i];
    if (typeof x === 'string') { out += x; carry = null; continue; }
    out += (carry !== null ? carry : L[x[0]]) + V[x[1]];
    carry = null;
    const nx = c[i + 1];
    if (!Array.isArray(nx)) { out += F[x[2]]; continue; }
    const f = F[x[2]], l = nx[0];
    if (!x[2]) continue;
    if (l === 11 && LINK[x[2]] !== undefined) { if (x[2] === 21) { out += 'ng'; carry = ''; } else carry = LINK[x[2]]; continue; }
    if (l === 5) { // 뒤가 ㄹ
      if (f === 'n' || f === 'l') { out += 'l'; carry = 'l'; }
      else { out += { k:'ng', t:'n', p:'m' }[f] || f; carry = 'n'; }
      continue;
    }
    if (l === 2 || l === 6) { // 뒤가 ㄴ, ㅁ
      if (f === 'l' && l === 2) { out += 'l'; carry = 'l'; }
      else out += { k:'ng', t:'n', p:'m' }[f] || f;
      continue;
    }
    out += f;
  }
  return out.charAt(0).toUpperCase() + out.slice(1);
}

const $ = id => document.getElementById(id);
let mode = 'route', plans = [], plan = 0;
let lang = 'ko', me = null, picked = null, map = null, layer = null, statusKey = '';
const track = (n, p) => { try { gtag('event', n, Object.assign({ lang: lang }, p || {})); } catch (e) {} };
const label = s => T[lang].sa(s[0]);
const dirLabel = s => s[1] ? T[lang].toward(s[1]) : T[lang].both;

function km(a, b) {
  const r = Math.PI / 180, d1 = (b[0] - a[0]) * r, d2 = (b[1] - a[1]) * r;
  const h = Math.sin(d1 / 2) ** 2 + Math.cos(a[0] * r) * Math.cos(b[0] * r) * Math.sin(d2 / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(h));
}

function openNaver(s) {
  const name = s[0] + '휴게소' + (s[1] ? '(' + s[1] + '방향)' : '');
  const q = 'dlat=' + s[4] + '&dlng=' + s[5] + '&dname=' + encodeURIComponent(name) + '&appname=' + encodeURIComponent('https://lotte-icn.site');
  const web = 'https://map.naver.com/p/search/' + encodeURIComponent(s[0] + '휴게소 ' + (s[1] ? s[1] + '방향' : ''));
  const ua = navigator.userAgent;
  if (/Android/i.test(ua)) {
    location.href = 'intent://navigation?' + q + '#Intent;scheme=nmap;action=android.intent.action.VIEW;category=android.intent.category.BROWSABLE;package=com.nhn.android.nmap;S.browser_fallback_url=' + encodeURIComponent(web) + ';end';
  } else if (/iPhone|iPad|iPod/i.test(ua)) {
    const t = setTimeout(() => { if (!document.hidden) location.href = web; }, 2000);
    document.addEventListener('visibilitychange', () => { if (document.hidden) clearTimeout(t); }, { once: true });
    location.href = 'nmap://navigation?' + q;
  } else window.open(web, '_blank');
}
const kakaoUrl = s => 'https://map.kakao.com/link/to/' + encodeURIComponent((s[0] + '휴게소' + (s[1] ? '(' + s[1] + '방향)' : '')).replace(/,/g, ' ')) + ',' + s[4] + ',' + s[5];

function el(tag, cls, text) { const e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined) e.textContent = text; return e; }

function stationCard(s, dist, no, open) {
  const t = T[lang], d = el('details', 'st'), head = el('summary'), top = el('div', 'st-top');
  d.open = open;
  top.append(el('div', 'st-name', (no ? no + '. ' : '') + label(s)));
  if (dist !== null) top.append(el('div', 'st-dist', (dist < 10 ? dist.toFixed(1) : Math.round(dist)) + ' km'));
  const row = el('div', 'row');
  const n = el('button', 'btn naver', t.naver); n.onclick = () => { track('tire_nav', { method: 'naver', station: s[0] + s[1] }); openNaver(s); };
  const k = el('a', 'btn kakao', t.kakaomap); k.href = kakaoUrl(s); k.target = '_blank'; k.onclick = () => track('tire_nav', { method: 'kakao', station: s[0] + s[1] });
  row.append(n, k);
  if (s[6]) { const c = el('a', 'btn', t.tel); c.href = 'tel:' + s[6]; c.style.cssText = 'background:#f3f4f6;color:#222;flex:0 0 72px'; row.append(c); }
  const dir = el('div', 'st-dir', '➜ ' + dirLabel(s) + ' '); dir.append(el('span', 'st-road', lang === 'ko' ? s[3] : t.roadno(s[2])));
  head.append(top, dir); d.append(head, row);
  return d;
}

const roadShort = x => lang === 'ko' ? x.n : x.no;
function visible() {
  if (mode === 'route') { const p = plans[plan]; return p ? p.list.map(x => ({ s: x.s, d: x.d })) : []; }
  const road = $('road').value;
  const rows = STATIONS.filter(s => !road || s[3] === road).map(s => ({ s: s, d: me ? km(me, [s[4], s[5]]) : null }));
  return me ? rows.sort((a, b) => a.d - b.d) : rows;
}
function render() {
  const t = T[lang], rows = visible(), numbered = mode === 'route' || !!me;
  let top = mode === 'route' ? rows : me ? rows.slice(0, 6) : ($('road').value ? rows : []);
  if (picked && mode === 'near') { const p = rows.find(r => r.s === picked); if (p) top = [p].concat(top.filter(r => r !== p)); }
  $('tab-route').setAttribute('aria-selected', mode === 'route'); $('tab-near').setAttribute('aria-selected', mode === 'near');
  $('pane-route').hidden = mode !== 'route'; $('pane-near').hidden = mode !== 'near';
  $('dir-warn').textContent = t.dir_warn;
  $('dir-warn').hidden = mode === 'route'; // 경로 찾기는 가는 방향만 나오므로 안내가 필요 없음
  $('list').replaceChildren(...top.map((r, i) => stationCard(r.s, r.d, numbered ? i + 1 : 0, picked ? r.s === picked : !i)));
  $('routes').replaceChildren(...(mode === 'route' ? plans : []).map((p, i) => {
    const b = el('button', 'rt' + (i === plan ? ' on' : '')); b.setAttribute('aria-pressed', i === plan);
    const names = p.roads.filter(x => x.r.no && x.km > 4).map(x => roadShort(x.r)).filter((n, k, a) => n !== a[k - 1]);
    b.append(el('b', '', lang === 'ko' ? names.join(' → ') : (lang === 'en' ? 'Route ' : lang === 'ja' ? '高速 ' : '高速公路 ') + names.join(' → ')), el('small', '', t.total(Math.round(p.km / 5) * 5, p.list.length)));
    b.onclick = () => { plan = i; showPlan(); track('tire_route', { action: 'alternative' }); };
    return b;
  }));
  if (!map) return;
  layer.clearLayers();
  if (mode === 'route' && plans[plan]) L.polyline(plans[plan].line, { color: '#2563eb', weight: 4, opacity: .45, dashArray: '8 8' }).addTo(layer);
  rows.forEach(r => {
    const i = numbered ? top.indexOf(r) : -1, at = [r.s[4], r.s[5]];
    const m = i > -1 ? L.marker(at, { icon: L.divIcon({ className: '', html: '<div class="num">' + (i + 1) + '</div>', iconSize: [26, 26] }), zIndexOffset: 500 - i })
                     : L.circleMarker(at, { radius: 7, color: '#fff', weight: 2, fillColor: '#ed1c24', fillOpacity: .85 });
    m.bindTooltip(label(r.s) + ' · ' + dirLabel(r.s));
    m.on('click', () => {
      picked = r.s; render();
      const k = mode === 'route' ? top.indexOf(r) : 0, c = $('list').children[k]; if (c) c.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
    m.addTo(layer);
  });
  if (me && (mode === 'near' || $('from').value === 'me')) L.circleMarker(me, { radius: 9, color: '#fff', weight: 3, fillColor: '#2563eb', fillOpacity: 1 }).bindTooltip(t.me, { permanent: true, direction: 'top', offset: [0, -8] }).addTo(layer);
}
function fit() {
  if (!map) return;
  let pts = mode === 'route' && plans[plan] ? plans[plan].line : (mode === 'route' ? STATIONS : visible().map(r => r.s)).map(s => [s[4], s[5]]);
  if (mode === 'near' && me) pts = pts.slice(0, 6).concat([me]);
  if (pts.length) map.fitBounds(pts, { padding: [28, 28], maxZoom: 13 });
}

let statusArg = 0;
function setStatus(k, n) {
  statusKey = k; statusArg = n || 0; const v = k ? T[lang][k] : '';
  $('status').textContent = typeof v === 'function' ? v(statusArg) : v; $('status').className = 'status' + (/deny|fail|far|same|none/.test(k) ? ' err' : '');
}
function locate(done) {
  if (!navigator.geolocation) return setStatus('s_fail');
  setStatus('s_wait');
  navigator.geolocation.getCurrentPosition(p => {
    const at = [p.coords.latitude, p.coords.longitude];
    if (at[0] < 32.9 || at[0] > 39 || at[1] < 124.5 || at[1] > 132) { track('tire_find', { action: 'outside' }); return setStatus('s_far'); }
    me = at; track('tire_find', { action: 'located' }); done();
  }, e => { setStatus(e.code === 1 ? 's_deny' : 's_fail'); track('tire_find', { action: e.code === 1 ? 'denied' : 'failed' }); },
  { enableHighAccuracy: true, timeout: 15000, maximumAge: 30000 });
}
$('locate').onclick = () => locate(() => { if (mode !== 'near') return; picked = null; $('road').value = ''; setStatus('s_ok'); render(); fit(); });
$('road').onchange = () => { picked = null; render(); fit(); };

function showPlan() { const n = plans[plan] ? plans[plan].list.length : 0; setStatus(n ? '' : 's_none'); render(); fit(); }
function planRoute() {
  const f = $('from').value, g = $('to').value;
  plans = []; plan = 0; picked = null;
  if (f === '' || g === '') { setStatus(''); render(); return fit(); }
  if (f === g) { setStatus('s_same'); return render(); }
  const at = v => v === 'me' ? me : [CITIES[v][4], CITIES[v][5]];
  if (!at(f)) { render(); return locate(() => { if (mode === 'route') planRoute(); }); }
  plans = Route.find(at(f), at(g)); showPlan();
  track('tire_route', { action: 'search', from: f === 'me' ? 'me' : CITIES[f][0], to: CITIES[g][0] });
}
$('from').onchange = () => { if ($('from').value === 'me') me = null; planRoute(); };
$('to').onchange = planRoute;
function setMode(m) { mode = m; picked = null; if (m === 'route') planRoute(); else { setStatus(me ? 's_ok' : ''); render(); fit(); } }
$('tab-route').onclick = () => setMode('route');
$('tab-near').onclick = () => setMode('near');

/* 내 차 적정 공기압 */
let car = null;
const norm = s => s.toLowerCase().replace(/[\s\-()]/g, '');
const carName = c => lang === 'ko' ? c.ko : c.en;
function renderCars() {
  const q = norm($('car-name').value), hit = CARS.filter(c => !q || norm(c.ko).includes(q) || norm(c.en).includes(q));
  $('chips').replaceChildren(...hit.map(c => {
    const b = el('button', 'chip' + (c === car ? ' on' : ''), carName(c));
    b.onclick = () => { car = c; renderCars(); track('tire_car', { car: c.ko, has_spec: c.spec ? 'y' : 'n' }); };
    return b;
  }));
  const box = $('car-result'), t = T[lang];
  box.replaceChildren();
  if (!hit.length) return box.append(el('p', 'warn', t.none));
  if (!car || !hit.includes(car)) return;
  box.append(el('strong', '', carName(car)));
  if (!car.spec) return box.append(el('p', 'warn', t.sticker));
  const mon = new Date(Date.now() + 324e5).getUTCMonth() + 1, isW = mon >= 11 || mon <= 3;
  car.spec.forEach(([w, f, r]) => {
    const v = (a) => f === r ? a(f) : t.front + ' ' + a(f) + ' / ' + t.rear + ' ' + a(r);
    const cell = (cls, name, val) => { const d = el('div', cls); d.append(el('small', '', name), el('b', '', val), el('small', '', 'psi')); return d; };
    const p = el('div', 'psi');
    p.append(cell(isW ? '' : 'now', t.summer, v(a => String(a))), cell('w' + (isW ? ' now' : ''), t.winter, v(a => a + '~' + (a + 3))));
    box.append(el('p', 'wheel', t.wheel(w)), p);
  });
  box.append(el('p', 'note', t.car_note));
}
$('car-name').oninput = () => {
  const q = norm($('car-name').value), exact = CARS.find(c => norm(c.ko) === q), hit = CARS.filter(c => q && (norm(c.ko).includes(q) || norm(c.en).includes(q)));
  if (exact) car = exact; else if (hit.length === 1) car = hit[0];
  renderCars();
};

function setLang(l) {
  lang = l; const t = T[l];
  document.documentElement.lang = l; document.body.className = 'lang-' + l; $('lang').value = l;
  document.title = t.title + ' | LOTTE rent-a-car';
  document.querySelectorAll('[data-t]').forEach(e => {
    const v = t[e.dataset.t];
    if (Array.isArray(v)) e.replaceChildren(...v.map(x => el('li', '', x))); else e.textContent = v;
  });
  $('car-name').placeholder = t.car_ph; $('car-name').setAttribute('aria-label', t.car_ph);
  $('wa').href = 'https://wa.me/821067557918?text=' + encodeURIComponent(t.wa);
  const cur = $('road').value, seen = {}; STATIONS.forEach(s => { seen[s[3]] = s[2]; });
  $('road').replaceChildren(new Option(t.all, ''), ...Object.entries(seen).sort((a, b) => a[1] - b[1]).map(([n, no]) => new Option(t.roadn(no, n), n)));
  $('road').value = cur;
  const ci = { ko: 0, en: 1, ja: 2, zh: 3 }[l], f = $('from').value || '0', g = $('to').value;
  const cities = () => CITIES.map((c, i) => new Option(c[ci], i));
  $('from').replaceChildren(new Option(t.here, 'me'), ...cities()); $('from').value = f;
  $('to').replaceChildren(new Option(t.pick, ''), ...cities()); $('to').value = g;
  setStatus(statusKey, statusArg); render(); renderCars();
  try { localStorage.setItem('guideLang', l); } catch (e) {}
}
$('lang').onchange = e => { setLang(e.target.value); track('language_change', { language: e.target.value }); };
document.addEventListener('click', e => { const a = e.target.closest('[data-m]'); if (a) track('contact_click', { method: a.dataset.m, screen: 'tire', link_url: a.href }); });

try {
  map = L.map('map', { scrollWheelZoom: false }).setView([36.3, 127.8], 7);
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 18, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>' }).addTo(map);
  map.attributionControl.setPrefix('Leaflet');
  layer = L.layerGroup().addTo(map);
} catch (e) { map = null; $('map').style.display = 'none'; }

// 메뉴는 하나만 펼치고, 지도는 펼쳐질 때 크기를 다시 맞춘다
const menus = [...document.querySelectorAll('details.card')];
menus.forEach(d => d.addEventListener('toggle', () => {
  if (!d.open) return;
  menus.forEach(o => { if (o !== d) o.open = false; });
  if (d.id === 'find' && map) { map.invalidateSize(); fit(); }
  d.scrollIntoView({ behavior: 'smooth', block: 'start' });
  track('tire_menu', { menu: d.id });
}));

const u = new URLSearchParams(location.search).get('lang');
let start = 'ko';
try { start = localStorage.getItem('guideLang') || 'ko'; } catch (e) {}
if (T[u]) { start = u; const q = new URLSearchParams(location.search); q.delete('lang'); history.replaceState(null, '', location.pathname + (q.toString() ? '?' + q : '') + location.hash); }
setLang(T[start] ? start : 'ko');
const direct = document.getElementById(location.hash.slice(1));
if (menus.includes(direct)) direct.open = true; // 예: /tire/#car
