// GIÁO TRÌNH A0. Quy ước chung cho mọi tệp cur-*: đáp án đúng viết đầu tiên; số cuối mỗi câu ngữ pháp là ghi chú dùng để giải thích.
// w: từ|nghĩa|ví dụ   g: ngữ pháp   l: nghe   r: đọc   s: câu hỏi nói   wr: [đề viết, ít nhất, nhiều nhất]   h: mẫu câu gợi ý
globalThis.CUR = globalThis.CUR || [];
CUR.push(
{ id:'a0-1', t:T('Hello!', 'Xin chào!'), can:T('Say hello, give your name and ask how someone is.', 'Chào hỏi, nói tên và hỏi thăm.'),
w:`hello|xin chào|Hello! I am Anna.
goodbye|tạm biệt|Goodbye, Tom!
name|tên|My name is Lan.
friend|bạn bè|Tom is my friend.
teacher|giáo viên|I am a teacher.
student|học sinh, sinh viên|You are a student.
please|làm ơn|Your name, please?
thank you|cảm ơn|I am fine, thank you.
yes|vâng, có|Yes, I am a student.
sorry|xin lỗi|Sorry, I am late.`,
g:{ n:T('I am, you are', 'I am, you are'), note:[T('Use **am** with I: I **am** Lan. Short form: I**’m**.', 'Dùng **am** với I: I **am** Lan. Viết gọn: I**’m**.'), T('Use **are** with you: You **are** a student. Short form: you**’re**.', 'Dùng **are** với you: You **are** a student. Viết gọn: you**’re**.'), T('Add **not** to say no: I am **not** a teacher. For a question, put am or are first: **Are** you Tom?', 'Thêm **not** để phủ định: I am **not** a teacher. Câu hỏi thì đưa am, are lên đầu: **Are** you Tom?')], q:[['I ___ Anna.','am','is','are',0],['You ___ my friend.','are','am','is',1],['___ you a student?','Are','Am','Is',2],['I ___ a teacher. I am a student.','am not','not am','are not',2],['Hello! ___ Tom.',"I'm","You","I",0],['___ late. Sit down, please.',"You're","You","Your",1],['Am ___ late?','I','you','we',2],['Yes, I ___.','am','are',"'m",0]] },
l:{ t:'In class', s:[['F1','Hello! I am your teacher. My name is Kate.'],['M1','Hello, Kate. I am Minh.'],['F1','Are you a student, Minh?'],['M1','Yes, I am.'],['F1','How are you today?'],['M1','I am fine, thank you.']], q:[['Who is Kate?',['A teacher','A student','A doctor'],'detail'],["What is the man's name?",['Minh','Tom','Nam'],'detail'],['How is Minh?',['Fine','Late','Sorry'],'detail']] },
r:{ t:'A new friend', x:'Hello! My name is Sara. I am a student. Tom is my friend. He is a student, too. Kate is our teacher. Goodbye!', q:[['Who is Sara?',['A student','A teacher','A doctor'],'detail'],['Who is Tom?',["Sara's friend","Sara's teacher","Kate's friend"],'detail'],['Who is Kate?',['The teacher','A student','Tom'],'detail']] },
s:['What is your name?','How are you today?'], wr:['Write three sentences. Say hello, write your name and say if you are a student.',8,20], h:'Hello! My name is … / I am a … / I am fine, thank you.' },
{ id:'a0-2', t:T('Numbers and age', 'Số đếm và tuổi'), can:T('Count from one to twenty and say how old people are.', 'Đếm từ một đến hai mươi và nói tuổi.'),
w:`one|một|I have one brother.
two|hai|Two coffees, please.
three|ba|My son is three.
five|năm|Room five, please.
ten|mười|I am ten years old.
twelve|mười hai|There are twelve students.
twenty|hai mươi|She is twenty.
old|(bao nhiêu) tuổi; già|How old are you?
year|năm|He is five years old.
phone number|số điện thoại|What is your phone number?`,
g:{ n:T('He is, she is, it is', 'He is, she is, it is'), note:[T('Use **is** with he, she and it: She **is** twenty. Short form: she**’s**.', 'Dùng **is** với he, she, it: She **is** twenty. Viết gọn: she**’s**.'), T('**He** is for a man or boy, **she** for a woman or girl, **it** for a thing.', '**He** cho nam, **she** cho nữ, **it** cho đồ vật.'), T('For age, use be, not have: I **am** ten. Question: How old **are** you? How old **is** she?', 'Nói tuổi dùng be, không dùng have: I **am** ten. Câu hỏi: How old **are** you? How old **is** she?')], q:[['She ___ twenty.','is','are','am',0],['My brother ___ five years old.','is','has','are',2],['This is Lan. ___ is a student.','She','He','It',1],['How old ___ he?','is','are','has',2],['This is my phone. ___ is new.','It','She','He',1],['I ___ twelve.','am','have','is',2],['Tom is my friend. ___ is ten.','He','She','It',1],["___ a teacher.","She's",'She','Her',0]] },
l:{ t:'How old are you?', s:[['F2','Hi! What is your name?'],['M2','My name is Ben.'],['F2','How old are you, Ben?'],['M2','I am ten. My sister is three.'],['F2','What is your phone number?'],['M2','It is two, five, one, nine.']], q:[['How old is Ben?',['Ten','Three','Twelve'],'detail'],['How old is his sister?',['Three','Five','Ten'],'detail'],["What is Ben's number?",['2519','2591','5219'],'detail']] },
r:{ t:'Three people', x:'This is Mai. She is twelve years old. She is a student. This is Mr Hill. He is a teacher. He is sixty. This is Max. He is one! He is a baby.', q:[['How old is Mai?',['Twelve','Twenty','Two'],'detail'],['Who is a teacher?',['Mr Hill','Mai','Max'],'detail'],['Who is one year old?',['Max','Mai','Mr Hill'],'detail']] },
s:['How old are you?','What is your phone number? You can use a made-up number.'], wr:['Write about you and one friend. Write the names and how old you are.',8,20], h:'I am … years old. / This is … / He is … / She is …' },
{ id:'a0-3', t:T('My family', 'Gia đình tôi'), can:T('Name the people in your family.', 'Gọi tên các thành viên trong gia đình.'),
w:`mother|mẹ|My mother is a nurse.
father|bố|His father is tall.
brother|anh, em trai|I have two brothers.
sister|chị, em gái|Her sister is six.
son|con trai|Their son is a student.
daughter|con gái|My daughter is three.
baby|em bé|The baby is happy.
man|người đàn ông|The man is my father.
woman|người phụ nữ|That woman is my teacher.
children|trẻ em, con cái|They have two children.`,
g:{ n:T('my, your, his, her', 'my, your, his, her'), note:[T('**my** = of me, **your** = of you: **My** name is Lan. What is **your** name?', '**my** = của tôi, **your** = của bạn: **My** name is Lan. What is **your** name?'), T('**his** = of a man or boy, **her** = of a woman or girl: Tom and **his** sister; Anna and **her** brother.', '**his** = của nam, **her** = của nữ: Tom and **his** sister; Anna and **her** brother.'), T('**our** = of us, **their** = of them. After these words comes a noun: **their** son.', '**our** = của chúng tôi, **their** = của họ. Sau các từ này là danh từ: **their** son.')], q:[['I am Lan. This is ___ mother.','my','I','me',0],['Tom is here with ___ sister.','his','her','he',1],['Anna is six. ___ brother is ten.','Her','His','She',1],['What is ___ name?','your','you','yours',0],['We are students. Kate is ___ teacher.','our','we','their',2],['Mr and Mrs Hill are here with ___ children.','their','they','his',2],['My father is fifty. ___ name is John.','His','He','Her',1],['You are late. Where is ___ book?','your','you','my name',0]] },
l:{ t:'A family photo', s:[['M1','Who is this woman, Lucy?'],['F1','She is my mother. Her name is Rose.'],['M1','And this man?'],['F1','He is my brother, Dan.'],['M1','Is this your baby?'],['F1','No. She is his daughter.']], q:[['Who is Rose?',["Lucy's mother","Lucy's sister","Dan's daughter"],'detail'],['Who is Dan?',["Lucy's brother","Lucy's father","Lucy's son"],'detail'],['Whose baby is it?',["Dan's","Lucy's","Rose's"],'detail']] },
r:{ t:'My family', x:'My name is Hoa. I have a small family. My father is a driver. His name is Nam. My mother is a teacher. I have one brother. He is five. We are happy.', q:[["What is Nam's job?",['Driver','Teacher','Doctor'],'detail'],['How old is the brother?',['Five','Nine','Four'],'detail'],['How many people are in the family?',['Four','Three','Five'],'infer']] },
s:['Who is in your family?','Tell me about one person in your family. What is their name?'], wr:['Write about your family. Write three or four sentences.',12,25], h:'My mother is … / Her name is … / I have … brother(s) and … sister(s).' },
{ id:'a0-4', t:T('Things around me', 'Đồ vật quanh tôi'), can:T('Name everyday things and say how many there are.', 'Gọi tên đồ vật thường ngày và nói số lượng.'),
w:`book|quyển sách|This is a good book.
pen|bút|I have two pens.
bag|cái túi, cặp|My bag is black.
phone|điện thoại|Her phone is new.
key|chìa khóa|Where are my keys?
table|cái bàn|The book is on the table.
chair|cái ghế|We have four chairs.
door|cửa ra vào|Open the door, please.
umbrella|cái ô|It is an umbrella.
computer|máy tính|This is a computer.`,
g:{ n:T('a, an and plurals', 'a, an và số nhiều'), note:[T('Use **a** or **an** with one thing: **a** book, **a** pen.', 'Dùng **a** hoặc **an** với một vật: **a** book, **a** pen.'), T('Use **an** before a, e, i, o, u sounds: **an** apple, **an** umbrella.', 'Dùng **an** trước âm a, e, i, o, u: **an** apple, **an** umbrella.'), T('Add **-s** for two or more: two book**s**. After s, x, ch, sh add **-es**: two box**es**. No a or an.', 'Thêm **-s** khi có từ hai trở lên: two book**s**. Sau s, x, ch, sh thêm **-es**: two box**es**. Không dùng a, an.')], q:[['This is ___ pen.','a','an','two',0],['It is ___ umbrella.','an','a','three',1],['I have three ___.','keys','key','a key',2],['She has ___ orange.','an','a','two',1],['Two ___, please.','boxes','box','boxs',2],['There is ___ computer on the table.','a','an','four',0],['I see five ___.','chairs','chair','a chairs',2],['He has ___ old phone.','an','a','two',1]] },
l:{ t:'Where is my key?', s:[['F1','Oh no! Where is my key?'],['M1','Is it in your bag?'],['F1','No. In my bag I have a book, a phone and two pens.'],['M1','Look! A key! It is on the chair.'],['F1','Oh, thank you!']], q:[['What is she looking for?',['A key','A phone','A pen'],'gist'],['How many pens has she got?',['Two','One','Three'],'detail'],['Where is it?',['On the chair','In the bag','On the table'],'detail']] },
r:{ t:'In my bag', x:'This is my bag. It is red. In my bag, I have an apple, a phone, two books and three pens. I have an umbrella, too. My keys are not in my bag. They are on the table.', q:[['What colour is the bag?',['Red','Black','Blue'],'detail'],['How many books are in the bag?',['Two','Three','One'],'detail'],['Where are the keys?',['On the table','In the bag','On the chair'],'detail']] },
s:['What is in your bag?','What is on your table?'], wr:['Write about your bag. What is in it? What colour is it?',10,25], h:'In my bag, I have a … and two … / My bag is …' },
{ id:'a0-5', t:T('Colours and clothes', 'Màu sắc và quần áo'), can:T('Describe clothes with colours and point to things.', 'Tả quần áo bằng màu sắc và chỉ đồ vật.'),
w:`red|màu đỏ|I like the red dress.
blue|màu xanh dương|His shirt is blue.
green|màu xanh lá|These socks are green.
white|màu trắng|She has a white hat.
black|màu đen|My shoes are black.
shirt|áo sơ mi|This is a new shirt.
dress|váy liền|That dress is nice.
shoes|đôi giày|Those shoes are old.
hat|mũ|Is that your hat?
trousers|quần dài|These trousers are long.`,
g:{ n:T('this, that, these, those', 'this, that, these, those'), note:[T('**this** = one thing near you; **that** = one thing far away: **This** is my hat. **That** is your bag.', '**this** = một vật ở gần; **that** = một vật ở xa: **This** is my hat. **That** is your bag.'), T('**these** = two or more near; **those** = two or more far: **These** are my shoes. **Those** are red.', '**these** = nhiều vật ở gần; **those** = nhiều vật ở xa: **These** are my shoes. **Those** are red.'), T('The colour comes before the noun: a **red** hat, **black** shoes. Colours never take -s.', 'Màu đứng trước danh từ: a **red** hat, **black** shoes. Màu không thêm -s.')], q:[['___ is my hat.','This','These','Those',0],['___ shoes are new.','These','This','That',1],['Look over there! ___ is my bus.','That','These','Those',0],['She has a ___.','red dress','dress red','reds dress',2],['Are ___ your trousers?','those','that','this',1],['I have ___.','black shoes','shoes black','blacks shoes',2],['___ shirt here is blue.','This','These','Those',0],['Those ___ my socks.','are','is','am',1]] },
l:{ t:'In a clothes shop', s:[['F2','Hello. Can I help you?'],['M2','Yes, please. How much is this blue shirt?'],['F2','It is ten pounds.'],['M2','And those black shoes?'],['F2','They are thirty pounds.'],['M2','Hm. Just the shirt, please.']], q:[['What colour is the shirt?',['Blue','Black','White'],'detail'],['How much are the shoes?',['£30','£10','£13'],'detail'],['What does the man buy?',['The shirt','The shoes','The shirt and the shoes'],'infer']] },
r:{ t:'My clothes', x:'Today I have a white shirt and blue trousers. My shoes are black. My sister Mi has a green dress and a red hat. Her shoes are new. They are white. Our mother likes the red hat!', q:[["What colour are the writer's trousers?",['Blue','White','Black'],'detail'],['Who has a green dress?',['Mi','The mother','The writer'],'detail'],["What colour are Mi's shoes?",['White','Black','Red'],'detail']] },
s:['What clothes do you have on today? What colour are they?','What is your favourite colour?'], wr:['Write about your clothes today. Use colours.',10,25], h:'Today I have a … shirt and … / My shoes are …' },
{ id:'a0-6', t:T('Food and drink', 'Đồ ăn và thức uống'), can:T('Say what you like and do not like, and order a drink.', 'Nói món mình thích, không thích và gọi đồ uống.'),
w:`water|nước|A glass of water, please.
coffee|cà phê|I like coffee.
tea|trà|She likes green tea.
milk|sữa|The baby likes milk.
bread|bánh mì|We have bread and eggs.
rice|cơm, gạo|I eat rice every day.
egg|trứng|Two eggs, please.
apple|quả táo|The apple is red.
fish|cá|They like fish.
hungry|đói|I am hungry.`,
g:{ n:T('I like, I don’t like', 'I like, I don’t like'), note:[T('I, you, we, they + **like**: I **like** tea. They **like** fish.', 'I, you, we, they + **like**: I **like** tea. They **like** fish.'), T('To say no, use **don’t**: I **don’t like** milk.', 'Phủ định dùng **don’t**: I **don’t like** milk.'), T('Question: **Do** you like coffee? Answer: Yes, I **do**. / No, I **don’t**.', 'Câu hỏi: **Do** you like coffee? Trả lời: Yes, I **do**. / No, I **don’t**.')], q:[['I ___ apples.','like','am like','likes',0],["I ___ milk.","don't like","not like","am not like",1],['___ you like fish?','Do','Are','Is',2],['Do you like tea? Yes, I ___.','do','am','like',2],['They ___ rice and eggs.','like','are like','likes',0],['Do you like coffee? No, I ___.',"don't",'am not','not',2],['We ___ bread. We like rice.',"don't like","aren't like",'not like',1],['Do they ___ eggs?','like','likes','liking',2]] },
l:{ t:'At the café', s:[['F1','Good morning. Tea or coffee?'],['M1','Coffee, please. With milk.'],['F1','And to eat? We have eggs and bread.'],['M1',"I don't like eggs. Bread, please."],['F1','OK. That is four pounds.'],['M1','Thank you.']], q:[['What does the man drink?',['Coffee with milk','Tea with milk','Black coffee'],'detail'],["What doesn't he like?",['Eggs','Bread','Milk'],'detail'],['How much is it?',['£4','£5','£14'],'detail']] },
r:{ t:'Breakfast', x:'In my family, we like different breakfasts. My father likes coffee and bread. My mother likes tea and an egg. I like rice and fish. I do not like coffee. My brother likes milk. He is a baby!', q:[['Who likes tea?',['The mother','The father','The writer'],'detail'],["What doesn't the writer like?",['Coffee','Rice','Fish'],'detail'],['Why does the brother like milk?',['He is a baby','He is hungry','He is a teacher'],'infer']] },
s:['What food do you like?',"What don't you like?"], wr:['Write about food. What do you like? What do you not like?',10,25], h:'I like … and … / I don’t like … / For breakfast, I like …' },
{ id:'a0-7', t:T('Days and time', 'Ngày và giờ'), can:T('Say the day and the time.', 'Nói ngày trong tuần và giờ.'),
w:`today|hôm nay|Today is Monday.
Monday|thứ Hai|My class is on Monday.
Friday|thứ Sáu|See you on Friday!
Sunday|Chủ nhật|The shop is closed on Sunday.
morning|buổi sáng|Good morning!
evening|buổi tối|I read in the evening.
o'clock|(mấy) giờ đúng|It is nine o'clock.
half past|(mấy) giờ rưỡi|It is half past six.
time|thời gian, giờ|What time is it?
week|tuần|There are seven days in a week.`,
g:{ n:T('It is five o’clock. At, on, in', 'It is five o’clock. At, on, in'), note:[T('For the time and the day, start with **It is**: **It is** two o’clock. **It is** Friday.', 'Nói giờ và ngày thì mở đầu bằng **It is**: **It is** two o’clock. **It is** Friday.'), T('**at** + time: **at** nine o’clock. **on** + day: **on** Monday.', '**at** + giờ: **at** nine o’clock. **on** + ngày: **on** Monday.'), T('**in** + part of the day: **in** the morning, **in** the evening. But: **at** night.', '**in** + buổi: **in** the morning, **in** the evening. Nhưng: **at** night.')], q:[["What time ___ it?",'is','are','has',0],["The class is ___ nine o'clock.",'at','on','in',1],['See you ___ Monday!','on','at','in',1],['I drink coffee ___ the morning.','in','on','at',2],["___ is half past six.",'It','He','Time',0],['The shop is open ___ Friday.','on','in','at',1],['We are at home ___ night.','at','on','in',2],['___ Sunday today.',"It's",'Is','It',0]] },
l:{ t:'What time is the film?', s:[['M2','Hi, Mia. What time is the film?'],['F2','It is at half past seven.'],['M2','Today?'],['F2','No, on Friday. Today is Wednesday!'],['M2','OK. See you on Friday at seven.'],['F2','Great. Bye!']], q:[['What time is the film?',['7.30','7.00','6.30'],'detail'],['What day is the film?',['Friday','Wednesday','Sunday'],'detail'],['When do they meet?',['At 7.00','At 7.30','At 8.00'],'detail']] },
r:{ t:'My week', x:"Hi! I am Phong. My English class is on Monday and Thursday. It is at six o'clock in the evening. On Friday I am at home with my family. On Sunday morning I am in the park with my friends.", q:[['When is the English class?',['On Monday and Thursday','On Friday','On Sunday'],'detail'],['What time is the class?',["6 in the evening","6 in the morning","5 in the evening"],'detail'],['Where is Phong on Sunday morning?',['In the park','At home','In class'],'detail']] },
s:['What day is it today?','What time is your English class?'], wr:['Write about your week. What do you have on Monday? On Sunday?',10,25], h:'On Monday, I … / My class is at … o’clock. / In the evening, I …' },
{ id:'a0-8', t:T('My home', 'Ngôi nhà của tôi'), can:T('Say where things are in your home.', 'Nói đồ vật ở đâu trong nhà.'),
w:`house|ngôi nhà|Our house is small.
room|căn phòng|My room is blue.
kitchen|bếp|Mum is in the kitchen.
bathroom|phòng tắm|The bathroom is here.
bed|giường|The cat is on the bed.
window|cửa sổ|Open the window, please.
garden|khu vườn|The dog is in the garden.
big|to, lớn|They have a big house.
small|nhỏ|It is a small room.
near|gần|The school is near my house.`,
g:{ n:T('Where is it? in, on, under, next to', 'Ở đâu? in, on, under, next to'), note:[T('**in** = inside: in the bag. **on** = on top: on the table.', '**in** = ở trong: in the bag. **on** = ở trên mặt: on the table.'), T('**under** = below: under the bed. **next to** = at the side: next to the door.', '**under** = ở dưới: under the bed. **next to** = bên cạnh: next to the door.'), T('Ask with **Where is** for one thing and **Where are** for two or more.', 'Hỏi bằng **Where is** cho một vật, **Where are** cho nhiều vật.')], q:[['The book is ___ the table.','on','in','next',0],['The water is ___ the bottle.','in','on','under',0],['The shoes are on the floor, ___ the bed.','under','in','on',1],['___ are my keys?','Where','What','Who',2],['Where ___ the cat?','is','are','am',2],['The chair is ___ the window.','next to','next','in',1],['My mother is ___ the kitchen.','in','on','under',0],['Where ___ your children?','are','is','am',2]] },
l:{ t:'Where is the cat?', s:[['F1','Dad, where is the cat? Is she in the garden?'],['M1','No. The dog is in the garden.'],['F1','She is not in the kitchen.'],['M1','Look in your room. Under the bed!'],['F1','Yes! Here she is. And my red sock, too!']], q:[['Who is in the garden?',['The dog','The cat','The girl'],'detail'],['Where is the cat?',['Under the bed','In the kitchen','On the bed'],'detail'],['What is with the cat?',['A sock','A shoe','A book'],'detail']] },
r:{ t:'My room', x:'This is my room. It is small, but I like it. My bed is next to the window. My computer is on the table. There are ten books under the table! The bathroom is next to my room. The kitchen is big. My family is in the kitchen in the evening.', q:[['Where is the bed?',['Next to the window','Next to the door','Under the window'],'detail'],['How many books are there?',['Ten','Two','Twelve'],'detail'],['Which room is big?',['The kitchen','The bedroom','The bathroom'],'detail']] },
s:['What rooms are in your home?','Where is your phone now?'], wr:['Write about your room. Where are your things?',12,30], h:'My room is … / My bed is next to … / My … is on the table.' });
