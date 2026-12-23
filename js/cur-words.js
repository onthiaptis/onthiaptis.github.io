// 6 từ thêm cho mỗi bài B1 và B2 (cùng 6 từ của thư viện thành 12 từ mỗi bài): từ|nghĩa tiếng Anh|nghĩa tiếng Việt|ví dụ
const W2 = {
'b1-1':`staff|the people who work for an organisation|nhân viên|The staff here are very helpful.
employer|a person or company that pays people to work|người sử dụng lao động, chủ|My employer pays for my training.
part-time|for only some of the working week|bán thời gian|She found a part-time job in a café.
in charge of|responsible for something|phụ trách|He is in charge of the night team.
training|learning the skills for a job|đào tạo|New drivers get two weeks of training.
earn|to get money for work you do|kiếm được (tiền)|How much do you earn a month?`,
'b1-2':`set off|to start a journey|khởi hành|We should set off before the traffic gets bad.
fare|the money you pay to travel|tiền vé|The bus fare has gone up again.
queue|a line of people who are waiting|hàng người chờ|There was a long queue at the airport.
guidebook|a book with information for visitors|sách hướng dẫn du lịch|The guidebook says that the castle is closed on Mondays.
look forward to|to be happy about something in the future|mong chờ|I look forward to seeing the mountains.
cancel|to decide that something will not happen|hủy|They had to cancel our flight.`,
'b1-3':`diet|the food that you usually eat|chế độ ăn|A healthy diet includes a lot of vegetables.
sleep well|to get enough good sleep|ngủ ngon|I never sleep well after a late coffee.
give up|to stop doing something|từ bỏ|My uncle wants to give up smoking.
sore|painful|đau, rát|I have got a sore throat.
appointment|an arranged time to see someone|cuộc hẹn|I made an appointment with the dentist.
allergic|becoming ill from a particular food or thing|bị dị ứng|He is allergic to nuts.`,
'b1-4':`fail|to not pass a test|thi trượt|If you fail the test, you can take it again.
improve|to get better or make something better|cải thiện|Reading will improve your vocabulary.
by heart|from memory|thuộc lòng|We had to learn the song by heart.
term|one part of the school year|học kỳ|The new term starts in September.
look up|to find information in a book or online|tra cứu|I always look up new words.
skill|the ability to do something well|kỹ năng|Cooking is a useful skill.`,
'b1-5':`charge|to put electricity into a battery|sạc|I forgot to charge my phone.
turn off|to stop a machine working|tắt|Please turn off the lights when you leave.
invent|to make something that did not exist before|phát minh|Who invented the telephone?
crash|to suddenly stop working|bị treo, sập|My laptop crashes when I open that file.
wireless|working without a cable|không dây|These wireless headphones are very light.
link|a word or picture you click to open a page|đường dẫn|Click on the link in the email.`,
'b1-6':`cash|money in coins and notes|tiền mặt|The market stalls only take cash.
owe|to have to pay money back to someone|nợ|I still owe my brother twenty pounds.
spend on|to use money for something|chi tiền cho|I spend too much on takeaway food.
discount|an amount taken off the price|giảm giá|Students get a ten per cent discount.
bill|a paper that shows how much you must pay|hóa đơn|The electricity bill was very high.
worth|good or useful enough for its cost|đáng giá|The tickets are expensive, but they are worth it.`,
'b1-7':`get on with|to have a good relationship with|hòa hợp với|I get on with all my neighbours.
stranger|a person you do not know|người lạ|Never give your address to a stranger.
honest|telling the truth|trung thực|To be honest, I did not enjoy the film.
apologise|to say that you are sorry|xin lỗi|He apologised for being late.
in common|shared by two or more people|chung (điểm chung)|We have a lot in common.
make up|to become friends again after an argument|làm lành|They argued, but they soon made up.`,
'b1-8':`take up|to start doing a new activity|bắt đầu (một sở thích)|I would like to take up painting.
be keen on|to like something very much|rất thích|Are you keen on jazz?
spare time|time when you do not have to work|thời gian rảnh|What do you do in your spare time?
director|the person who tells the actors in a film what to do|đạo diễn|The director won a prize for this film.
be up to|to be the person who decides|tùy vào (ai đó)|We can eat here or at home; it is up to you.
fancy|to want something or want to do something|muốn, thích|Do you fancy a walk by the river?`,
'b2-1':`recruit|to find new people for a company|tuyển dụng|They plan to recruit fifty engineers this year.
pay rise|an increase in salary|tăng lương|She finally asked for a pay rise.
hand in your notice|to tell your employer that you are leaving|nộp đơn nghỉ việc|He handed in his notice last Friday.
self-employed|working for yourself|tự làm chủ|Self-employed people do not get paid holidays.
career ladder|the steps from junior to senior jobs|nấc thang sự nghiệp|She moved up the career ladder quickly.
qualify for|to have what is needed to get something|đủ điều kiện nhận|You qualify for the bonus after one year.`,
'b2-2':`tuition fees|money paid for teaching at a university|học phí|Tuition fees have doubled in ten years.
compulsory|that must be done because of a rule|bắt buộc|Maths is compulsory until the age of sixteen.
drop out|to leave a course before the end|bỏ học giữa chừng|He dropped out after the first year.
gifted|having a natural ability|có năng khiếu|The school runs a club for gifted children.
hands-on|learning by doing, not only by reading|thực hành|The course offers hands-on experience.
fall behind|to make less progress than others|tụt lại phía sau|Extra lessons help pupils who fall behind.`,
'b2-3':`carbon footprint|the amount of carbon that a person or activity produces|dấu chân carbon|Flying less will reduce your carbon footprint.
habitat|the natural home of a plant or animal|môi trường sống|The new road will destroy the birds' habitat.
sustainable|able to continue without harming the environment|bền vững|We need a more sustainable way of farming.
run out of|to have no more of something|cạn kiệt|Some towns may run out of water by August.
flood|water covering land that is usually dry|lũ lụt|The flood damaged hundreds of homes.
landfill|a place where waste is buried|bãi chôn rác|Most of this plastic ends up in landfill.`,
'b2-4':`data breach|a time when private information is stolen or shared|rò rỉ dữ liệu|The bank admitted that there had been a data breach.
surveillance|careful watching, often by cameras|giám sát|The station is under constant surveillance.
keep up with|to move or learn as fast as something|theo kịp|It is hard to keep up with new technology.
obsolete|no longer used because something better exists|lỗi thời|Fax machines are almost obsolete.
cutting-edge|very modern and advanced|tối tân|The hospital uses cutting-edge equipment.
automate|to use machines instead of people for a task|tự động hóa|The factory plans to automate its packing line.`,
'b2-5':`afford to|to be able to pay for or risk something|đủ khả năng để|We cannot afford to lose another customer.
savings|money you have kept, usually in a bank|tiền tiết kiệm|She spent her savings on a used car.
mortgage|a loan for buying a house|khoản vay mua nhà|They will finish paying their mortgage next year.
interest rate|the percentage a bank charges or pays on money|lãi suất|The interest rate rose again in May.
broke|having no money|cháy túi|I am always broke by the end of the month.
cut back on|to spend or use less of something|cắt giảm|We need to cut back on eating out.`,
'b2-6':`stubborn|refusing to change your mind|bướng bỉnh|He is too stubborn to ask for help.
let down|to disappoint someone who trusted you|làm thất vọng|She has never let me down.
look up to|to admire and respect someone|ngưỡng mộ|I have always looked up to my aunt.
reluctant|not wanting to do something|miễn cưỡng|He was reluctant to talk about the past.
fall out with|to stop being friends after an argument|cãi nhau, bất hòa với|I fell out with my flatmate over money.
considerate|thinking about what other people need|chu đáo|It was considerate of you to call first.`,
'b2-7':`controversial|causing a lot of disagreement|gây tranh cãi|The new law is highly controversial.
in favour of|supporting an idea|ủng hộ|Most residents are in favour of the plan.
convincing|able to make you believe something|thuyết phục|I did not find his argument convincing.
point out|to tell people about a fact|chỉ ra|She pointed out that the figures were wrong.
have a point|to have said something true or useful|nói có lý|You have a point, but the cost is too high.
biased|unfairly preferring one side|thiên vị|The report was clearly biased.`,
'b2-8':`inform|to officially tell someone something|thông báo|Please inform us of any change of address.
request|to ask for something politely or formally|yêu cầu|I am writing to request a copy of the report.
unacceptable|too bad to be allowed|không thể chấp nhận|The delay was completely unacceptable.
compensation|money paid because of a loss or problem|bồi thường|Passengers can claim compensation for long delays.
at your earliest convenience|as soon as you can (formal)|sớm nhất có thể (trang trọng)|Please reply at your earliest convenience.
enclose|to put something in with a letter|gửi kèm|I enclose a copy of my receipt.` };
