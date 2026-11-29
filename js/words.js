// 단어 데이터: 월드(레벨) → 섬(주제, 6단어)
// w: 영어 단어, k: 한글 뜻, p: 그림(이모지), s: 예문, sk: 예문 뜻
// 단어를 바꾸거나 섬을 추가하려면 이 파일만 고치면 됩니다.
const WORLDS = [
  {
    name: '우리 집 마을', en: 'Home Town', lv: 1, boss: { e: '👻', name: '장난꾸러기 유령', en: 'Ghost' }, color: '#ff8a65', land: '#a6dd7f',
    deco: ['🏡', '🌷', '🏠', '🌳', '🌼', '🪴', '🏡', '🌳'],
    islands: [
      { name: '거실', en: 'Living Room', icon: '🛋️', words: [
        { w: 'sofa',       k: '소파',     p: '🛋️', s: 'I sit on the sofa.',               sk: '나는 소파에 앉아요.' },
        { w: 'television', k: '텔레비전', p: '📺', s: 'We watch television together.',    sk: '우리는 함께 텔레비전을 봐요.' },
        { w: 'clock',      k: '시계',     p: '⏰', s: 'The clock says seven.',            sk: '시계가 일곱 시를 가리켜요.' },
        { w: 'window',     k: '창문',     p: '🪟', s: 'Please open the window.',          sk: '창문을 열어 주세요.' },
        { w: 'door',       k: '문',       p: '🚪', s: 'Close the door, please.',          sk: '문을 닫아 주세요.' },
        { w: 'picture',    k: '그림',     p: '🖼️', s: 'There is a picture on the wall.',  sk: '벽에 그림이 걸려 있어요.' },
      ] },
      { name: '부엌', en: 'Kitchen', icon: '🍳', words: [
        { w: 'spoon',      k: '숟가락',   p: '🥄', s: 'I eat soup with a spoon.',         sk: '나는 숟가락으로 수프를 먹어요.' },
        { w: 'chopsticks', k: '젓가락',   p: '🥢', s: 'I can use chopsticks.',            sk: '나는 젓가락을 쓸 수 있어요.' },
        { w: 'knife',      k: '칼',       p: '🔪', s: 'The knife is very sharp.',         sk: '칼은 아주 날카로워요.' },
        { w: 'bowl',       k: '그릇',     p: '🥣', s: 'My bowl is full.',                 sk: '내 그릇이 가득 찼어요.' },
        { w: 'plate',      k: '접시',     p: '🍽️', s: 'Put the cake on the plate.',       sk: '케이크를 접시에 올려요.' },
        { w: 'teapot',     k: '찻주전자', p: '🫖', s: 'The teapot is very hot.',          sk: '찻주전자가 아주 뜨거워요.' },
      ] },
      { name: '욕실', en: 'Bathroom', icon: '🛁', words: [
        { w: 'toothbrush', k: '칫솔',     p: '🪥', s: 'I brush my teeth with a toothbrush.', sk: '나는 칫솔로 이를 닦아요.' },
        { w: 'soap',       k: '비누',     p: '🧼', s: 'Wash your hands with soap.',       sk: '비누로 손을 씻어요.' },
        { w: 'bathtub',    k: '욕조',     p: '🛁', s: 'The bathtub is full of bubbles.',  sk: '욕조에 거품이 가득해요.' },
        { w: 'toilet',     k: '변기',     p: '🚽', s: 'Flush the toilet, please.',        sk: '변기 물을 내려 주세요.' },
        { w: 'shower',     k: '샤워기',   p: '🚿', s: 'I take a shower every night.',     sk: '나는 매일 밤 샤워를 해요.' },
        { w: 'mirror',     k: '거울',     p: '🪞', s: 'I smile in the mirror.',           sk: '나는 거울을 보며 웃어요.' },
      ] },
      { name: '장난감 방', en: 'Toy Room', icon: '🧸', words: [
        { w: 'robot',   k: '로봇', p: '🤖', s: 'My robot can walk.',          sk: '내 로봇은 걸을 수 있어요.' },
        { w: 'puzzle',  k: '퍼즐', p: '🧩', s: 'Let\'s do a puzzle.',          sk: '퍼즐 맞추기 하자.' },
        { w: 'balloon', k: '풍선', p: '🎈', s: 'The balloon flies away.',     sk: '풍선이 날아가요.' },
        { w: 'kite',    k: '연',   p: '🪁', s: 'I fly a kite in the park.',   sk: '나는 공원에서 연을 날려요.' },
        { w: 'drum',    k: '북',   p: '🥁', s: 'He plays the drum.',          sk: '그는 북을 쳐요.' },
        { w: 'guitar',  k: '기타', p: '🎸', s: 'She plays the guitar.',       sk: '그녀는 기타를 쳐요.' },
      ] },
      { name: '옷장', en: 'Closet', icon: '👕', words: [
        { w: 'shirt',  k: '셔츠',   p: '👕', s: 'My shirt is blue.',          sk: '내 셔츠는 파란색이에요.' },
        { w: 'pants',  k: '바지',   p: '👖', s: 'These pants are too long.',  sk: '이 바지는 너무 길어요.' },
        { w: 'socks',  k: '양말',   p: '🧦', s: 'Put on your socks.',         sk: '양말을 신어요.' },
        { w: 'gloves', k: '장갑',   p: '🧤', s: 'I wear gloves in winter.',   sk: '나는 겨울에 장갑을 껴요.' },
        { w: 'scarf',  k: '목도리', p: '🧣', s: 'My scarf is warm.',          sk: '내 목도리는 따뜻해요.' },
        { w: 'coat',   k: '외투',   p: '🧥', s: 'Wear your coat outside.',    sk: '밖에서는 외투를 입어요.' },
      ] },
      { name: '우리 가족', en: 'Family', icon: '👨‍👩‍👧', words: [
        { w: 'mother',      k: '엄마',     p: '👩', s: 'My mother is kind.',               sk: '우리 엄마는 친절해요.' },
        { w: 'father',      k: '아빠',     p: '👨', s: 'My father cooks dinner.',          sk: '아빠가 저녁을 만들어요.' },
        { w: 'sister',      k: '언니·누나·여동생', p: '👧', s: 'My sister likes music.',   sk: '우리 언니는 음악을 좋아해요.' },
        { w: 'brother',     k: '오빠·형·남동생',   p: '👦', s: 'My brother is tall.',      sk: '우리 오빠는 키가 커요.' },
        { w: 'grandmother', k: '할머니',   p: '👵', s: 'Grandmother reads me a story.',    sk: '할머니가 이야기를 읽어 주세요.' },
        { w: 'grandfather', k: '할아버지', p: '👴', s: 'Grandfather has a garden.',        sk: '할아버지는 정원이 있어요.' },
      ] },
    ],
  },
  {
    name: '자연 마을', en: 'Nature Land', lv: 2, boss: { e: '🐲', name: '숲속 드래곤', en: 'Dragon' }, color: '#3fae5a', land: '#6fc46a',
    deco: ['🌳', '🌲', '🌴', '🌻', '🍄', '🌲', '🌴', '🌿'],
    islands: [
      { name: '농장', en: 'Farm', icon: '🐄', words: [
        { w: 'cow',     k: '소',   p: '🐄', s: 'The cow gives us milk.',       sk: '소는 우리에게 우유를 줘요.' },
        { w: 'pig',     k: '돼지', p: '🐷', s: 'The pig is in the mud.',       sk: '돼지가 진흙 속에 있어요.' },
        { w: 'horse',   k: '말',   p: '🐴', s: 'I want to ride a horse.',      sk: '나는 말을 타고 싶어요.' },
        { w: 'sheep',   k: '양',   p: '🐑', s: 'The sheep has soft wool.',     sk: '양은 털이 부드러워요.' },
        { w: 'chicken', k: '닭',   p: '🐔', s: 'The chicken lays eggs.',       sk: '닭은 알을 낳아요.' },
        { w: 'duck',    k: '오리', p: '🦆', s: 'The duck swims in the pond.',  sk: '오리가 연못에서 헤엄쳐요.' },
      ] },
      { name: '정글', en: 'Jungle', icon: '🌴', words: [
        { w: 'gorilla',   k: '고릴라', p: '🦍', s: 'The gorilla is very strong.',    sk: '고릴라는 아주 힘이 세요.' },
        { w: 'crocodile', k: '악어',   p: '🐊', s: 'The crocodile has sharp teeth.', sk: '악어는 이빨이 날카로워요.' },
        { w: 'parrot',    k: '앵무새', p: '🦜', s: 'The parrot can talk.',           sk: '앵무새는 말을 할 수 있어요.' },
        { w: 'snake',     k: '뱀',     p: '🐍', s: 'The snake is very long.',        sk: '뱀은 아주 길어요.' },
        { w: 'leopard',   k: '표범',   p: '🐆', s: 'The leopard runs fast.',         sk: '표범은 빨리 달려요.' },
        { w: 'hippo',     k: '하마',   p: '🦛', s: 'The hippo has a big mouth.',     sk: '하마는 입이 커요.' },
      ] },
      { name: '바닷속', en: 'Ocean', icon: '🐳', words: [
        { w: 'whale',   k: '고래',   p: '🐳', s: 'The whale is a huge animal.',  sk: '고래는 아주 큰 동물이에요.' },
        { w: 'dolphin', k: '돌고래', p: '🐬', s: 'Dolphins are very smart.',     sk: '돌고래는 아주 똑똑해요.' },
        { w: 'shark',   k: '상어',   p: '🦈', s: 'The shark swims fast.',        sk: '상어는 빠르게 헤엄쳐요.' },
        { w: 'octopus', k: '문어',   p: '🐙', s: 'An octopus has eight legs.',   sk: '문어는 다리가 여덟 개예요.' },
        { w: 'crab',    k: '게',     p: '🦀', s: 'The crab walks sideways.',     sk: '게는 옆으로 걸어요.' },
        { w: 'shrimp',  k: '새우',   p: '🦐', s: 'The shrimp is tiny.',          sk: '새우는 아주 작아요.' },
      ] },
      { name: '곤충 숲', en: 'Bugs', icon: '🐞', words: [
        { w: 'butterfly', k: '나비',     p: '🦋', s: 'The butterfly is beautiful.',   sk: '나비는 아름다워요.' },
        { w: 'bee',       k: '벌',       p: '🐝', s: 'The bee makes honey.',          sk: '벌은 꿀을 만들어요.' },
        { w: 'ant',       k: '개미',     p: '🐜', s: 'Ants work very hard.',          sk: '개미는 아주 열심히 일해요.' },
        { w: 'spider',    k: '거미',     p: '🕷️', s: 'The spider makes a web.',       sk: '거미가 거미줄을 만들어요.' },
        { w: 'ladybug',   k: '무당벌레', p: '🐞', s: 'The ladybug has black spots.',  sk: '무당벌레는 검은 점이 있어요.' },
        { w: 'snail',     k: '달팽이',   p: '🐌', s: 'The snail is very slow.',       sk: '달팽이는 아주 느려요.' },
      ] },
      { name: '숲속', en: 'Forest', icon: '🌲', words: [
        { w: 'tree',     k: '나무',   p: '🌳', s: 'The tree is very tall.',        sk: '나무가 아주 키가 커요.' },
        { w: 'flower',   k: '꽃',     p: '🌸', s: 'This flower smells good.',      sk: '이 꽃은 좋은 냄새가 나요.' },
        { w: 'leaf',     k: '나뭇잎', p: '🍃', s: 'A leaf falls from the tree.',   sk: '나뭇잎이 나무에서 떨어져요.' },
        { w: 'mushroom', k: '버섯',   p: '🍄', s: 'I found a mushroom.',           sk: '나는 버섯을 찾았어요.' },
        { w: 'squirrel', k: '다람쥐', p: '🐿️', s: 'The squirrel eats nuts.',       sk: '다람쥐가 도토리를 먹어요.' },
        { w: 'owl',      k: '부엉이', p: '🦉', s: 'The owl wakes up at night.',    sk: '부엉이는 밤에 깨어나요.' },
      ] },
      { name: '날씨', en: 'Weather', icon: '⛅', words: [
        { w: 'sunny',   k: '화창한',     p: '☀️', s: 'It is sunny today.',              sk: '오늘은 화창해요.' },
        { w: 'cloudy',  k: '흐린',       p: '☁️', s: 'It is cloudy outside.',           sk: '밖이 흐려요.' },
        { w: 'rainy',   k: '비 오는',    p: '🌧️', s: 'I need an umbrella on rainy days.', sk: '비 오는 날엔 우산이 필요해요.' },
        { w: 'snowy',   k: '눈 오는',    p: '❄️', s: 'It is snowy and cold.',           sk: '눈이 오고 추워요.' },
        { w: 'windy',   k: '바람 부는',  p: '🌬️', s: 'It is windy today.',              sk: '오늘은 바람이 불어요.' },
        { w: 'rainbow', k: '무지개',     p: '🌈', s: 'I see a rainbow in the sky.',     sk: '하늘에 무지개가 보여요.' },
      ] },
    ],
  },
  {
    name: '도시 마을', en: 'City Town', lv: 3, boss: { e: '🤖', name: '고장 난 로봇', en: 'Robot' }, color: '#4a8cf0', land: '#b5d993',
    deco: ['🏢', '🏬', '🎡', '🌳', '🏙️', '🏢', '🌳', '🏫'],
    islands: [
      { name: '도로 위', en: 'On the Road', icon: '🚦', words: [
        { w: 'bicycle',    k: '자전거',   p: '🚲', s: 'I ride my bicycle.',          sk: '나는 자전거를 타요.' },
        { w: 'motorcycle', k: '오토바이', p: '🏍️', s: 'The motorcycle is loud.',     sk: '오토바이는 시끄러워요.' },
        { w: 'taxi',       k: '택시',     p: '🚕', s: 'We take a taxi.',             sk: '우리는 택시를 타요.' },
        { w: 'truck',      k: '트럭',     p: '🚚', s: 'The truck carries boxes.',    sk: '트럭이 상자를 날라요.' },
        { w: 'bus',        k: '버스',     p: '🚌', s: 'I go to school by bus.',      sk: '나는 버스로 학교에 가요.' },
        { w: 'train',      k: '기차',     p: '🚆', s: 'The train is very long.',     sk: '기차는 아주 길어요.' },
      ] },
      { name: '하늘과 바다', en: 'Sky & Sea', icon: '✈️', words: [
        { w: 'airplane',   k: '비행기',   p: '✈️', s: 'The airplane flies high.',         sk: '비행기가 높이 날아요.' },
        { w: 'helicopter', k: '헬리콥터', p: '🚁', s: 'A helicopter is in the sky.',      sk: '하늘에 헬리콥터가 있어요.' },
        { w: 'rocket',     k: '로켓',     p: '🚀', s: 'The rocket goes to space.',        sk: '로켓이 우주로 가요.' },
        { w: 'ship',       k: '배',       p: '🚢', s: 'The ship sails on the sea.',       sk: '배가 바다 위를 항해해요.' },
        { w: 'sailboat',   k: '돛단배',   p: '⛵', s: 'The sailboat moves with the wind.', sk: '돛단배는 바람으로 움직여요.' },
        { w: 'canoe',      k: '카누',     p: '🛶', s: 'We paddle a canoe.',               sk: '우리는 카누의 노를 저어요.' },
      ] },
      { name: '직업', en: 'Jobs', icon: '🧑‍🚒', words: [
        { w: 'doctor',      k: '의사',     p: '🧑‍⚕️', s: 'The doctor helps sick people.',  sk: '의사는 아픈 사람을 도와요.' },
        { w: 'teacher',     k: '선생님',   p: '🧑‍🏫', s: 'My teacher is very nice.',       sk: '우리 선생님은 아주 친절해요.' },
        { w: 'cook',        k: '요리사',   p: '🧑‍🍳', s: 'The cook makes yummy food.',     sk: '요리사는 맛있는 음식을 만들어요.' },
        { w: 'farmer',      k: '농부',     p: '🧑‍🌾', s: 'The farmer grows rice.',         sk: '농부는 쌀을 길러요.' },
        { w: 'firefighter', k: '소방관',   p: '🧑‍🚒', s: 'The firefighter is brave.',      sk: '소방관은 용감해요.' },
        { w: 'pilot',       k: '조종사',   p: '🧑‍✈️', s: 'The pilot flies the airplane.',  sk: '조종사가 비행기를 조종해요.' },
      ] },
      { name: '여러 장소', en: 'Places', icon: '🏰', words: [
        { w: 'hospital', k: '병원', p: '🏥', s: 'Doctors work at the hospital.',  sk: '의사는 병원에서 일해요.' },
        { w: 'school',   k: '학교', p: '🏫', s: 'I learn English at school.',     sk: '나는 학교에서 영어를 배워요.' },
        { w: 'bank',     k: '은행', p: '🏦', s: 'Mom saves money at the bank.',   sk: '엄마는 은행에 돈을 저금해요.' },
        { w: 'hotel',    k: '호텔', p: '🏨', s: 'The hotel has a big pool.',      sk: '호텔에는 큰 수영장이 있어요.' },
        { w: 'castle',   k: '성',   p: '🏰', s: 'A king lives in the castle.',    sk: '성에는 왕이 살아요.' },
        { w: 'tent',     k: '텐트', p: '⛺', s: 'We sleep in a tent.',            sk: '우리는 텐트에서 자요.' },
      ] },
      { name: '책가방 속', en: 'School Bag', icon: '🎒', words: [
        { w: 'pencil',   k: '연필',   p: '✏️', s: 'I write with a pencil.',            sk: '나는 연필로 써요.' },
        { w: 'crayon',   k: '크레용', p: '🖍️', s: 'I draw with a crayon.',             sk: '나는 크레용으로 그려요.' },
        { w: 'scissors', k: '가위',   p: '✂️', s: 'Cut the paper with scissors.',      sk: '가위로 종이를 잘라요.' },
        { w: 'ruler',    k: '자',     p: '📏', s: 'The ruler is long and straight.',   sk: '자는 길고 곧아요.' },
        { w: 'backpack', k: '책가방', p: '🎒', s: 'My backpack is heavy.',             sk: '내 책가방은 무거워요.' },
        { w: 'notebook', k: '공책',   p: '📓', s: 'Write your name in the notebook.',  sk: '공책에 이름을 써요.' },
      ] },
      { name: '식당', en: 'Restaurant', icon: '🍕', words: [
        { w: 'pizza',     k: '피자',     p: '🍕', s: 'Let\'s share a pizza.',      sk: '피자를 나눠 먹자.' },
        { w: 'hamburger', k: '햄버거',   p: '🍔', s: 'I want a hamburger.',        sk: '나는 햄버거를 먹고 싶어요.' },
        { w: 'sandwich',  k: '샌드위치', p: '🥪', s: 'Mom makes a sandwich.',      sk: '엄마가 샌드위치를 만들어요.' },
        { w: 'noodles',   k: '국수',     p: '🍜', s: 'The noodles are hot.',       sk: '국수가 뜨거워요.' },
        { w: 'salad',     k: '샐러드',   p: '🥗', s: 'The salad is healthy.',      sk: '샐러드는 건강에 좋아요.' },
        { w: 'cookie',    k: '쿠키',     p: '🍪', s: 'Can I have a cookie?',       sk: '쿠키 하나 먹어도 돼요?' },
      ] },
    ],
  },
  {
    name: '모험 마을', en: 'Adventure Land', lv: 4, boss: { e: '👾', name: '우주 괴물', en: 'Space Monster' }, color: '#9b6cf0', land: '#c9b3f5',
    deco: ['🌋', '⛰️', '🗿', '🌵', '✨', '⛰️', '🌵', '🪨'],
    islands: [
      { name: '내 몸', en: 'My Body', icon: '🖐️', words: [
        { w: 'ear',   k: '귀', p: '👂', s: 'I hear with my ears.',    sk: '나는 귀로 들어요.' },
        { w: 'nose',  k: '코', p: '👃', s: 'I smell with my nose.',   sk: '나는 코로 냄새를 맡아요.' },
        { w: 'mouth', k: '입', p: '👄', s: 'Open your mouth wide.',   sk: '입을 크게 벌려요.' },
        { w: 'tooth', k: '이', p: '🦷', s: 'I lost a tooth today.',   sk: '오늘 이가 빠졌어요.' },
        { w: 'hand',  k: '손', p: '✋', s: 'Raise your hand, please.', sk: '손을 들어 주세요.' },
        { w: 'foot',  k: '발', p: '🦶', s: 'My foot hurts.',          sk: '발이 아파요.' },
      ] },
      { name: '공룡 시대', en: 'Dinosaurs', icon: '🦖', words: [
        { w: 'dinosaur',  k: '공룡',   p: '🦖', s: 'The dinosaur is huge.',            sk: '공룡은 아주 커요.' },
        { w: 'volcano',   k: '화산',   p: '🌋', s: 'The volcano is very hot.',         sk: '화산은 아주 뜨거워요.' },
        { w: 'bone',      k: '뼈',     p: '🦴', s: 'The dog has a bone.',              sk: '강아지가 뼈다귀를 가지고 있어요.' },
        { w: 'footprint', k: '발자국', p: '👣', s: 'I see a big footprint.',           sk: '커다란 발자국이 보여요.' },
        { w: 'rock',      k: '바위',   p: '🪨', s: 'I sit on a rock.',                 sk: '나는 바위에 앉아요.' },
        { w: 'egg',       k: '알',     p: '🥚', s: 'A baby dinosaur is in the egg.',   sk: '알 속에 아기 공룡이 있어요.' },
      ] },
      { name: '음악회', en: 'Music', icon: '🎹', words: [
        { w: 'piano',     k: '피아노',   p: '🎹', s: 'I play the piano.',              sk: '나는 피아노를 쳐요.' },
        { w: 'violin',    k: '바이올린', p: '🎻', s: 'She plays the violin.',          sk: '그녀는 바이올린을 켜요.' },
        { w: 'trumpet',   k: '트럼펫',   p: '🎺', s: 'The trumpet is loud.',           sk: '트럼펫 소리가 커요.' },
        { w: 'saxophone', k: '색소폰',   p: '🎷', s: 'He plays the saxophone.',        sk: '그는 색소폰을 불어요.' },
        { w: 'banjo',     k: '밴조',     p: '🪕', s: 'The banjo has strings.',         sk: '밴조에는 줄이 있어요.' },
        { w: 'accordion', k: '아코디언', p: '🪗', s: 'Grandpa plays the accordion.',   sk: '할아버지가 아코디언을 연주해요.' },
      ] },
      { name: '보물찾기', en: 'Treasure Hunt', icon: '💰', words: [
        { w: 'treasure', k: '보물',   p: '💰', s: 'We found the treasure!',     sk: '우리가 보물을 찾았어요!' },
        { w: 'key',      k: '열쇠',   p: '🔑', s: 'Open the box with a key.',   sk: '열쇠로 상자를 열어요.' },
        { w: 'map',      k: '지도',   p: '🗺️', s: 'Look at the map.',           sk: '지도를 봐요.' },
        { w: 'compass',  k: '나침반', p: '🧭', s: 'The compass shows the way.', sk: '나침반이 길을 알려줘요.' },
        { w: 'jewel',    k: '보석',   p: '💎', s: 'The jewel is shiny.',        sk: '보석이 반짝여요.' },
        { w: 'crown',    k: '왕관',   p: '👑', s: 'The queen has a crown.',     sk: '여왕님은 왕관이 있어요.' },
      ] },
      { name: '놀이공원', en: 'Amusement Park', icon: '🎠', words: [
        { w: 'ticket',    k: '표',       p: '🎫', s: 'I have two tickets.',             sk: '나는 표가 두 장 있어요.' },
        { w: 'popcorn',   k: '팝콘',     p: '🍿', s: 'We eat popcorn.',                 sk: '우리는 팝콘을 먹어요.' },
        { w: 'carousel',  k: '회전목마', p: '🎠', s: 'I ride the carousel.',            sk: '나는 회전목마를 타요.' },
        { w: 'clown',     k: '광대',     p: '🤡', s: 'The clown is funny.',             sk: '광대는 웃겨요.' },
        { w: 'fireworks', k: '불꽃놀이', p: '🎆', s: 'The fireworks are beautiful.',    sk: '불꽃놀이가 아름다워요.' },
        { w: 'circus',    k: '서커스',   p: '🎪', s: 'Let\'s go to the circus.',         sk: '서커스에 가자.' },
      ] },
      { name: '우주', en: 'Space', icon: '🪐', words: [
        { w: 'planet',    k: '행성',       p: '🪐', s: 'Saturn is a planet with rings.', sk: '토성은 고리가 있는 행성이에요.' },
        { w: 'moon',      k: '달',         p: '🌙', s: 'The moon is bright tonight.',    sk: '오늘 밤 달이 밝아요.' },
        { w: 'earth',     k: '지구',       p: '🌍', s: 'We live on the earth.',          sk: '우리는 지구에 살아요.' },
        { w: 'astronaut', k: '우주비행사', p: '🧑‍🚀', s: 'The astronaut floats in space.', sk: '우주비행사가 우주에 둥둥 떠 있어요.' },
        { w: 'alien',     k: '외계인',     p: '👽', s: 'The alien says hello.',          sk: '외계인이 안녕이라고 말해요.' },
        { w: 'comet',     k: '혜성',       p: '☄️', s: 'A comet has a long tail.',       sk: '혜성은 꼬리가 길어요.' },
      ] },
    ],
  },
];

