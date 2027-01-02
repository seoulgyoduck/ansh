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

// 자리연습: [단계 이름, 연습할 글자]
const KEYS={
ko:[["가운뎃줄","ㅁㄴㅇㄹㅎㅗㅓㅏㅣ"],["윗줄","ㅂㅈㄷㄱㅅㅛㅕㅑㅐㅔ"],["아랫줄","ㅋㅌㅊㅍㅠㅜㅡ"],["쌍자음","ㅃㅉㄸㄲㅆㅒㅖ"],["전체","ㅁㄴㅇㄹㅎㅗㅓㅏㅣㅂㅈㄷㄱㅅㅛㅕㅑㅐㅔㅋㅌㅊㅍㅠㅜㅡ"]],
en:[["가운뎃줄","asdfghjkl"],["윗줄","qwertyuiop"],["아랫줄","zxcvbnm"],["대문자","ASDFGHJKLQWERTYUIOPZXCVBNM"],["전체","asdfghjklqwertyuiopzxcvbnm"]],
ja:[["あ~な행","あいうえおかきくけこさしすせそたちつてとなにぬねの"],["は~わ행","はひふへほまみむめもやゆよらりるれろわをん"],["탁음","がぎぐげござじずぜぞだでどばびぶべぼぱぴぷぺぽ"],["전체","あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをん"]]
};

