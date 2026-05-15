export type QuestionSection = 'tf' | 'mcq' | 'predict' | 'correct' | 'write';

export interface BaseQuestion {
  id: number;
  section: QuestionSection;
  question: string;
  code?: string;
}

export interface TFQuestion extends BaseQuestion {
  section: 'tf';
  answer: boolean; // true for صح, false for خطأ
}

export interface MCQQuestion extends BaseQuestion {
  section: 'mcq';
  options: string[];
  answerIndex: number;
}

export interface CodingQuestion extends BaseQuestion {
  section: 'predict' | 'correct' | 'write';
  correctCode: string;
  isCorrectableCode?: boolean;
}

export type Question = TFQuestion | MCQQuestion | CodingQuestion;

export const questions: Question[] = [
  // ========================
  // القسم الأول: صح وخطأ
  // ========================
  { id: 1, section: 'tf', question: 'لغة Python لغة برمجة عالية المستوى وسهلة القراءة.', answer: true },
  { id: 2, section: 'tf', question: 'تستخدم Python في تطوير الويب، تحليل البيانات، والذكاء الاصطناعي.', answer: true },
  { id: 3, section: 'tf', question: 'الدالة print() تستخدم لإدخال البيانات من المستخدم.', answer: false },
  { id: 4, section: 'tf', question: 'الدالة input() ترجع القيمة المدخلة على شكل نص string.', answer: true },
  { id: 5, section: 'tf', question: 'يمكن تحويل النص "25" إلى عدد صحيح باستخدام int("25").', answer: true },
  { id: 6, section: 'tf', question: 'العامل % يستخدم لحساب باقي القسمة.', answer: true },
  { id: 7, section: 'tf', question: 'التعبير x % 2 == 0 يستخدم لمعرفة ما إذا كان العدد زوجيًا.', answer: true },
  { id: 8, section: 'tf', question: 'في Python، أول عنصر في القائمة يكون فهرسه 1.', answer: false },
  { id: 9, section: 'tf', question: 'يمكن الوصول إلى آخر عنصر في القائمة باستخدام الفهرس -1.', answer: true },
  { id: 10, section: 'tf', question: 'الأمر append() يضيف عنصرًا واحدًا في نهاية القائمة.', answer: true },
  { id: 11, section: 'tf', question: 'الأمر extend() يضيف عناصر قائمة أخرى إلى القائمة الأصلية.', answer: true },
  { id: 12, section: 'tf', question: 'الأمر insert(index, value) يستخدم لإضافة عنصر في موقع محدد.', answer: true },
  { id: 13, section: 'tf', question: 'الأمر pop() بدون تحديد فهرس يحذف آخر عنصر في القائمة.', answer: true },
  { id: 14, section: 'tf', question: 'الحلقة while تستمر في التنفيذ طالما أن الشرط صحيح.', answer: true },
  { id: 15, section: 'tf', question: 'الأمر break يستخدم للخروج من الحلقة مباشرة.', answer: true },
  { id: 16, section: 'tf', question: 'الأمر continue يوقف البرنامج بالكامل.', answer: false },
  { id: 17, section: 'tf', question: 'الدالة range(2, 10, 3) تعطي القيم: 2, 5, 8.', answer: true },
  { id: 18, section: 'tf', question: 'أي كود بعد return داخل الدالة يتم تنفيذه بشكل طبيعي.', answer: false },
  { id: 19, section: 'tf', question: 'المتغير الذي يتم تعريفه داخل الدالة يسمى متغيرًا محليًا.', answer: true },
  { id: 20, section: 'tf', question: 'إذا كتبنا b = a وكانت a قائمة، فإن b تصبح نسخة مستقلة تمامًا عن a.', answer: false },
  { id: 21, section: 'tf', question: 'عند تمرير قائمة إلى دالة وتعديلها داخل الدالة، يمكن أن تتغير القائمة الأصلية.', answer: true },
  { id: 22, section: 'tf', question: 'الوسيط الافتراضي lst=[] داخل الدالة لا يحتفظ بالقيم بين الاستدعاءات.', answer: false },
  { id: 23, section: 'tf', question: 'الكلمة global تسمح بتعديل متغير خارجي من داخل الدالة.', answer: true },
  { id: 24, section: 'tf', question: 'الكلمة nonlocal تستخدم داخل الدوال المتداخلة لتعديل متغير موجود في الدالة الخارجية.', answer: true },
  { id: 25, section: 'tf', question: 'في القاموس dictionary، التعبير "name" in d يبحث في المفاتيح وليس في القيم.', answer: true },

  // ========================
  // القسم الثاني: اختيار من متعدد
  // ========================
  { id: 26, section: 'mcq', question: 'أي دالة تستخدم لطباعة ناتج على الشاشة؟', options: ['input()', 'print()', 'int()', 'float()'], answerIndex: 1 },
  { id: 27, section: 'mcq', question: 'ما نوع القيمة التي ترجعها الدالة input()؟', options: ['عدد صحيح', 'عدد عشري', 'نص', 'قيمة منطقية'], answerIndex: 2 },
  { id: 28, section: 'mcq', question: 'ما ناتج الكود التالي؟', code: 'print(10 % 3)', options: ['0', '1', '2', '3'], answerIndex: 1 },
  { id: 29, section: 'mcq', question: 'أي رمز يستخدم للأس في Python؟', options: ['^', '%', '**', '//'], answerIndex: 2 },
  { id: 30, section: 'mcq', question: 'ما ناتج الكود التالي؟', code: 'x = 5\nx = x + 3\nprint(x)', options: ['3', '5', '8', '15'], answerIndex: 2 },
  { id: 31, section: 'mcq', question: 'إذا كانت x = 10، فما ناتج الشرط التالي؟', code: 'x > 5 and x < 20', options: ['True', 'False', 'Error', 'None'], answerIndex: 0 },
  { id: 32, section: 'mcq', question: 'إذا كانت x = 3، فما ناتج الشرط التالي؟', code: 'x > 5 or x == 3', options: ['True', 'False', 'Error', 'None'], answerIndex: 0 },
  { id: 33, section: 'mcq', question: 'أي أمر يضيف عنصرًا واحدًا في نهاية القائمة؟', options: ['add()', 'append()', 'extend()', 'push()'], answerIndex: 1 },
  { id: 34, section: 'mcq', question: 'ما ناتج الكود التالي؟', code: 'arr = [10, 20, 30]\nprint(arr[0])', options: ['10', '20', '30', 'Error'], answerIndex: 0 },
  { id: 35, section: 'mcq', question: 'ما ناتج الكود التالي؟', code: 'arr = [10, 20, 30]\nprint(arr[-1])', options: ['10', '20', '30', '-1'], answerIndex: 2 },
  { id: 36, section: 'mcq', question: 'ما ناتج الكود التالي؟', code: 'numbers = [1, 2, 3]\nnumbers.append(4)\nprint(numbers)', options: ['[1, 2, 3]', '[1, 2, 3, 4]', '[4, 1, 2, 3]', 'Error'], answerIndex: 1 },
  { id: 37, section: 'mcq', question: 'ما ناتج الكود التالي؟', code: 'numbers = [1, 2]\nnumbers.extend([3, 4])\nprint(numbers)', options: ['[1, 2, [3, 4]]', '[1, 2, 3, 4]', '[3, 4, 1, 2]', 'Error'], answerIndex: 1 },
  { id: 38, section: 'mcq', question: 'ما وظيفة الأمر pop(0)؟', options: ['حذف آخر عنصر', 'حذف أول عنصر', 'إضافة عنصر في البداية', 'ترتيب القائمة'], answerIndex: 1 },
  { id: 39, section: 'mcq', question: 'ما ناتج الكود التالي؟', code: 'for i in range(3):\n    print(i)', options: ['يطبع 1 ثم 2 ثم 3', 'يطبع 0 ثم 1 ثم 2', 'يطبع 0 ثم 1 ثم 2 ثم 3', 'يطبع 3 فقط'], answerIndex: 1 },
  { id: 40, section: 'mcq', question: 'ما وظيفة الأمر break؟', options: ['تخطي الدورة الحالية فقط', 'إنهاء الحلقة بالكامل', 'حذف المتغير', 'إعادة تشغيل الحلقة'], answerIndex: 1 },
  { id: 41, section: 'mcq', question: 'ما ناتج الكود التالي؟', code: 'def add(a, b):\n    return a + b\n\nprint(add(2, 5))', options: ['2', '5', '7', 'Error'], answerIndex: 2 },
  { id: 42, section: 'mcq', question: 'ماذا يحدث عند تنفيذ return داخل الدالة؟', options: ['تستمر الدالة في تنفيذ باقي الأسطر', 'تتوقف الدالة وترجع القيمة', 'يتم حذف الدالة', 'يتم تجاهل القيمة'], answerIndex: 1 },
  { id: 43, section: 'mcq', question: 'ما ناتج الكود التالي؟', code: 'a = [1, 2]\nb = a\nb.append(3)\nprint(a)', options: ['[1, 2]', '[1, 2, 3]', '[3]', 'Error'], answerIndex: 1 },
  { id: 44, section: 'mcq', question: 'ما ناتج الكود التالي؟', code: 'x = 10\n\ndef func():\n    x = 5\n    print(x)\n\nfunc()\nprint(x)', options: ['5 ثم 5', '10 ثم 5', '5 ثم 10', 'Error'], answerIndex: 2 },
  { id: 45, section: 'mcq', question: 'ما ناتج الكود التالي؟', code: 'def func(x):\n    return x * 2\n\nprint(func(4))', options: ['4', '2', '8', 'Error'], answerIndex: 2 },
  { id: 46, section: 'mcq', question: 'ما ناتج الكود التالي؟', code: 'def test(a, b=2):\n    return a * b\n\nprint(test(3))', options: ['3', '6', '2', 'Error'], answerIndex: 1 },
  { id: 47, section: 'mcq', question: 'ما ناتج الكود التالي؟', code: 'd = {"name": "Ali", "age": 20}\nprint(d["name"])', options: ['age', 'Ali', 'name', 'Error'], answerIndex: 1 },
  { id: 48, section: 'mcq', question: 'ما ناتج الكود التالي؟', code: 'd = {"name": "Ali"}\nprint("Ali" in d)', options: ['True', 'False', 'Ali', 'Error'], answerIndex: 1 },
  { id: 49, section: 'mcq', question: 'ما ناتج الكود التالي؟', code: 'def foo(x):\n    if x > 5:\n        return "Big"\n    else:\n        return "Small"\n\nprint(foo(5))', options: ['Big', 'Small', 'True', 'Error'], answerIndex: 1 },
  { id: 50, section: 'mcq', question: 'ما ناتج الكود التالي؟', code: 'def func(x, lst=[]):\n    lst.append(x)\n    return lst\n\nprint(func(1))\nprint(func(2))', options: ['[1]\\n[2]', '[1]\\n[1, 2]', '[2]\\n[1]', 'Error'], answerIndex: 1 },

  // ========================
  // القسم الثالث: اكتب ناتج التنفيذ
  // ========================
  { id: 51, section: 'predict', question: 'اكتب ناتج تنفيذ الكود التالي:', code: 'x = 4\ny = x + 6\nprint(x)\nprint(y)', correctCode: '4\n10' },
  { id: 52, section: 'predict', question: 'اكتب ناتج تنفيذ الكود التالي:', code: 'num = 10\nnum = num + 5\nnum = num * 2\nprint(num)', correctCode: '30' },
  { id: 53, section: 'predict', question: 'اكتب ناتج تنفيذ الكود التالي:', code: 'x = 9\n\nif x % 2 == 0:\n    print("Even")\nelse:\n    print("Odd")', correctCode: 'Odd' },
  { id: 54, section: 'predict', question: 'اكتب ناتج تنفيذ الكود التالي:', code: 'for i in range(1, 6, 2):\n    print(i)', correctCode: '1\n3\n5' },
  { id: 55, section: 'predict', question: 'اكتب ناتج تنفيذ الكود التالي:', code: 'numbers = [10, 20, 30, 40]\nprint(numbers[1])\nprint(numbers[-1])', correctCode: '20\n40' },
  { id: 56, section: 'predict', question: 'اكتب ناتج تنفيذ الكود التالي:', code: 'lst = ["A", "B"]\nlst.insert(1, "C")\nlst.append("D")\nprint(lst)', correctCode: "['A', 'C', 'B', 'D']" },
  { id: 57, section: 'predict', question: 'اكتب ناتج تنفيذ الكود التالي:', code: 'a = [1, 2, 3]\nb = a\nb.append(4)\nprint(a)\nprint(b)', correctCode: '[1, 2, 3, 4]\n[1, 2, 3, 4]' },
  { id: 58, section: 'predict', question: 'اكتب ناتج تنفيذ الكود التالي:', code: 'def multiply(a, b):\n    return a * b\n\nresult = multiply(3, 5)\nprint(result)', correctCode: '15' },
  { id: 59, section: 'predict', question: 'اكتب ناتج تنفيذ الكود التالي:', code: 'def func(x):\n    return x + 10\n    x = x + 20\n\nprint(func(5))', correctCode: '15' },
  { id: 60, section: 'predict', question: 'اكتب ناتج تنفيذ الكود التالي:', code: 'def add_to_list(x, lst=[]):\n    lst.append(x)\n    return lst\n\nprint(add_to_list(1))\nprint(add_to_list(2))\nprint(add_to_list(3, []))\nprint(add_to_list(4))', correctCode: '[1]\n[1, 2]\n[3]\n[1, 2, 4]' },

  // ========================
  // القسم الرابع: صحح الكود
  // ========================
  { id: 61, section: 'correct', question: 'صحح الكود التالي:', code: 'print "Hello Python"', correctCode: 'print("Hello Python")' },
  { id: 62, section: 'correct', question: 'صحح الكود التالي بحيث يجمع الرقم المدخل مع 5:', code: 'x = input("Enter number: ")\nprint(x + 5)', correctCode: 'x = int(input("Enter number: "))\nprint(x + 5)' },
  { id: 63, section: 'correct', question: 'صحح الكود التالي:', code: 'x = 10\nif x > 5\n    print("Yes")', correctCode: 'x = 10\nif x > 5:\n    print("Yes")' },
  { id: 64, section: 'correct', question: 'صحح الكود التالي:', code: 'for i in range(5)\n    print(i)', correctCode: 'for i in range(5):\n    print(i)' },
  { id: 65, section: 'correct', question: 'صحح الكود التالي بحيث يضيف الرقم 4 إلى نهاية القائمة:', code: 'numbers = [1, 2, 3]\nnumbers.add(4)\nprint(numbers)', correctCode: 'numbers = [1, 2, 3]\nnumbers.append(4)\nprint(numbers)' },
  { id: 66, section: 'correct', question: 'صحح الكود التالي بحيث يطبع آخر عنصر في القائمة بدون خطأ:', code: 'colors = ["red", "green", "blue"]\nprint(colors[3])', correctCode: 'colors = ["red", "green", "blue"]\nprint(colors[-1])' },
  { id: 67, section: 'correct', question: 'صحح الكود التالي:', code: 'def greet(name)\n    print("Hello", name)\n\ngreet("Ali")', correctCode: 'def greet(name):\n    print("Hello", name)\n\ngreet("Ali")' },
  { id: 68, section: 'correct', question: 'صحح الكود التالي:', code: 'def add(a, b):\nprint(a + b)\n\nadd(3, 4)', correctCode: 'def add(a, b):\n    print(a + b)\n\nadd(3, 4)' },
  { id: 69, section: 'correct', question: 'صحح الكود التالي:', code: 'contacts = [\n    {"name": "Ali", "phone": "0911111111"},\n    {"name": "Sara", "phone": "0922222222"}\n]\n\ndef search_contact():\n    search_name = input("Enter name: ")\n    found = False\n\n    for contact in contacts:\n    if contact["name"] == search_name:\n        print(contact["phone"])\n        found = True\n\n    if not found:\n        print("Not found")', correctCode: 'contacts = [\n    {"name": "Ali", "phone": "0911111111"},\n    {"name": "Sara", "phone": "0922222222"}\n]\n\ndef search_contact():\n    search_name = input("Enter name: ")\n    found = False\n\n    for contact in contacts:\n        if contact["name"] == search_name:\n            print(contact["phone"])\n            found = True\n            break\n\n    if not found:\n        print("Not found")\n\nsearch_contact()' },
  { id: 70, section: 'correct', question: 'صحح الكود التالي بحيث إذا كان العنصر غير موجود في القاموس تتم إضافته بدل ظهور خطأ:', code: 'def add_item(shopping_list, item, quantity):\n    shopping_list[item] += quantity\n\nshopping_list = {}\nadd_item(shopping_list, "Apple", 2)\nprint(shopping_list)', correctCode: 'def add_item(shopping_list, item, quantity):\n    if item in shopping_list:\n        shopping_list[item] += quantity\n    else:\n        shopping_list[item] = quantity\n\nshopping_list = {}\nadd_item(shopping_list, "Apple", 2)\nprint(shopping_list)' },

  // ========================
  // القسم الخامس: اكتب برنامج
  // ========================
  { id: 71, section: 'write', question: 'اكتب برنامجًا يطلب من المستخدم إدخال اسمه، ثم يطبع رسالة ترحيب باسمه.', correctCode: 'name = input("Enter your name: ")\nprint("Hello", name)' },
  { id: 72, section: 'write', question: 'اكتب برنامجًا يطلب من المستخدم إدخال رقمين، ثم يطبع مجموعهما.', correctCode: 'num1 = int(input("Enter first number: "))\nnum2 = int(input("Enter second number: "))\nprint("Sum =", num1 + num2)' },
  { id: 73, section: 'write', question: 'اكتب برنامجًا يطلب من المستخدم إدخال رقم، ثم يحدد هل الرقم زوجي أم فردي.', correctCode: 'num = int(input("Enter number: "))\n\nif num % 2 == 0:\n    print("Even")\nelse:\n    print("Odd")' },
  { id: 74, section: 'write', question: 'اكتب برنامجًا يستخدم حلقة for لطباعة الأرقام من 1 إلى 10.', correctCode: 'for i in range(1, 11):\n    print(i)' },
  { id: 75, section: 'write', question: 'اكتب برنامجًا يستخدم حلقة while لطباعة الأرقام من 1 إلى 5.', correctCode: 'i = 1\n\nwhile i <= 5:\n    print(i)\n    i += 1' },
  { id: 76, section: 'write', question: 'اكتب برنامجًا ينشئ قائمة تحتوي على 5 أرقام، ثم يطبع مجموع عناصر القائمة.', correctCode: 'numbers = [10, 20, 30, 40, 50]\ntotal = 0\n\nfor n in numbers:\n    total += n\n\nprint("Total =", total)' },
  { id: 77, section: 'write', question: 'اكتب برنامجًا يطلب من المستخدم إدخال 5 درجات، ويخزنها في قائمة باستخدام append()، ثم يطبع القائمة.', correctCode: 'marks = []\n\nfor i in range(5):\n    mark = int(input("Enter mark: "))\n    marks.append(mark)\n\nprint(marks)' },
  { id: 78, section: 'write', question: 'اكتب دالة اسمها find_max تستقبل قائمة أرقام وترجع أكبر رقم في القائمة.', correctCode: 'def find_max(numbers):\n    max_num = numbers[0]\n\n    for n in numbers:\n        if n > max_num:\n            max_num = n\n\n    return max_num\n\nnums = [10, 25, 7, 40, 3]\nprint(find_max(nums))' },
  { id: 79, section: 'write', question: 'اكتب برنامجًا يحتوي على قاموس student فيه الاسم والعمر والتقدير، ثم يطبع اسم الطالب والتقدير.', correctCode: 'student = {\n    "name": "Ali",\n    "age": 20,\n    "grade": "A"\n}\n\nprint("Name:", student["name"])\nprint("Grade:", student["grade"])' },
  { id: 80, section: 'write', question: 'اكتب برنامجًا بسيطًا لإدارة جهات الاتصال يحتوي على:\n- إضافة جهة اتصال باسم ورقم هاتف.\n- عرض جميع جهات الاتصال.\n- البحث عن جهة اتصال بالاسم.\n- حذف جهة اتصال بالاسم.', correctCode: 'contacts = {}\n\ndef add_contact():\n    name = input("Enter name: ")\n    phone = input("Enter phone number: ")\n    contacts[name] = phone\n    print("Contact added successfully.")\n\ndef display_contacts():\n    if not contacts:\n        print("No contacts available.")\n    else:\n        for name, phone in contacts.items():\n            print("Name:", name, "- Phone:", phone)\n\ndef search_contact():\n    name = input("Enter name to search: ")\n\n    if name in contacts:\n        print("Phone:", contacts[name])\n    else:\n        print("Contact not found.")\n\ndef delete_contact():\n    name = input("Enter name to delete: ")\n\n    if name in contacts:\n        del contacts[name]\n        print("Contact deleted successfully.")\n    else:\n        print("Contact not found.")\n\nwhile True:\n    print("\\n1. Add Contact")\n    print("2. Display Contacts")\n    print("3. Search Contact")\n    print("4. Delete Contact")\n    print("5. Exit")\n\n    choice = input("Choose option: ")\n\n    if choice == "1":\n        add_contact()\n    elif choice == "2":\n        display_contacts()\n    elif choice == "3":\n        search_contact()\n    elif choice == "4":\n        delete_contact()\n    elif choice == "5":\n        print("Goodbye!")\n        break\n    else:\n        print("Invalid choice.")' }
];

export const sections = [
  { id: 'tf', label: 'صح وخطأ', questions: questions.filter(q => q.section === 'tf') },
  { id: 'mcq', label: 'اختيار من متعدد', questions: questions.filter(q => q.section === 'mcq') },
  { id: 'predict', label: 'اكتب ناتج التنفيذ', questions: questions.filter(q => q.section === 'predict') },
  { id: 'correct', label: 'صحح الكود', questions: questions.filter(q => q.section === 'correct') },
  { id: 'write', label: 'اكتب برنامج', questions: questions.filter(q => q.section === 'write') },
];