// ☁️ 하늘섬: 섬나라마다 하나씩 (동사·형용사). 마을 6개를 깨면 무지개 다리로 올라가요. 보스는 하늘섬 성에 있어요.
const SKIES = [
  { name: '우리 집 하늘섬', en: 'Home Sky', islands: [
    { name: '집에서 해요', en: 'Home Actions', icon: '🧹', who: '🧚 청소 요정', words: [
      { w: 'wash',  k: '씻다',     p: '🧼', s: 'I wash my hands.',          sk: '나는 손을 씻어요.' },
      { w: 'brush', k: '닦다',     p: '🪥', s: 'I brush my teeth.',         sk: '나는 이를 닦아요.' },
      { w: 'bake',  k: '굽다',     p: '🧁', s: 'We bake cookies.',          sk: '우리는 쿠키를 구워요.' },
      { w: 'clean', k: '청소하다', p: '🧹', s: 'We clean the room.',        sk: '우리는 방을 청소해요.' },
      { w: 'open',  k: '열다',     p: '🔓', s: 'Open the door, please.',    sk: '문을 열어 주세요.' },
      { w: 'close', k: '닫다',     p: '🔒', s: 'Close the window, please.', sk: '창문을 닫아 주세요.' },
    ] },
    { name: '하루 일과', en: 'My Day', icon: '⏰', who: '🐓 꼬끼오 닭', words: [
      { w: 'eat',   k: '먹다',   p: '🍽️', s: 'We eat lunch together.', sk: '우리는 함께 점심을 먹어요.' },
      { w: 'drink', k: '마시다', p: '🥛', s: 'I drink milk.',          sk: '나는 우유를 마셔요.' },
      { w: 'read',  k: '읽다',   p: '📖', s: 'I read a book.',         sk: '나는 책을 읽어요.' },
      { w: 'play',  k: '놀다',   p: '🤸', s: 'Let\'s play together.',  sk: '같이 놀자.' },
      { w: 'sleep', k: '자다',   p: '😴', s: 'I sleep at night.',      sk: '나는 밤에 자요.' },
      { w: 'draw',  k: '그리다', p: '🖍️', s: 'I draw a cat.',          sk: '나는 고양이를 그려요.' },
    ] },
    { name: '크기와 무게', en: 'Sizes', icon: '📏', who: '🐘 코끼리 아저씨', words: [
      { w: 'big',   k: '큰',      p: '🐘', s: 'The elephant is big.', sk: '코끼리는 커요.' },
      { w: 'small', k: '작은',    p: '🐭', s: 'The mouse is small.',  sk: '생쥐는 작아요.' },
      { w: 'tall',  k: '키가 큰', p: '🦒', s: 'The giraffe is tall.', sk: '기린은 키가 커요.' },
      { w: 'round', k: '둥근',    p: '⚽', s: 'The ball is round.',   sk: '공은 동그래요.' },
      { w: 'heavy', k: '무거운',  p: '🏋️', s: 'This box is heavy.',   sk: '이 상자는 무거워요.' },
      { w: 'light', k: '가벼운',  p: '🪶', s: 'A feather is light.',  sk: '깃털은 가벼워요.' },
    ] },
  ] },
  { name: '자연 하늘섬', en: 'Nature Sky', islands: [
    { name: '동물처럼 움직여요', en: 'Move Like Animals', icon: '🐸', who: '🐸 개굴 선생님', words: [
      { w: 'fly',   k: '날다',     p: '🦅', s: 'Birds can fly.',            sk: '새는 날 수 있어요.' },
      { w: 'swim',  k: '헤엄치다', p: '🐠', s: 'Fish can swim.',            sk: '물고기는 헤엄칠 수 있어요.' },
      { w: 'jump',  k: '뛰다',     p: '🐸', s: 'Frogs can jump high.',      sk: '개구리는 높이 뛸 수 있어요.' },
      { w: 'climb', k: '오르다',   p: '🐒', s: 'Monkeys climb trees.',      sk: '원숭이는 나무를 올라요.' },
      { w: 'run',   k: '달리다',   p: '🐆', s: 'The cheetah can run fast.', sk: '치타는 빨리 달릴 수 있어요.' },
      { w: 'crawl', k: '기다',     p: '🐛', s: 'The baby can crawl.',       sk: '아기는 기어갈 수 있어요.' },
    ] },
    { name: '만져 봐요', en: 'Touch & Feel', icon: '🧸', who: '🐑 몽실 양', words: [
      { w: 'hot',  k: '뜨거운',   p: '🔥', s: 'The soup is hot.',         sk: '수프가 뜨거워요.' },
      { w: 'cold', k: '차가운',   p: '🧊', s: 'Ice is cold.',             sk: '얼음은 차가워요.' },
      { w: 'wet',  k: '젖은',     p: '💦', s: 'My shoes are wet.',        sk: '내 신발이 젖었어요.' },
      { w: 'dry',  k: '마른',     p: '🏜️', s: 'The desert is dry.',       sk: '사막은 건조해요.' },
      { w: 'soft', k: '부드러운', p: '🧸', s: 'My teddy bear is soft.',   sk: '내 곰 인형은 부드러워요.' },
      { w: 'hard', k: '단단한',   p: '🪨', s: 'The rock is hard.',        sk: '바위는 단단해요.' },
    ] },
    { name: '무지개 색깔', en: 'Colors', icon: '🌈', who: '🦄 무지개 유니콘', words: [
      { w: 'red',    k: '빨간',   p: '❤️', s: 'The apple is red.',     sk: '사과는 빨간색이에요.' },
      { w: 'blue',   k: '파란',   p: '💙', s: 'The sky is blue.',      sk: '하늘은 파란색이에요.' },
      { w: 'yellow', k: '노란',   p: '💛', s: 'The banana is yellow.', sk: '바나나는 노란색이에요.' },
      { w: 'green',  k: '초록',   p: '💚', s: 'The leaf is green.',    sk: '나뭇잎은 초록색이에요.' },
      { w: 'purple', k: '보라',   p: '💜', s: 'Grapes are purple.',    sk: '포도는 보라색이에요.' },
      { w: 'pink',   k: '분홍',   p: '🌸', s: 'The flower is pink.',   sk: '꽃은 분홍색이에요.' },
    ] },
  ] },
  { name: '도시 하늘섬', en: 'City Sky', islands: [
    { name: '시내에서 해요', en: 'In Town', icon: '🛒', who: '🐿️ 다람쥐 가게 주인', words: [
      { w: 'buy',   k: '사다',     p: '🛒', s: 'I buy some milk.',      sk: '나는 우유를 사요.' },
      { w: 'wait',  k: '기다리다', p: '⏳', s: 'We wait for the bus.',  sk: '우리는 버스를 기다려요.' },
      { w: 'walk',  k: '걷다',     p: '🚶', s: 'I walk to school.',     sk: '나는 걸어서 학교에 가요.' },
      { w: 'drive', k: '운전하다', p: '🚗', s: 'Mom drives a car.',     sk: '엄마가 차를 운전해요.' },
      { w: 'help',  k: '돕다',     p: '🤝', s: 'I help my friend.',     sk: '나는 친구를 도와요.' },
      { w: 'carry', k: '나르다',   p: '📦', s: 'I carry a big box.',    sk: '나는 큰 상자를 날라요.' },
    ] },
    { name: '내 기분', en: 'Feelings', icon: '😊', who: '🐰 토끼 친구', words: [
      { w: 'happy',     k: '행복한', p: '😄', s: 'I am happy today.',        sk: '나는 오늘 행복해요.' },
      { w: 'sad',       k: '슬픈',   p: '😢', s: 'The girl looks sad.',      sk: '그 여자아이는 슬퍼 보여요.' },
      { w: 'angry',     k: '화난',   p: '😠', s: 'He is angry now.',         sk: '그는 지금 화가 났어요.' },
      { w: 'scared',    k: '무서운', p: '😨', s: 'I am scared of the dark.', sk: '나는 어두운 게 무서워요.' },
      { w: 'sleepy',    k: '졸린',   p: '😪', s: 'I feel sleepy.',           sk: '나는 졸려요.' },
      { w: 'surprised', k: '놀란',   p: '😲', s: 'She is surprised!',        sk: '그녀는 깜짝 놀랐어요!' },
    ] },
    { name: '반대말', en: 'Opposites', icon: '↔️', who: '🦉 부엉이 박사', words: [
      { w: 'fast',  k: '빠른',      p: '🚀', s: 'The rocket is fast.',    sk: '로켓은 빨라요.' },
      { w: 'slow',  k: '느린',      p: '🐢', s: 'The turtle is slow.',    sk: '거북이는 느려요.' },
      { w: 'loud',  k: '시끄러운',  p: '📢', s: 'The music is too loud.', sk: '음악이 너무 시끄러워요.' },
      { w: 'quiet', k: '조용한',    p: '🤫', s: 'Please be quiet.',       sk: '조용히 해 주세요.' },
      { w: 'full',  k: '가득 찬',   p: '📬', s: 'The mailbox is full.',   sk: '우편함이 가득 찼어요.' },
      { w: 'empty', k: '비어 있는', p: '📭', s: 'The mailbox is empty.',  sk: '우편함이 비어 있어요.' },
    ] },
  ] },
  { name: '모험 하늘섬', en: 'Adventure Sky', islands: [
    { name: '운동왕', en: 'Sports', icon: '🏅', who: '🐯 호랑이 코치', words: [
      { w: 'kick',  k: '차다',      p: '⚽', s: 'Kick the ball hard.',       sk: '공을 세게 차요.' },
      { w: 'throw', k: '던지다',    p: '🤾', s: 'Throw the ball to me.',     sk: '나한테 공을 던져 줘.' },
      { w: 'catch', k: '잡다',      p: '🧤', s: 'Catch the ball!',           sk: '공을 잡아!' },
      { w: 'ride',  k: '타다',      p: '🚴', s: 'I ride a bike.',            sk: '나는 자전거를 타요.' },
      { w: 'ski',   k: '스키 타다', p: '⛷️', s: 'We ski on the snow.',       sk: '우리는 눈 위에서 스키를 타요.' },
      { w: 'surf',  k: '파도 타다', p: '🏄', s: 'He can surf on big waves.', sk: '그는 큰 파도를 탈 수 있어요.' },
    ] },
    { name: '무대 위에서', en: 'On Stage', icon: '🎤', who: '🐦 꾀꼬리 가수', words: [
      { w: 'sing',  k: '노래하다', p: '🎤', s: 'We sing a happy song.',  sk: '우리는 신나는 노래를 불러요.' },
      { w: 'dance', k: '춤추다',   p: '💃', s: 'Let\'s dance together.', sk: '같이 춤추자.' },
      { w: 'clap',  k: '손뼉 치다', p: '👏', s: 'Clap your hands.',       sk: '손뼉을 쳐요.' },
      { w: 'laugh', k: '웃다',     p: '😂', s: 'We laugh a lot.',        sk: '우리는 많이 웃어요.' },
      { w: 'cry',   k: '울다',     p: '😭', s: 'Don\'t cry, baby.',      sk: '아가야, 울지 마.' },
      { w: 'smile', k: '미소 짓다', p: '😊', s: 'Smile for the camera.',  sk: '사진 찍을 때 웃어요.' },
    ] },
    { name: '멋진 마음', en: 'Kind Hearts', icon: '💖', who: '👸 섬나라 여왕님', words: [
      { w: 'new',       k: '새로운',   p: '🆕', s: 'I have a new bag.',          sk: '나는 새 가방이 있어요.' },
      { w: 'old',       k: '오래된',   p: '🏚️', s: 'The house is old.',          sk: '그 집은 오래됐어요.' },
      { w: 'beautiful', k: '아름다운', p: '👸', s: 'The princess is beautiful.', sk: '공주님은 아름다워요.' },
      { w: 'strong',    k: '힘센',     p: '💪', s: 'The lion is strong.',        sk: '사자는 힘이 세요.' },
      { w: 'brave',     k: '용감한',   p: '🦸', s: 'The hero is brave.',         sk: '영웅은 용감해요.' },
      { w: 'kind',      k: '친절한',   p: '🤗', s: 'Be kind to your friends.',   sk: '친구에게 친절하게 대해요.' },
    ] },
  ] },
];

