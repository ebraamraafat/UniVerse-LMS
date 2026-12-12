// Replace this mock adapter with API calls when connecting a university database.
// Keep UI components consuming these stable shapes rather than reading storage directly.
export const users = [
  { id:'10428', role:'student', email:'sarah.ahmed@universe.edu', password:'universe123', name:'Sarah Ahmed', firstName:'Sarah', initials:'SA', title:'Computer Science · Year 3', department:'Computer Science' },
  { id:'00817', role:'doctor', email:'dr.morgan@universe.edu', password:'universe123', name:'Dr. James Morgan', firstName:'James', initials:'JM', title:'Faculty · Computer Science', department:'Computer Science' },
  { id:'00001', role:'admin', email:'admin@universe.edu', password:'universe123', name:'Alexandria Reed', firstName:'Alexandria', initials:'AR', title:'Institution Administrator', department:'Administration' },
];
export const getUser = (id) => users.find(u=>u.id===id) || users[0];
export function authenticate(role,email,password) { const user=users.find(u=>u.role===role && u.email.toLowerCase()===email.toLowerCase() && u.password===password); return user?{ok:true,user}:{ok:false}; }
export const courses = [
  {id:'cs401',code:'CS 401',title:'Introduction to Machine Learning',department:'Computer Science',instructor:'Dr. James Morgan',instructorInitials:'JM',progress:68,description:'Explore the foundations of machine learning, from supervised learning and model evaluation to neural networks. Build a strong intuition for how intelligent systems learn from data.'},
  {id:'cs302',code:'CS 302',title:'Data Structures & Algorithms',department:'Computer Science',instructor:'Prof. Linda Chen',instructorInitials:'LC',progress:45,description:'Study the data structures and algorithmic strategies that help us build efficient, reliable software. Practice analyzing complexity and selecting the right tool for each problem.'},
  {id:'stat210',code:'STAT 210',title:'Applied Statistics',department:'Mathematics',instructor:'Dr. Omar Hassan',instructorInitials:'OH',progress:82,description:'Use statistical thinking to explore real-world data. This course covers probability, inference, regression, and the art of communicating evidence with clarity.'},
  {id:'cs101',code:'CS 101',title:'Introduction to Programming',department:'Computer Science',instructor:'Dr. Nina Patel',instructorInitials:'NP',progress:74,description:'Learn to think computationally and build programs that solve practical problems. Develop fluency in core programming concepts through hands-on projects.'},
  {id:'econ250',code:'ECON 250',title:'Behavioral Economics',department:'Business',instructor:'Dr. Maya Ibrahim',instructorInitials:'MI',progress:38,description:'Understand how people make decisions and where human behavior diverges from traditional economic models.'},
  {id:'eng205',code:'ENG 205',title:'Technical Communication',department:'Humanities',instructor:'Prof. Samir Nassar',instructorInitials:'SN',progress:91,description:'Communicate complex ideas with precision and purpose across technical reports, presentations, and collaborative writing.'},
];
export const tasks = [
  {id:'a1',title:'Neural Network Problem Set',course:'CS 401 · Machine Learning',type:'Assignment',due:'Oct 23',time:'11:59 PM',urgent:true},
  {id:'a2',title:'Sorting Algorithms Quiz',course:'CS 302 · Data Structures',type:'Quiz',due:'Oct 24',time:'9:00 AM',urgent:true},
  {id:'a3',title:'Regression Lab Report',course:'STAT 210 · Applied Statistics',type:'Lab',due:'Oct 27',time:'11:59 PM',urgent:false},
  {id:'a4',title:'Midterm Exam',course:'CS 401 · Machine Learning',type:'Exam',due:'Oct 30',time:'10:00 AM',urgent:false},
];
export const alerts = [
  {id:'al1',title:'Assignment due in 2 days',description:'Neural Network Problem Set · CS 401',urgent:true,tone:'alert-amber',icon:'calendar',action:'Assignments',actionLabel:'View assignment'},
  {id:'al2',title:'Attendance needs attention',description:'You have 2 absences in Data Structures.',urgent:true,tone:'alert-rose',icon:'alert',action:'Attendance',actionLabel:'Check attendance'},
];
export const schedule = [
  {id:'s1',time:'10:00',title:'Machine Learning',location:'Room 304',code:'CS 401',tone:'brown'},
  {id:'s2',time:'12:00',title:'Data Structures',location:'Lecture Hall B',code:'CS 302',tone:'lilac'},
  {id:'s3',time:'2:00',title:'Applied Statistics',location:'Room 212',code:'STAT 210',tone:'sage'},
];
export const grades = [
  {code:'CS 401',title:'Introduction to Machine Learning',midterm:'18',coursework:'26',final:'43.5',total:'87.5',letter:'B+'},
  {code:'CS 302',title:'Data Structures & Algorithms',midterm:'19',coursework:'28',final:'46',total:'93',letter:'A'},
  {code:'STAT 210',title:'Applied Statistics',midterm:'17',coursework:'27',final:'44',total:'88',letter:'B+'},
  {code:'CS 101',title:'Introduction to Programming',midterm:'20',coursework:'29',final:'48',total:'97',letter:'A+'},
];
export const people = [
  {name:'Amira Mohamed',initials:'AM',email:'amira.m@universe.edu',role:'Student',department:'Computer Science',group:'Machine Learning · Section A'},
  {name:'Samir Khalil',initials:'SK',email:'samir.k@universe.edu',role:'Student',department:'Computer Science',group:'Machine Learning · Section A'},
  {name:'Yasmine Ramadan',initials:'YR',email:'yasmine.r@universe.edu',role:'Student',department:'Computer Science',group:'Data Structures · Lab 2'},
  {name:'Omar Fawzy',initials:'OF',email:'omar.f@universe.edu',role:'Teaching Assistant',department:'Computer Science',group:'Machine Learning · Section B'},
];
export const messages = [
  {name:'Dr. James Morgan',initials:'JM',subject:'Midterm review session',preview:'Hi Sarah, I wanted to let you know we’ve added an extra review session this Thursday...',time:'10:32 AM',unread:true,group:'Computer Science · Instructor'},
  {name:'Amira Mohamed',initials:'AM',subject:'Study group this week?',preview:'Are you free to meet at the library on Wednesday? I think we could review the problem set.',time:'Yesterday',unread:true,group:'Machine Learning · Student'},
  {name:'Academic Advising',initials:'AA',subject:'Spring course planning',preview:'Your advising appointment is confirmed for next Monday at 2:30 PM.',time:'Oct 18',unread:false,group:'Student Services'},
  {name:'Samir Khalil',initials:'SK',subject:'Notes from lecture',preview:'Here are the notes from today’s lecture, in case you missed anything.',time:'Oct 17',unread:false,group:'Data Structures · Student'},
];