// 장문연습: 순서대로 이어지는 글. 줄 형식은 위와 같아요
const LONG={
ko:[{title:"첫차",items:lines(`아직 해가 뜨지 않은 새벽이었다.
정류장에는 나 말고 아무도 없었다.
멀리서 버스 불빛이 천천히 다가왔다.
기사님께 인사를 하고 맨 앞자리에 앉았다.
창밖으로 불 꺼진 가게들이 지나갔다.
몇 정거장을 가자 하늘이 파랗게 밝아 왔다.
빵집에서 갓 구운 빵 냄새가 들어왔다.
출근하는 사람들이 하나둘 버스에 올랐다.
종점에 도착했을 때 해가 막 떠올랐다.
나는 이 짧은 여행이 참 좋다.`,ko)},
{title:"바다로 가는 기차",items:lines(`여름이 끝나기 전에 바다를 보고 싶었다.
가방에 물과 공책과 카메라를 넣었다.
기차는 정확한 시간에 승강장을 떠났다.
도시의 건물이 사라지고 논이 펼쳐졌다.
긴 터널을 세 번이나 지났다.
마지막 터널을 나오자 갑자기 바다가 보였다.
햇빛을 받은 물결이 유리처럼 반짝였다.
기차는 바닷가를 따라 느리게 달렸다.
작은 역에 내리니 파도 소리가 들렸다.
사진보다 눈으로 더 오래 바라보았다.`,ko)},
{title:"작은 프로그램",items:lines(`처음 만든 프로그램은 아주 작았다.
단추를 누르면 숫자가 하나 올라갔다.
그런데 아무리 눌러도 숫자가 그대로였다.
코드를 처음부터 한 줄씩 다시 읽었다.
글자 하나를 잘못 쓴 것이 문제였다.
고치고 나서 다시 단추를 눌렀다.
숫자가 바뀌는 순간 소리를 지를 뻔했다.
그날부터 이것저것 만들기 시작했다.
안 되는 까닭을 찾는 일도 재미있었다.
작은 프로그램이 큰 시작이 되었다.`,ko)}],
en:[{title:"The First Bus",items:lines(`I woke up before the sun this morning.|오늘 아침 해보다 먼저 일어났어요.
The street was dark and very quiet.|거리는 어둡고 아주 조용했어요.
A small bus came around the corner.|작은 버스가 모퉁이를 돌아 왔어요.
I sat in the front seat by the window.|나는 창가 맨 앞자리에 앉았어요.
We passed a bakery and an old bridge.|우리는 빵집과 오래된 다리를 지났어요.
Slowly, the sky turned from blue to gold.|천천히 하늘이 파란색에서 금색으로 변했어요.
The driver smiled and said good morning.|기사님이 웃으며 좋은 아침이라고 했어요.
It was the best ride of the week.|이번 주 최고의 버스 여행이었어요.`,en)},
{title:"A Train to the Sea",items:lines(`Last summer I took a train to the sea.|지난여름 나는 바다로 가는 기차를 탔어요.
I packed some water, a book, and a camera.|물과 책과 카메라를 챙겼어요.
The train left the city at nine o'clock.|기차는 아홉 시에 도시를 떠났어요.
Green fields moved past my window.|초록 들판이 창밖으로 지나갔어요.
Then we went through a long tunnel.|그다음 긴 터널을 지났어요.
Suddenly the ocean was right beside us.|갑자기 바다가 바로 옆에 있었어요.
Everyone stopped talking and looked outside.|모두 말을 멈추고 밖을 봤어요.
I will never forget that moment.|나는 그 순간을 절대 잊지 못할 거예요.`,en)},
{title:"One Small Bug",items:lines(`My first program was very simple.|내 첫 프로그램은 아주 간단했어요.
It had one button and one number.|단추 하나와 숫자 하나가 있었어요.
When I clicked it, nothing happened.|눌렀는데 아무 일도 없었어요.
I read the code again, line by line.|코드를 한 줄씩 다시 읽었어요.
One letter was in the wrong place.|글자 하나가 잘못된 자리에 있었어요.
I fixed it and clicked the button again.|고치고 단추를 다시 눌렀어요.
The number changed, and I jumped up.|숫자가 바뀌었고 나는 벌떡 일어났어요.
Since that day, I have never stopped making things.|그날부터 나는 만들기를 멈춘 적이 없어요.`,en)}],
ja:[{title:"あさの バス",items:lines(`きょうは はやく おきました。|今日は早く起きました。|오늘은 일찍 일어났어요.
そとは まだ くらいです。|外はまだ暗いです。|밖은 아직 어두워요.
ひとりで バスを まちました。|一人でバスを待ちました。|혼자서 버스를 기다렸어요.
いちばん まえの せきに すわりました。|一番前の席に座りました。|맨 앞자리에 앉았어요.
まどから おおきな はしが みえました。|窓から大きな橋が見えました。|창문으로 큰 다리가 보였어요.
そらが すこしずつ あかるく なりました。|空が少しずつ明るくなりました。|하늘이 조금씩 밝아졌어요.
とても きれいな あさでした。|とてもきれいな朝でした。|아주 예쁜 아침이었어요.`,ja)},
{title:"うみへ いく でんしゃ",items:lines(`なつやすみに うみへ いきました。|夏休みに海へ行きました。|여름 방학에 바다에 갔어요.
えきで おべんとうを かいました。|駅でお弁当を買いました。|역에서 도시락을 샀어요.
でんしゃは くじに でました。|電車は九時に出ました。|전철은 아홉 시에 떠났어요.
ながい トンネルを とおりました。|長いトンネルを通りました。|긴 터널을 지났어요.
すると あおい うみが みえました。|すると青い海が見えました。|그러자 파란 바다가 보였어요.
しゃしんを たくさん とりました。|写真をたくさん撮りました。|사진을 많이 찍었어요.
また いきたいと おもいます。|また行きたいと思います。|또 가고 싶어요.`,ja)},
{title:"とうきょうの いちにち",items:lines(`あさ ホテルを でました。|朝ホテルを出ました。|아침에 호텔을 나섰어요.
ちかてつで あさくさへ いきました。|地下鉄で浅草へ行きました。|지하철로 아사쿠사에 갔어요.
ひるに おいしい ラーメンを たべました。|昼においしいラーメンを食べました。|점심에 맛있는 라멘을 먹었어요.
それから でんしゃの しゃしんを とりました。|それから電車の写真を撮りました。|그다음 전철 사진을 찍었어요.
よる たかい ビルに のぼりました。|夜高いビルに登りました。|밤에 높은 빌딩에 올라갔어요.
まちの ひかりが ほしの ようでした。|町の光が星のようでした。|거리의 불빛이 별 같았어요.
たのしい いちにちでした。|楽しい一日でした。|즐거운 하루였어요.`,ja)}]
};