// 마을마다 별을 잃어버린 친구 (이야기)
const HELPERS = {
  'Living Room': '🐻 곰 아저씨', 'Kitchen': '🐷 꿀꿀 요리사', 'Bathroom': '🦆 꽥꽥 오리', 'Toy Room': '🧸 곰 인형 토토',
  'Closet': '🦊 여우 재단사', 'Family': '👵 할머니', 'Farm': '🐮 음매 농부', 'Jungle': '🐵 원숭이 대장',
  'Ocean': '🐙 문어 아줌마', 'Bugs': '🐞 무당벌레 공주', 'Forest': '🦉 부엉이 할아버지', 'Weather': '☁️ 구름 요정',
  'On the Road': '🐶 경찰견 멍멍', 'Sky & Sea': '🐧 펭귄 선장', 'Jobs': '🐰 토끼 선생님', 'Places': '🐭 생쥐 우체부',
  'School Bag': '🦔 고슴도치 학생', 'Restaurant': '🐼 판다 셰프', 'My Body': '🐨 코알라 의사', 'Dinosaurs': '🦕 아기 공룡 디디',
  'Music': '🐦 노래하는 새', 'Treasure Hunt': '🦜 앵무새 해적', 'Amusement Park': '🐹 햄스터 매표원', 'Space': '👽 외계인 꾸꾸',
};

