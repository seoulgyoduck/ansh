// 타자연습 낱말과 문장. 한 줄에 하나씩 추가하면 돼요.
// 한국어: 글 / 영어: 글|뜻 / 일본어: 가나|한자 표기|뜻
const lines=(t,f)=>t.trim().split("\n").map(l=>f(...l.split("|")));
const ko=text=>({text}),en=(text,mean)=>({text,mean}),ja=(text,kanji,mean)=>({text,kanji,mean});
const DATA={
ko:{word:`버스 지하철 정류장 승강장 환승 노선도 기관사 급행열차 종점 첫차 막차 교통카드 손잡이 안내방송 전광판 차량기지 선로 터널 고속도로 시간표
하늘 바다 구름 바람 햇빛 무지개 나무 꽃잎 강아지 고양이 다람쥐 호랑이 여름 겨울 가을 눈사람
학교 친구 도서관 운동장 연필 지우개 공책 숙제 컴퓨터 키보드 화면 프로그램 사진기 음악 영화 여행
떡볶이 김밥 비빔밥 라면 사과 딸기 수박 초콜릿 아이스크림 샌드위치`.split(/\s+/).map(ko),
sent:lines(`다음 열차는 종점까지 가는 급행열차입니다.
첫차를 타고 바다를 보러 갔습니다.
창밖으로 강이 보이면 곧 다리를 건넙니다.
버스 맨 앞자리는 경치가 가장 좋습니다.
내리실 때는 두고 내린 물건이 없는지 살펴보세요.
노선도를 보면 가고 싶은 곳이 자꾸 늘어납니다.
비 오는 날에는 창문에 맺힌 물방울이 예쁩니다.
막차를 놓쳐서 한참을 걸었습니다.
작은 역에도 저마다 이야기가 있습니다.
천천히 정확하게 치다 보면 속도는 저절로 붙습니다.
오늘 배운 낱말을 공책에 적어 두었습니다.
고양이가 햇볕이 드는 창가에서 낮잠을 잡니다.
친구와 떡볶이를 나눠 먹었습니다.
새로 산 카메라로 기차 사진을 찍었습니다.
코드를 한 줄 고쳤더니 드디어 움직입니다.
겨울 아침의 승강장은 조용하고 차갑습니다.
길을 잃어도 지하철역만 찾으면 괜찮습니다.
좋아하는 일을 하면 시간이 빨리 갑니다.
여행 가방에 작은 공책 하나를 넣었습니다.
터널을 지나자 눈 덮인 마을이 나타났습니다.`,ko)},
en:{word:lines(`train|열차
subway|지하철
station|역
platform|승강장
ticket|표
transfer|환승
express|급행
railway|철도
driver|운전사
window|창문
bridge|다리
tunnel|터널
airport|공항
travel|여행
journey|여정
morning|아침
evening|저녁
weather|날씨
summer|여름
winter|겨울
friend|친구
school|학교
library|도서관
pencil|연필
keyboard|키보드
computer|컴퓨터
picture|사진
camera|카메라
music|음악
movie|영화
apple|사과
orange|오렌지
chocolate|초콜릿
sandwich|샌드위치
water|물
river|강
mountain|산
ocean|바다
flower|꽃
garden|정원
rabbit|토끼
tiger|호랑이
yellow|노란색
purple|보라색
happy|행복한
quiet|조용한
bright|밝은
quick|빠른
beautiful|아름다운
favorite|가장 좋아하는
yesterday|어제
tomorrow|내일
question|질문
answer|대답
remember|기억하다`,en),
sent:lines(`The next train goes to the airport.|다음 열차는 공항으로 가요.
Please stand behind the yellow line.|노란 선 뒤에 서 주세요.
I like the front seat of the bus.|나는 버스 앞자리를 좋아해요.
Where can I buy a ticket?|표는 어디에서 살 수 있나요?
We missed the last train home.|우리는 집에 가는 막차를 놓쳤어요.
The river looks beautiful at night.|강은 밤에 아름다워 보여요.
She took a picture of the old station.|그 사람은 오래된 역 사진을 찍었어요.
It was raining when we arrived.|우리가 도착했을 때 비가 오고 있었어요.
Practice a little every day.|매일 조금씩 연습해요.
My favorite season is winter.|내가 가장 좋아하는 계절은 겨울이에요.
How long does it take to get there?|거기까지 얼마나 걸려요?
I want to travel around the world.|나는 세계를 여행하고 싶어요.
This bus stops in front of the library.|이 버스는 도서관 앞에 서요.
Can you hear the music?|음악이 들리나요?
He fixed the bug in one minute.|그 사람은 버그를 1분 만에 고쳤어요.
Let's meet at the east exit.|동쪽 출구에서 만나요.
The cat is sleeping by the window.|고양이가 창가에서 자고 있어요.
Do you have a map of the city?|도시 지도가 있나요?
Slow and steady wins the race.|천천히 꾸준히 하면 이겨요.
Thank you for your help today.|오늘 도와줘서 고마워요.`,en)},
ja:{word:lines(`でんしゃ|電車|전철
ちかてつ|地下鉄|지하철
バス||버스
えき|駅|역
きっぷ|切符|표
しんかんせん|新幹線|신칸센
のりかえ|乗り換え|환승
ホーム||승강장
かいさつ|改札|개찰구
でぐち|出口|출구
いりぐち|入口|입구
くうこう|空港|공항
ひこうき|飛行機|비행기
じてんしゃ|自転車|자전거
しゃしん|写真|사진
りょこう|旅行|여행
ちず|地図|지도
ホテル||호텔
おみやげ|お土産|기념품
コンビニ||편의점
ねこ|猫|고양이
いぬ|犬|개
さくら|桜|벚꽃
うみ|海|바다
やま|山|산
そら|空|하늘
ゆき|雪|눈
あめ|雨|비
なつ|夏|여름
ふゆ|冬|겨울
ともだち|友達|친구
がっこう|学校|학교
せんせい|先生|선생님
としょかん|図書館|도서관
えんぴつ|鉛筆|연필
おんがく|音楽|음악
えいが|映画|영화
みず|水|물
おちゃ|お茶|차
ごはん|ご飯|밥
ラーメン||라멘
すし|寿司|초밥
りんご||사과
いちご||딸기
チョコレート||초콜릿
あさ|朝|아침
よる|夜|밤
きょう|今日|오늘
あした|明日|내일
きのう|昨日|어제
ありがとう||고마워요
こんにちは||안녕하세요`,ja),
sent:lines(`でんしゃが すきです。|電車が好きです。|전철을 좋아해요.
えきは どこですか？|駅はどこですか？|역은 어디예요?
きっぷを ください。|切符をください。|표를 주세요.
つぎの えきで おります。|次の駅で降ります。|다음 역에서 내려요.
しんかんせんに のりました。|新幹線に乗りました。|신칸센을 탔어요.
あした とうきょうに いきます。|明日東京に行きます。|내일 도쿄에 가요.
しゃしんを とっても いいですか？|写真を撮ってもいいですか？|사진을 찍어도 돼요?
にほんごを べんきょうしています。|日本語を勉強しています。|일본어를 공부하고 있어요.
みずを ください。|水をください。|물 주세요.
これは いくらですか？|これはいくらですか？|이건 얼마예요?
ラーメンが たべたいです。|ラーメンが食べたいです。|라멘을 먹고 싶어요.
きょうは いい てんきですね。|今日はいい天気ですね。|오늘은 날씨가 좋네요.
ともだちと うみへ いきました。|友達と海へ行きました。|친구와 바다에 갔어요.
ねこが まどの そばで ねています。|猫が窓のそばで寝ています。|고양이가 창가에서 자고 있어요.
もう いちど おねがいします。|もう一度お願いします。|한 번 더 부탁해요.
バスは なんじに きますか？|バスは何時に来ますか？|버스는 몇 시에 와요?
ゆきが たくさん ふりました。|雪がたくさん降りました。|눈이 많이 내렸어요.
おすすめは なんですか？|おすすめは何ですか？|추천은 뭐예요?
ここで のりかえて ください。|ここで乗り換えてください。|여기에서 갈아타세요.
また あいましょう。|また会いましょう。|또 만나요.`,ja)}
};
