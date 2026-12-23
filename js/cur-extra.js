// chủ điểm ngữ pháp thứ hai cho một số bài A2–B1: [câu, đúng, sai, sai, số thứ tự ghi chú]
const GX = {
'a2-2':{ n:T('used to', 'used to: thói quen trong quá khứ'), note:[T('**used to + verb**: a habit or situation in the past that is finished: I **used to live** in Hue.', '**used to + động từ**: thói quen hoặc tình trạng trong quá khứ, nay không còn: I **used to live** in Hue.'), T('In questions and negatives there is no -d: **Did** you **use to** play football? I **didn’t use to** like tea.', 'Trong câu hỏi và phủ định bỏ -d: **Did** you **use to** play football? I **didn’t use to** like tea.')], q:[
 ['We ___ live near the sea, but we moved.', 'used to', 'use to', 'were used to', 0],
 ['Did you ___ have long hair?', 'use to', 'used to', 'using to', 1],
 ['She ___ to like fish, but now she loves it.', "didn't use", "didn't used", "wasn't use", 1],
 ['My grandfather used to ___ to school every day.', 'walk', 'walked', 'walking', 0] ] },
'a2-3':{ n:T('Adjectives and adverbs', 'Tính từ và trạng từ'), note:[T('An **adjective** describes a person or thing: He is a **careful** driver.', '**Tính từ** tả người hoặc vật: He is a **careful** driver.'), T('An **adverb** says how somebody does something: He drives **carefully**. Many adverbs end in -ly.', '**Trạng từ** cho biết làm việc gì như thế nào: He drives **carefully**. Nhiều trạng từ có đuôi -ly.'), T('Some are irregular: good → **well**, fast → **fast**, hard → **hard**.', 'Một số bất quy tắc: good → **well**, fast → **fast**, hard → **hard**.')], q:[
 ['Please speak more ___. The baby is asleep.', 'quietly', 'quiet', 'quietness', 1],
 ['She plays the piano very ___.', 'well', 'good', 'goodly', 2],
 ['This is a very ___ street.', 'quiet', 'quietly', 'quieten', 0],
 ['He works very ___ and never takes a break.', 'hard', 'hardly', 'harden', 2] ] },
'a2-4':{ n:T('too and enough', 'too và enough'), note:[T('**too + adjective**: more than is good: These shoes are **too small**.', '**too + tính từ**: quá mức cần thiết: These shoes are **too small**.'), T('**adjective + enough**, but **enough + noun**: The bag isn’t **big enough**. I haven’t got **enough money**.', '**tính từ + enough** nhưng **enough + danh từ**: The bag isn’t **big enough**. I haven’t got **enough money**.')], q:[
 ["I can't buy it. It's ___ expensive.", 'too', 'enough', 'too much', 0],
 ["This shirt isn't ___ for me.", 'big enough', 'enough big', 'too enough', 1],
 ["We haven't got ___ for a taxi.", 'enough money', 'money too', 'too money', 1],
 ['The water is too cold ___ in.', 'to swim', 'for swim', 'swimming', 0] ] },
'b1-5':{ n:T('Phrasal verbs with an object', 'Cụm động từ có tân ngữ'), note:[T('Many phrasal verbs can be split: **turn off** the light or **turn** the light **off**.', 'Nhiều cụm động từ tách được: **turn off** the light hoặc **turn** the light **off**.'), T('A pronoun (it, them) must go in the middle: **turn it off**, not “turn off it”.', 'Đại từ (it, them) bắt buộc đứng giữa: **turn it off**, không nói “turn off it”.'), T('Some never split: **look after** the children, **look after** them; **look for** it.', 'Một số không bao giờ tách: **look after** the children, **look after** them; **look for** it.')], q:[
 ["The music is too loud. Can you ___?", 'turn it down', 'turn down it', 'turn down', 1],
 ["I've lost my charger. Can you help me ___?", 'look for it', 'look it for', 'look for', 2],
 ['Here is the form. Please ___ and send it back.', 'fill it in', 'fill in it', 'fill in', 1],
 ['My sister ___ while I was away.', 'looked after my cat', 'looked my cat after', 'looked my cat', 2] ] },
'b1-8':{ n:T('Question tags', 'Câu hỏi đuôi'), note:[T('Positive sentence, negative tag; negative sentence, positive tag: You **like** it, **don’t** you? She **isn’t** here, **is** she?', 'Câu khẳng định đi với đuôi phủ định và ngược lại: You **like** it, **don’t** you? She **isn’t** here, **is** she?'), T('The tag uses the helping verb of the sentence: They **have** left, **haven’t** they? With no helping verb, use do, does or did.', 'Phần đuôi dùng trợ động từ của câu: They **have** left, **haven’t** they? Nếu không có trợ động từ thì dùng do, does, did.')], q:[
 ["It's a lovely day, ___?", "isn't it", 'is it', "doesn't it", 0],
 ["You haven't seen my keys, ___?", 'have you', "haven't you", 'did you', 0],
 ['He plays the drums, ___?', "doesn't he", "isn't he", "don't he", 1],
 ['They went home early, ___?', "didn't they", "weren't they", 'did they', 1] ] } };