// 섬나라 이야기. {ya} = 이름+야/아, {name}, {nameReul} = 이름+을/를, {pet} = 꼬미
const WORLD_STORY = [
  {
    intro: [
      { art: '🏡 🌷 🏠', text: '여기는 우리 집 마을이야. 장난꾸러기 유령이 말의 별을 훔쳐 가서 마을이 온통 회색이 됐어.' },
      { art: '🐻 🐷 🦆', text: '마을 친구들이 물건 이름이 생각 안 나서 곤란해하고 있어. {ya}, 같이 도와주자!' },
    ],
    sky: [
      { art: '🌈 ☁️ 🏰', text: '무지개 다리를 타고 하늘섬에 올라왔어! 여기에는 움직임 별과 느낌 별이 숨어 있대.' },
      { art: '🧹 😴 📏', text: '"씻어요", "커요"처럼 동작과 느낌을 나타내는 말을 배우면 별이 돌아올 거야!' },
    ],
    bossIntro: [
      { art: '🏰 👻', text: '장난꾸러기 유령: "크크크! 반짝이는 별은 다 내 거야! 절대 안 돌려줄 거야!"' },
      { art: '🐱 ⭐', text: '{pet}: "{ya}, 지금까지 배운 단어로 유령을 물리치자! 할 수 있어!"' },
    ],
    bossWin: [
      { art: '👻 💧', text: '장난꾸러기 유령: "미안해… 별이 너무 예뻐서 갖고 싶었어. 혼자 있으니까 심심했거든."' },
      { art: '👻 🤝 🐱', text: '{pet}: "그럼 우리랑 친구 하자!" 유령 친구가 생겼어! 옷가게 친구 칸에서 데려갈 수 있어.' },
    ],
  },
  {
    intro: [
      { art: '🌳 🐄 🐒', text: '여기는 자연 마을이야. 숲속 드래곤이 별을 훔쳐서 나무도 꽃도 색을 잃어버렸어.' },
      { art: '🐮 🐵 🐙', text: '동물 친구들이 {nameReul} 기다리고 있어. 출발!' },
    ],
    sky: [
      { art: '🌈 ☁️ 🦄', text: '자연 하늘섬이야! 동물처럼 움직이는 말, 만져서 느끼는 말, 무지개 색깔을 배워 보자.' },
    ],
    bossIntro: [
      { art: '🐲 🔥', text: '숲속 드래곤: "크아앙! 별은 내 보물 동굴에 있다! 이길 수 있으면 가져가 봐!"' },
      { art: '🐱 💪', text: '{pet}: "{ya}, 무서워하지 마. 우리한텐 단어 마법이 있잖아!"' },
    ],
    bossWin: [
      { art: '🐲 🌸', text: '숲속 드래곤: "사실은… 별빛이 없으면 밤이 너무 무서웠어."' },
      { art: '🐲 🤝 🐱', text: '{pet}: "이제 우리가 친구니까 안 무서울 거야!" 드래곤 친구가 생겼어!' },
    ],
  },
  {
    intro: [
      { art: '🏙️ 🚦 🚌', text: '여기는 도시 마을이야. 고장 난 로봇이 별을 모아 가서 신호등도 버스도 멈춰 버렸어.' },
      { art: '🐶 🐧 🐼', text: '도시 친구들이 도움이 필요해. {ya}, 도시를 다시 움직이게 해 줘!' },
    ],
    sky: [
      { art: '🌈 ☁️ 🛒', text: '도시 하늘섬이야! 시내에서 하는 일, 내 기분, 반대말을 배워 보자.' },
    ],
    bossIntro: [
      { art: '🤖 ⚡', text: '고장 난 로봇: "삐빅! 별 에너지 충전 중! 방해하지 마! 삐빅!"' },
      { art: '🐱 🔧', text: '{pet}: "로봇이 고장 나서 그런가 봐. {ya}, 단어로 로봇을 고쳐 주자!"' },
    ],
    bossWin: [
      { art: '🤖 💖', text: '로봇: "삐빅… 고쳐 줘서 고마워. 이제 별 대신 친구가 필요해."' },
      { art: '🤖 🤝 🐱', text: '로봇 친구가 생겼어! 옷가게 친구 칸에서 데려갈 수 있어.' },
    ],
  },
  {
    intro: [
      { art: '🌋 🎪 🪐', text: '드디어 마지막 모험 마을이야! 우주 괴물이 남은 별들을 가지고 우주로 도망가려고 해!' },
      { art: '🦕 🦜 👽', text: '공룡, 해적, 외계인 친구들까지 기다리고 있어. {ya}, 마지막 모험을 떠나자!' },
    ],
    sky: [
      { art: '🌈 ☁️ 👸', text: '모험 하늘섬이야. 섬나라 여왕님이 기다리고 계셔. 멋진 마음을 나타내는 말을 배우면 성문이 열릴 거야!' },
    ],
    bossIntro: [
      { art: '👾 🚀', text: '우주 괴물: "뿌뿌! 이 별들로 내 우주선을 반짝반짝 꾸밀 거야! 아무도 못 막아!"' },
      { art: '🐱 👸', text: '{pet}: "{ya}, 마지막 대결이야! 지금까지 배운 걸 모두 보여 주자!"' },
    ],
    bossWin: [
      { art: '👾 ⭐', text: '우주 괴물: "미안해… 우리 별에는 친구가 하나도 없었어."' },
      { art: '👾 🤝 🐱', text: '{pet}: "이제 영어 섬나라 모두가 너의 친구야!" 우주 친구가 생겼어!' },
    ],
  },
];
