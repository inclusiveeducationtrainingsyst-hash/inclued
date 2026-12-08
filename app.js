const SEMINARS={
braille:{id:'braille',title:'Sensory Disabilities',subtitle:'Braille Training',color:'#1976D2',bg:'#E3F2FD',icon:'fa-eye',tag:'Braille',instructor:'Dr. Maria Santos',duration:'4 hours',schedule:'March 15, 2026, 9:00 AM – 1:00 PM',
  desc:'Step-by-step guide in teaching Braille reading and writing, including classroom preparation and inclusive strategies for visually impaired learners.',
  videos:[{title:'Video 1 – Introduction to Braille',desc:'An overview of the Braille system and its importance for visually impaired learners.',src:'Video 1 - Introduction_to_Braille__.mp4'},{title:'Video 2 – Reading Braille Cells',desc:'Step-by-step guide on identifying and reading the 6-dot Braille cell combinations.',src:'Video 2 - Reading Braille Cells.mp4'},{title:'Video 3 – Writing Braille for the Classroom',desc:'Practical techniques for writing Braille messages and classroom materials.',src:'Video 3 - Writing Braille for the Classroom.mp4'}],
  modules:[{title:'Module 1 – Introduction to Braille',topics:['What is Inclusive Education?','History and development of Braille'],resources:[{label:'Introduction PDF',link:'pdfs/braille-module1.pdf'}]},{title:'Module 2 – The Braille System',topics:['The tactile writing system for the visually impaired','Reading Braille cells'],resources:[{label:'Braille System PDF',link:'pdfs/braille-module2.pdf'}]},{title:'Module 3 – World Braille Day',topics:['Celebrated on January 4','Honoring Louis Braille and promoting literacy'],resources:[{label:'World Braille Day PDF',link:'pdfs/braille-module3.pdf'}]}],
  activities:[{title:'Activity 1 – Braille Alphabet Practice',topics:['Identify and write all 26 Braille letters','Practice reading simple Braille words by touch'],resources:[{label:'Activity 1 Worksheet',link:'pdfs/braille-activity1.pdf'}]},{title:'Activity 2 – Reading Braille Sentences',topics:['Decode short Braille sentences','Timed reading exercise'],resources:[{label:'Activity 2 Worksheet',link:'pdfs/braille-activity2.pdf'}]},{title:'Activity 3 – Creating a Braille Message',topics:['Compose a short message in Braille','Peer-check using Braille reference chart'],resources:[{label:'Activity 3 Worksheet',link:'pdfs/braille-activity3.pdf'}]}],
  quiz:[{q:'What is the basis of the Braille system?',opts:['Roman alphabet','6-dot cell','Morse code','Hand gestures'],ans:1},{q:'Who invented Braille?',opts:['Helen Keller','Louis Braille','Anne Sullivan','Jacques Lusseyran'],ans:1},{q:'World Braille Day is celebrated on:',opts:['January 4','March 15','December 3','October 10'],ans:0},{q:'Braille is primarily used by:',opts:['Deaf students','Students with physical disability','Visually impaired students','Students with autism'],ans:2},{q:'How many dots does a full Braille cell have?',opts:['4','5','6','8'],ans:2},{q:'Braille is composed of raised dots arranged in a cell of:',opts:['2 columns, 3 rows','3 columns, 2 rows','2 rows, 2 columns','4 rows, 1 column'],ans:0},{q:'Braille can be produced using:',opts:['A slate and stylus','A calculator only','Voice recognition software','A protractor'],ans:0},{q:'Nemeth Code is a Braille system used for:',opts:['Music notation','Mathematics and science','Foreign languages','Sign language'],ans:1},{q:'A Braille embosser is used to:',opts:['Print raised Braille text on paper','Translate speech to text','Record audio books','Scan printed documents'],ans:0},{q:'A key readiness skill before learning Braille reading is:',opts:['Tactile discrimination and finger sensitivity','Advanced math skills','Memorizing letters visually','Typing speed'],ans:0}]
},
fsl:{id:'fsl',title:'Hearing Impairment',subtitle:'Filipino Sign Language',color:'#388E3C',bg:'#E8F5E9',icon:'fa-ear-deaf',tag:'FSL',instructor:'Prof. Juan Dela Cruz',duration:'6 hours',schedule:'March 20, 2026, 8:00 AM – 2:00 PM',
  desc:'Basic sign language, visual teaching methods, and communication strategies for deaf and hard-of-hearing students in inclusive classrooms.',
  videos:[{title:'Video 1 – Introduction to Filipino Sign Language',desc:'Learn the origins and importance of FSL in Philippine classrooms.',src:'Introduction to Filipino Sign Language (FSL).mp4'},{title:'Video 2 – FSL Manual Alphabet',desc:'Master the 28-letter FSL manual alphabet with clear hand demonstrations.',src:'FSL MANUAL ALPHABET.mp4'},{title:'Video 3 – Classroom FSL Conversations',desc:'Practice essential classroom signs and non-manual markers.',src:'video3.mp4'}],
  modules:[{title:'Module 1 – Introduction to FSL',topics:['What is Filipino Sign Language?','History and importance of FSL','Deaf culture and community'],resources:[{label:'FSL Introduction PDF',link:'pdfs/fsl-module1.pdf'}]},{title:'Module 2 – FSL Handshapes & Alphabet',topics:['The 28-letter FSL manual alphabet','Basic handshapes and finger positions'],resources:[{label:'FSL Alphabet PDF',link:'pdfs/fsl-module2.pdf'}]},{title:'Module 3 – Classroom FSL Communication',topics:['Essential classroom instruction signs','Non-manual markers: facial expressions'],resources:[{label:'Classroom FSL PDF',link:'pdfs/fsl-module3.pdf'}]}],
  activities:[{title:'Activity 1 – FSL Alphabet Signing',topics:['Sign the FSL manual alphabet A to Z','Mirror exercise: sign your name'],resources:[{label:'Activity 1 Worksheet',link:'pdfs/fsl-activity1.pdf'}]},{title:'Activity 2 – Common Classroom Signs',topics:['Learn 10 common classroom FSL signs','Role-play a simple classroom interaction'],resources:[{label:'Activity 2 Worksheet',link:'pdfs/fsl-activity2.pdf'}]},{title:'Activity 3 – FSL Conversation Practice',topics:['Conduct a 5-exchange FSL conversation','Topics: greetings, asking for help'],resources:[{label:'Activity 3 Worksheet',link:'pdfs/fsl-activity3.pdf'}]}],
  quiz:[{q:'FSL stands for:',opts:['Filipino Sign Language','Federal Sign Law','Filipino Sign Literacy','Formal Sign Language'],ans:0},{q:'How many letters are in the FSL manual alphabet?',opts:['26','27','28','30'],ans:2},{q:'Non-manual markers in FSL include:',opts:['Handshapes only','Facial expressions and body language','Finger counting','Lip movements only'],ans:1},{q:'Which Philippine law mandates the use of FSL?',opts:['RA 7277','RA 10754','RA 11213','RA 9442'],ans:2},{q:'Deaf culture emphasizes:',opts:['Disability as a deficit','A rich shared identity and language','Medical treatment','Silence in classrooms'],ans:1},{q:'Facial expressions in FSL primarily convey:',opts:['Grammar and emotional tone','Nothing important','Only anger','Vocabulary only'],ans:0},{q:'Fingerspelling in FSL is mainly used for:',opts:['Complete sentences','Names, places, and words without established signs','Everyday greetings only','Numbers only'],ans:1},{q:'A Deaf-led classroom approach emphasizes:',opts:['Oral-only communication','Visual and signed communication led by Deaf educators','Lip-reading exclusively','Written communication only'],ans:1},{q:'Which is a common myth about sign language?',opts:['It has its own grammar','It is universal across all countries','It is used by Deaf communities','It can express complex ideas'],ans:1},{q:'An interpreter in the classroom should be positioned:',opts:['Behind the student','Where the Deaf student can see both interpreter and teacher','Outside the classroom','Facing away from the class'],ans:1}]
},
autism:{id:'autism',title:'Autism Spectrum Disorder',subtitle:'ASD Strategies',color:'#7B1FA2',bg:'#F3E5F5',icon:'fa-brain',tag:'ASD',instructor:'Dr. Ana Reyes',duration:'5 hours',schedule:'March 25, 2026, 9:00 AM – 2:00 PM',
  desc:'Behavior management, structured teaching, and sensory-friendly classroom strategies for students with Autism Spectrum Disorder.',
  videos:[{title:'Video 1 – Autism Awareness',desc:'ASD is a condition affecting communication, behavior, and social interaction.',src:'What is Autism .mp4'},{title:'Video 2 – Sensory-Friendly Classroom Design',desc:'How to modify your classroom to reduce sensory overload for ASD students.',src:'helpautism.mp4'},{title:'Video 3 – Visual Schedules and Communication',desc:'Creating visual aids that support daily routines for autistic learners.',src:'A3.mp4'}],
  modules:[{title:'Module 1 – Autism Awareness',topics:['What is Autism Spectrum Disorder?','Understanding neurodiversity','Myths and facts about autism'],resources:[{label:'Understanding Autism PDF',link:'pdfs/autism-module1.pdf'}]},{title:'Module 2 – Understanding ASD',topics:['How ASD affects thinking, communication, and social interaction','Spectrum nature of autism'],resources:[{label:'ASD Overview PDF',link:'pdfs/autism-module2.pdf'}]},{title:'Module 3 – Autism & Communication',topics:['Neurodiverse connection and expression','Augmentative communication strategies'],resources:[{label:'Autism Communication PDF',link:'pdfs/autism-module3.pdf'}]}],
  activities:[{title:'Activity 1 – Myth vs. Fact Sorting',topics:['Classify 10 statements about ASD as myth or fact','Group discussion on how myths affect teaching'],resources:[{label:'Activity 1 Worksheet',link:'pdfs/autism-activity1.pdf'}]},{title:'Activity 2 – Sensory-Friendly Classroom Design',topics:['Identify sensory triggers in a classroom floor plan','Redesign to minimize sensory overload'],resources:[{label:'Activity 2 Worksheet',link:'pdfs/autism-activity2.pdf'}]},{title:'Activity 3 – Visual Schedule Creation',topics:['Create a visual daily schedule for an ASD student','Use symbols, colors, and simple language'],resources:[{label:'Activity 3 Worksheet',link:'pdfs/autism-activity3.pdf'}]}],
  quiz:[{q:'ASD affects which areas of development?',opts:['Only speech','Communication, behavior, and social interaction','Only behavior','Only learning speed'],ans:1},{q:'Sensory-friendly classrooms help ASD students by:',opts:['Removing all stimulation','Reducing overwhelming sensory input','Adding more visual decorations','Increasing noise levels'],ans:1},{q:'Visual schedules help ASD students by:',opts:['Replacing teachers','Providing predictability and structure','Making classrooms colorful','Reducing homework'],ans:1},{q:'"Neurodiversity" refers to:',opts:['Brain diseases','The natural variation in human brain function','Mental illness','Learning disabilities only'],ans:1},{q:'Which is an evidence-based strategy for ASD?',opts:['Isolation from peers','Applied Behavior Analysis (ABA)','Removing visual cues','Increasing homework load'],ans:1},{q:'Stimming behaviors in autistic students are best understood as:',opts:['Always harmful and must be stopped','Self-regulating behaviors that help manage sensory input','A sign of misbehavior','Contagious to other students'],ans:1},{q:'A visual schedule mainly helps by:',opts:['Replacing verbal instructions completely','Reducing anxiety by showing what comes next','Only being useful for younger students','Requiring no teacher involvement'],ans:1},{q:'Social stories are used to:',opts:['Punish misbehavior','Teach social expectations through simple narratives','Test academic ability','Replace IEP goals'],ans:1},{q:'A strength commonly seen in autistic learners is:',opts:['Difficulty focusing on any topic','Attention to detail and pattern recognition','Inability to learn new skills','Avoidance of all routines'],ans:1},{q:'Meltdowns in autistic students are best understood as:',opts:['Intentional defiance','A response to overwhelming stress or sensory overload','A sign of low intelligence','Something to punish immediately'],ans:1}]
},
physical:{id:'physical',title:'Physical / Orthopedic Disability',subtitle:'Accessibility & UDL',color:'#E65100',bg:'#FFE0B2',icon:'fa-wheelchair',tag:'Physical',instructor:'Dr. Roberto Garcia',duration:'5 hours',schedule:'April 5, 2026, 9:00 AM – 2:00 PM',
  desc:'Classroom adjustments and activity modifications for students with physical and orthopedic disabilities in inclusive settings.',
  videos:[{title:'Video 1 – Understanding Physical Disabilities',desc:'Types, causes, and educational implications of physical and orthopedic disabilities.',src:'POD1.mp4'},{title:'Video 2 – Classroom Accessibility Essentials',desc:'Practical ways to make your classroom physically accessible.',src:'POD2.mp4'},{title:'Video 3 – Adaptive Teaching in Action',desc:'Real classroom examples of adapted materials and technology.',src:'POD3.mp4'}],
  modules:[{title:'Module 1 – Understanding Physical Disabilities',topics:['Types of physical and orthopedic disabilities','Common causes and characteristics','Mobility challenges in education'],resources:[{label:'Physical Disabilities PDF',link:'pdfs/physical-module1.pdf'}]},{title:'Module 2 – Classroom Accessibility',topics:['Creating accessible learning environments','Assistive technology and mobility aids','Universal Design for Learning (UDL)'],resources:[{label:'Accessibility Guidelines PDF',link:'pdfs/physical-module2.pdf'}]},{title:'Module 3 – Teaching Strategies',topics:['Adaptive teaching methods','Supporting independence and self-advocacy'],resources:[{label:'Teaching Strategies PDF',link:'pdfs/physical-module3.pdf'}]}],
  activities:[{title:'Activity 1 – Accessibility Audit',topics:['Identify physical barriers in a school map','Propose modifications for wheelchair users'],resources:[{label:'Activity 1 Worksheet',link:'pdfs/physical-activity1.pdf'}]},{title:'Activity 2 – Adapted Lesson Planning',topics:['Adapt a lesson plan for limited hand mobility','Identify assistive tools and techniques'],resources:[{label:'Activity 2 Worksheet',link:'pdfs/physical-activity2.pdf'}]},{title:'Activity 3 – Case Study Analysis',topics:['Read a case study of a student with orthopedic disability','Write a support plan covering seating, materials, and participation'],resources:[{label:'Activity 3 Worksheet',link:'pdfs/physical-activity3.pdf'}]}],
  quiz:[{q:'UDL stands for:',opts:['Universal Design for Learners','Universal Design for Learning','Unified Disability Law','Universal Development Language'],ans:1},{q:'Which is an example of a physical disability?',opts:['Dyslexia','Cerebral palsy','ADHD','Hearing loss'],ans:1},{q:'An accessible classroom should have:',opts:['Narrow doorways','Ramps and wide pathways','High desks only','No modifications needed'],ans:1},{q:'Assistive technology for physical disability includes:',opts:['Braille books','Hearing aids','Adapted keyboards and switches','Sign language interpreters'],ans:2},{q:'Self-advocacy in students means:',opts:['Teacher makes all decisions','Students speak up for their own needs','Parents attend all classes','Principal manages accommodations'],ans:1},{q:'A wheelchair ramp should generally have a slope ratio of about:',opts:['1:12','1:2','1:50','1:1'],ans:0},{q:'Reasonable accommodation best refers to:',opts:['Adjustments that fundamentally change the curriculum','Modifications providing equal access without undue burden','Removing all academic requirements','Only building modifications, never classroom ones'],ans:1},{q:'Peer support for students with physical disabilities should:',opts:['Foster dependency','Encourage independence while offering help when needed','Be avoided entirely','Replace teacher instruction'],ans:1},{q:'An example of assistive technology for writing is:',opts:['A slant board or adapted grip pencil','A hearing aid','A Braille slate','A sign language interpreter'],ans:0},{q:'The social model of disability views barriers as caused mainly by:',opts:['The individual\'s impairment only','Society\'s failure to remove obstacles','Bad luck','Lack of medical treatment'],ans:1}]
},
psychosocial:{id:'psychosocial',title:'Psychosocial / Mental Disability',subtitle:'Mental Health Support',color:'#6A1B9A',bg:'#F3E5F5',icon:'fa-brain',tag:'Psychosocial',instructor:'Dr. Carmen Lopez',duration:'6 hours',schedule:'April 10, 2026, 8:30 AM – 2:30 PM',
  desc:'Support strategies for emotional, behavioral, and mental health needs — helping teachers respond effectively in the classroom.',
  videos:[{title:'Video 1 – What Are Psychosocial Disabilities?',desc:'Introduction to common mental health conditions affecting students.',src:'PD1.mp4'},{title:'Video 2 – Trauma-Informed Teaching',desc:'How to build a supportive, trauma-aware classroom environment.',src:'PD2.mp4'},{title:'Video 3 – Intervention and Referral Pathways',desc:'When to intervene and how to collaborate with counselors.',src:'DP3.mp4'}],
  modules:[{title:'Module 1 – Introduction to Psychosocial Disabilities',topics:['What are psychosocial disabilities?','Common mental health conditions in students','Stigma and its impact on learning'],resources:[{label:'Mental Health Basics PDF',link:'pdfs/psychosocial-module1.pdf'}]},{title:'Module 2 – Creating Supportive Environments',topics:['Building trauma-informed classrooms','Social-emotional learning strategies'],resources:[{label:'Supportive Classroom PDF',link:'pdfs/psychosocial-module2.pdf'}]},{title:'Module 3 – Intervention and Collaboration',topics:['When and how to intervene','Working with counselors and mental health professionals'],resources:[{label:'Intervention Strategies PDF',link:'pdfs/psychosocial-module3.pdf'}]}],
  activities:[{title:'Activity 1 – Stigma Awareness Reflection',topics:['Read student scenarios involving mental health','Reflect on personal biases'],resources:[{label:'Activity 1 Worksheet',link:'pdfs/psychosocial-activity1.pdf'}]},{title:'Activity 2 – Classroom Climate Checklist',topics:['Evaluate your classroom using a trauma-informed checklist','Identify areas for improvement'],resources:[{label:'Activity 2 Worksheet',link:'pdfs/psychosocial-activity2.pdf'}]},{title:'Activity 3 – Role-Play: Referring a Student',topics:['Practice referring a student to the guidance counselor','Use empathetic language and clear observations'],resources:[{label:'Activity 3 Worksheet',link:'pdfs/psychosocial-activity3.pdf'}]}],
  quiz:[{q:'Psychosocial disabilities primarily affect:',opts:['Vision','Hearing','Mental health and social functioning','Physical mobility'],ans:2},{q:'A trauma-informed classroom focuses on:',opts:['Strict discipline','Safety, trust, and predictability','Ignoring student behavior','Academic results only'],ans:1},{q:'Stigma around mental health:',opts:['Helps students seek help','Negatively affects learning and help-seeking','Is beneficial in schools','Has no effect on education'],ans:1},{q:'When a student shows signs of mental health crisis, a teacher should:',opts:['Ignore and continue the lesson','Punish the behavior','Refer to the guidance counselor','Send the student home'],ans:2},{q:'SEL stands for:',opts:['Special Education Law','Social-Emotional Learning','Student Engagement Level','School Evaluation List'],ans:1},{q:'Anxiety disorders in students may present as:',opts:['Only physical symptoms','Excessive worry, avoidance, and physical symptoms like stomachaches','Improved focus','Increased class participation'],ans:1},{q:'A supportive teacher response to a student in distress is to:',opts:['Dismiss their feelings','Listen non-judgmentally and connect them to support','Discuss it publicly with the class','Ignore it until it resolves'],ans:1},{q:'Depression in students can affect:',opts:['Only their mood','Mood, energy, concentration, and motivation','Only their physical health','Nothing academic'],ans:1},{q:'Building a psychologically safe classroom includes:',opts:['Strict punishment for mistakes','Consistency, respect, and open communication','Ignoring student emotions','Comparing students publicly'],ans:1},{q:'When referring a student for mental health support, confidentiality should be:',opts:['Ignored completely','Respected while following child protection protocols','Shared with the whole school','Posted publicly'],ans:1}]
},
chronic:{id:'chronic',title:'Chronic Illness',subtitle:'Health & Academic Support',color:'#C62828',bg:'#FFEBEE',icon:'fa-heart-pulse',tag:'Chronic',instructor:'Dr. Teresa Villanueva',duration:'4 hours',schedule:'April 15, 2026, 10:00 AM – 2:00 PM',
  desc:'Balancing academic learning with health support — practical strategies for teachers of students with chronic conditions.',
  videos:[{title:'Video 1 – Chronic Illness in the Classroom',desc:'Common chronic conditions in children and their effect on school performance.',src:'CI1.mp4'},{title:'Video 2 – Multiple Chronic Conditions',desc:'Managing several illnesses while maintaining school.',src:'CI2.mp4'},{title:'Video 3 – Supporting Student Well-Being',desc:'Self-management education programs for students with chronic conditions.',src:'CL3.mp4'}],
  modules:[{title:'Module 1 – Understanding Chronic Illness',topics:['Common chronic illnesses in children','Impact on school attendance and performance'],resources:[{label:'Chronic Illness Overview PDF',link:'pdfs/chronic-module1.pdf'}]},{title:'Module 2 – Classroom Accommodations',topics:['Flexible scheduling and assignments','Managing medication and health emergencies'],resources:[{label:'Accommodations Guide PDF',link:'pdfs/chronic-module2.pdf'}]},{title:'Module 3 – Emotional and Social Support',topics:['Addressing peer relationships and inclusion','Communication with families and healthcare providers'],resources:[{label:'Support Strategies PDF',link:'pdfs/chronic-module3.pdf'}]}],
  activities:[{title:'Activity 1 – Illness Impact Mapping',topics:['Match chronic illnesses to school-related challenges','Discuss urgent accommodations for each'],resources:[{label:'Activity 1 Worksheet',link:'pdfs/chronic-activity1.pdf'}]},{title:'Activity 2 – Writing a Health Action Plan',topics:['Create a sample Health Action Plan for a student with asthma','Include emergency contacts and medication schedule'],resources:[{label:'Activity 2 Worksheet',link:'pdfs/chronic-activity2.pdf'}]},{title:'Activity 3 – Family Communication Letter',topics:['Draft a letter to parent/guardian of a student with chronic condition','Cover accommodations, attendance flexibility, and coordination'],resources:[{label:'Activity 3 Worksheet',link:'pdfs/chronic-activity3.pdf'}]}],
  quiz:[{q:'Which is an example of a chronic illness in school-age children?',opts:['Broken arm','Asthma','Common cold','Flu'],ans:1},{q:'A Health Action Plan (HAP) includes:',opts:['Student grades only','Emergency contacts, medication, and absence protocols','Homework schedule','Seating arrangements'],ans:1},{q:'Flexible scheduling for chronically ill students means:',opts:['Exempting them from all work','Allowing alternative timelines and formats','Giving lower grades','Separating them from class'],ans:1},{q:'When a student misses school due to illness, the teacher should:',opts:['Mark them as failing','Provide make-up work and support','Remove them from activities','Report them to DepEd'],ans:1},{q:'Self-management education helps students:',opts:['Replace medication','Control symptoms and understand their condition','Avoid school','Choose their own curriculum'],ans:1},{q:'Diabetes management in school may require:',opts:['No special accommodations','Monitoring blood sugar and access to snacks/medication','Excluding the student from PE entirely','Isolating the student'],ans:1},{q:'An accommodation plan for a chronic illness primarily addresses:',opts:['Grading curves','Access and accommodations for the medical condition','Extracurricular eligibility only','Discipline policies'],ans:1},{q:'Fatigue from chronic illness often requires:',opts:['Rest breaks and flexible deadlines','Extra homework','Removal from all activities','Ignoring the symptom'],ans:0},{q:'Teachers should communicate with families of chronically ill students to:',opts:['Avoid all contact','Coordinate consistent care and understand triggers','Only discuss grades','Report to authorities'],ans:1},{q:'An example of a chronic condition requiring an emergency action plan is:',opts:['A sprained ankle','Severe food allergies (anaphylaxis)','A common cold','A minor headache'],ans:1}]
},
intellectual:{id:'intellectual',title:'Intellectual Disability',subtitle:'Differentiated Instruction',color:'#0277BD',bg:'#E1F5FE',icon:'fa-lightbulb',tag:'Intellectual',instructor:'Prof. Mario Santos',duration:'5 hours',schedule:'April 20, 2026, 9:00 AM – 2:00 PM',
  desc:'Effective teaching strategies for students with intellectual disabilities — differentiated instruction, life skills, and step-by-step support.',
  videos:[{title:'Video 1 – Understanding Intellectual Disability',desc:'Definitions, characteristics, and a strengths-based approach.',src:'ID1.mp4'},{title:'Video 2 – Reading Instruction for Students with ID',desc:'Elements of direct, systematic reading instruction.',src:'ID2.mp4'},{title:'Video 3 – Treating People with ID with Respect',desc:'Basic rules for communicating with and about people with intellectual disabilities.',src:'ID3.mp4'}],
  modules:[{title:'Module 1 – Understanding Intellectual Disability',topics:['Definition and characteristics','Levels of support needed','Strengths-based approach to teaching'],resources:[{label:'Intellectual Disability Guide PDF',link:'pdfs/intellectual-module1.pdf'}]},{title:'Module 2 – Differentiated Instruction',topics:['Modifying curriculum and materials','Task analysis and step-by-step instruction'],resources:[{label:'Differentiation Strategies PDF',link:'pdfs/intellectual-module2.pdf'}]},{title:'Module 3 – Life Skills and Transition Planning',topics:['Teaching functional life skills','Social skills development'],resources:[{label:'Life Skills Curriculum PDF',link:'pdfs/intellectual-module3.pdf'}]}],
  activities:[{title:'Activity 1 – Strengths Spotting',topics:['Review student profiles with intellectual disabilities','List three strengths per profile and suggest classroom roles'],resources:[{label:'Activity 1 Worksheet',link:'pdfs/intellectual-activity1.pdf'}]},{title:'Activity 2 – Task Analysis Practice',topics:['Choose a classroom task and break it into 8–10 sequential steps','Suitable for a student with intellectual disability'],resources:[{label:'Activity 2 Worksheet',link:'pdfs/intellectual-activity2.pdf'}]},{title:'Activity 3 – Life Skills Lesson Plan',topics:['Design a 30-minute life skills lesson','Include objectives, materials, activities, and assessment'],resources:[{label:'Activity 3 Worksheet',link:'pdfs/intellectual-activity3.pdf'}]}],
  quiz:[{q:'A strengths-based approach to ID focuses on:',opts:['What the student cannot do','Identifying and building on what the student can do','Medical treatment','Isolation from peers'],ans:1},{q:'Task analysis means:',opts:['Analyzing test results','Breaking tasks into small, sequential steps','Grading student performance','Observing student behavior only'],ans:1},{q:'Life skills education for students with ID includes:',opts:['Advanced mathematics','Practical daily living skills','Foreign language learning','Sports training'],ans:1},{q:'Differentiated instruction adapts:',opts:['Only the pace of teaching','Content, process, and product to meet student needs','Only the classroom layout','Only homework assignments'],ans:1},{q:'Students with intellectual disability benefit most from:',opts:['Abstract concepts with no visuals','Concrete materials and step-by-step instruction','Unsupervised group projects','Large amounts of reading text'],ans:1},{q:'Person-first language for intellectual disability means saying:',opts:['"The retarded student"','"A student with intellectual disability"','"The disabled kid"','"An abnormal student"'],ans:1},{q:'Adaptive behavior skills include:',opts:['Only academic subjects','Daily living, social, and communication skills','Only physical education','Only art and music'],ans:1},{q:'Errorless learning is a technique that:',opts:['Punishes mistakes','Minimizes errors during initial skill teaching to build confidence','Requires students to guess repeatedly','Is only for gifted students'],ans:1},{q:'Transition planning for students with ID should begin:',opts:['Only after graduation','Early, focusing on future independence and employment goals','Never — it is unnecessary','Only in college'],ans:1},{q:'Generalization of skills for students with ID is best supported by:',opts:['Teaching skills in only one setting','Practicing skills across multiple settings and situations','Avoiding real-life practice','Relying only on worksheets'],ans:1}]
},
learningdisability:{id:'learningdisability',title:'Learning Disability',subtitle:'Dyslexia, Dyscalculia & Dysgraphia',color:'#1565C0',bg:'#E3F2FD',icon:'fa-book-reader',tag:'LD',instructor:'Dr. Patricia Dela Cruz',duration:'5 hours',schedule:'May 5, 2026, 9:00 AM – 2:00 PM',
  desc:'Identify, understand, and support students with learning disabilities through evidence-based, multi-sensory teaching strategies and classroom accommodations.',
  videos:[{title:'Video 1 – What is a Learning Disability?',desc:'Defining LD, dispelling myths, and understanding the neurological basis of dyslexia, dyscalculia, and dysgraphia.',src:'LD1.mp4'},{title:'Video 2 – Multi-Sensory Teaching Strategies',desc:'Practical classroom techniques that engage visual, auditory, and kinesthetic channels for LD learners.',src:'LD2.mp4'},{title:'Video 3 – Learning Disabilities: Teaching Strategies ',desc:'Strategies for reading, writing, math, and classroom participation.',src:'LD3.mp4'}],
  modules:[{title:'Module 1 – Understanding Learning Disabilities',topics:['Defining LD: dyslexia, dyscalculia, dysgraphia','Neurological basis of learning differences','Myths and facts about LD'],resources:[{label:'LD Overview PDF',link:'pdfs/learningdisability-module1.pdf'}]},{title:'Module 2 – Identification and Early Intervention',topics:['Signs and indicators of LD in the classroom','Referral process and DepEd assessment tools','The role of the classroom teacher in early identification'],resources:[{label:'Identification Guide PDF',link:'pdfs/learningdisability-module2.pdf'}]},{title:'Module 3 – Teaching Strategies for LD',topics:['Multi-sensory instruction','Scaffolding and chunking tasks','Using technology as an assistive tool'],resources:[{label:'Teaching Strategies PDF',link:'pdfs/learningdisability-module3.pdf'}]}],
  activities:[{title:'Activity 1 – Decode the Text Experience',topics:['Read a short text with missing, mixed, or unclear letters','Discuss the difficulties experienced and possible classroom support'],resources:[{label:'Activity 1 Worksheet',link:'pdfs/learningdisability-activity1.pdf'}]},{title:'Activity 2 – Broken Telephone Drawing Challenge',topics:['Listen to a description and draw what is being described, Compare the drawings and discuss communication difficulties'],resources:[{label:'Activity 2 Worksheet',link:'pdfs/learningdisability-activity2.pdf'}]},{title:'Activity 3 – Multiple Paths to the Summit',topics:['Write a Complete a learning task using different methods or strategies'],resources:[{label:'Activity 3 Worksheet',link:'pdfs/learningdisability-activity3.pdf'}]}],
  quiz:[{q:'Dyslexia is primarily a difficulty with:',opts:['Mathematics','Reading and decoding words','Writing neatly','Social interaction'],ans:1},{q:'Multi-sensory instruction engages:',opts:['Only visual learning','Only auditory learning','Visual, auditory, and kinesthetic channels','Only reading and writing'],ans:2},{q:'A student with dyscalculia has difficulty with:',opts:['Reading','Math concepts and numbers','Handwriting','Social skills'],ans:1},{q:'Learning disabilities are caused by:',opts:['Low intelligence','Laziness','Neurological differences in how the brain processes information','Poor parenting'],ans:2},{q:'Which is an evidence-based strategy for students with dyslexia?',opts:['More reading homework','Phonics-based, structured literacy instruction','Removing reading tasks entirely','Asking the student to try harder'],ans:1},{q:'Dysgraphia primarily affects:',opts:['Reading comprehension','Handwriting and written expression','Math calculation','Social skills'],ans:1},{q:'Assistive technology for students with LD may include:',opts:['Text-to-speech software','Only paper worksheets','Removing all technology','Isolating the student'],ans:0},{q:'A gap between ability and achievement is often used to help identify:',opts:['Giftedness only','A specific learning disability','Behavioral issues','Physical disabilities'],ans:1},{q:'Graphic organizers help students with LD mainly by:',opts:['Adding more text to read','Visually structuring information to aid understanding','Replacing instruction entirely','Testing memorization only'],ans:1},{q:'Which is NOT typically a sign of a learning disability?',opts:['Difficulty with reading fluency','Trouble organizing written work','Excellent performance across all subjects','Struggles with math facts'],ans:2}]
},
speechlanguage:{id:'speechlanguage',title:'Speech and Language Disability',subtitle:'Communication Support Strategies',color:'#00838F',bg:'#E0F7FA',icon:'fa-comment-dots',tag:'SLD',instructor:'Prof. Ana Bautista, SLP',duration:'4 hours',schedule:'May 8, 2026, 9:00 AM – 1:00 PM',
  desc:'Support students with speech and language disabilities through communication-friendly classrooms, alternative expression methods, and collaboration with speech-language pathologists.',
  videos:[{title:'Video 1 – What causes Speech and Language Disorders? ',desc:'detailed breakdown by a licensed speech-language pathologist explaining primary causes, biological factors, environmental influences, and developmental differences. ',src:'SL1.mp4'},{title:'Video 2 – Creating a Communication-Friendly Classroom',desc:'Classroom strategies that reduce communication anxiety and encourage all students to participate.',src:'SL2.mp4'},{title:'Video 3 – Working with the Speech-Language Pathologist',desc:'How teachers and SLPs collaborate to support students with communication needs.',src:'SL3.mp4'}],
  modules:[{title:'Module 1 – Speech vs. Language (Understanding the Core Difference)',topics:['Understanding the difference between speech and language','Identifying speech and language disorders'],resources:[{label:'SLD Overview PDF',link:'pdfs/speechlanguage-module1.pdf'}]},{title:'Module 2 – Screening, Signs, and Speech-Language Pathology Accommodations',topics:['Recognizing early signs of speech and language difficulties','Understanding screening and referral to a Speech-Language Pathologist','Providing appropriate communication accommodations'],resources:[{label:'Screening, Signs PDF',link:'pdfs/speechlanguage-module2.pdf'}]},{title:'Module 3 – Classroom and Daily Support Strategies Assessment',topics:['Using classroom strategies to support communication','Providing alternative ways for learners to respond'],resources:[{label:'Daily Support Guide PDF',link:'pdfs/speechlanguage-module3.pdf'}]}],
        activities:[{title:'Activity 1 – Mirror Copycat (Oral Motor & Articulation)',topics:['Practice simple mouth movements and speech sounds using a mirror','Identify correct and incorrect sound production'],resources:[{label:'Activity 1 Worksheet',link:'pdfs/speechlanguage-activity1.pdf'}]},{title:'Activity 2 – Picture Card Category Sort (Language & Vocabulary)',topics:['Sort picture cards into correct categories','Name each picture and explain its category'],resources:[{label:'Activity 2 Worksheet',link:'pdfs/speechlanguage-activity2.pdf'}]},{title:'Activity 3 – I Spy with Actions” (Receptive & Expressive Language)',topics:['Follow simple instructions using objects, pictures, or actions'],resources:[{label:'Activity 3 Worksheet',link:'pdfs/speechlanguage-activity3.pdf'}]}],
  quiz:[{q:'Stuttering is classified as a:',opts:['Language disorder','Fluency disorder','Voice disorder','Articulation disorder'],ans:1},{q:'The most important thing a teacher can do when a student stutters is:',opts:['Finish their sentences','Ask them to speak faster','Give them patient, unhurried time to speak','Exclude them from oral activities'],ans:2},{q:'An SLP is a:',opts:['Special Education Psychologist','Speech-Language Pathologist','School Learning Practitioner','Student Learning Plan'],ans:1},{q:'A communication-friendly classroom includes:',opts:['Only oral recitation','Multiple ways to participate and respond','No group work','Only written tests'],ans:1},{q:'Which is NOT a type of speech/language disorder?',opts:['Fluency disorder','Voice disorder','Articulation disorder','Visual processing disorder'],ans:3},{q:'A language disorder differs from a speech disorder mainly in that it affects:',opts:['Only pronunciation','Understanding and using words/grammar','Only voice quality','Only fluency'],ans:1},{q:'Augmentative and Alternative Communication (AAC) may include:',opts:['Picture boards and communication devices','Only spoken language','Only written essays','Ignoring communication needs'],ans:0},{q:'A voice disorder may involve:',opts:['Stuttering','Abnormal pitch, volume, or quality of voice','Difficulty understanding grammar','Trouble reading'],ans:1},{q:'When working with a student who has an articulation disorder, teachers should:',opts:['Correct every mispronunciation publicly','Model correct speech patiently without embarrassment','Ignore the disorder entirely','Speak for the student'],ans:1},{q:'Early speech-language intervention is important because it:',opts:['Has no long-term benefit','Supports literacy and social development','Is only needed for severe cases','Replaces classroom instruction'],ans:1}]
},
multipledisabilities:{id:'multipledisabilities',title:'Multiple Disabilities',subtitle:'Complex Needs & Individualized Support',color:'#5E35B1',bg:'#EDE7F6',icon:'fa-layer-group',tag:'Multiple',instructor:'Dr. Rowena Lim',duration:'6 hours',schedule:'May 12, 2026, 8:30 AM – 2:30 PM',
  desc:'Develop skills in individualized planning, collaborative teamwork, and flexible teaching for students with two or more co-occurring disabilities.',
  videos:[{title:'Video 1 – Understanding Multiple Disabilities',desc:'What it means to have multiple disabilities and how needs compound each other.',src:'MD1.mp4'},{title:'Video 2 – Individualized Education Plans (IEP)',desc:'How to write, implement, and monitor an IEP for a student with complex needs.',src:'MD2.mp4'},{title:'Video 3 – Collaborative Team Approach',desc:'How teachers, therapists, parents, and administrators work together.',src:'MD3.mp4'}],
  modules:[{title:'Module 1 – Assessment and the Multi-Disciplinary Team',topics:['Understanding the learner’s strengths and support needs','Identifying the roles of teachers, parents, and specialists','Using assessment results to develop appropriate support'],resources:[{label:'Multiple Disabilities Guide PDF',link:'pdfs/multipledisabilities-module1.pdf'}]},{title:'Module 2 – Curricular Access and Meaningful Support',topics:['Adapting lessons, activities, and learning materials','Providing communication, mobility, and assistive support','Promoting participation, independence, and meaningful learning'],resources:[{label:'Curricular Guide PDF',link:'pdfs/multipledisabilities-module2.pdf'}]},{title:'Module 3 – The Nature of Multiple Disabilities',topics:['Understanding multiple disabilities and their characteristics','Recognizing how combined disabilities affect learning and daily activities','Understanding individual needs, strengths, and abilities'],resources:[{label:'NMD PDF',link:'pdfs/multipledisabilities-module3.pdf'}]}],
  activities:[{title:'Activity 1 – Object Routine & Sensory Exploration Box',topics:['Explore different objects using touch, sight, and sound','Match objects to familiar daily routines or activities'],resources:[{label:'Activity 1 Worksheet',link:'pdfs/multipledisabilities-activity1.pdf'}]},{title:'Activity 2 – Dual-Choice Communication & Preference',topics:['Choose between two objects, activities, or pictures','Communicate the choice using speech, gestures, signs, or AAC'],resources:[{label:'Activity 2 Worksheet',link:'pdfs/multipledisabilities-activity2.pdf'}]},{title:'Activity 3 – Cause-and-Effect Sound & Motion Exploration',topics:['Use simple objects or switches to create sounds or movement','Identify the action and its result through observation or communication'],resources:[{label:'Activity 3 Worksheet',link:'pdfs/multipledisabilities-activity3.pdf'}]}],
  quiz:[{q:'Multiple disabilities refers to:',opts:['One severe disability','Two or more co-occurring significant disabilities','Any disability affecting more than one body part','Disabilities that change over time'],ans:1},{q:'An IEP is:',opts:['An Inclusive Education Program','An Individualized Education Plan','An International Education Policy','An Integrated Evaluation Process'],ans:1},{q:'The best approach for students with multiple disabilities involves:',opts:['The classroom teacher working alone','A collaborative team including therapists and parents','Placing the student in a separate room','Reducing all academic expectations'],ans:1},{q:'Communication for students with multiple disabilities may include:',opts:['Only spoken language','Only sign language','Gestures, symbols, devices, and facial expressions','Only written language'],ans:2},{q:'IEP goals should be:',opts:['The same for all students with disabilities','SMART: Specific, Measurable, Achievable, Relevant, Time-bound','Decided only by the teacher','Focused only on academics'],ans:1},{q:'A student with multiple disabilities often requires:',opts:['A single specialist working alone','A transdisciplinary team approach','No support services','Placement outside education entirely'],ans:1},{q:'Person-centered planning focuses on:',opts:['The system\'s convenience','The individual\'s strengths, preferences, and goals','Only medical needs','Standardized curriculum only'],ans:1},{q:'Sensory integration therapy may help students by:',opts:['Overstimulating them intentionally','Helping them process and respond to sensory input','Replacing academic instruction','Isolating them from stimuli entirely'],ans:1},{q:'Related services for students with multiple disabilities may include:',opts:['Occupational and physical therapy','Only extra homework','Removal from school','Ignoring medical needs'],ans:0},{q:'The goal of inclusive education for these students is best described as:',opts:['Full segregation','Meaningful participation alongside peers with needed supports','Academic exemption only','No participation in school activities'],ans:1}]
},
cerebralpalsy:{id:'cerebralpalsy',title:'Cerebral Palsy',subtitle:'Motor Support & Classroom Access',color:'#2E7D32',bg:'#E8F5E9',icon:'fa-person-walking',tag:'CP',instructor:'Dr. Jerome Aquino, PT',duration:'5 hours',schedule:'May 15, 2026, 9:00 AM – 2:00 PM',
  desc:'Understand cerebral palsy, learn classroom accessibility strategies, and discover adaptive tools that allow students with CP to participate fully in learning.',
  videos:[{title:'Video 1 – Understanding Cerebral Palsy',desc:'Types of CP, causes, and how it affects motor control without affecting intelligence.',src:'CP1.mp4'},{title:'Video 2 – Classroom Adaptations for CP',desc:'Practical changes to seating, materials, and routines that support students with CP.',src:'CP2.mp4'},{title:'Video 3 – Assistive Technology for CP Students',desc:'Devices and tools that enable students with CP to write, communicate, and participate.',src:'CP3.mp4'}],
  modules:[{title:'Module 1 – Types & Anatomic Distribution',topics:['Understanding the main types of Cerebral Palsy','Identifying affected body parts and movement patterns','Recognizing how Cerebral Palsy can affect daily activities and learning'],resources:[{label:'Types & Anatomic PDF',link:'pdfs/cerebralpalsy-module1.pdf'}]},{title:'Module 2 – Classroom, Physical, and Environmental Accommodations',topics:['Adapting classroom activities and learning materials','Providing physical support, mobility aids, and proper positioning','Creating a safe, accessible, and comfortable learning environment'],resources:[{label:'Classroom Guide PDF',link:'pdfs/cerebralpalsy-module2.pdf'}]},{title:'Module 3 – The GMFCS & Functional Assessment',topics:['Understanding the five levels of the GMFCS','Assessing movement, mobility, and functional abilities','Using assessment results to plan appropriate classroom support'],resources:[{label:'GMFCS PDF',link:'pdfs/cerebralpalsy-module3.pdf'}]}],
  activities:[{title:'Activity 1 – Adaptive Target Roll (Boccia Style)',topics:['Roll or push a ball toward a target using an adapted position or tool','Practice controlled movement while aiming for the target'],resources:[{label:'Activity 1 Worksheet',link:'pdfs/cerebralpalsy-activity1.pdf'}]},{title:'Activity 2 – Stabilized Tray Art & Texture Press',topics:['Create artwork using a stabilized tray and adapted materials','Explore different textures through pressing, touching, or stamping'],resources:[{label:'Activity 2 Worksheet',link:'pdfs/cerebralpalsy-activity2.pdf'}]},{title:'Activity 3 – Cause-and-Effect Switch Music & Movement',topics:['Press an adapted switch to activate music or movement','Practice purposeful hand or body movement to control the activity'],resources:[{label:'Activity 3 Worksheet',link:'pdfs/cerebralpalsy-activity3.pdf'}]}],
  quiz:[{q:'Cerebral palsy primarily affects:',opts:['Intelligence','Motor control and movement','Hearing','Vision'],ans:1},{q:'Which type of CP is characterized by stiff muscles?',opts:['Ataxic CP','Dyskinetic CP','Spastic CP','Hypotonic CP'],ans:2},{q:'Cerebral palsy is:',opts:['Progressive — gets worse over time','Contagious','Non-progressive — brain damage does not worsen','Curable with surgery'],ans:2},{q:'A student with CP may need:',opts:['Lower academic expectations','Adapted writing tools and accessible seating','Exclusion from group activities','More homework to practice motor skills'],ans:1},{q:'CP and intellectual disability are:',opts:['Always found together','Never found together','Separate conditions — CP does not always involve ID','The same condition'],ans:2},{q:'Ataxic cerebral palsy primarily affects:',opts:['Balance and coordination','Muscle stiffness only','Hearing','Vision only'],ans:0},{q:'Positioning equipment for CP students may include:',opts:['Standers and adaptive seating','Hearing aids','Braille books','Sign language charts'],ans:0},{q:'Communication for nonverbal students with CP may involve:',opts:['AAC devices or communication boards','No communication support needed','Only written tests','Isolating them from peers'],ans:0},{q:'CP severity can range from:',opts:['Mild to severe, affecting one or all limbs differently','Always mild','Always severe','The same in every case'],ans:0},{q:'Physical therapy for students with CP mainly focuses on:',opts:['Improving movement, strength, and function','Academic tutoring','Speech development only','Social skills only'],ans:0}]
},
downsyndrome:{id:'downsyndrome',title:'Down Syndrome',subtitle:'Inclusive Strategies & Strengths-Based Teaching',color:'#E65100',bg:'#FFF3E0',icon:'fa-heart',tag:'DS',instructor:'Ms. Grace Abad, SPED',duration:'5 hours',schedule:'May 19, 2026, 9:00 AM – 2:00 PM',
  desc:'Build an inclusive classroom that celebrates the strengths of students with Down syndrome while providing the structure, repetition, and visual support they need to thrive.',
  videos:[{title:'Video 1 – Understanding Down Syndrome',desc:'Causes, characteristics, and the wide range of ability in students with Down syndrome.',src:'DS1.mp4'},{title:'Video 2 – Teaching Strategies for DS',desc:'Visual supports, repetition, peer learning, and routines that work best for students with DS.',src:'DS2.mp4'},{title:'Video 3 – Inclusion in the Filipino Classroom',desc:'Real stories and practical examples of Down syndrome inclusion in Philippine schools.',src:'DS3.mp4'}],
  modules:[{title:'Module 1 –  The Down Syndrome Learning Profile',topics:['Understanding common learning strengths and challenges','Recognizing communication, memory, and attention needs','Supporting different learning styles and abilities'],resources:[{label:'Down Syndrome Guide PDF',link:'pdfs/downsyndrome-module1.pdf'}]},{title:'Module 2 – Genetic Basis & Physical Characteristics',topics:['Understanding the genetic cause of Down Syndrome','Recognizing common physical and developmental characteristics','Understanding how physical characteristics may affect learning and participation'],resources:[{label:'Genetic Basis PDF',link:'pdfs/downsyndrome-module2.pdf'}]},{title:'Module 3 – Educational Interventions & Inclusive Support',topics:['Using visual, hands-on, and structured learning strategies','Supporting communication, social skills, and independence'],resources:[{label:'Educational Interventions Guide PDF',link:'pdfs/downsyndrome-module3.pdf'}]}],
  activities:[{title:'Activity 1 – Tactile & Visual Sorting (Fine Motor & Cognitive Skills)',topics:['Sort objects by color, shape, size, or texture','Practice grasping, placing, and matching objects'],resources:[{label:'Activity 1 Worksheet',link:'pdfs/downsyndrome-activity1.pdf'}]},{title:'Activity 2 – Lots of Socks” Design & Awareness Craft',topics:['Create a colorful sock design using paper or craft materials','Discuss acceptance, differences, and inclusion'],resources:[{label:'Activity 2 Worksheet',link:'pdfs/downsyndrome-activity2.pdf'}]},{title:'Activity 3 – Interactive Picture-Word AAC Social Story',topics:['Match pictures with words or communication symbols'],resources:[{label:'Activity 3 Worksheet',link:'pdfs/downsyndrome-activity3.pdf'}]}],
  quiz:[{q:'Down syndrome is caused by:',opts:['A virus during pregnancy','An extra copy of chromosome 21','A brain injury at birth','Poor nutrition'],ans:1},{q:'World Down Syndrome Day is on:',opts:['January 4','March 21','October 15','December 3'],ans:1},{q:'Students with Down syndrome often have strengths in:',opts:['Abstract math','Reading long texts','Social connections and visual learning','Independent research'],ans:2},{q:'The best classroom strategy for a student with DS is:',opts:['Reducing all academic work','Visual supports, routine, and repetition','Separating them from peers','Only oral instruction'],ans:1},{q:'Down syndrome is a chromosomal condition, meaning it is:',opts:['Caused by the environment','Contagious','Present from birth due to genetics','Developed during school age'],ans:2},{q:'Students with Down syndrome often benefit from:',opts:['Reduced social interaction','Structured routines and visual supports','Isolation from peers','Removing all academics'],ans:1},{q:'Common health considerations linked to Down syndrome may include:',opts:['Heart conditions and hearing issues','No health concerns typically','Only vision problems','Only mobility issues'],ans:0},{q:'Inclusive education for students with Down syndrome supports:',opts:['Segregated schooling only','Academic and social development alongside peers','No academic goals','Exclusion from extracurriculars'],ans:1},{q:'Speech development in children with Down syndrome may benefit from:',opts:['Early speech therapy','Avoiding speech practice','No intervention needed','Isolation from language exposure'],ans:0},{q:'Using the outdated term "mongoloid" for Down syndrome is:',opts:['An acceptable clinical term','An outdated and offensive term that should not be used','A modern medical term','Used interchangeably with "person with Down syndrome"'],ans:1}]
},
adhd:{id:'adhd',title:'ADHD',subtitle:'Attention, Behavior & Classroom Structure',color:'#F57F17',bg:'#FFFDE7',icon:'fa-bolt',tag:'ADHD',instructor:'Dr. Lito Fernandez',duration:'5 hours',schedule:'May 22, 2026, 9:00 AM – 2:00 PM',
  desc:'Understand ADHD, implement evidence-based classroom structures, and use positive behavior support strategies to help students with ADHD focus, engage, and succeed.',
  videos:[{title:'Video 1 – Understanding ADHD',desc:'The neuroscience behind ADHD, types, and why traditional classroom rules can be a poor fit.',src:'ADHD1.mp4'},{title:'Video 2 – Classroom Structure and Routines for ADHD',desc:'How predictable routines, visual schedules, and seating arrangements reduce ADHD challenges.',src:'ADHD2.mp4'},{title:'Video 3 – Positive Behavior Support',desc:'Effective reinforcement strategies that motivate students with ADHD.',src:'ADHD3.mp4'}],
  modules:[{title:'Module 1 – The Three Presentations of ADHD',topics:['Understanding inattentive, hyperactive-impulsive, and combined presentations','Recognizing common classroom behaviors and signs','Understanding how ADHD can affect learning and social interaction'],resources:[{label:'ADHD Overview PDF',link:'pdfs/adhd-module1.pdf'}]},{title:'Module 2 – Classroom, Workplace, and Daily Support Strategies',topics:['Using clear instructions, routines, and visual reminders','Supporting organization, time management, and task completion','Creating a structured environment with positive reinforcement'],resources:[{label:'Workplace, and Daily Support Strategies PDF',link:'pdfs/adhd-module2.pdf'}]},{title:'Module 3 – The Biology of ADHD & Executive Dysfunction',topics:['Understanding the brain and biological factors related to ADHD','Understanding executive functions such as attention, planning, and self-control','Recognizing how executive dysfunction affects daily activities and learning'],resources:[{label:'Biology of ADHD  Guide PDF',link:'pdfs/adhd-module3.pdf'}]}],
  activities:[{title:'Activity 1 – The “Heavy Work” Obstacle Relay',topics:['Complete a simple movement course with safe physical activities','Practice following instructions, attention, and self-regulation'],resources:[{label:'Activity 1 Worksheet',link:'pdfs/adhd-activity1.pdf'}]},{title:'Activity 2 – Color-Coded Category Dash',topics:['Sort objects or cards into color-coded categories','Complete the task while following simple rules and instructions'],resources:[{label:'Activity 2 Worksheet',link:'pdfs/adhd-activity2.pdf'}]},{title:'Activity 3 – The 5-Minute “Beat the Clock” Sorting Sprint',topics:['Sort cards or objects into categories within five minutes','Reflect on focus, organization, and strategies used to complete the task'],resources:[{label:'Activity 3 Worksheet',link:'pdfs/adhd-activity3.pdf'}]}],
  quiz:[{q:'ADHD stands for:',opts:['Attention Deficit and Hyperactive Disorder','Attention-Deficit/Hyperactivity Disorder','Attention Disability and Hyperactive Development','Active Deficit Hyperactivity Disorder'],ans:1},{q:'ADHD is primarily caused by:',opts:['Poor parenting','Too much screen time','Neurological differences in brain development','Laziness'],ans:2},{q:'Which is an effective classroom strategy for ADHD?',opts:['Longer, unbroken work periods','Punishment for movement','Short tasks with frequent breaks','Removing all visual materials'],ans:2},{q:'Positive behavior support uses:',opts:['Punishment to reduce behavior','Reinforcement to encourage desired behavior','Isolation to calm the student','Medication as the only tool'],ans:1},{q:'Students with ADHD often have strengths in:',opts:['Sitting quietly for long periods','Abstract memorization','Creativity, energy, and divergent thinking','Repetitive, predictable tasks'],ans:2},{q:'The three main presentations of ADHD are:',opts:['Inattentive, hyperactive-impulsive, and combined','Mild, moderate, severe','Type A, B, and C','Visual, auditory, kinesthetic'],ans:0},{q:'Breaking tasks into smaller chunks helps students with ADHD mainly by:',opts:['Making tasks feel more manageable and reducing overwhelm','Increasing frustration','Slowing down learning unnecessarily','Removing structure entirely'],ans:0},{q:'Movement breaks for ADHD students:',opts:['Should never be allowed','Can help improve focus and self-regulation','Are only for younger children','Are a form of punishment'],ans:1},{q:'A common misconception about ADHD is that it is caused by:',opts:['Neurological brain development differences','Bad parenting or lack of discipline','Genetic factors','Environmental influences alone'],ans:1},{q:'Executive functioning challenges in ADHD may include difficulty with:',opts:['Organization, time management, and planning','Physical strength','Vision','Hearing'],ans:0}]
},
neurological:{id:'neurological',title:'Neurological Disabilities',subtitle:'Brain-Based Conditions in the Classroom',color:'#6A1B9A',bg:'#F3E5F5',icon:'fa-brain',tag:'Neuro',instructor:'Dr. Sofia Manalo',duration:'5 hours',schedule:'May 26, 2026, 9:00 AM – 2:00 PM',
  desc:'Build confidence in supporting students with neurological conditions — from classroom emergency preparedness to flexible academic accommodations.',
  videos:[{title:'Video 1 – Seizures in Children – Pediatric Neurology ',desc:'Details seizure types in school-age children, including absence seizures, helping educators recognize hidden disruptions to student attention and learning.',src:'ND1.mp4'},{title:'Video 2 – First Aid for Seizures ',desc:'A neurologist explains how to safely respond to a seizure, including when emergency help is needed',src:'ND2.mp4'},{title:'Video 3 – Academic Accommodations for Neurological Conditions',desc:'Flexible strategies for students whose neurological conditions affect memory, processing, and fatigue.',src:'ND3.mp4'}],
  modules:[{title:'Module 1 – Foundations of the Nervous System Understanding the brain, spinal cord, and nervous system',topics:['Learning how the nervous system controls ','movement, communication, and behavior'],resources:[{label:'Neurological Disabilities Guide PDF',link:'pdfs/neurological-module1.pdf'}]},{title:'Module 2 – Key Categories of Neurological Disabilities',topics:['Identifying common types of neurological disabilities','Understanding their common signs and characteristics','Recognizing their possible effects on learning and daily activities'],resources:[{label:'Key Categories PDF',link:'pdfs/neurological-module2.pdf'}]},{title:'Module 3 –  Functional Impact, Management, & Support Strategies',topics:['Understanding how neurological disabilities affect daily functioning','Using appropriate classroom and communication support strategies','Promoting independence, participation, and accessibility'],resources:[{label:'Functional Impact,  PDF',link:'pdfs/neurological-module3.pdf'}]}],
  activities:[{title:'Activity 1 – Label the Parts of the Neuron',topics:['Identify and label the main parts of a neuron','Match each part with its basic function'],resources:[{label:'Activity 1 Worksheet',link:'pdfs/neurological-activity1.pdf'}]},{title:'Activity 2 – Identifying Neurological Disabilities',topics:['Review different case examples or descriptions','Identify the possible neurological disability and its functional effects'],resources:[{label:'Activity 2 Worksheet',link:'pdfs/neurological-activity2.pdf'}]},{title:'Activity 3 – Matching Type: Functional Impacts, Management & Support Strategies',topics:['Match functional difficulties with appropriate support strategies','Discuss how the strategies can be applied in the classroom'],resources:[{label:'Activity 3 Worksheet',link:'pdfs/neurological-activity3.pdf'}]}],
  quiz:[{q:'During a tonic-clonic seizure, the teacher should:',opts:['Put something in the mouth','Hold the student down','Clear the area and time the seizure','Give water immediately'],ans:2},{q:'Many neurological disabilities are:',opts:['Always visible','Invisible — students may look fine but manage significant symptoms','Always associated with intellectual disability','Contagious'],ans:1},{q:'Medication for neurological conditions may cause:',opts:['Increased energy and focus','Drowsiness and slowed processing','No academic effects','Improved memory'],ans:1},{q:'Stigma around neurological conditions in the Philippines includes:',opts:['Full community support','Labeling students as lazy','Beliefs that seizures are spiritual possessions','Immediate medical referral'],ans:2},{q:'An emergency plan for a student with epilepsy should include:',opts:['Only the principal\'s contact','Seizure type, triggers, first aid steps, and parent contact','The student\'s full medical history','Nothing — handle it as it comes'],ans:1},{q:'Which of the following is a neurological condition affecting learning?',opts:['Epilepsy','A broken leg','A common cold','Sunburn'],ans:0},{q:'Absence seizures may be mistaken for:',opts:['Daydreaming or inattentiveness','Anger','Excitement','Sleep'],ans:0},{q:'Teachers supporting students with neurological conditions should:',opts:['Understand triggers and warning signs','Ignore medical documentation','Avoid all communication with parents','Assume all symptoms are behavioral'],ans:0},{q:'Cognitive fatigue from neurological conditions can affect:',opts:['Only physical stamina','Attention, memory, and processing speed','Only vision','Only hearing'],ans:1},{q:'A seizure action plan should be shared with:',opts:['No one, to maintain privacy','Relevant school staff who support the student','Only the student\'s classmates','The entire school community'],ans:1}]
},
developmental:{id:'developmental',title:'Developmental Disabilities',subtitle:'Early Support & Inclusive Classroom Practice',color:'#388E3C',bg:'#E8F5E9',icon:'fa-seedling',tag:'DevDis',instructor:'Dr. Pia Navarro',duration:'5 hours',schedule:'May 29, 2026, 9:00 AM – 2:00 PM',
  desc:'Understand the spectrum of developmental disabilities, apply differentiated instruction strategies, and build meaningful partnerships with families.',
  videos:[{title:'Video 1 – What are Developmental Disabilities?',desc:'Overview of conditions, their origins, and why early identification in school is critical.',src:'DD1.mp4'},{title:'Video 2 – Differentiated Instruction for Developmental Delays',desc:'Practical ways to adapt lessons, materials, and expectations.',src:'DD2.mp4'},{title:'Video 3 – Family Partnership in Developmental Support',desc:'How teachers and families collaborate for consistent learning.',src:'DD3.mp4'}],
  modules:[{title:'Module 1 –  Introduction to Developmental Disabilities & Human Development',topics:['Understanding developmental disabilities and their characteristics','Learning about physical, cognitive, communication, and social development','Recognizing how developmental differences may affect learning'],resources:[{label:'Developmental Disabilities PDF',link:'pdfs/developmental-module1.pdf'}]},{title:'Module 2 – Major Categories & Clinical Profiles ',topics:['Identifying major types of developmental disabilities','Understanding common characteristics and support needs','Recognizing individual strengths, abilities, and challenges'],resources:[{label:'Major Categories PDF',link:'pdfs/developmental-module2.pdf'}]},{title:'Module 3 – Assessment, Life-Span Support, & Inclusion',topics:['Understanding basic assessment and identification processes','Providing support across childhood, adolescence, and adulthood'],resources:[{label:'Life-Span Support PDF',link:'pdfs/developmental-module3.pdf'}]}],
  activities:[{title:'Activity 1 – Developmental Milestones and Developmental Disabilities',topics:['Arrange developmental milestones in the correct order','Identify possible signs of developmental delay'],resources:[{label:'Activity 1 Worksheet',link:'pdfs/developmental-activity1.pdf'}]},{title:'Activity 2 – Identification: Major Categories & Clinical Profiles',topics:['Match case descriptions with major developmental disability categories','Identify common characteristics and support needs'],resources:[{label:'Activity 2 Worksheet',link:'pdfs/developmental-activity2.pdf'}]},{title:'Activity 3 – Assessment, Life-Span Support & Inclusion',topics:['Review a learner profile and identify areas needing support','Suggest strategies that promote inclusion and independence'],resources:[{label:'Activity 3 Worksheet',link:'pdfs/developmental-activity3.pdf'}]}],
  quiz:[{q:'Developmental disabilities begin:',opts:['After age 22','During the developmental period before age 22','Only during school age','Only due to accidents'],ans:1},{q:'Early intervention for developmental disabilities is important because:',opts:['It cures the condition','It significantly improves long-term learning and independence outcomes','It is required by law only','It replaces the need for classroom support'],ans:1},{q:'Differentiated instruction adapts:',opts:['Only the pace','Content, process, and product to meet individual needs','Only the classroom arrangement','Only homework'],ans:1},{q:'Which is a common developmental disability?',opts:['Hypertension','Broken bone','Autism spectrum disorder','Common cold'],ans:2},{q:'Family partnership means:',opts:['Parents attend all school meetings','Teachers and families use consistent strategies across settings','Only the teacher provides support','Families are informed only during crises'],ans:1},{q:'Developmental milestones refer to:',opts:['Random skills with no timeline','Skills most children develop within a general age range','Only academic skills','Only physical growth'],ans:1},{q:'A developmental delay means a child:',opts:['Will never catch up','Develops skills slower than typical peers, with potential to improve','Has no potential for growth','Only affects intelligence'],ans:1},{q:'Early childhood intervention programs focus on:',opts:['Delaying support until school age','Providing support during critical early developmental years','Only medical treatment','Excluding families from planning'],ans:1},{q:'Which is an example of a developmental disability?',opts:['Intellectual disability','A broken arm','A seasonal allergy','A common cold'],ans:0},{q:'Collaboration between teachers and therapists for developmental disabilities mainly helps:',opts:['Create consistent, coordinated support','Confuse the student','Duplicate unnecessary work','Replace parental involvement entirely'],ans:0}]
},
tbi:{id:'tbi',title:'Traumatic Brain Injury (TBI)',subtitle:'School Re-Entry & Cognitive Recovery Support',color:'#BF360C',bg:'#FBE9E7',icon:'fa-head-side-virus',tag:'TBI',instructor:'Dr. Manuel Cruz',duration:'4 hours',schedule:'June 2, 2026, 9:00 AM – 1:00 PM',
  desc:'Prepare to support students returning to school after a traumatic brain injury — understanding cognitive recovery, flexible re-entry planning, and emotional support.',
  videos:[{title:'Video 1 – Understanding TBI in Children',desc:'Types of TBI, causes, and why school re-entry is a critical phase of recovery.',src:'TBI1.mp4'},{title:'Video 2 – Classroom Strategies After TBI',desc:'Accommodations for memory loss, fatigue, light sensitivity, and emotional changes.',src:'TBI2.mp4'},{title:'Video 3 – Returning to School After Brain Injury: Strategies for Educators ',desc:'Outlines key accommodations, cognitive fatigue management, and gradual re-entry schedules tailored for students recovering from TBI. ',src:'TBI3.mp4'}],
  modules:[{title:'Module 1 –  Pathophysiology & Classification of Traumatic Brain Injury (TBI)',topics:['Understanding common causes and types of TBI','Learning how brain injuries can affect different functions'],resources:[{label:'TBI Overview PDF',link:'pdfs/tbi-module1.pdf'}]},{title:'Module 2 – Acute Clinical Management & Neuroimaging',topics:['Understanding initial assessment and emergency management','Learning the purpose of CT scans and other brain imaging','Recognizing important signs that require immediate medical attention'],resources:[{label:'Acute Clinical PDF',link:'pdfs/tbi-module2.pdf'}]},{title:'Module 3 –  Functional Sequelae, Neurorehabilitation, & Long-Term Outcomes',topics:['Understanding possible long-term physical, cognitive, and emotional effects','Learning about rehabilitation and recovery support'],resources:[{label:'Functional Sequelae Guide PDF',link:'pdfs/tbi-module3.pdf'}]}],
  activities:[{title:'Activity 1 – Pathophysiology & Classification of Traumatic Brain Injury (TBI)',topics:['Review different TBI case scenarios','Identify the type, severity, and possible effects of the injury'],resources:[{label:'Activity 1 Worksheet',link:'pdfs/tbi-activity1.pdf'}]},{title:'Activity 2 – Acute Clinical Management & Neuroimaging',topics:['Match common TBI symptoms with appropriate medical responses','Identify the purpose of CT scans and other neuroimaging tools'],resources:[{label:'Activity 2 Worksheet',link:'pdfs/tbi-activity2.pdf'}]},{title:'Activity 3 – Functional Sequelae, Neurorehabilitation & Long-Term Outcomes',topics:['Identify possible long-term effects of TBI from case examples','Suggest rehabilitation and classroom support strategies'],resources:[{label:'Activity 3 Worksheet',link:'pdfs/tbi-activity3.pdf'}]}],
  quiz:[{q:'TBI stands for:',opts:['Total Brain Impairment','Traumatic Brain Injury','Temporary Brain Illness','Thalamic Brain Interruption'],ans:1},{q:'After TBI, a student may experience:',opts:['Improved memory','Fatigue, mood changes, and processing difficulties','No changes to academic performance','Only physical symptoms'],ans:1},{q:'A gradual re-entry plan for a TBI student typically includes:',opts:['Full school days immediately','A reduced schedule with rest breaks that increases over time','No academic work for one year','Only physical education'],ans:1},{q:'Cognitive fatigue in TBI students means:',opts:['They are lazy','Their brain tires more quickly from mental effort','They need more homework','They have a new intellectual disability'],ans:1},{q:'TBI recovery is:',opts:['Always complete within one month','Linear — students improve every day','Non-linear — progress varies from day to day','The same as recovery from concussion in adults'],ans:2},{q:'A common cause of TBI in children is:',opts:['Falls and sports injuries','Chronic illness','Genetics','Poor nutrition'],ans:0},{q:'Memory challenges after TBI may require:',opts:['Written reminders and consistent routines','No accommodations','More unstructured tasks','Longer, unbroken lectures'],ans:0},{q:'Emotional changes after TBI can include:',opts:['Increased irritability or mood swings','No emotional changes at all','Only positive mood changes','Complete emotional stability'],ans:0},{q:'A TBI differs from many other disabilities because it:',opts:['Is always present from birth','Is acquired, often suddenly, after a period of typical development','Never affects learning','Cannot be accommodated'],ans:1},{q:'School re-entry teams for TBI students typically include:',opts:['Teachers, medical staff, and family working together','Only the school principal','No collaboration needed','Only the student\'s classmates'],ans:0}]
},
spinalcord:{id:'spinalcord',title:'Spinal Cord Injury',subtitle:'Access, Dignity & Full Inclusion',color:'#1565C0',bg:'#E3F2FD',icon:'fa-person-cane',tag:'SCI',instructor:'Dr. Ryan Torres, PT',duration:'4 hours',schedule:'June 5, 2026, 9:00 AM – 1:00 PM',
  desc:'Ensure full academic inclusion for students with spinal cord injuries by removing physical barriers, preserving student dignity, and maintaining high academic expectations.',
  videos:[{title:'Video 1 – Understanding Spinal Cord Injury',desc:'What SCI is, how it happens, and what it means for a student\'s daily school life.',src:'SC1.mp4'},{title:'Video 2 – Physical Access and Classroom Modifications',desc:'Practical modifications that make the classroom fully accessible.',src:'SC2.mp4'},{title:'Video 3 –  Wheelchair Skills and Mobility After SCI ',desc:'Useful for teaching teachers about mobility, accessibility, and safe classroom participation. Craig Hospital has an extensive SCI video library covering wheelchair skills and assistive technology. ',src:'SC3.mp4'}],
  modules:[{title:'Module 1 – Functional Anatomy & Pathophysiology of Spinal Cord Injury (SCI)',topics:['Understanding the spinal cord and its main functions','Learning how spinal cord injuries affect movement and sensation'],resources:[{label:'Functional Anatomy Overview PDF',link:'pdfs/spinalcord-module1.pdf'}]},{title:'Module 2 – Acute Medical Emergencies & Secondary Complications',topics:['Recognizing immediate medical concerns after spinal cord injury','Understanding common secondary complications'],resources:[{label:'Acute Medical  Guide PDF',link:'pdfs/spinalcord-module2.pdf'}]},{title:'Module 3 – Neurorehabilitation, Assistive Technology, & Long-Term Outcomes',topics:['Understanding rehabilitation and functional recovery','Using mobility devices and assistive technology','Promoting independence, accessibility, and participation'],resources:[{label:'Neurorehabilitation PDF',link:'pdfs/spinalcord-module3.pdf'}]}],
  activities:[{title:'Activity 1 – Functional Anatomy & Pathophysiology of Spinal Cord Injury (SCI)',topics:['Label the major parts of the spinal cord','Match injury levels with possible movement and sensation changes'],resources:[{label:'Activity 1 Worksheet',link:'pdfs/spinalcord-activity1.pdf'}]},{title:'Activity 2 – Acute Medical Emergencies & Secondary Complications',topics:['Review common SCI emergency scenarios','Identify appropriate safety responses and possible complications'],resources:[{label:'Activity 2 Worksheet',link:'pdfs/spinalcord-activity2.pdf'}]},{title:'Activity 3 – Neurorehabilitation, Assistive Technology & Long-Term Outcomes',topics:['Match assistive devices with different functional needs','Identify strategies that promote independence and participation'],resources:[{label:'Activity 3 Worksheet',link:'pdfs/spinalcord-activity3.pdf'}]}],
  quiz:[{q:'Spinal cord injury primarily affects:',opts:['Intelligence','Physical mobility and sensation below the level of injury','Hearing','Vision'],ans:1},{q:'SCI does not directly affect:',opts:['Walking','Bladder function','Cognitive ability','Sensation'],ans:2},{q:'A student with SCI has the right to:',opts:['A separate classroom','High academic expectations and accessible physical facilities','Reduced curriculum','Only oral assessments'],ans:1},{q:'Personal care needs of a student with SCI should be handled:',opts:['In front of the class','Privately and with full dignity','Only by parents','Only by the school nurse'],ans:1},{q:'Which Philippine law mandates barrier-free school access?',opts:['RA 9262','RA 7277','RA 10627','RA 11313'],ans:1},{q:'Paraplegia refers to paralysis affecting:',opts:['The lower body','All four limbs','Only one arm','The face only'],ans:0},{q:'Quadriplegia refers to paralysis affecting:',opts:['Only the legs','All four limbs','Only the face','Only the hands'],ans:1},{q:'Accessible facilities for SCI students should include:',opts:['Accessible restrooms and pathways','Stairs only','Narrow doorways','High counters only'],ans:0},{q:'Emotional adjustment after a spinal cord injury may involve:',opts:['Grief, adjustment, and eventual adaptation','No emotional impact','Immediate full acceptance','Anger only, with no other emotions'],ans:0},{q:'A student with SCI should be included in PE through:',opts:['Complete exclusion from PE','Adapted physical education activities','Only watching from the sidelines','Extra academic work instead'],ans:1}]
},
musculardystrophy:{id:'musculardystrophy',title:'Muscular Dystrophy',subtitle:'Progressive Disability & Long-Term Support',color:'#00695C',bg:'#E0F2F1',icon:'fa-dumbbell',tag:'MD',instructor:'Dr. Cecilia Ramos',duration:'4 hours',schedule:'June 9, 2026, 9:00 AM – 1:00 PM',
  desc:'Learn to anticipate and adapt to the progressive nature of muscular dystrophy, supporting students\' academic participation and emotional well-being throughout their school years.',
  videos:[{title:'Video 1 – Understanding Muscular Dystrophy',desc:'Types of MD, how the condition progresses, and what it means for a student\'s school experience.',src:'MUD1.mp4'},{title:'Video 2 –  Supporting Students with Duchenne Muscular Dystrophy in the Classroom ',desc:'Good for teachers—covers physical, emotional, cognitive, and social needs at school. ',src:'MUD2.mp4'},{title:'Video 3 – Classroom Accommodations for MD',desc:'Focus on accessible seating, mobility, extra time, assistive technology, and rest breaks. These are common school supports for students with MD. ',src:'MUD3.mp4'}],
  modules:[{title:'Module 1 – – Introduction & Core Foundations of Muscular Dystrophy',topics:['Understanding muscular dystrophy and its main characteristics','Recognizing progressive muscle weakness and fatigue'],resources:[{label:'MD Overview PDF',link:'pdfs/musculardystrophy-module1.pdf'}]},{title:'Module 2 – Pathophysiology & Genetics of Muscular Dystrophy',topics:['Understanding how muscular dystrophy affects the muscles','Learning about genetic causes and inheritance ','Recognizing the importance of early identification and appropriate support'],resources:[{label:'PG PDF',link:'pdfs/musculardystrophy-module2.pdf'}]},{title:'Module 3 – Primary Subtypes & Clinical Profiles of Muscular Dystrophy',topics:['Identifying common types of muscular dystrophy','Understanding differences in symptoms and progression','Providing individualized support based on functional abilities'],resources:[{label:'Primary Subtypes  PDF',link:'pdfs/musculardystrophy-module3.pdf'}]}],
  activities:[{title:'Activity 1 – Introduction & Core Foundations of Muscular Dystrophy',topics:['Identify common signs and characteristics of muscular dystrophy','Discuss how muscle weakness can affect daily activities'],resources:[{label:'Activity 1 Worksheet',link:'pdfs/musculardystrophy-activity1.pdf'}]},{title:'Activity 2 – Pathophysiology & Genetics of Muscular Dystrophy',topics:['Match muscular dystrophy conditions with their basic genetic causes','Identify how genetic changes can affect muscle function'],resources:[{label:'Activity 2 Worksheet',link:'pdfs/musculardystrophy-activity2.pdf'}]},{title:'Activity 3 – Primary Subtypes & Clinical Profiles of Muscular Dystrophy',topics:['Match common muscular dystrophy types with their characteristics','Identify appropriate classroom and daily support strategies'],resources:[{label:'Activity 3 Worksheet',link:'pdfs/musculardystrophy-activity3.pdf'}]}],
  quiz:[{q:'Muscular dystrophy is:',opts:['Caused by a spinal cord injury','A progressive genetic condition causing muscle weakness','An acquired condition from illness','Always associated with intellectual disability'],ans:1},{q:'Duchenne MD primarily affects:',opts:['Girls aged 10–15','Boys, typically diagnosed between ages 3 and 5','Adults over 40','All genders equally'],ans:1},{q:'Because MD is progressive, teachers must:',opts:['Wait until the student asks for help','Anticipate and proactively update accommodations over time','Keep the same plan for the entire school year','Reduce academic expectations immediately'],ans:1},{q:'Students with MD may experience:',opts:['Vision loss only','Reading and processing difficulties in some types','No academic challenges','Hearing loss only'],ans:1},{q:'Emotional support for a student with MD includes:',opts:['Avoiding the topic of their condition','Treating them as "the sick student"','Normalizing their experience while maintaining academic dignity','Reducing all social interactions'],ans:2},{q:'Muscular dystrophy involves progressive weakening of:',opts:['Skeletal muscles','Only the heart','Only the eyes','Only the brain'],ans:0},{q:'As MD progresses, classroom accommodations should:',opts:['Remain exactly the same','Be regularly reassessed and updated','Be removed entirely','Only address academics'],ans:1},{q:'Fatigue management for students with MD may include:',opts:['Rest breaks and energy conservation strategies','Longer school days','No accommodations','Removing all physical activity discussion'],ans:0},{q:'Mobility aids for students with MD may include:',opts:['Wheelchairs or scooters as the condition progresses','Only crutches, always','No mobility aids ever needed','Braille materials'],ans:0},{q:'Genetic counseling is relevant to families with MD because it:',opts:['Has no relevance','Helps families understand inheritance patterns and risks','Is only for adults','Cures the condition'],ans:1}]
},
epilepsy:{id:'epilepsy',title:'Epilepsy',subtitle:'Seizure Safety & Classroom Inclusion',color:'#AD1457',bg:'#FCE4EC',icon:'fa-brain',tag:'Epilepsy',instructor:'Dr. Noel Espiritu',duration:'4 hours',schedule:'June 12, 2026, 9:00 AM – 1:00 PM',
  desc:'Be confident, prepared, and compassionate in managing epilepsy in the classroom — from seizure first aid to reducing stigma and supporting uninterrupted learning.',
  videos:[{title:'Video 1 – Understanding Epilepsy',desc:'Types of seizures, triggers, and the daily reality of living with epilepsy in school.',src:'E1.mp4'},{title:'Video 2 – Seizure First Aid: Stay, Safe, Side ',desc:'Shows what teachers should do when a student has a seizure. The Epilepsy Foundation specifically provides seizure first-aid videos and classroom safety resources. ',src:'E2.mp4'},{title:'Video 3 – What NOT to Do During a Seizure',desc:' dont restrain the student and dont put anything in their mouth.',src:'E3.mp4'}],
  modules:[{title:'Module 1 – Introduction to Epilepsy & Seizure Types',topics:['Understanding epilepsy and what causes seizures','Identifying common seizure types and their signs','Recognizing how seizures may affect learning and daily activities'],resources:[{label:'Epilepsy Overview PDF',link:'pdfs/epilepsy-module1.pdf'}]},{title:'Module 2 – Treatment & Daily Living with Epilepsy',topics:['Understanding common epilepsy treatments and management','Supporting safety, routines, and participation in daily activities','Reducing stigma and promoting understanding in the classroom'],resources:[{label:'TDL Epilepsy PDF',link:'pdfs/epilepsy-module2.pdf'}]},{title:'Module 3 – Seizure First Aid & Emergency Care',topics:['Recognizing what to do when a seizure occurs','Learning basic seizure first-aid steps and safety precautions','Knowing when emergency medical help is needed'],resources:[{label:'Seizure First Aid PDF',link:'pdfs/epilepsy-module3.pdf'}]}],
  activities:[{title:'Activity 1 – Introduction to Epilepsy & Seizure Types',topics:['Review different seizure descriptions','Identify the possible seizure type and common signs'],resources:[{label:'Activity 1 Worksheet',link:'pdfs/epilepsy-activity1.pdf'}]},{title:'Activity 2 – Treatment & Daily Living with Epilepsy',topics:['Match epilepsy management strategies with daily situations','Identify ways to support safe and inclusive participation'],resources:[{label:'Activity 2 Worksheet',link:'pdfs/epilepsy-activity2.pdf'}]},{title:'Activity 3 – Seizure First Aid & Emergency Care',topics:['Arrange the correct steps for basic seizure first aid','Identify situations when emergency medical help is needed'],resources:[{label:'Activity 3 Worksheet',link:'pdfs/epilepsy-activity3.pdf'}]}],
  quiz:[{q:'The correct response during a tonic-clonic seizure is to:',opts:['Put something in the mouth','Restrain the student','Clear the area, turn them on their side, and time the seizure','Give water immediately'],ans:2},{q:'Absence seizures look like:',opts:['Violent shaking','Brief staring spells','The student falling unconscious','The student crying'],ans:1},{q:'You should call emergency services if a seizure lasts more than:',opts:['1 minute','3 minutes','5 minutes','10 minutes'],ans:2},{q:'Epilepsy stigma in Filipino communities sometimes includes:',opts:['Full acceptance','Beliefs that seizures are supernatural possessions','Immediate medical referral','No stigma at all'],ans:1},{q:'Anti-epileptic medications may affect students by causing:',opts:['Increased focus and energy','Drowsiness and slower processing speed','No academic effects','Improved memory'],ans:1},{q:'Epilepsy is defined by:',opts:['A single seizure only','Recurrent, unprovoked seizures','A type of intellectual disability','A contagious condition'],ans:1},{q:'Seizure triggers can include:',opts:['Flashing lights, stress, and lack of sleep','Only loud noises','Only bright colors','Nothing identifiable'],ans:0},{q:'After a seizure, a student may experience:',opts:['Immediate full alertness','Confusion, fatigue, or drowsiness (postictal state)','No after-effects at all','Improved concentration'],ans:1},{q:'Photosensitive epilepsy can be triggered by:',opts:['Flashing or flickering lights','Quiet reading','Warm temperatures','Physical exercise'],ans:0},{q:'Students with epilepsy should be treated:',opts:['As fragile and excluded from activities','With normal expectations and appropriate safety precautions','As unable to learn','With constant supervision that isolates them'],ans:1}]
},
dwarfism:{id:'dwarfism',title:'Dwarfism',subtitle:'Physical Access, Dignity & Inclusion',color:'#283593',bg:'#E8EAF6',icon:'fa-child-reaching',tag:'Dwarfism',instructor:'Ms. Arlene Santos',duration:'3 hours',schedule:'June 16, 2026, 9:00 AM – 12:00 PM',
  desc:'Create a physically accessible and socially inclusive classroom for students with dwarfism — addressing practical accommodations, preventing bullying, and affirming every student\'s dignity.',
  videos:[{title:'Video 1 – Understanding Dwarfism',desc:'Medical overview, types, and what daily school life looks like for a student with dwarfism.',src:'D1.mp4'},{title:'Video 2 – Dwarfism Awareness in Schools',desc:'How teachers can create an inclusive and respectful classroom. ',src:'D2.mp4'},{title:'Video 3 –  Accessibility and Classroom Accommodations',desc:' rapid-fire list of school accommodations for people with achondroplasia, the most common form of dwarfism.',src:'D3.mp4'}],
  modules:[{title:'Module 1 – Fundamentals, Etiology, and Types of Dwarfism',topics:['Understanding dwarfism and its common characteristics','Learning about different types and causes','Understanding how height and physical differences may affect accessibility'],resources:[{label:'Dwarfism Overview PDF',link:'pdfs/dwarfism-module1.pdf'}]},{title:'Module 2 – Clinical Diagnostics, Features, and Management of Dwarfism',topics:['Understanding basic diagnosis and clinical characteristics','Recognizing possible physical and mobility needs','Learning about appropriate medical, physical, and educational support'],resources:[{label:'Clinical Diagnostics PDF',link:'pdfs/dwarfism-module2.pdf'}]},{title:'Module 3 –  Psychosocial, Environmental, and Everyday Adaptation',topics:['Addressing social attitudes, bullying, and discrimination  ','Creating accessible classrooms, facilities, and learning materials'],resources:[{label:'PE and EA PDF',link:'pdfs/dwarfism-module3.pdf'}]}],
  activities:[{title:'Activity 1 – Fundamentals, Etiology & Types of Dwarfism',topics:['Identify common types and causes of dwarfism','Match characteristics with the appropriate type'],resources:[{label:'Activity 1 Worksheet',link:'pdfs/dwarfism-activity1.pdf'}]},{title:'Activity 2 – Clinical Diagnostics, Features & Management of Dwarfism',topics:['Review a simple case profile and identify relevant characteristics','Suggest appropriate physical, classroom, and accessibility support'],resources:[{label:'Activity 2 Worksheet',link:'pdfs/dwarfism-activity2.pdf'}]},{title:'Activity 3 – Psychosocial, Environmental & Everyday Adaptation',topics:['Identify accessibility barriers in everyday environments','Suggest ways to promote inclusion, respect, and independence'],resources:[{label:'Activity 3 Worksheet',link:'pdfs/dwarfism-activity3.pdf'}]}],
  quiz:[{q:'The most common cause of dwarfism is:',opts:['Down syndrome','Achondroplasia','Muscular dystrophy','Spinal cord injury'],ans:1},{q:'Dwarfism primarily affects a person\'s:',opts:['Intelligence','Bone growth and height','Hearing','Memory'],ans:1},{q:'The preferred term used by the short-stature community is:',opts:['"Midget"','"Short person"','"Person with dwarfism" or "little person"','"Vertically challenged"'],ans:2},{q:'A simple but effective classroom accommodation for dwarfism is:',opts:['Reducing all academic work','A step stool and adjusted desk height','Assigning only oral tasks','Seating the student at the back'],ans:1},{q:'Students with dwarfism have:',opts:['Below-average intelligence in most cases','Cognitive differences requiring a separate curriculum','Typical cognitive ability — accommodations address physical access','No need for classroom accommodations'],ans:2},{q:'Achondroplasia is a condition affecting:',opts:['Bone growth, resulting in shorter stature','Vision','Hearing','Cognitive ability'],ans:0},{q:'Classroom furniture for a student with dwarfism should be:',opts:['Standard adult-sized only','Adjustable or adapted to the student\'s height','Removed entirely','Replaced with floor seating only'],ans:1},{q:'People with dwarfism typically have:',opts:['Below-average cognitive ability','Average cognitive ability, same as peers','No ability to participate in regular classrooms','Significant learning disabilities'],ans:1},{q:'Bullying related to appearance, including height, should be:',opts:['Ignored as harmless teasing','Addressed promptly through school anti-bullying policy','Only addressed if physical','The student\'s responsibility to handle alone'],ans:1},{q:'A respectful way to refer to someone with dwarfism is to:',opts:['Use outdated or mocking terms','Use the person\'s preferred term, such as "little person" or by name','Focus only on their height in conversation','Avoid addressing them directly'],ans:1}]
},
antibullying:{id:'antibullying',title:'Anti-Bullying Awareness',subtitle:'Recognize, Prevent & Respond to Bullying',color:'#D81B60',bg:'#FCE4EC',icon:'fa-shield-heart',tag:'Anti-Bullying',instructor:'Ms. Carla Ramirez',duration:'3 hours',schedule:'June 20, 2026, 9:00 AM – 12:00 PM',
  desc:'Build a classroom culture where every student — especially those with disabilities — feels safe from teasing, exclusion, and online harassment, with clear steps to recognize, prevent, and respond to bullying.',
  videos:[{title:'Video 1 – Understanding Bullying',desc:'What counts as bullying, and why students with disabilities face higher risk.',src:'B1.mp4'},{title:'Video 2 – The Four Types of Bullying',desc:'Verbal, physical, social, and cyberbullying — how to recognize each in the classroom.',src:'B2.mp4'},{title:'Video 3 – Responding the Right Way',desc:'Step-by-step classroom response when bullying is witnessed or reported.',src:'B3.mp4'}],
  modules:[{title:'Module 1 – Understanding Bullying',topics:['What is bullying, and how is it repeated and intentional?','Why students with disabilities are at higher risk','The impact of bullying on learning and wellbeing'],resources:[{label:'Understanding Bullying PDF',link:'pdfs/antibullying-module1.pdf'}]},{title:'Module 2 – The Four Types of Bullying',topics:['Verbal, physical, and social bullying','Cyberbullying and online harassment','Recognizing bullying that targets assistive devices or communication style'],resources:[{label:'Types of Bullying PDF',link:'pdfs/antibullying-module2.pdf'}]},{title:'Module 3 – Prevention and Response',topics:['Setting clear classroom rules against bullying','Responding immediately and appropriately when it happens','Building a culture of respect and inclusion'],resources:[{label:'Prevention & Response Guide PDF',link:'pdfs/antibullying-module3.pdf'}]}],
  activities:[{title:'Activity 1 – Spotting the Types',topics:['Read 6 classroom scenarios and identify verbal, physical, social, or cyberbullying','Discuss the appropriate first response for each'],resources:[{label:'Activity 1 Worksheet',link:'pdfs/antibullying-activity1.pdf'}]},{title:'Activity 2 – Classroom Anti-Bullying Rules',topics:['Draft a simple, student-friendly set of anti-bullying rules for your classroom'],resources:[{label:'Activity 2 Worksheet',link:'pdfs/antibullying-activity2.pdf'}]},{title:'Activity 3 – Responding to a Report',topics:['Role-play a conversation with a student who reports being bullied','Practice listening, validating, and following school protocol'],resources:[{label:'Activity 3 Worksheet',link:'pdfs/antibullying-activity3.pdf'}]}],
  quiz:[{q:'Bullying is best defined as:',opts:['A single disagreement between students','Repeated, intentional harmful behavior','Any classroom conflict','Only physical fighting'],ans:1},{q:'Which of the following is an example of social bullying?',opts:['Hitting a classmate','Excluding someone or spreading rumors','Posting a hurtful comment online','Damaging someone\'s belongings'],ans:1},{q:'Cyberbullying happens through:',opts:['Face-to-face arguments','Social media and online platforms','Classroom seating charts','School assemblies'],ans:1},{q:'When a student reports bullying, a teacher should:',opts:['Wait to see if it happens again','Listen and respond immediately and appropriately','Tell the student to ignore it','Only involve the principal, never the student'],ans:1},{q:'Students with disabilities are often at higher risk of bullying because of:',opts:['Their grades','Their disability, communication style, or differences','Their attendance record','Their favorite subjects'],ans:1},{q:'The bystander effect in bullying situations refers to:',opts:['Bystanders always intervening','People being less likely to help when others are present','Teachers ignoring bullying','Bullying only happening alone'],ans:1},{q:'An upstander is someone who:',opts:['Watches bullying happen without acting','Actively intervenes or supports the person being bullied','Bullies others','Ignores the situation entirely'],ans:1},{q:'RA 10627, the Anti-Bullying Act of the Philippines, requires schools to:',opts:['Ignore bullying reports','Adopt policies to prevent and address bullying','Only punish bullies without prevention','Handle bullying only through parents'],ans:1},{q:'Restorative practices in addressing bullying focus on:',opts:['Punishment only','Repairing harm and rebuilding relationships','Ignoring the incident','Removing the victim from school'],ans:1},{q:'Students with disabilities may be at higher bullying risk due to:',opts:['Their academic performance','Perceived differences and communication challenges','Their attendance','Their favorite hobbies'],ans:1}]
}
};
const AWARENESS_DATA={antibullying:{title:'Anti-Bullying Awareness',icon:'fa-shield-heart',color:'#D81B60',bg:'#FCE4EC',subtitle:'Awareness Seminar — Learn how to recognize, prevent, and respond to bullying',content:`<h3>What is Anti-Bullying Awareness?</h3><p>Anti-bullying awareness means learning how to recognize, prevent, and stop bullying, especially bullying directed at students with disabilities.</p><h3>Bullying in the Classroom</h3><p>Students may experience:</p><ul class='aw-list'><li>Being teased or insulted because of their disability</li><li>Being excluded from classroom activities</li><li>Being physically hurt or threatened</li><li>Being mocked because of the way they communicate or move</li><li>Having their assistive devices or belongings misused</li><li>Experiencing bullying through social media or online messages</li></ul><h3>Types of Bullying</h3><ul class='aw-list'><li><strong>Verbal Bullying</strong> – insults, teasing, or hurtful comments</li><li><strong>Physical Bullying</strong> – hitting, pushing, or damaging belongings</li><li><strong>Social Bullying</strong> – excluding someone or spreading rumors</li><li><strong>Cyberbullying</strong> – using social media or online platforms to hurt others</li></ul><h3>What to Teach</h3><p>Use these quick do/avoid reminders when discussing respect and inclusion for each type of disability:</p><div style="margin:14px 0;padding:16px 18px;background:var(--bg);border-radius:12px;border:2px solid var(--border)"><p style="font-family:var(--font-h);font-size:1rem;color:var(--blue-dark);font-weight:800;margin-bottom:10px">👁️ Visual Impairment & Braille</p><p style="font-size:.82rem;font-weight:800;color:var(--red);margin-bottom:2px;text-transform:uppercase;letter-spacing:.5px">Avoid</p><ul class='aw-list' style="margin-bottom:10px"><li>Making fun of someone who is blind or has low vision.</li><li>Hiding or taking their cane, Braille materials, or assistive devices.</li></ul><p style="font-size:.82rem;font-weight:800;color:var(--green);margin-bottom:2px;text-transform:uppercase;letter-spacing:.5px">Do</p><ul class='aw-list aw-list-support'><li>Offer help respectfully when needed.</li><li>Respect their independence and assistive tools.</li></ul></div><div style="margin:14px 0;padding:16px 18px;background:var(--bg);border-radius:12px;border:2px solid var(--border)"><p style="font-family:var(--font-h);font-size:1rem;color:var(--blue-dark);font-weight:800;margin-bottom:10px">🤟 Hearing Impairment & Deaf Culture</p><p style="font-size:.82rem;font-weight:800;color:var(--red);margin-bottom:2px;text-transform:uppercase;letter-spacing:.5px">Avoid</p><ul class='aw-list' style="margin-bottom:10px"><li>Laughing at someone for being Deaf or using sign language.</li><li>Purposely blocking their view while communicating.</li></ul><p style="font-size:.82rem;font-weight:800;color:var(--green);margin-bottom:2px;text-transform:uppercase;letter-spacing:.5px">Do</p><ul class='aw-list aw-list-support'><li>Respect Filipino Sign Language (FSL).</li><li>Make communication accessible.</li><li>Respect Deaf culture.</li></ul></div><div style="margin:14px 0;padding:16px 18px;background:var(--bg);border-radius:12px;border:2px solid var(--border)"><p style="font-family:var(--font-h);font-size:1rem;color:var(--blue-dark);font-weight:800;margin-bottom:10px">🧩 Autism Spectrum Disorder</p><p style="font-size:.82rem;font-weight:800;color:var(--red);margin-bottom:2px;text-transform:uppercase;letter-spacing:.5px">Avoid</p><ul class='aw-list' style="margin-bottom:10px"><li>Teasing someone for communicating or behaving differently.</li><li>Making fun of movements, sounds, or sensory needs.</li></ul><p style="font-size:.82rem;font-weight:800;color:var(--green);margin-bottom:2px;text-transform:uppercase;letter-spacing:.5px">Do</p><ul class='aw-list aw-list-support'><li>Be patient.</li><li>Respect individual differences.</li><li>Provide a supportive environment.</li></ul></div><div style="margin:14px 0;padding:16px 18px;background:var(--bg);border-radius:12px;border:2px solid var(--border)"><p style="font-family:var(--font-h);font-size:1rem;color:var(--blue-dark);font-weight:800;margin-bottom:10px">♿ Physical & Orthopedic Disability</p><p style="font-size:.82rem;font-weight:800;color:var(--red);margin-bottom:2px;text-transform:uppercase;letter-spacing:.5px">Avoid</p><ul class='aw-list' style="margin-bottom:10px"><li>Making jokes about wheelchairs, walkers, prosthetics, or movement.</li><li>Moving someone's mobility equipment without permission.</li></ul><p style="font-size:.82rem;font-weight:800;color:var(--green);margin-bottom:2px;text-transform:uppercase;letter-spacing:.5px">Do</p><ul class='aw-list aw-list-support'><li>Respect personal equipment.</li><li>Ask before helping.</li><li>Keep the classroom accessible.</li></ul></div><div style="margin:14px 0;padding:16px 18px;background:var(--bg);border-radius:12px;border:2px solid var(--border)"><p style="font-family:var(--font-h);font-size:1rem;color:var(--blue-dark);font-weight:800;margin-bottom:10px">🧠 Psychosocial & Mental Health</p><p style="font-size:.82rem;font-weight:800;color:var(--red);margin-bottom:2px;text-transform:uppercase;letter-spacing:.5px">Avoid</p><ul class='aw-list' style="margin-bottom:10px"><li>Mocking someone's emotions or mental health struggles.</li><li>Spreading rumors about a student's mental health.</li></ul><p style="font-size:.82rem;font-weight:800;color:var(--green);margin-bottom:2px;text-transform:uppercase;letter-spacing:.5px">Do</p><ul class='aw-list aw-list-support'><li>Be kind and patient.</li><li>Respect privacy.</li><li>Encourage them to talk to a trusted adult.</li></ul></div><div style="margin:14px 0;padding:16px 18px;background:var(--bg);border-radius:12px;border:2px solid var(--border)"><p style="font-family:var(--font-h);font-size:1rem;color:var(--blue-dark);font-weight:800;margin-bottom:10px">🩺 Chronic Illness</p><p style="font-size:.82rem;font-weight:800;color:var(--red);margin-bottom:2px;text-transform:uppercase;letter-spacing:.5px">Avoid</p><ul class='aw-list' style="margin-bottom:10px"><li>Teasing someone for missing school or taking medicine.</li><li>Excluding them from activities because of their condition.</li></ul><p style="font-size:.82rem;font-weight:800;color:var(--green);margin-bottom:2px;text-transform:uppercase;letter-spacing:.5px">Do</p><ul class='aw-list aw-list-support'><li>Be understanding of absences.</li><li>Include them in activities they can join.</li><li>Respect their health needs.</li></ul></div><div style="margin:14px 0;padding:16px 18px;background:var(--bg);border-radius:12px;border:2px solid var(--border)"><p style="font-family:var(--font-h);font-size:1rem;color:var(--blue-dark);font-weight:800;margin-bottom:10px">💡 Intellectual Disability</p><p style="font-size:.82rem;font-weight:800;color:var(--red);margin-bottom:2px;text-transform:uppercase;letter-spacing:.5px">Avoid</p><ul class='aw-list' style="margin-bottom:10px"><li>Calling someone names for learning at a different pace.</li><li>Excluding them from group work.</li></ul><p style="font-size:.82rem;font-weight:800;color:var(--green);margin-bottom:2px;text-transform:uppercase;letter-spacing:.5px">Do</p><ul class='aw-list aw-list-support'><li>Be patient and encouraging.</li><li>Include them in group activities.</li><li>Celebrate their progress.</li></ul></div><div style="margin:14px 0;padding:16px 18px;background:var(--bg);border-radius:12px;border:2px solid var(--border)"><p style="font-family:var(--font-h);font-size:1rem;color:var(--blue-dark);font-weight:800;margin-bottom:10px">📖 Learning Disability</p><p style="font-size:.82rem;font-weight:800;color:var(--red);margin-bottom:2px;text-transform:uppercase;letter-spacing:.5px">Avoid</p><ul class='aw-list' style="margin-bottom:10px"><li>Laughing at someone's reading, writing, or spelling.</li><li>Calling them “slow” or “lazy.”</li></ul><p style="font-size:.82rem;font-weight:800;color:var(--green);margin-bottom:2px;text-transform:uppercase;letter-spacing:.5px">Do</p><ul class='aw-list aw-list-support'><li>Be patient when they need more time.</li><li>Recognize their strengths.</li><li>Offer help respectfully.</li></ul></div><div style="margin:14px 0;padding:16px 18px;background:var(--bg);border-radius:12px;border:2px solid var(--border)"><p style="font-family:var(--font-h);font-size:1rem;color:var(--blue-dark);font-weight:800;margin-bottom:10px">💬 Speech and Language Disability</p><p style="font-size:.82rem;font-weight:800;color:var(--red);margin-bottom:2px;text-transform:uppercase;letter-spacing:.5px">Avoid</p><ul class='aw-list' style="margin-bottom:10px"><li>Mimicking or mocking someone's stutter or speech.</li><li>Finishing their sentences to make fun of them.</li></ul><p style="font-size:.82rem;font-weight:800;color:var(--green);margin-bottom:2px;text-transform:uppercase;letter-spacing:.5px">Do</p><ul class='aw-list aw-list-support'><li>Wait patiently for them to speak.</li><li>Listen without judgment.</li><li>Encourage them to share.</li></ul></div><div style="margin:14px 0;padding:16px 18px;background:var(--bg);border-radius:12px;border:2px solid var(--border)"><p style="font-family:var(--font-h);font-size:1rem;color:var(--blue-dark);font-weight:800;margin-bottom:10px">🧩 Multiple Disabilities</p><p style="font-size:.82rem;font-weight:800;color:var(--red);margin-bottom:2px;text-transform:uppercase;letter-spacing:.5px">Avoid</p><ul class='aw-list' style="margin-bottom:10px"><li>Making fun of someone with more than one disability.</li><li>Talking about them as if they can't understand.</li></ul><p style="font-size:.82rem;font-weight:800;color:var(--green);margin-bottom:2px;text-transform:uppercase;letter-spacing:.5px">Do</p><ul class='aw-list aw-list-support'><li>Speak directly to the student.</li><li>Respect their individual needs.</li><li>Include them fully.</li></ul></div><div style="margin:14px 0;padding:16px 18px;background:var(--bg);border-radius:12px;border:2px solid var(--border)"><p style="font-family:var(--font-h);font-size:1rem;color:var(--blue-dark);font-weight:800;margin-bottom:10px">🦽 Cerebral Palsy</p><p style="font-size:.82rem;font-weight:800;color:var(--red);margin-bottom:2px;text-transform:uppercase;letter-spacing:.5px">Avoid</p><ul class='aw-list' style="margin-bottom:10px"><li>Imitating someone's movements or speech.</li><li>Excluding them from physical activities.</li></ul><p style="font-size:.82rem;font-weight:800;color:var(--green);margin-bottom:2px;text-transform:uppercase;letter-spacing:.5px">Do</p><ul class='aw-list aw-list-support'><li>Adapt activities so they can join.</li><li>Respect assistive devices.</li><li>Be patient with movement differences.</li></ul></div><div style="margin:14px 0;padding:16px 18px;background:var(--bg);border-radius:12px;border:2px solid var(--border)"><p style="font-family:var(--font-h);font-size:1rem;color:var(--blue-dark);font-weight:800;margin-bottom:10px">❤️ Down Syndrome</p><p style="font-size:.82rem;font-weight:800;color:var(--red);margin-bottom:2px;text-transform:uppercase;letter-spacing:.5px">Avoid</p><ul class='aw-list' style="margin-bottom:10px"><li>Using outdated or hurtful terms.</li><li>Excluding them from friend groups.</li></ul><p style="font-size:.82rem;font-weight:800;color:var(--green);margin-bottom:2px;text-transform:uppercase;letter-spacing:.5px">Do</p><ul class='aw-list aw-list-support'><li>Include them in play and group activities.</li><li>Speak with respect.</li><li>Celebrate their individuality.</li></ul></div><div style="margin:14px 0;padding:16px 18px;background:var(--bg);border-radius:12px;border:2px solid var(--border)"><p style="font-family:var(--font-h);font-size:1rem;color:var(--blue-dark);font-weight:800;margin-bottom:10px">⚡ ADHD</p><p style="font-size:.82rem;font-weight:800;color:var(--red);margin-bottom:2px;text-transform:uppercase;letter-spacing:.5px">Avoid</p><ul class='aw-list' style="margin-bottom:10px"><li>Calling someone “annoying” or “disruptive” for being restless.</li><li>Excluding them for struggling to sit still.</li></ul><p style="font-size:.82rem;font-weight:800;color:var(--green);margin-bottom:2px;text-transform:uppercase;letter-spacing:.5px">Do</p><ul class='aw-list aw-list-support'><li>Be patient with their energy.</li><li>Include them in activities.</li><li>Recognize their strengths.</li></ul></div><div style="margin:14px 0;padding:16px 18px;background:var(--bg);border-radius:12px;border:2px solid var(--border)"><p style="font-family:var(--font-h);font-size:1rem;color:var(--blue-dark);font-weight:800;margin-bottom:10px">🧠 Neurological Disabilities</p><p style="font-size:.82rem;font-weight:800;color:var(--red);margin-bottom:2px;text-transform:uppercase;letter-spacing:.5px">Avoid</p><ul class='aw-list' style="margin-bottom:10px"><li>Making fun of seizures or unusual movements.</li><li>Spreading rumors about their condition.</li></ul><p style="font-size:.82rem;font-weight:800;color:var(--green);margin-bottom:2px;text-transform:uppercase;letter-spacing:.5px">Do</p><ul class='aw-list aw-list-support'><li>Stay calm and supportive.</li><li>Respect their privacy.</li><li>Learn how to help if needed.</li></ul></div><div style="margin:14px 0;padding:16px 18px;background:var(--bg);border-radius:12px;border:2px solid var(--border)"><p style="font-family:var(--font-h);font-size:1rem;color:var(--blue-dark);font-weight:800;margin-bottom:10px">🌱 Developmental Disabilities</p><p style="font-size:.82rem;font-weight:800;color:var(--red);margin-bottom:2px;text-transform:uppercase;letter-spacing:.5px">Avoid</p><ul class='aw-list' style="margin-bottom:10px"><li>Teasing someone for developing differently.</li><li>Excluding them from age-appropriate activities.</li></ul><p style="font-size:.82rem;font-weight:800;color:var(--green);margin-bottom:2px;text-transform:uppercase;letter-spacing:.5px">Do</p><ul class='aw-list aw-list-support'><li>Be patient and encouraging.</li><li>Include them in classroom activities.</li><li>Celebrate small milestones.</li></ul></div><div style="margin:14px 0;padding:16px 18px;background:var(--bg);border-radius:12px;border:2px solid var(--border)"><p style="font-family:var(--font-h);font-size:1rem;color:var(--blue-dark);font-weight:800;margin-bottom:10px">🧠 Traumatic Brain Injury (TBI)</p><p style="font-size:.82rem;font-weight:800;color:var(--red);margin-bottom:2px;text-transform:uppercase;letter-spacing:.5px">Avoid</p><ul class='aw-list' style="margin-bottom:10px"><li>Making fun of memory or focus struggles.</li><li>Comparing them to who they were before their injury.</li></ul><p style="font-size:.82rem;font-weight:800;color:var(--green);margin-bottom:2px;text-transform:uppercase;letter-spacing:.5px">Do</p><ul class='aw-list aw-list-support'><li>Be patient with their recovery.</li><li>Offer reminders and support.</li><li>Respect their pace.</li></ul></div><div style="margin:14px 0;padding:16px 18px;background:var(--bg);border-radius:12px;border:2px solid var(--border)"><p style="font-family:var(--font-h);font-size:1rem;color:var(--blue-dark);font-weight:800;margin-bottom:10px">🦽 Spinal Cord Injury</p><p style="font-size:.82rem;font-weight:800;color:var(--red);margin-bottom:2px;text-transform:uppercase;letter-spacing:.5px">Avoid</p><ul class='aw-list' style="margin-bottom:10px"><li>Making jokes about wheelchairs or mobility.</li><li>Touching or moving their equipment without asking.</li></ul><p style="font-size:.82rem;font-weight:800;color:var(--green);margin-bottom:2px;text-transform:uppercase;letter-spacing:.5px">Do</p><ul class='aw-list aw-list-support'><li>Respect their independence.</li><li>Ask before helping.</li><li>Keep pathways accessible.</li></ul></div><div style="margin:14px 0;padding:16px 18px;background:var(--bg);border-radius:12px;border:2px solid var(--border)"><p style="font-family:var(--font-h);font-size:1rem;color:var(--blue-dark);font-weight:800;margin-bottom:10px">💪 Muscular Dystrophy</p><p style="font-size:.82rem;font-weight:800;color:var(--red);margin-bottom:2px;text-transform:uppercase;letter-spacing:.5px">Avoid</p><ul class='aw-list' style="margin-bottom:10px"><li>Mocking changes in strength or movement.</li><li>Excluding them as their condition changes.</li></ul><p style="font-size:.82rem;font-weight:800;color:var(--green);margin-bottom:2px;text-transform:uppercase;letter-spacing:.5px">Do</p><ul class='aw-list aw-list-support'><li>Adapt activities as needed.</li><li>Be patient and understanding.</li><li>Include them fully.</li></ul></div><div style="margin:14px 0;padding:16px 18px;background:var(--bg);border-radius:12px;border:2px solid var(--border)"><p style="font-family:var(--font-h);font-size:1rem;color:var(--blue-dark);font-weight:800;margin-bottom:10px">⚡ Epilepsy</p><p style="font-size:.82rem;font-weight:800;color:var(--red);margin-bottom:2px;text-transform:uppercase;letter-spacing:.5px">Avoid</p><ul class='aw-list' style="margin-bottom:10px"><li>Making fun of seizures.</li><li>Spreading rumors or myths about epilepsy.</li></ul><p style="font-size:.82rem;font-weight:800;color:var(--green);margin-bottom:2px;text-transform:uppercase;letter-spacing:.5px">Do</p><ul class='aw-list aw-list-support'><li>Stay calm if a seizure happens.</li><li>Learn basic seizure first aid.</li><li>Treat them with respect.</li></ul></div><div style="margin:14px 0;padding:16px 18px;background:var(--bg);border-radius:12px;border:2px solid var(--border)"><p style="font-family:var(--font-h);font-size:1rem;color:var(--blue-dark);font-weight:800;margin-bottom:10px">🧍 Dwarfism</p><p style="font-size:.82rem;font-weight:800;color:var(--red);margin-bottom:2px;text-transform:uppercase;letter-spacing:.5px">Avoid</p><ul class='aw-list' style="margin-bottom:10px"><li>Using hurtful terms about someone's height.</li><li>Staring or making jokes about height.</li></ul><p style="font-size:.82rem;font-weight:800;color:var(--green);margin-bottom:2px;text-transform:uppercase;letter-spacing:.5px">Do</p><ul class='aw-list aw-list-support'><li>Use respectful language.</li><li>Treat them the same as any other student.</li><li>Adjust the environment when needed.</li></ul></div><h3>Teacher Support</h3><ul class='aw-list aw-list-support'><li>Create clear classroom rules against bullying</li><li>Listen to students who report bullying</li><li>Respond to bullying immediately and appropriately</li><li>Teach students to respect individual differences</li><li>Encourage students to include and support one another</li><li>Follow the school's anti-bullying policies</li><li>Provide a safe environment where students can ask for help</li></ul><h3>Respect and Inclusion</h3><p>Every student has the right to feel safe, respected, and included in the classroom. A disability, mental health condition, communication style, or individual difference should never be a reason for bullying or exclusion.</p><h3>Key Takeaways</h3><div class='aw-tip'>✔ Bullying should not be ignored.</div><div class='aw-tip'>✔ Every student deserves respect and equal treatment.</div><div class='aw-tip'>✔ Teachers should recognize and respond to bullying appropriately.</div><div class='aw-tip'>✔ Encourage kindness, respect, and inclusion.</div><div class='aw-tip'>✔ Create a classroom where every student feels safe and accepted.</div>`},
braille:{title:'Understanding Visual Impairment & Braille',icon:'fa-eye',color:'#1976D2',bg:'#E3F2FD',subtitle:'Awareness Seminar — Learn the basics before starting the training',content:`<h3>What is Visual Impairment?</h3><p>Visual impairment describes a range of conditions, from low vision to total blindness, where a person's sight cannot be fully corrected with glasses or contact lenses. Braille is a tactile reading and writing system that gives blind and low-vision learners full access to literacy.</p><h3>Visual Impairment in the Classroom</h3><p>Students may experience:</p><ul class=\'aw-list\'><li>Difficulty reading printed text or seeing the whiteboard</li><li>Trouble navigating unfamiliar or cluttered spaces</li><li>Difficulty following purely visual demonstrations</li><li>Slower reading pace when using Braille or magnification</li><li>Fatigue from straining to see small or low-contrast print</li><li>Difficulty picking up on visual social cues</li></ul><p><strong>Teacher support:</strong></p><ul class=\'aw-list aw-list-support\'><li>Describe aloud what you write on the board</li><li>Provide materials in Braille, large print, or audio</li><li>Keep walkways and furniture placement consistent</li><li>Pair written instructions with verbal ones</li><li>Allow extra time for reading and written tasks</li><li>Seat the student where lighting works best for them</li></ul><h3>Access, Not Ability</h3><p>Blindness and low vision affect how information is accessed — not a student's ability to learn or think. Braille is a complete, independent literacy system, not a simplified substitute for print.</p><h3>Key Takeaways</h3><div class=\'aw-tip\'>✔ Visual impairment does not affect intelligence — only how information is accessed.</div><div class=\'aw-tip\'>✔ Braille is a full literacy system, not a shortcut or workaround.</div><div class=\'aw-tip\'>✔ Small changes, like verbal description and consistent layout, make a big difference.</div><div class=\'aw-tip\'>✔ Your role is to make learning accessible — not to “fix” the student.</div>`},
fsl:{title:'Understanding Hearing Impairment & Deaf Culture',icon:'fa-ear-deaf',color:'#388E3C',bg:'#E8F5E9',subtitle:'Awareness Seminar — Learn the basics before starting the training',content:`<h3>What is Hearing Impairment?</h3><p>Hearing impairment ranges from mild hearing loss to profound deafness. Filipino Sign Language (FSL) is the natural, fully developed visual-spatial language of the Filipino Deaf community, with its own grammar distinct from spoken Filipino or English.</p><h3>Hearing Impairment in the Classroom</h3><p>Students may experience:</p><ul class=\'aw-list\'><li>Difficulty following spoken instructions or lectures</li><li>Missing information given only through sound (bells, announcements)</li><li>Relying on lipreading, which is never 100% reliable</li><li>Difficulty participating in group discussions with multiple speakers</li><li>Preference for visual explanations over verbal ones</li><li>Feeling isolated when communication support is missing</li></ul><p><strong>Teacher support:</strong></p><ul class=\'aw-list aw-list-support\'><li>Face the student directly when speaking</li><li>Pair spoken instructions with visuals or written notes</li><li>Learn a few basic FSL signs to greet and connect</li><li>Use visual alerts alongside audible ones</li><li>Give written summaries of key lesson points</li><li>Never shout — it does not help and can feel disrespectful</li></ul><h3>Deaf Culture and Identity</h3><p>Many Deaf individuals see themselves as part of a distinct linguistic and cultural community, not simply as people with a medical condition to be corrected. Respecting FSL as a real language is part of respecting that identity.</p><h3>Key Takeaways</h3><div class=\'aw-tip\'>✔ Deafness does not affect cognitive ability — only access to spoken sound.</div><div class=\'aw-tip\'>✔ FSL is a complete language, not a simplified code for English or Filipino.</div><div class=\'aw-tip\'>✔ Learning even a few signs shows respect and opens communication.</div><div class=\'aw-tip\'>✔ Visual cues and written backup benefit the whole classroom, not just Deaf students.</div>`},
autism:{title:'Understanding Autism Spectrum Disorder',icon:'fa-brain',color:'#7B1FA2',bg:'#F3E5F5',subtitle:'Awareness Seminar — Learn the basics before starting the training',content:`<h3>What is Autism Spectrum Disorder?</h3><p>Autism Spectrum Disorder (ASD) is a neurodevelopmental condition that can affect communication, social interaction, behavior, and sensory experiences. Every autistic person is different and may have different strengths, needs, and ways of learning.</p><h3>Autism Spectrum Disorder in the Classroom</h3><p>Students may experience:</p><ul class=\'aw-list\'><li>Difficulty with changes in routine</li><li>Sensitivity to loud sounds or bright lights</li><li>Different communication styles</li><li>Difficulty with some social interactions</li><li>Preference for routines and predictable activities</li><li>Different ways of participating in group activities</li></ul><p><strong>Teacher support:</strong></p><ul class=\'aw-list aw-list-support\'><li>Provide clear and simple instructions.</li><li>Use a consistent classroom routine.</li><li>Give advance notice before changes.</li><li>Use visual schedules and other visual supports.</li><li>Allow appropriate breaks when needed.</li><li>Adapt activities to the student's individual needs.</li></ul><h3>Understanding Neurodiversity</h3><p>Neurodiversity recognizes that people have different ways of thinking, learning, communicating, and experiencing the world. Autism is one form of neurological difference. Teachers should focus on the individual student, rather than assuming that all autistic students have the same characteristics or needs.</p><h3>Key Takeaways</h3><div class=\'aw-tip\'>✔ Every autistic student is unique.</div><div class=\'aw-tip\'>✔ Autism does not look the same in every person.</div><div class=\'aw-tip\'>✔ Teachers should understand each student's individual strengths and support needs.</div><div class=\'aw-tip\'>✔ Clear routines, visual supports, and flexible teaching strategies can help create an inclusive classroom.</div>`},
physical:{title:'Understanding Physical & Orthopedic Disability',icon:'fa-wheelchair',color:'#E65100',bg:'#FFE0B2',subtitle:'Awareness Seminar — Learn the basics before starting the training',content:`<h3>What is Physical or Orthopedic Disability?</h3><p>Physical and orthopedic disabilities affect a person's mobility, motor control, or body function. They include conditions such as cerebral palsy, spina bifida, limb differences, and spinal cord injuries, and vary widely from person to person.</p><h3>Physical or Orthopedic Disability in the Classroom</h3><p>Students may experience:</p><ul class=\'aw-list\'><li>Difficulty moving around the classroom or school grounds</li><li>Trouble using standard desks, chairs, or writing tools</li><li>Fatigue from physical effort that other students don't experience</li><li>Difficulty completing timed physical or written activities</li><li>Needing more time to get from one space to another</li><li>Occasional reliance on mobility aids or assistive devices</li></ul><p><strong>Teacher support:</strong></p><ul class=\'aw-list aw-list-support\'><li>Ask the student directly how they prefer to be supported</li><li>Keep pathways and seating arrangements accessible</li><li>Offer adapted tools such as pencil grips or supportive seating</li><li>Build in flexible time for physical tasks and transitions</li><li>Design activities that can be joined in different ways</li><li>Avoid assuming what a student can or cannot do</li></ul><h3>Access Is a Right, Not a Favor</h3><p>Physical accessibility isn't a special accommodation granted case by case — it's a basic right that lets a student participate as an equal member of the class.</p><h3>Key Takeaways</h3><div class=\'aw-tip\'>✔ Physical disability does not mean intellectual disability.</div><div class=\'aw-tip\'>✔ Never lower academic expectations without a real reason to.</div><div class=\'aw-tip\'>✔ Accessible spaces benefit everyone, not just students who use mobility aids.</div><div class=\'aw-tip\'>✔ Ask, don't assume — the student is the expert on their own needs.</div>`},
psychosocial:{title:'Understanding Psychosocial & Mental Disabilities',icon:'fa-brain',color:'#6A1B9A',bg:'#F3E5F5',subtitle:'Awareness Seminar — Learn the basics before starting the training',content:`<h3>What is Psychosocial Disability?</h3><p>Psychosocial disabilities can be related to mental health conditions, such as anxiety, depression, or PTSD, that may affect how a person participates in daily life, including school.</p><h3>Psychosocial Disability in the Classroom</h3><p>Students may experience:</p><ul class='aw-list'><li>Difficulty attending class regularly or arriving on time</li><li>Trouble concentrating or completing tasks</li><li>Changes in mood or emotional responses</li><li>Withdrawing from peers or group activities</li><li>Increased stress around exams or deadlines</li><li>Good days and more difficult days that may not always be predictable</li></ul><h3>Teacher Support</h3><ul class='aw-list aw-list-support'><li>Respond with patience rather than judgment</li><li>Avoid labeling a student's behavior as “drama” or laziness</li><li>Provide reasonable flexibility when appropriate</li><li>Create a calm and predictable classroom environment</li><li>Know the school's referral process and available support services</li><li>Check in privately rather than singling out a student publicly</li></ul><h3>Behavior Is Communication</h3><p>When a student's behavior seems confusing or difficult, it can help to ask, “What might this student be trying to communicate?” rather than “What is wrong with this student?”</p><h3>Key Takeaways</h3><div class='aw-tip'>✔ Mental health challenges are not a character flaw or simply a discipline problem.</div><div class='aw-tip'>✔ A calm and supportive teacher can help create a safe learning environment.</div><div class='aw-tip'>✔ Privacy and confidentiality are important.</div><div class='aw-tip'>✔ Refer students to trained school professionals when additional support is needed.</div>`},

chronic:{title:'Understanding Chronic Illness in Students',icon:'fa-heart-pulse',color:'#C62828',bg:'#FFEBEE',subtitle:'Awareness Seminar — Learn the basics before starting the training',content:`<h3>What is Chronic Illness?</h3><p>A chronic illness is a long-term health condition — such as asthma, diabetes, or epilepsy — that requires ongoing management and can affect a student's attendance, energy, and concentration.</p><h3>Chronic Illness in the Classroom</h3><p>Students may experience:</p><ul class=\'aw-list\'><li>Missed school days for treatment or hospital visits</li><li>Fatigue or pain that affects focus in class</li><li>Needing medication or monitoring during the school day</li><li>Falling behind on work due to unavoidable absences</li><li>Anxiety about their condition or about missing school</li><li>Variable energy levels from day to day</li></ul><p><strong>Teacher support:</strong></p><ul class=\'aw-list aw-list-support\'><li>Know each student's Health Action Plan before the school year starts</li><li>Offer flexible deadlines and make-up work options</li><li>Coordinate with parents and the school nurse when needed</li><li>Avoid penalizing absences that are medically necessary</li><li>Treat the student as a whole person, not “the sick student”</li><li>Keep a discreet plan in place for medical emergencies</li></ul><h3>Health Needs Are Learning Needs</h3><p>A student managing a chronic illness isn't choosing to fall behind — flexibility around their health needs is what makes consistent learning possible.</p><h3>Key Takeaways</h3><div class=\'aw-tip\'>✔ A student managing chronic illness is not a lazy student.</div><div class=\'aw-tip\'>✔ Flexibility and compassion make the biggest difference.</div><div class=\'aw-tip\'>✔ Clear communication with families prevents most problems.</div><div class=\'aw-tip\'>✔ Consistency in support matters more than perfect attendance.</div>`},
intellectual:{title:'Understanding Intellectual Disability',icon:'fa-lightbulb',color:'#0277BD',bg:'#E1F5FE',subtitle:'Awareness Seminar — Learn the basics before starting the training',content:`<h3>What is Intellectual Disability?</h3><p>Intellectual disability involves significant limitations in intellectual functioning and adaptive skills, originating before adulthood. Students with intellectual disability can learn and grow with the right pace and support.</p><h3>Intellectual Disability in the Classroom</h3><p>Students may experience:</p><ul class=\'aw-list\'><li>Learning new skills at a slower pace than peers</li><li>Difficulty grasping abstract concepts</li><li>Needing more repetition and practice to master a skill</li><li>Challenges with some social or communication skills</li><li>Needing support with multi-step tasks</li><li>Strong learning through hands-on, concrete activities</li></ul><p><strong>Teacher support:</strong></p><ul class=\'aw-list aw-list-support\'><li>Use concrete, hands-on learning materials</li><li>Break tasks into small, manageable steps</li><li>Repeat and review key concepts often</li><li>Celebrate small achievements along the way</li><li>Pair new students with a peer buddy where helpful</li><li>Keep instructions simple and specific</li></ul><h3>Presume Competence</h3><p>Start from the assumption that a student can learn, and look for the right way to teach a concept — rather than assuming a ceiling on what they're capable of.</p><h3>Key Takeaways</h3><div class=\'aw-tip\'>✔ Intellectual disability does not mean an inability to learn.</div><div class=\'aw-tip\'>✔ High expectations plus the right support lead to real progress.</div><div class=\'aw-tip\'>✔ Concrete, step-by-step teaching benefits many learners, not just this group.</div><div class=\'aw-tip\'>✔ Celebrate progress at the student's own pace.</div>`},
learningdisability:{title:'Understanding Learning Disability',icon:'fa-book-reader',color:'#1565C0',bg:'#E3F2FD',subtitle:'Awareness Seminar — Learn the basics before starting the training',content:`<h3>What is Learning Disability?</h3><p>A learning disability is a neurological difference in how a person receives, processes, or expresses information. Students with dyslexia, dyscalculia, or dysgraphia are often of average or above-average intelligence but struggle with specific academic skills.</p><h3>Learning Disability in the Classroom</h3><p>Students may experience:</p><ul class=\'aw-list\'><li>Difficulty decoding words while reading aloud</li><li>Trouble with numbers, sequencing, or math concepts</li><li>Handwriting or written expression that lags behind verbal ability</li><li>Taking longer to complete reading or writing tasks</li><li>Frustration despite putting in real effort</li><li>Strong understanding when material is explained aloud or visually</li></ul><p><strong>Teacher support:</strong></p><ul class=\'aw-list aw-list-support\'><li>Use multi-sensory teaching — visual, auditory, and hands-on</li><li>Break assignments into smaller, clearer steps</li><li>Offer extra time or alternative formats for assessments</li><li>Avoid equating slower reading or writing with low effort</li><li>Use assistive tools like audiobooks or speech-to-text where possible</li><li>Recognize and build on the student's actual strengths</li></ul><h3>Different, Not Less</h3><p>A learning disability changes how a student processes information — it does not lower their intelligence or their potential to succeed academically.</p><h3>Key Takeaways</h3><div class=\'aw-tip\'>✔ Learning disability is not the same as intellectual disability.</div><div class=\'aw-tip\'>✔ These students can and do succeed with the right support.</div><div class=\'aw-tip\'>✔ Multi-sensory teaching helps many students, not just this group.</div><div class=\'aw-tip\'>✔ Never label a student as “lazy” for a processing difference.</div>`},
speechlanguage:{title:'Understanding Speech and Language Disability',icon:'fa-comment-dots',color:'#00838F',bg:'#E0F7FA',subtitle:'Awareness Seminar — Learn the basics before starting the training',content:`<h3>What is Speech and Language Disability?</h3><p>Speech and language disabilities affect a person's ability to communicate clearly — including articulation, fluency, understanding language, or expressing thoughts verbally.</p><h3>Speech and Language Disability in the Classroom</h3><p>Students may experience:</p><ul class=\'aw-list\'><li>Difficulty pronouncing certain sounds or words clearly</li><li>Stuttering or disrupted speech flow</li><li>Trouble understanding or following spoken instructions</li><li>Difficulty finding the right words to express an idea</li><li>Reluctance to speak up in class or read aloud</li><li>Frustration when peers don't understand them</li></ul><p><strong>Teacher support:</strong></p><ul class=\'aw-list aw-list-support\'><li>Give the student time to finish speaking without rushing them</li><li>Never finish a student's sentences for them</li><li>Offer alternative ways to participate, like writing or drawing</li><li>Use simple, clear language when giving instructions</li><li>Reduce pressure around oral recitation when possible</li><li>Coordinate with a speech-language pathologist if one is available</li></ul><h3>Communication Takes Many Forms</h3><p>A student who struggles to speak fluently may still have a great deal to say — the goal is finding the communication channel that works for them, not forcing speech to look typical.</p><h3>Key Takeaways</h3><div class=\'aw-tip\'>✔ Difficulty speaking is not the same as having nothing to say.</div><div class=\'aw-tip\'>✔ Patience is the single most powerful support a teacher can offer.</div><div class=\'aw-tip\'>✔ Offering multiple ways to respond reduces classroom anxiety.</div><div class=\'aw-tip\'>✔ Collaboration with specialists strengthens support for the student.</div>`},
multipledisabilities:{title:'Understanding Multiple Disabilities',icon:'fa-layer-group',color:'#5E35B1',bg:'#EDE7F6',subtitle:'Awareness Seminar — Learn the basics before starting the training',content:`<h3>What is Multiple Disabilities?</h3><p>Multiple disabilities refers to the presence of two or more significant, co-occurring disabilities in the same student — for example, an intellectual disability combined with a vision or hearing impairment.</p><h3>Multiple Disabilities in the Classroom</h3><p>Students may experience:</p><ul class=\'aw-list\'><li>Compounded challenges accessing standard learning materials</li><li>Needing more than one form of communication support</li><li>Difficulty with mobility, sensory processing, or both at once</li><li>Higher reliance on consistent, individualized routines</li><li>Needing coordinated support across several specialists</li><li>Wide variation from one student to the next — no single profile fits all</li></ul><p><strong>Teacher support:</strong></p><ul class=\'aw-list aw-list-support\'><li>Start with the student's strengths, not a list of limitations</li><li>Build an individualized plan rather than a one-size-fits-all approach</li><li>Collaborate closely with therapists, aides, and family</li><li>Use multiple, layered ways to communicate and check understanding</li><li>Be patient — progress may look different than for other students</li><li>Keep the student included in classroom life, not separated from it</li></ul><h3>Complex Needs, Individual Plans</h3><p>No two students with multiple disabilities are alike, so a truly individualized plan matters more here than almost anywhere else in inclusive education.</p><h3>Key Takeaways</h3><div class=\'aw-tip\'>✔ Every student with multiple disabilities has a unique support profile.</div><div class=\'aw-tip\'>✔ You are not expected to have all the answers — collaboration is key.</div><div class=\'aw-tip\'>✔ Start with strengths, then build the plan around them.</div><div class=\'aw-tip\'>✔ Inclusion means genuine participation, not just physical presence.</div>`},
cerebralpalsy:{title:'Understanding Cerebral Palsy',icon:'fa-person-walking',color:'#2E7D32',bg:'#E8F5E9',subtitle:'Awareness Seminar — Learn the basics before starting the training',content:`<h3>What is Cerebral Palsy?</h3><p>Cerebral palsy (CP) is a group of permanent movement disorders caused by differences in brain development, primarily affecting motor control, posture, and coordination.</p><h3>Cerebral Palsy in the Classroom</h3><p>Students may experience:</p><ul class=\'aw-list\'><li>Difficulty with fine motor tasks like writing or cutting</li><li>Differences in walking, balance, or muscle tone</li><li>Speech that may be harder to understand for some listeners</li><li>Fatigue from the physical effort some tasks require</li><li>Cognitive ability that is often typical or above average</li><li>Wide variation in how much physical support is needed</li></ul><p><strong>Teacher support:</strong></p><ul class=\'aw-list aw-list-support\'><li>Never assume intellectual ability based on physical presentation</li><li>Offer adapted writing tools or seating where useful</li><li>Allow extra time for tasks requiring fine motor control</li><li>Ask the student about their preferred communication style</li><li>Introduce assistive technology where it helps participation</li><li>Focus on what the student can do, and build from there</li></ul><h3>Physical Differences, Full Potential</h3><p>Cerebral palsy is not progressive and not contagious — it affects movement, not the capacity to learn, think, or achieve.</p><h3>Key Takeaways</h3><div class=\'aw-tip\'>✔ CP affects movement — it does not define intelligence.</div><div class=\'aw-tip\'>✔ Always separate physical limitations from academic expectations.</div><div class=\'aw-tip\'>✔ Adaptive tools can transform how a student participates.</div><div class=\'aw-tip\'>✔ CP does not get worse over time; support needs can still evolve.</div>`},
downsyndrome:{title:'Understanding Down Syndrome',icon:'fa-heart',color:'#E65100',bg:'#FFF3E0',subtitle:'Awareness Seminar — Learn the basics before starting the training',content:`<h3>What is Down Syndrome?</h3><p>Down syndrome is a chromosomal condition (an extra copy of chromosome 21) that results in characteristic physical features and a range of intellectual disability, with strong variation from person to person.</p><h3>Down Syndrome in the Classroom</h3><p>Students may experience:</p><ul class=\'aw-list\'><li>Learning new concepts at a somewhat slower pace</li><li>Shorter attention span for some tasks</li><li>Challenges with memory or expressive language</li><li>Strong social skills and enjoyment of peer connection</li><li>Learning well through visual and hands-on methods</li><li>Benefiting from repetition and predictable routines</li></ul><p><strong>Teacher support:</strong></p><ul class=\'aw-list aw-list-support\'><li>Use visual materials, repetition, and hands-on activities</li><li>Celebrate every milestone, however small it may seem</li><li>Build in peer-buddy opportunities for social learning</li><li>Keep instructions short, clear, and consistent</li><li>Break tasks into smaller steps with frequent encouragement</li><li>Include the student fully in classroom activities and routines</li></ul><h3>Focusing on Strengths</h3><p>Students with Down syndrome often bring real social strengths to a classroom — teaching that leans on connection and visual learning tends to go furthest.</p><h3>Key Takeaways</h3><div class=\'aw-tip\'>✔ Students with Down syndrome belong in inclusive classrooms.</div><div class=\'aw-tip\'>✔ Social inclusion matters as much as academic progress.</div><div class=\'aw-tip\'>✔ Visual, repeated, hands-on teaching supports learning well.</div><div class=\'aw-tip\'>✔ Progress should be measured against the student's own growth.</div>`},
adhd:{title:'Understanding ADHD',icon:'fa-bolt',color:'#F57F17',bg:'#FFFDE7',subtitle:'Awareness Seminar — Learn the basics before starting the training',content:`<h3>What is ADHD?</h3><p>Attention-Deficit/Hyperactivity Disorder (ADHD) is a neurodevelopmental condition involving patterns of inattention, hyperactivity, and/or impulsivity that affect daily functioning, including in the classroom.</p><h3>ADHD in the Classroom</h3><p>Students may experience:</p><ul class=\'aw-list\'><li>Difficulty sitting still or staying seated for long periods</li><li>Trouble sustaining focus on tasks that feel repetitive</li><li>Impulsive responses or interrupting during class</li><li>Losing track of instructions or materials</li><li>Restlessness during long, unbroken work periods</li><li>Strong bursts of creativity and energy in the right conditions</li></ul><p><strong>Teacher support:</strong></p><ul class=\'aw-list aw-list-support\'><li>Use short tasks broken into manageable chunks</li><li>Build in movement breaks during longer lessons</li><li>Give clear, structured routines and visual schedules</li><li>Use positive reinforcement rather than punishment</li><li>Offer preferential seating to reduce distractions</li><li>Provide instructions one step at a time</li></ul><h3>Understanding, Not Discipline</h3><p>A student who struggles to sit still is not being deliberately disrespectful — their brain is wired to need movement, structure, and shorter bursts of focus.</p><h3>Key Takeaways</h3><div class=\'aw-tip\'>✔ ADHD is neurological, not a discipline problem.</div><div class=\'aw-tip\'>✔ Structure and movement breaks are accommodations, not extras.</div><div class=\'aw-tip\'>✔ Positive reinforcement works better than punishment here.</div><div class=\'aw-tip\'>✔ Many ADHD students bring real creativity and energy to a classroom.</div>`},
neurological:{title:'Understanding Neurological Disabilities',icon:'fa-brain',color:'#6A1B9A',bg:'#F3E5F5',subtitle:'Awareness Seminar — Learn the basics before starting the training',content:`<h3>What is Neurological Disabilities?</h3><p>Neurological disabilities arise from differences in the brain, spinal cord, or nerves, and can affect movement, cognition, communication, mood, or sensory processing in many different ways.</p><h3>Neurological Disabilities in the Classroom</h3><p>Students may experience:</p><ul class=\'aw-list\'><li>Fatigue linked to medication or the condition itself</li><li>Memory or processing-speed differences</li><li>Motor control challenges depending on the condition</li><li>Occasional unpredictable episodes that interrupt the school day</li><li>Symptoms that are often invisible to classmates and staff</li><li>Wide variation depending on the specific condition</li></ul><p><strong>Teacher support:</strong></p><ul class=\'aw-list aw-list-support\'><li>Learn each student's specific condition and emergency plan</li><li>Stay calm and follow the plan if an episode occurs in class</li><li>Build in support for memory and processing differences</li><li>Communicate regularly with parents and healthcare providers</li><li>Avoid assuming a student is fine just because symptoms aren't visible</li><li>Keep a written, accessible plan on file with relevant staff</li></ul><h3>Invisible but Real</h3><p>Many neurological conditions leave no visible sign in the classroom, which makes clear communication with families and healthcare providers essential to providing the right support.</p><h3>Key Takeaways</h3><div class=\'aw-tip\'>✔ Neurological disabilities vary enormously — know the specific student.</div><div class=\'aw-tip\'>✔ Invisible symptoms are still real and still deserve support.</div><div class=\'aw-tip\'>✔ A written emergency plan protects both the student and the teacher.</div><div class=\'aw-tip\'>✔ Communication with families is not optional — it's essential.</div>`},
developmental:{title:'Understanding Developmental Disabilities',icon:'fa-seedling',color:'#388E3C',bg:'#E8F5E9',subtitle:'Awareness Seminar — Learn the basics before starting the training',content:`<h3>What is Developmental Disabilities?</h3><p>Developmental disabilities are a group of conditions affecting physical, learning, language, or behavioral development, beginning during childhood and often continuing into adulthood.</p><h3>Developmental Disabilities in the Classroom</h3><p>Students may experience:</p><ul class=\'aw-list\'><li>Reaching milestones at a different pace than peers</li><li>Needing more repetition to master new skills</li><li>Benefiting from structured, predictable routines</li><li>Learning well through visual and tactile methods</li><li>A wide range of profiles — no single “typical” presentation</li><li>Sometimes reaching school age without a formal diagnosis</li></ul><p><strong>Teacher support:</strong></p><ul class=\'aw-list aw-list-support\'><li>Focus on what the student needs, not what label they carry</li><li>Use structured routines and repetition</li><li>Bring in visual and tactile learning materials</li><li>Build trust and consistent communication with families</li><li>Allow extra time to practice and master new skills</li><li>Meet the student where they currently are, not where a chart says they should be</li></ul><h3>Every Child Develops Differently</h3><p>A formal diagnosis is not required before a teacher can begin supporting a student — noticing needs and responding is what matters most.</p><h3>Key Takeaways</h3><div class=\'aw-tip\'>✔ Every child develops at their own pace.</div><div class=\'aw-tip\'>✔ Support does not need to wait for a formal diagnosis.</div><div class=\'aw-tip\'>✔ Families are essential partners, not just informants.</div><div class=\'aw-tip\'>✔ Structure and repetition help many learners, not just this group.</div>`},
tbi:{title:'Understanding Traumatic Brain Injury (TBI)',icon:'fa-head-side-virus',color:'#BF360C',bg:'#FBE9E7',subtitle:'Awareness Seminar — Learn the basics before starting the training',content:`<h3>What is Traumatic Brain Injury (TBI)?</h3><p>A traumatic brain injury occurs when a sudden trauma disrupts normal brain function. Severity ranges from mild concussions to more serious injuries, often caused by falls, accidents, or sports.</p><h3>Traumatic Brain Injury (TBI) in the Classroom</h3><p>Students may experience:</p><ul class=\'aw-list\'><li>Memory difficulties or trouble concentrating after returning to school</li><li>Fatigue that builds up faster than before the injury</li><li>Headaches or sensitivity to light and noise</li><li>Mood or behavior changes that weren't present before</li><li>Slower processing speed on some tasks</li><li>Recovery that varies day to day rather than improving steadily</li></ul><p><strong>Teacher support:</strong></p><ul class=\'aw-list aw-list-support\'><li>Treat the returning student with fresh eyes and patience</li><li>Build in rest breaks and a reduced initial workload</li><li>Use memory aids like checklists and visual reminders</li><li>Coordinate a gradual re-entry plan with parents and clinicians</li><li>Expect good days and harder days — that's part of recovery</li><li>Avoid assuming mood changes are intentional misbehavior</li></ul><h3>Recovery Is Not Linear</h3><p>A student recovering from TBI may seem fine one day and struggle the next — that inconsistency is a normal part of healing, not a sign of inconsistent effort.</p><h3>Key Takeaways</h3><div class=\'aw-tip\'>✔ A student after TBI is not “the same student” who left — approach with patience.</div><div class=\'aw-tip\'>✔ Recovery is inconsistent by nature, not a discipline issue.</div><div class=\'aw-tip\'>✔ A gradual, planned re-entry supports better long-term outcomes.</div><div class=\'aw-tip\'>✔ Mood and behavior changes after TBI are symptoms, not defiance.</div>`},
spinalcord:{title:'Understanding Spinal Cord Injury',icon:'fa-person-cane',color:'#1565C0',bg:'#E3F2FD',subtitle:'Awareness Seminar — Learn the basics before starting the training',content:`<h3>What is Spinal Cord Injury?</h3><p>A spinal cord injury (SCI) damages the spinal cord and results in a loss of function — such as mobility or sensation — below the level of injury. It can be complete or incomplete, and affects the body, not the mind.</p><h3>Spinal Cord Injury in the Classroom</h3><p>Students may experience:</p><ul class=\'aw-list\'><li>Using a wheelchair or other mobility aid to move around school</li><li>Limited hand or arm function in some cases</li><li>Needing accessible pathways, restrooms, and classroom furniture</li><li>Managing personal care needs discreetly during the school day</li><li>Full cognitive ability alongside physical limitations</li><li>Fatigue from navigating an inaccessible environment</li></ul><p><strong>Teacher support:</strong></p><ul class=\'aw-list aw-list-support\'><li>Ensure ramps, wide pathways, and accessible restrooms are available</li><li>Maintain the same high academic expectations as any other student</li><li>Handle personal care needs privately and with full dignity</li><li>Offer adapted tools for writing or hands-on activities</li><li>Ask the student directly about their preferences and needs</li><li>Involve the student fully in group and physical activities where possible</li></ul><h3>Dignity and Full Participation</h3><p>Physical accessibility is a legal and ethical baseline, not an optional courtesy — it's what allows a student with SCI to participate as a full, equal member of the class.</p><h3>Key Takeaways</h3><div class=\'aw-tip\'>✔ SCI affects the body, not the mind — keep expectations high.</div><div class=\'aw-tip\'>✔ Physical access is a right, not a special favor.</div><div class=\'aw-tip\'>✔ Privacy and dignity matter in every interaction.</div><div class=\'aw-tip\'>✔ Full participation should be the goal, not just physical presence.</div>`},
musculardystrophy:{title:'Understanding Muscular Dystrophy',icon:'fa-dumbbell',color:'#00695C',bg:'#E0F2F1',subtitle:'Awareness Seminar — Learn the basics before starting the training',content:`<h3>What is Muscular Dystrophy?</h3><p>Muscular dystrophy (MD) is a group of genetic conditions that cause progressive muscle weakness over time, gradually affecting movement and, in some cases, breathing.</p><h3>Muscular Dystrophy in the Classroom</h3><p>Students may experience:</p><ul class=\'aw-list\'><li>Gradually increasing difficulty with walking or climbing stairs</li><li>Fatigue that becomes more noticeable over the school year</li><li>Changing needs for mobility aids or writing tools over time</li><li>Emotional impact of adjusting to a changing physical condition</li><li>Needing accommodations to be revisited and updated regularly</li><li>Full cognitive ability alongside physical changes</li></ul><p><strong>Teacher support:</strong></p><ul class=\'aw-list aw-list-support\'><li>Anticipate and proactively update accommodations as needs change</li><li>Offer adapted writing tools and flexible physical demands</li><li>Check in about emotional wellbeing, not just physical needs</li><li>Avoid assuming this year's plan will still fit next year</li><li>Prioritize quality of learning experience over volume of tasks</li><li>Maintain the student's dignity through every stage</li></ul><h3>Planning Ahead for Changing Needs</h3><p>Because MD is progressive, the best support plans are built to be revisited regularly rather than set once and left unchanged.</p><h3>Key Takeaways</h3><div class=\'aw-tip\'>✔ MD is progressive — what works today may need updating later.</div><div class=\'aw-tip\'>✔ Emotional support matters as much as physical accommodation.</div><div class=\'aw-tip\'>✔ Regularly revisit the student's plan rather than assuming it's fixed.</div><div class=\'aw-tip\'>✔ Quality of experience matters more than quantity of tasks completed.</div>`},
epilepsy:{title:'Understanding Epilepsy',icon:'fa-brain',color:'#AD1457',bg:'#FCE4EC',subtitle:'Awareness Seminar — Learn the basics before starting the training',content:`<h3>What is Epilepsy?</h3><p>Epilepsy is a neurological condition involving recurring, unprovoked seizures caused by unusual electrical activity in the brain. Seizures can look very different from person to person.</p><h3>Epilepsy in the Classroom</h3><p>Students may experience:</p><ul class=\'aw-list\'><li>Occasional seizures that may occur without warning</li><li>Brief staring spells that can be mistaken for daydreaming</li><li>Tiredness or slower processing after a seizure</li><li>Possible side effects from anti-seizure medication</li><li>Anxiety about when or where a seizure might happen</li><li>Stigma or misunderstanding from peers who don't understand the condition</li></ul><p><strong>Teacher support:</strong></p><ul class=\'aw-list aw-list-support\'><li>Know each student's seizure type, triggers, and emergency plan</li><li>Stay calm, clear the area, and time the seizure if one occurs</li><li>Never put anything in the student's mouth during a seizure</li><li>Call for medical help if a seizure lasts more than five minutes</li><li>Educate classmates to reduce stigma and build a supportive peer group</li><li>Follow up with care and privacy after any seizure at school</li></ul><h3>Replacing Fear with Preparedness</h3><p>Most of the fear around epilepsy comes from not knowing what to do — a clear, practiced emergency plan turns a frightening moment into a manageable one.</p><h3>Key Takeaways</h3><div class=\'aw-tip\'>✔ A documented, rehearsed emergency plan is essential.</div><div class=\'aw-tip\'>✔ Simple, correct first aid protects the student's safety and dignity.</div><div class=\'aw-tip\'>✔ Peer education reduces stigma and builds a safer classroom culture.</div><div class=\'aw-tip\'>✔ Anti-seizure medication can affect energy and focus — plan accordingly.</div>`},
dwarfism:{title:'Understanding Dwarfism',icon:'fa-child-reaching',color:'#283593',bg:'#E8EAF6',subtitle:'Awareness Seminar — Learn the basics before starting the training',content:`<h3>What is Dwarfism?</h3><p>Dwarfism is a medical condition resulting in short stature, most often caused by achondroplasia. It is a physical condition — most people with dwarfism have typical cognitive ability and lead full, independent lives.</p><h3>Dwarfism in the Classroom</h3><p>Students may experience:</p><ul class=\'aw-list\'><li>Difficulty reaching standard-height furniture, sinks, or storage</li><li>Needing a step stool or adjusted seating to participate fully</li><li>Possible joint or back discomfort from standard classroom setups</li><li>Being stared at or teased by classmates who don't understand</li><li>Full cognitive ability alongside physical accessibility needs</li><li>Wanting to be treated the same as any other student academically</li></ul><p><strong>Teacher support:</strong></p><ul class=\'aw-list aw-list-support\'><li>Provide a step stool and adjust desk or seating height</li><li>Keep frequently used materials within easy reach</li><li>Proactively address teasing or staring in the classroom</li><li>Use respectful language — “person with dwarfism” or “little person”</li><li>Maintain the same academic expectations as for any other student</li><li>Consult the student or family about what adaptations work best</li></ul><h3>Physical Access, Equal Expectations</h3><p>Dwarfism calls for simple physical adjustments, not a different set of academic expectations — cognitively, these students are exactly like their peers.</p><h3>Key Takeaways</h3><div class=\'aw-tip\'>✔ Dwarfism is physical, not cognitive — keep expectations the same.</div><div class=\'aw-tip\'>✔ Simple adjustments like a step stool can be genuinely life-changing.</div><div class=\'aw-tip\'>✔ Address bullying and staring proactively, not just when reported.</div><div class=\'aw-tip\'>✔ Respectful language matters — avoid outdated or offensive terms.</div>`},
};
const LIVE_EVENTS={
deafawareness:{id:'deafawareness',title:'Deaf Awareness Seminar',category:'Seminar',color:'#388E3C',bg:'#E8F5E9',icon:'fa-ear-deaf',
  desc:'An introductory seminar helping teachers understand Deaf culture, communication needs, and how to build a welcoming classroom for Deaf and hard-of-hearing learners.',
  objectives:['Understand the basics of Deafness and Deaf culture','Identify common classroom barriers for Deaf learners','Learn simple visual communication strategies teachers can use immediately'],
  speaker:'Deaf Education Specialist',
  speakerBio:'A Deaf Education Specialist with over 10 years of experience training public school teachers across Luzon in Deaf-inclusive classroom practices, in partnership with local Deaf community organizations.',
  agenda:['9:00 AM – Opening and Introductions','9:15 AM – What is Deafness? Understanding Deaf Culture','10:15 AM – Classroom Communication Strategies','11:15 AM – Open Forum and Q&A','11:45 AM – Closing and Certificate Instructions'],
  date:'August 10, 2026',time:'9:00 AM – 12:00 PM',duration:'3 hours',
  venue:'Zoom',isOnline:true,meetingLink:'https://zoom.us/j/1234567890',
  targetParticipants:'Elementary and secondary teachers, SPED teachers, guidance counselors',
  requirements:'Stable internet connection, notebook for note-taking',
  materials:[{label:'Seminar Slide Deck (PDF)',link:'#'},{label:'Deaf Awareness Handout',link:'#'},{label:'Classroom Communication Checklist',link:'#'}],
  capacity:40,seatsTakenBase:31,
  reviews:[{name:'Grace M.',role:'Grade 4 Teacher · Cavite',rating:5,text:'Opened my eyes to how much I was missing in my own classroom. Simple, practical, and respectful.'},{name:'Noel T.',role:'SPED Teacher · Laguna',rating:5,text:'The facilitator was warm and knowledgeable. I finally understand Deaf culture beyond just "hearing loss."'}]
},
fslworkshop:{id:'fslworkshop',title:'Basic Filipino Sign Language Workshop',category:'Workshop',color:'#1976D2',bg:'#E3F2FD',icon:'fa-hands',
  desc:'A hands-on workshop teaching teachers the basics of Filipino Sign Language (FSL) so they can communicate simple classroom instructions with Deaf students.',
  objectives:['Learn the FSL manual alphabet','Practice 15–20 common classroom signs','Build confidence in basic FSL conversation'],
  speaker:'Certified FSL Instructor',
  speakerBio:'A Certified Filipino Sign Language instructor accredited by the Philippine Federation of the Deaf, with a background in teaching FSL to educators and school staff nationwide.',
  agenda:['1:00 PM – Welcome and FSL Overview','1:20 PM – The FSL Manual Alphabet','2:15 PM – Common Classroom Signs Practice','3:15 PM – Roleplay: Simple Classroom Exchanges','3:45 PM – Wrap-up and Certificate Instructions'],
  date:'August 17, 2026',time:'1:00 PM – 4:00 PM',duration:'3 hours',
  venue:'Google Meet',isOnline:true,meetingLink:'https://meet.google.com/abc-defg-hij',
  targetParticipants:'All teachers, especially those with Deaf or hard-of-hearing students in class',
  requirements:'Webcam recommended for sign practice, quiet space to practice hand movements',
  materials:[{label:'FSL Alphabet Reference Sheet',link:'#'},{label:'Common Classroom Signs Guide',link:'#'},{label:'Workshop Practice Worksheet',link:'#'}],
  capacity:35,seatsTakenBase:35,
  reviews:[{name:'Ronald D.',role:'SPED Teacher · Cebu City',rating:5,text:'Hands-on and practical. I can already sign the alphabet and greet my Deaf student properly.'},{name:'Liza P.',role:'Grade 2 Teacher · Batangas',rating:4,text:'Great pacing, though I wish it were a bit longer. Would love a Part 2!'}]
},
inclusivemgmt:{id:'inclusivemgmt',title:'Inclusive Classroom Management Webinar',category:'Webinar',color:'#7B1FA2',bg:'#F3E5F5',icon:'fa-chalkboard-teacher',
  desc:'A practical webinar on managing a diverse, inclusive classroom — covering behavior strategies, differentiated instruction, and building a culture of belonging for all learners.',
  objectives:['Apply core principles of inclusive classroom management','Design flexible routines that support learners of all abilities','Develop a personal action plan for a more inclusive classroom'],
  speaker:'Inclusive Education Trainer',
  speakerBio:'An Inclusive Education Trainer who has conducted classroom management workshops for DepEd divisions across the Philippines, focusing on practical, low-cost strategies for diverse classrooms.',
  agenda:['10:00 AM – Welcome and Icebreaker','10:15 AM – Principles of Inclusive Classroom Management','11:00 AM – Case Studies and Group Discussion','11:40 AM – Building Your Action Plan','11:55 AM – Closing Remarks'],
  date:'August 24, 2026',time:'10:00 AM – 12:00 PM',duration:'2 hours',
  venue:'Microsoft Teams',isOnline:true,meetingLink:'https://teams.microsoft.com/l/meetup-join/sample',
  targetParticipants:'Teachers, principals, and school administrators',
  requirements:'None — open to all experience levels',
  materials:[{label:'Webinar Slide Deck (PDF)',link:'#'},{label:'Inclusive Classroom Action Plan Template',link:'#'},{label:'Case Study Reading Packet',link:'#'}],
  capacity:60,seatsTakenBase:18,
  reviews:[{name:'Jennifer A.',role:'School Principal · Davao del Sur',rating:5,text:'Gave our whole faculty a shared vocabulary for talking about inclusion. Highly recommended for admins too.'},{name:'Mario P.',role:'Grade 3 Teacher · Iloilo City',rating:5,text:'The action plan template alone was worth attending. I used it the very next week.'}]
},
braillelive:{id:'braillelive',title:'Braille Literacy Live Demo',category:'Workshop',color:'#1976D2',bg:'#E3F2FD',icon:'fa-eye',
  desc:'A live, hands-on demonstration of teaching Braille reading and writing, with real-time practice using printable Braille cell templates.',
  objectives:['See a live demonstration of Braille instruction techniques','Practice guiding a student through their first Braille cell','Learn how to pace a Braille lesson for beginners'],
  speaker:'Dr. Maria Santos',speakerBio:'A veteran SPED instructor who has trained over 500 teachers in Braille literacy instruction across Luzon.',
  agenda:['9:00 AM – Welcome and Live Braille Cell Demo','9:30 AM – Guided Practice: Reading by Touch','10:15 AM – Q&A with the Facilitator','10:45 AM – Closing and Certificate Instructions'],
  date:'September 2, 2026',time:'9:00 AM – 11:00 AM',duration:'2 hours',
  venue:'Zoom',isOnline:true,meetingLink:'https://zoom.us/j/2000000001',
  targetParticipants:'Teachers of visually impaired learners, SPED teachers',
  requirements:'A printed Braille cell template (link provided after registration)',
  materials:[{label:'Braille Cell Template (PDF)',link:'#'},{label:'Live Demo Slide Deck',link:'#'}],
  capacity:30,seatsTakenBase:12,
  reviews:[{name:'Ella R.',role:'SPED Teacher · Quezon City',rating:5,text:'Seeing it demonstrated live made it click for me instantly.'}]
},
fslconvo:{id:'fslconvo',title:'Advanced FSL Conversational Practice',category:'Webinar',color:'#388E3C',bg:'#E8F5E9',icon:'fa-ear-deaf',
  desc:'A follow-up session for teachers who have completed basic FSL training, focused on holding real classroom conversations in Filipino Sign Language.',
  objectives:['Expand classroom FSL vocabulary','Practice multi-turn conversations','Build confidence signing without hesitation'],
  speaker:'Prof. Juan Dela Cruz',speakerBio:'FSL educator and Deaf community advocate with 15 years of classroom interpreting experience.',
  agenda:['1:00 PM – Vocabulary Review','1:30 PM – Conversation Practice in Breakout Rooms','2:30 PM – Group Roleplay','2:50 PM – Closing Remarks'],
  date:'September 5, 2026',time:'1:00 PM – 3:00 PM',duration:'2 hours',
  venue:'Google Meet',isOnline:true,meetingLink:'https://meet.google.com/xyz-advfsl',
  targetParticipants:'Teachers who completed the Basic FSL Workshop',
  requirements:'Completion of Basic Filipino Sign Language Workshop recommended',
  materials:[{label:'Extended Vocabulary Sheet',link:'#'},{label:'Practice Conversation Scripts',link:'#'}],
  capacity:25,seatsTakenBase:9,
  reviews:[{name:'Ronald D.',role:'SPED Teacher · Cebu City',rating:5,text:'Great next step after the basics workshop — really builds confidence.'}]
},
autismclassroom:{id:'autismclassroom',title:'Autism-Friendly Classroom Design',category:'Webinar',color:'#7B1FA2',bg:'#F3E5F5',icon:'fa-brain',
  desc:'Learn how to redesign a physical classroom space to reduce sensory overload and support students with Autism Spectrum Disorder.',
  objectives:['Identify sensory triggers in a typical classroom','Apply low-cost sensory-friendly design changes','Create a calm-down corner plan'],
  speaker:'Dr. Ana Reyes',speakerBio:'Developmental psychologist specializing in autism-friendly learning environments in Philippine public schools.',
  agenda:['10:00 AM – Sensory Processing 101','10:30 AM – Classroom Walkthrough Case Studies','11:15 AM – Designing Your Calm-Down Corner','11:50 AM – Q&A'],
  date:'September 9, 2026',time:'10:00 AM – 12:00 PM',duration:'2 hours',
  venue:'Zoom',isOnline:true,meetingLink:'https://zoom.us/j/2000000002',
  targetParticipants:'General education and SPED teachers, Grades K-6',
  requirements:'None',
  materials:[{label:'Sensory Audit Checklist',link:'#'},{label:'Calm-Down Corner Planning Sheet',link:'#'}],
  capacity:45,seatsTakenBase:20,
  reviews:[{name:'Jennifer A.',role:'School Principal · Davao del Sur',rating:5,text:'Simple, actionable changes we implemented the same week.'}]
},
accessiblesetup:{id:'accessiblesetup',title:'Accessible Classroom Setup Workshop',category:'Workshop',color:'#E65100',bg:'#FFE0B2',icon:'fa-wheelchair',
  desc:'A practical workshop on arranging classroom furniture, pathways, and materials to be fully accessible for students with physical and orthopedic disabilities.',
  objectives:['Audit a classroom floor plan for accessibility gaps','Learn low-cost furniture and pathway adjustments','Draft an accessibility improvement plan for your own room'],
  speaker:'Dr. Roberto Garcia',speakerBio:'Physical therapist and accessibility consultant who has audited over 100 DepEd classrooms nationwide.',
  agenda:['9:00 AM – Accessibility Principles Overview','9:30 AM – Floor Plan Audit Exercise','10:30 AM – Group Sharing','10:50 AM – Closing'],
  date:'September 12, 2026',time:'9:00 AM – 11:00 AM',duration:'2 hours',
  venue:'Google Meet',isOnline:true,meetingLink:'https://meet.google.com/xyz-accessible',
  targetParticipants:'Teachers, school facility coordinators, principals',
  requirements:'A photo or sketch of your classroom layout (optional, for the audit exercise)',
  materials:[{label:'Classroom Accessibility Audit Form',link:'#'},{label:'Low-Cost Adjustments Guide',link:'#'}],
  capacity:35,seatsTakenBase:35,
  reviews:[{name:'Mario P.',role:'Grade 3 Teacher · Iloilo City',rating:4,text:'Very hands-on. Wish we had more time for the group sharing part.'}]
},
mentalhealthfirstaid:{id:'mentalhealthfirstaid',title:'Mental Health First Aid for Teachers',category:'Seminar',color:'#6A1B9A',bg:'#F3E5F5',icon:'fa-brain',
  desc:'Learn to recognize early signs of mental health struggles in students and respond with appropriate first-line support and referral.',
  objectives:['Recognize warning signs of common mental health conditions in students','Practice a calm, supportive first-response conversation','Know when and how to refer to a guidance counselor'],
  speaker:'Dr. Carmen Lopez',speakerBio:'Clinical psychologist and school mental health consultant working with DepEd guidance offices nationwide.',
  agenda:['8:30 AM – Understanding Student Mental Health','9:15 AM – Warning Signs and Risk Factors','10:00 AM – Roleplay: First Response Conversations','10:45 AM – Referral Pathways','11:15 AM – Closing and Resources'],
  date:'September 16, 2026',time:'8:30 AM – 11:30 AM',duration:'3 hours',
  venue:'Zoom',isOnline:true,meetingLink:'https://zoom.us/j/2000000003',
  targetParticipants:'All teachers, guidance counselors, school administrators',
  requirements:'None',
  materials:[{label:'Mental Health First Aid Handbook',link:'#'},{label:'Referral Flowchart',link:'#'}],
  capacity:50,seatsTakenBase:41,
  reviews:[{name:'Grace M.',role:'Grade 4 Teacher · Cavite',rating:5,text:'One of the most important trainings I have attended as a teacher.'}]
},
chronicillnesswebinar:{id:'chronicillnesswebinar',title:'Supporting Students with Chronic Illness',category:'Webinar',color:'#C62828',bg:'#FFEBEE',icon:'fa-heart-pulse',
  desc:'A practical session on creating flexible academic plans and health action plans for students managing chronic conditions like asthma and diabetes.',
  objectives:['Draft a basic Health Action Plan','Design flexible attendance and assignment policies','Coordinate effectively with families and school nurses'],
  speaker:'Dr. Teresa Villanueva',speakerBio:'Pediatric nurse-educator specializing in school health coordination for chronic illness management.',
  agenda:['1:00 PM – Common Chronic Illnesses in School-Age Children','1:40 PM – Health Action Plan Workshop','2:20 PM – Family Communication Strategies','2:50 PM – Closing'],
  date:'September 19, 2026',time:'1:00 PM – 3:00 PM',duration:'2 hours',
  venue:'Microsoft Teams',isOnline:true,meetingLink:'https://teams.microsoft.com/l/meetup-join/chronic',
  targetParticipants:'Teachers, school nurses, guidance counselors',
  requirements:'None',
  materials:[{label:'Health Action Plan Template',link:'#'},{label:'Family Communication Letter Template',link:'#'}],
  capacity:40,seatsTakenBase:14,
  reviews:[{name:'Liza P.',role:'Grade 2 Teacher · Batangas',rating:5,text:'The HAP template was exactly what I needed for my student with asthma.'}]
},
differentiatedinstruction:{id:'differentiatedinstruction',title:'Differentiated Instruction in Practice',category:'Workshop',color:'#0277BD',bg:'#E1F5FE',icon:'fa-lightbulb',
  desc:'A hands-on workshop where teachers redesign a real lesson plan using differentiated instruction principles for students with intellectual disabilities.',
  objectives:['Apply task analysis to break down a classroom activity','Redesign one lesson using tiered instruction','Practice giving concrete, step-by-step directions'],
  speaker:'Prof. Mario Santos',speakerBio:'Curriculum specialist focused on differentiated and universal design for learning approaches.',
  agenda:['9:00 AM – Principles of Differentiated Instruction','9:30 AM – Task Analysis Exercise','10:15 AM – Lesson Redesign Workshop','11:15 AM – Group Sharing and Feedback','11:45 AM – Closing'],
  date:'September 23, 2026',time:'9:00 AM – 11:45 AM',duration:'2 hours 45 minutes',
  venue:'Zoom',isOnline:true,meetingLink:'https://zoom.us/j/2000000004',
  targetParticipants:'General education and SPED teachers, all grade levels',
  requirements:'Bring one existing lesson plan to redesign during the workshop',
  materials:[{label:'Task Analysis Worksheet',link:'#'},{label:'Tiered Lesson Planning Template',link:'#'}],
  capacity:35,seatsTakenBase:22,
  reviews:[{name:'Ella R.',role:'SPED Teacher · Quezon City',rating:5,text:'Left with an actual redesigned lesson ready to use on Monday.'}]
},
dyslexiafriendly:{id:'dyslexiafriendly',title:'Dyslexia-Friendly Teaching Techniques',category:'Seminar',color:'#1565C0',bg:'#E3F2FD',icon:'fa-book-reader',
  desc:'A seminar introducing structured literacy and multi-sensory reading strategies for students with dyslexia and other learning disabilities.',
  objectives:['Understand the neurological basis of dyslexia','Learn multi-sensory reading techniques','Design simple classroom accommodations for reading tasks'],
  speaker:'Dr. Patricia Dela Cruz',speakerBio:'Reading specialist trained in structured literacy approaches for students with learning disabilities.',
  agenda:['9:00 AM – Understanding Dyslexia','9:45 AM – Multi-Sensory Reading Demo','10:30 AM – Classroom Accommodation Planning','11:15 AM – Q&A and Closing'],
  date:'September 26, 2026',time:'9:00 AM – 11:30 AM',duration:'2 hours 30 minutes',
  venue:'Google Meet',isOnline:true,meetingLink:'https://meet.google.com/xyz-dyslexia',
  targetParticipants:'Elementary teachers, reading coordinators, SPED teachers',
  requirements:'None',
  materials:[{label:'Multi-Sensory Reading Activity Guide',link:'#'},{label:'Reading Accommodation Checklist',link:'#'}],
  capacity:40,seatsTakenBase:16,
  reviews:[{name:'Grace M.',role:'Grade 4 Teacher · Cavite',rating:5,text:'Finally understand why some of my students struggle even when they try hard.'}]
},
commfriendlyclassroom:{id:'commfriendlyclassroom',title:'Building Communication-Friendly Classrooms',category:'Webinar',color:'#00838F',bg:'#E0F7FA',icon:'fa-comment-dots',
  desc:'Practical strategies for supporting students with speech and language disabilities, including stuttering, articulation, and language disorders.',
  objectives:['Reduce communication anxiety in the classroom','Offer alternative ways for students to participate','Know when to refer to a speech-language pathologist'],
  speaker:'Prof. Ana Bautista, SLP',speakerBio:'Licensed speech-language pathologist consulting for public schools on communication-friendly classroom design.',
  agenda:['1:00 PM – Types of Speech and Language Disorders','1:40 PM – Communication-Friendly Strategies','2:20 PM – Referral Pathways','2:50 PM – Closing'],
  date:'September 30, 2026',time:'1:00 PM – 3:00 PM',duration:'2 hours',
  venue:'Zoom',isOnline:true,meetingLink:'https://zoom.us/j/2000000005',
  targetParticipants:'All teachers, especially early elementary',
  requirements:'None',
  materials:[{label:'Communication Strategies Handout',link:'#'},{label:'SLP Referral Note Template',link:'#'}],
  capacity:35,seatsTakenBase:11,
  reviews:[{name:'Liza P.',role:'Grade 2 Teacher · Batangas',rating:5,text:'Gave me patience and practical tools for my student who stutters.'}]
},
iepplanning:{id:'iepplanning',title:'Collaborative IEP Planning',category:'Workshop',color:'#5E35B1',bg:'#EDE7F6',icon:'fa-layer-group',
  desc:'A team-based workshop on writing effective, realistic Individualized Education Plans for students with multiple or complex disabilities.',
  objectives:['Write SMART IEP goals','Practice collaborative team meeting roleplay','Learn to monitor and revise IEP progress'],
  speaker:'Dr. Rowena Lim',speakerBio:'Special education coordinator with extensive experience facilitating IEP teams across multiple school divisions.',
  agenda:['9:00 AM – What Makes a Strong IEP','9:40 AM – SMART Goal Writing Exercise','10:30 AM – Team Meeting Roleplay','11:20 AM – Monitoring and Review','11:50 AM – Closing'],
  date:'October 3, 2026',time:'9:00 AM – 12:00 PM',duration:'3 hours',
  venue:'Microsoft Teams',isOnline:true,meetingLink:'https://teams.microsoft.com/l/meetup-join/iep',
  targetParticipants:'SPED teachers, general education teachers, guidance counselors, school administrators',
  requirements:'A sample student profile (fictional or anonymized) to practice writing goals for',
  materials:[{label:'SMART IEP Goal Worksheet',link:'#'},{label:'IEP Team Meeting Agenda Template',link:'#'}],
  capacity:30,seatsTakenBase:19,
  reviews:[{name:'Ella R.',role:'SPED Teacher · Quezon City',rating:5,text:'The roleplay portion made the whole IEP process feel much less intimidating.'}]
},
atshowcase:{id:'atshowcase',title:'Assistive Technology Showcase',category:'Webinar',color:'#2E7D32',bg:'#E8F5E9',icon:'fa-person-walking',
  desc:'A live showcase of low-cost and free assistive technology tools that support students with cerebral palsy and other motor differences in the classroom.',
  objectives:['Explore free and low-cost assistive technology options','See live demonstrations of adapted writing and communication tools','Match specific tools to specific student needs'],
  speaker:'Dr. Jerome Aquino, PT',speakerBio:'Physical therapist and assistive technology consultant supporting inclusive classrooms nationwide.',
  agenda:['10:00 AM – Introduction to Assistive Technology','10:20 AM – Live Tool Demonstrations','11:10 AM – Matching Tools to Student Needs','11:40 AM – Q&A and Closing'],
  date:'October 7, 2026',time:'10:00 AM – 12:00 PM',duration:'2 hours',
  venue:'Zoom',isOnline:true,meetingLink:'https://zoom.us/j/2000000006',
  targetParticipants:'Teachers of students with physical disabilities, SPED teachers, occupational therapists',
  requirements:'None',
  materials:[{label:'Assistive Technology Resource List',link:'#'},{label:'Tool-Matching Worksheet',link:'#'}],
  capacity:40,seatsTakenBase:9,
  reviews:[{name:'Mario P.',role:'Grade 3 Teacher · Iloilo City',rating:5,text:'I had no idea most of these tools were free. Extremely useful session.'}]
},
downsyndromestrengths:{id:'downsyndromestrengths',title:'Strengths-Based Teaching for Down Syndrome',category:'Seminar',color:'#E65100',bg:'#FFF3E0',icon:'fa-heart',
  desc:'A seminar on building an inclusive classroom around the visual learning strengths and social skills of students with Down syndrome.',
  objectives:['Identify common strengths in students with Down syndrome','Design visual and repetition-based lesson strategies','Build a peer buddy system for social inclusion'],
  speaker:'Ms. Grace Abad, SPED',speakerBio:'SPED teacher and inclusion advocate with over a decade of experience teaching students with Down syndrome.',
  agenda:['9:00 AM – Understanding Down Syndrome','9:40 AM – Visual Learning Strategies','10:20 AM – Peer Buddy System Design','10:50 AM – Closing and Certificate Instructions'],
  date:'October 10, 2026',time:'9:00 AM – 11:00 AM',duration:'2 hours',
  venue:'Google Meet',isOnline:true,meetingLink:'https://meet.google.com/xyz-downsyn',
  targetParticipants:'Elementary teachers, SPED teachers, guidance counselors',
  requirements:'None',
  materials:[{label:'Visual Schedule Template',link:'#'},{label:'Peer Buddy Program Guide',link:'#'}],
  capacity:35,seatsTakenBase:13,
  reviews:[{name:'Jennifer A.',role:'School Principal · Davao del Sur',rating:5,text:'Loved the emphasis on strengths rather than limitations.'}]
},
adhdclassroom:{id:'adhdclassroom',title:'Classroom Management for ADHD Learners',category:'Webinar',color:'#F57F17',bg:'#FFFDE7',icon:'fa-bolt',
  desc:'A webinar on structuring routines, seating, and positive behavior support systems for students with ADHD.',
  objectives:['Design ADHD-friendly classroom routines and seating','Apply positive behavior reinforcement techniques','Build a simple token economy system'],
  speaker:'Dr. Lito Fernandez',speakerBio:'Behavioral specialist who has trained teachers nationwide on ADHD-friendly classroom management.',
  agenda:['1:00 PM – Understanding ADHD Behavior','1:40 PM – Structuring Routines and Seating','2:20 PM – Positive Behavior Support Systems','2:50 PM – Closing'],
  date:'October 14, 2026',time:'1:00 PM – 3:00 PM',duration:'2 hours',
  venue:'Zoom',isOnline:true,meetingLink:'https://zoom.us/j/2000000007',
  targetParticipants:'General education teachers, all grade levels',
  requirements:'None',
  materials:[{label:'Classroom Routine Planning Sheet',link:'#'},{label:'Token Economy Starter Kit',link:'#'}],
  capacity:45,seatsTakenBase:33,
  reviews:[{name:'Grace M.',role:'Grade 4 Teacher · Cavite',rating:5,text:'My classroom transitions are so much smoother now.'}]
},
seizuresafety:{id:'seizuresafety',title:'Seizure Safety & Emergency Response',category:'Workshop',color:'#AD1457',bg:'#FCE4EC',icon:'fa-brain',
  desc:'A hands-on workshop teaching correct seizure first aid response and how to build a classroom emergency plan for students with epilepsy or other neurological conditions.',
  objectives:['Correctly demonstrate seizure first aid steps','Build a classroom emergency response plan','Address common myths and stigma around seizures'],
  speaker:'Dr. Noel Espiritu',speakerBio:'Neurology-trained school health consultant who has led seizure safety trainings for over 50 schools.',
  agenda:['9:00 AM – Types of Seizures','9:30 AM – Seizure First Aid Practice','10:15 AM – Emergency Plan Development','10:50 AM – Myths, Stigma, and Peer Education','11:20 AM – Closing'],
  date:'October 17, 2026',time:'9:00 AM – 11:30 AM',duration:'2 hours 30 minutes',
  venue:'Microsoft Teams',isOnline:true,meetingLink:'https://teams.microsoft.com/l/meetup-join/seizure',
  targetParticipants:'All teachers, school nurses, PE teachers',
  requirements:'None',
  materials:[{label:'Seizure First Aid Checklist',link:'#'},{label:'Classroom Emergency Plan Template',link:'#'}],
  capacity:50,seatsTakenBase:27,
  reviews:[{name:'Ronald D.',role:'SPED Teacher · Cebu City',rating:5,text:'Every teacher should take this. I feel prepared now, not scared.'}]
},
earlyintervention:{id:'earlyintervention',title:'Early Intervention Strategies',category:'Seminar',color:'#388E3C',bg:'#E8F5E9',icon:'fa-seedling',
  desc:'A seminar on recognizing developmental red flags early and applying timely, effective intervention strategies in the classroom.',
  objectives:['Recognize developmental milestones and red flags','Apply early intervention classroom strategies','Build stronger family partnerships for consistent support'],
  speaker:'Dr. Pia Navarro',speakerBio:'Child development specialist focused on early identification and intervention in school settings.',
  agenda:['9:00 AM – Developmental Milestones Overview','9:40 AM – Recognizing Red Flags','10:20 AM – Early Intervention Strategies','10:50 AM – Family Partnership Building','11:20 AM – Closing'],
  date:'October 21, 2026',time:'9:00 AM – 11:30 AM',duration:'2 hours 30 minutes',
  venue:'Zoom',isOnline:true,meetingLink:'https://zoom.us/j/2000000008',
  targetParticipants:'Kindergarten and early elementary teachers',
  requirements:'None',
  materials:[{label:'Developmental Milestone Checklist',link:'#'},{label:'Early Intervention Strategy Guide',link:'#'}],
  capacity:40,seatsTakenBase:15,
  reviews:[{name:'Liza P.',role:'Grade 2 Teacher · Batangas',rating:5,text:'Wish I had this training years ago — catching things early makes such a difference.'}]
},
tbisupport:{id:'tbisupport',title:'Supporting Students After Brain Injury',category:'Webinar',color:'#BF360C',bg:'#FBE9E7',icon:'fa-head-side-virus',
  desc:'A webinar on planning a gradual, supportive school re-entry for students recovering from traumatic brain injury.',
  objectives:['Understand common effects of TBI on learning and behavior','Design a gradual re-entry schedule','Coordinate effectively with parents and healthcare providers'],
  speaker:'Dr. Manuel Cruz',speakerBio:'Rehabilitation medicine specialist who consults with schools on pediatric brain injury recovery and re-entry planning.',
  agenda:['1:00 PM – Understanding TBI in Children','1:40 PM – Gradual Re-Entry Planning','2:20 PM – Coordinating with Families and Providers','2:50 PM – Closing'],
  date:'October 24, 2026',time:'1:00 PM – 3:00 PM',duration:'2 hours',
  venue:'Google Meet',isOnline:true,meetingLink:'https://meet.google.com/xyz-tbi',
  targetParticipants:'Teachers, guidance counselors, school administrators',
  requirements:'None',
  materials:[{label:'Gradual Re-Entry Schedule Template',link:'#'},{label:'TBI Accommodation Guide',link:'#'}],
  capacity:35,seatsTakenBase:8,
  reviews:[{name:'Mario P.',role:'Grade 3 Teacher · Iloilo City',rating:5,text:'Very compassionate approach to a topic I knew very little about.'}]
},
dignityaccess:{id:'dignityaccess',title:'Dignity & Access in the Classroom',category:'Seminar',color:'#1565C0',bg:'#E3F2FD',icon:'fa-person-cane',
  desc:'A seminar on ensuring full physical access and personal dignity for students with spinal cord injuries and other significant mobility needs.',
  objectives:['Audit classroom and school facilities for physical access','Handle personal care needs with privacy and dignity','Maintain high academic expectations regardless of physical needs'],
  speaker:'Dr. Ryan Torres, PT',speakerBio:'Physical therapist specializing in school reintegration for students with spinal cord injuries.',
  agenda:['9:00 AM – Understanding Spinal Cord Injury','9:40 AM – Facility Access Audit','10:20 AM – Dignity and Privacy in Practice','10:50 AM – Closing'],
  date:'October 28, 2026',time:'9:00 AM – 11:00 AM',duration:'2 hours',
  venue:'Zoom',isOnline:true,meetingLink:'https://zoom.us/j/2000000009',
  targetParticipants:'Teachers, school facility coordinators, principals',
  requirements:'None',
  materials:[{label:'Facility Accessibility Audit Form',link:'#'},{label:'Dignity in Practice Guide',link:'#'}],
  capacity:30,seatsTakenBase:6,
  reviews:[{name:'Ella R.',role:'SPED Teacher · Quezon City',rating:5,text:'A respectful, thorough look at a topic that is often overlooked.'}]
},
progressivedisabilities:{id:'progressivedisabilities',title:'Adapting to Progressive Disabilities',category:'Webinar',color:'#00695C',bg:'#E0F2F1',icon:'fa-dumbbell',
  desc:'A webinar on anticipating and adapting classroom support as a student\'s condition changes over time, using muscular dystrophy as a case study.',
  objectives:['Understand the progressive nature of conditions like muscular dystrophy','Anticipate and plan for changing physical needs','Provide emotional support alongside physical accommodation'],
  speaker:'Dr. Cecilia Ramos',speakerBio:'Pediatric neurologist who works with families and schools supporting children with progressive muscular conditions.',
  agenda:['1:00 PM – Understanding Progressive Conditions','1:40 PM – Planning for Changing Needs','2:20 PM – Emotional Support Strategies','2:50 PM – Closing'],
  date:'November 4, 2026',time:'1:00 PM – 3:00 PM',duration:'2 hours',
  venue:'Microsoft Teams',isOnline:true,meetingLink:'https://teams.microsoft.com/l/meetup-join/progressive',
  targetParticipants:'Teachers, SPED teachers, guidance counselors',
  requirements:'None',
  materials:[{label:'Progressive Needs Planning Sheet',link:'#'},{label:'Emotional Support Conversation Guide',link:'#'}],
  capacity:30,seatsTakenBase:11,
  reviews:[{name:'Grace M.',role:'Grade 4 Teacher · Cavite',rating:5,text:'Thoughtful and prepared me to support a student whose needs will keep changing.'}]
},
seizurefirstaidcert:{id:'seizurefirstaidcert',title:'Seizure First Aid Certification',category:'Workshop',color:'#AD1457',bg:'#FCE4EC',icon:'fa-certificate',
  desc:'An extended, certification-track workshop combining seizure first aid practice with a short competency check, for teachers who want a formal first aid credential.',
  objectives:['Demonstrate correct seizure first aid technique under observation','Pass a short competency check','Receive a certification valid for classroom emergency response'],
  speaker:'Dr. Noel Espiritu',speakerBio:'Neurology-trained school health consultant who has led seizure safety trainings for over 50 schools.',
  agenda:['9:00 AM – Review of Seizure Types and First Aid','9:45 AM – Supervised Practice Stations','10:45 AM – Competency Check','11:15 AM – Certification and Closing'],
  date:'November 7, 2026',time:'9:00 AM – 11:30 AM',duration:'2 hours 30 minutes',
  venue:'Zoom',isOnline:true,meetingLink:'https://zoom.us/j/2000000010',
  targetParticipants:'Teachers, school nurses, PE teachers seeking formal certification',
  requirements:'Completion of Seizure Safety & Emergency Response webinar recommended',
  materials:[{label:'Certification Study Guide',link:'#'},{label:'Practice Station Instructions',link:'#'}],
  capacity:25,seatsTakenBase:25,
  reviews:[{name:'Ronald D.',role:'SPED Teacher · Cebu City',rating:5,text:'Having an actual certification, not just a seminar, feels much more official.'}]
},
physicalaccessbullying:{id:'physicalaccessbullying',title:'Physical Accessibility & Anti-Bullying',category:'Seminar',color:'#283593',bg:'#E8EAF6',icon:'fa-child-reaching',
  desc:'A seminar on making classrooms physically accessible for students with dwarfism and proactively preventing teasing and bullying.',
  objectives:['Apply simple, low-cost physical accommodations','Recognize and respond to teasing and staring','Build a classroom culture that respects all body types'],
  speaker:'Ms. Arlene Santos',speakerBio:'Inclusive education advocate and consultant on physical accessibility and anti-bullying programs in schools.',
  agenda:['9:00 AM – Understanding Dwarfism','9:30 AM – Physical Accommodation Planning','10:10 AM – Anti-Bullying Response Strategies','10:50 AM – Closing'],
  date:'November 11, 2026',time:'9:00 AM – 11:00 AM',duration:'2 hours',
  venue:'Google Meet',isOnline:true,meetingLink:'https://meet.google.com/xyz-dwarfism',
  targetParticipants:'Elementary teachers, guidance counselors',
  requirements:'None',
  materials:[{label:'Physical Access Checklist',link:'#'},{label:'Anti-Bullying Response Plan Template',link:'#'}],
  capacity:35,seatsTakenBase:10,
  reviews:[{name:'Liza P.',role:'Grade 2 Teacher · Batangas',rating:5,text:'Great practical tips and a strong message about respect for all students.'}]
}
};
let eventState={};
let eventsViewTab='upcoming';
function parseEventDate(ev){const d=new Date(ev.date+' '+(ev.time.split('–')[0]||'').trim());return isNaN(d)?new Date(ev.date):d;}
function isEventPast(ev){const now=new Date();const d=new Date(ev.date);d.setHours(23,59,59);return d<now;}
function seatsRemaining(ev,evId){const st=eventState[evId]||{};const mine=st.registered?1:0;return Math.max(0,ev.capacity-ev.seatsTakenBase-mine);}
function switchEventsTab(tab){eventsViewTab=tab;document.getElementById('ev-tab-upcoming').classList.toggle('tg-active',tab==='upcoming');document.getElementById('ev-tab-upcoming').style.background=tab==='upcoming'?'var(--blue)':'';document.getElementById('ev-tab-upcoming').style.color=tab==='upcoming'?'#fff':'';document.getElementById('ev-tab-past').classList.toggle('tg-active',tab==='past');document.getElementById('ev-tab-past').style.background=tab==='past'?'var(--blue)':'';document.getElementById('ev-tab-past').style.color=tab==='past'?'#fff':'';renderEvents();}
function initEventState(){Object.keys(LIVE_EVENTS).forEach(id=>{if(!eventState[id]){eventState[id]={registered:false,attended:false,certified:false,waitlisted:false};}});}
function loadEventState(){if(currentUser){try{eventState=JSON.parse(localStorage.getItem('ie_events_'+currentUser.email)||'{}');}catch(e){eventState={};}initEventState();}}
function saveEventState(){if(currentUser){try{localStorage.setItem('ie_events_'+currentUser.email,JSON.stringify(eventState));}catch(e){}}}
function renderEvents(){const grid=document.getElementById('events-grid');if(!grid)return;loadEventState();const searchEl=document.getElementById('ev-search'),catEl=document.getElementById('ev-category'),sortEl=document.getElementById('ev-sort');const q=(searchEl?searchEl.value:'').trim().toLowerCase();const cat=catEl?catEl.value:'all';const sort=sortEl?sortEl.value:'date-asc';let list=Object.values(allLiveEvents()).filter(ev=>{const past=isEventPast(ev);if(eventsViewTab==='upcoming'&&past)return false;if(eventsViewTab==='past'&&!past)return false;if(cat!=='all'&&ev.category!==cat)return false;if(q&&!(ev.title.toLowerCase().includes(q)||ev.desc.toLowerCase().includes(q)||ev.category.toLowerCase().includes(q)))return false;return true;});list.sort((a,b)=>{if(sort==='title')return a.title.localeCompare(b.title);const da=parseEventDate(a),db=parseEventDate(b);return sort==='date-desc'?db-da:da-db;});if(list.length===0){grid.innerHTML='';document.getElementById('events-empty').style.display='block';}else{document.getElementById('events-empty').style.display='none';grid.innerHTML=list.map(ev=>eventCard(ev)).join('');}}
function eventCard(ev){const st=currentUser?(eventState[ev.id]||{}):{};const past=isEventPast(ev);const seatsLeft=seatsRemaining(ev,ev.id);const full=seatsLeft<=0&&!st.registered;let footer='';
if(!currentUser){footer=`<button class="btn-full btn-locked" onclick="openModal('loginModal')"><i class="fa-solid fa-lock"></i> Login to Register</button>`;}
else if(st.certified){footer=`<button class="btn-full btn-continue" onclick="openEvent('${ev.id}')"><i class="fa-solid fa-award"></i> View Certificate</button>`;}
else if(st.attended){footer=`<button class="btn-full btn-continue" onclick="openEvent('${ev.id}')"><i class="fa-solid fa-circle-check"></i> Give Feedback</button>`;}
else if(st.waitlisted){footer=`<button class="btn-full btn-continue" onclick="openEvent('${ev.id}')" style="background:var(--yellow);color:var(--blue-dark);box-shadow:var(--shadow-yellow)"><i class="fa-solid fa-hourglass-half"></i> On Waitlist</button>`;}
else if(st.registered){footer=`<button class="btn-full btn-continue" onclick="openEvent('${ev.id}')"><i class="fa-solid fa-video"></i> View / Join Event</button>`;}
else if(past){footer=`<button class="btn-full btn-locked" onclick="openEvent('${ev.id}')"><i class="fa-solid fa-clock-rotate-left"></i> Event Ended</button>`;}
else if(full){footer=`<button class="btn-full btn-enroll" onclick="openEvent('${ev.id}')" style="background:var(--purple)"><i class="fa-solid fa-circle-info"></i> View Details</button>`;}
else{footer=`<button class="btn-full btn-enroll" onclick="openEvent('${ev.id}')"><i class="fa-solid fa-circle-info"></i> View Details</button>`;}
const seatsBadge=!past?`<span style="display:inline-flex;align-items:center;gap:5px"><i class="fa-solid fa-chair"></i>${full?'Full — Waitlist Open':seatsLeft+' seats left'}</span>`:'';
return`<div class="sem-card"><div class="sem-card-header"><div class="sem-tag" style="background:${ev.bg};color:${ev.color}">${ev.category}</div><h3>${ev.title}</h3><p>${ev.desc}</p></div><div class="sem-card-meta"><span><i class="fa-solid fa-user-tie"></i>${ev.speaker}</span><span><i class="fa-solid ${ev.isOnline?'fa-video':'fa-location-dot'}"></i>${ev.venue}</span></div><div class="sem-card-meta" style="padding-top:0"><span><i class="fa-solid fa-calendar"></i>${ev.date}</span><span><i class="fa-solid fa-clock"></i>${ev.time}</span></div><div class="sem-card-meta" style="padding-top:0;color:${full?'var(--red)':'var(--muted)'}">${seatsBadge}</div><div class="sem-card-footer">${footer}</div></div>`;}
async function openEvent(evId){if(!currentUser){openModal('loginModal');return;}const ev=findLiveEvent(evId);if(!ev)return;loadEventState();try{ if(typeof loadEventsFromSupabase==='function') await loadEventsFromSupabase(); }catch(e){}const st=eventState[evId]||{};const past=isEventPast(ev);const seatsLeft=seatsRemaining(ev,evId);const full=seatsLeft<=0&&!st.registered;document.getElementById('event-modal-title').innerHTML=`<i class="fa-solid ${ev.icon}"></i> ${ev.title}`;
let statusBadge=st.certified?`<span class="mod-badge badge-done">✅ Certified</span>`:st.attended?`<span class="mod-badge badge-inprog">📝 Awaiting Feedback</span>`:st.waitlisted?`<span class="mod-badge" style="background:#FEF3C7;color:#92400E;border:1.5px solid #FDE68A">⏳ Waitlisted</span>`:st.registered?`<span class="mod-badge badge-inprog">📝 Registered</span>`:past?`<span class="mod-badge badge-locked">Event Ended</span>`:`<span class="mod-badge badge-avail">Not Registered</span>`;
let html=`<div style="background:${ev.bg};border-radius:12px;padding:18px 20px;margin-bottom:24px;display:flex;align-items:center;gap:16px;flex-wrap:wrap"><div style="width:54px;height:54px;border-radius:12px;background:#fff;display:flex;align-items:center;justify-content:center;font-size:1.5rem;color:${ev.color};flex-shrink:0"><i class="fa-solid ${ev.icon}"></i></div><div style="flex:1;min-width:200px"><h3 style="font-family:var(--font-h);font-size:1rem;color:var(--blue-dark)">${ev.title}</h3><p style="font-size:.8rem;color:var(--muted)"><i class="fa-solid fa-user-tie"></i> ${ev.speaker} &nbsp;|&nbsp; <i class="fa-solid fa-calendar"></i> ${ev.date} &nbsp;|&nbsp; <i class="fa-solid fa-clock"></i> ${ev.time}</p></div>${statusBadge}</div>`;
html+=`<div class="mod-card" style="margin-bottom:16px"><div class="mod-header"><div class="mod-title"><i class="fa-solid fa-user-tie"></i> Speaker / Facilitator</div></div><p style="font-size:.9rem;color:var(--muted)"><strong style="color:var(--text)">${ev.speaker}.</strong> ${ev.speakerBio}</p></div>`;
html+=`<div class="mod-card" style="margin-bottom:16px"><div class="mod-header"><div class="mod-title"><i class="fa-solid fa-bullseye"></i> Event Objectives</div></div><ul class="mod-topics">${ev.objectives.map(o=>`<li>${o}</li>`).join('')}</ul></div>`;
html+=`<div class="mod-card" style="margin-bottom:16px"><div class="mod-header"><div class="mod-title"><i class="fa-solid fa-list-check"></i> Agenda</div><span class="mod-badge badge-avail">${ev.duration}</span></div><ul class="mod-topics">${ev.agenda.map(a=>`<li>${a}</li>`).join('')}</ul></div>`;
html+=`<div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:16px">
<div class="mod-card" style="margin-bottom:0"><div class="mod-title" style="margin-bottom:10px"><i class="fa-solid fa-users"></i> Target Participants</div><p style="font-size:.9rem;color:var(--muted)">${ev.targetParticipants}</p></div>
<div class="mod-card" style="margin-bottom:0"><div class="mod-title" style="margin-bottom:10px"><i class="fa-solid fa-clipboard-list"></i> Requirements</div><p style="font-size:.9rem;color:var(--muted)">${ev.requirements}</p></div>
</div>`;
html+=`<div class="mod-card" style="margin-bottom:16px"><div class="mod-header"><div class="mod-title"><i class="fa-solid fa-chair"></i> Seats</div><span class="mod-badge ${full?'badge-locked':'badge-avail'}">${full?'Full — Waitlist Open':seatsLeft+' of '+ev.capacity+' seats left'}</span></div>${past?'<p style="font-size:.85rem;color:var(--muted)">This event has already taken place.</p>':''}</div>`;
html+=`<div class="mod-card" style="margin-bottom:16px"><div class="mod-header"><div class="mod-title"><i class="fa-solid fa-video"></i> Join Live Event</div><span class="mod-badge ${st.registered?'badge-avail':'badge-locked'}">${ev.venue}</span></div>`;
if(st.waitlisted){html+=`<p style="font-size:.88rem;color:#92400E;margin-bottom:12px"><i class="fa-solid fa-hourglass-half"></i> You're on the waitlist. The meeting link unlocks if a seat opens up.</p>`;}
else if(!st.registered){html+=`<p style="font-size:.88rem;color:var(--muted);margin-bottom:12px">Register for this event to unlock the meeting link.</p>`;}
else{html+=`<p style="font-size:.88rem;color:var(--muted);margin-bottom:12px">You're registered! Join at the scheduled date and time using the link below.</p><div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center"><a href="${ev.meetingLink}" target="_blank" class="res-btn"><i class="fa-solid fa-arrow-up-right-from-square"></i> Open Meeting Link (${ev.venue})</a><a href="javascript:void(0)" onclick="downloadEventICS('${evId}')" class="res-btn"><i class="fa-solid fa-calendar-plus"></i> Add to Calendar</a><a href="javascript:void(0)" onclick="cancelEventRegistration('${evId}')" class="res-btn" style="background:#FEE2E2;color:#991B1B"><i class="fa-solid fa-xmark"></i> Cancel Registration</a></div>`;}
html+=`</div>`;
const canAccessMaterials = !!(st.registered || st.attended || st.certified);
html+=`<div class="mod-card" style="margin-bottom:16px"><div class="mod-header"><div class="mod-title"><i class="fa-solid fa-file-arrow-down"></i> Event Materials</div><span class="mod-badge ${canAccessMaterials?'badge-avail':'badge-locked'}">${canAccessMaterials?'Unlocked':'Locked'}</span></div><div class="mod-resources">${(ev.materials||[]).map(m=>canAccessMaterials?`<a href="${m.link}" target="_blank" class="res-btn"><i class="fa-solid fa-file-arrow-down"></i>${m.label}</a>`:`<span class="res-btn" style="cursor:not-allowed;opacity:.5"><i class="fa-solid fa-lock"></i>${m.label}</span>`).join('')}</div></div>`;
if(!st.registered&&!st.waitlisted&&!past){html+=`<div style="text-align:center;margin-top:4px;margin-bottom:16px"><button onclick="openEventRegistrationForm('${evId}')" style="background:${full?'var(--purple)':'var(--blue)'};color:#fff;padding:14px 44px;border-radius:12px;font-weight:800;font-size:1rem;border:none;cursor:pointer;display:inline-flex;align-items:center;gap:9px;box-shadow:var(--shadow-3d)"><i class="fa-solid ${full?'fa-hourglass-half':'fa-user-plus'}"></i> ${full?'Join Waitlist':'Register'}</button></div>`;}
else if(st.waitlisted){html+=`<div class="mod-card" style="margin-bottom:16px"><p style="font-size:.88rem;color:var(--muted);text-align:center;margin:0">You're on the waitlist for this event. We'll notify registered teachers if a seat opens up.</p></div>`;}
if(ev.reviews&&ev.reviews.length){html+=`<div class="mod-card" style="margin-bottom:0"><div class="mod-header"><div class="mod-title"><i class="fa-solid fa-comment-dots"></i> Teacher Reviews</div></div>${ev.reviews.map(r=>`<div style="padding:12px 0;border-bottom:1px solid var(--border)"><div style="color:#F59E0B;font-size:.85rem;margin-bottom:4px">${"★".repeat(r.rating)}${"☆".repeat(5-r.rating)}</div><p style="font-size:.88rem;color:var(--text);font-style:italic;margin-bottom:6px">"${r.text}"</p><p style="font-size:.78rem;color:var(--muted);font-weight:700">${r.name} · ${r.role}</p></div>`).join("")}${st.feedback?`<div style="padding:12px 0"><div style="color:#F59E0B;font-size:.85rem;margin-bottom:4px">${"★".repeat(st.feedback.rating)}${"☆".repeat(5-st.feedback.rating)}</div><p style="font-size:.88rem;color:var(--text);font-style:italic;margin-bottom:6px">${st.feedback.comment?`"${st.feedback.comment}"`:"(No comment left)"}</p><p style="font-size:.78rem;color:var(--muted);font-weight:700">${currentUser.name} · You</p></div>`:""}</div>`;}
document.getElementById('event-modal-body').innerHTML=html;openModal('eventModal');}
let feedbackRating=0;
function setFeedbackRating(n){feedbackRating=n;document.querySelectorAll('#ev-fb-stars i').forEach(el=>{el.style.color=+el.dataset.star<=n?'#F59E0B':'var(--border)';});}
function submitEventFeedback(evId){const comment=(document.getElementById('ev-fb-comment')||{}).value||'';if(feedbackRating===0){toast('Please select a star rating first.','error');return;}eventState[evId].feedback={rating:feedbackRating,comment:comment.trim()};eventState[evId].certified=true;if(!eventState[evId].certifiedAt)eventState[evId].certifiedAt=new Date().toISOString();saveEventState();syncEventCertificate(evId);feedbackRating=0;renderEvents();openEvent(evId);toast('Thanks for your feedback! Certificate unlocked.','success');}
function registerEvent(evId){
  const ev=findLiveEvent(evId);
  if(!ev){ console.warn('[IncluEd] registerEvent: no event for id', evId); return; }
  if(!eventState[evId])eventState[evId]={registered:false,attended:false,certified:false,waitlisted:false};
  const full=seatsRemaining(ev,evId)<=0;
  const already=!!(eventState[evId].registered||eventState[evId].waitlisted);
  if(already){ try{renderEvents();openEvent(evId);}catch(e){} toast('You are already registered for '+ev.title+'.','info'); return; }
  if(full){eventState[evId].waitlisted=true;}else{eventState[evId].registered=true;}
  // Remember WHEN this teacher first joined, so a later catch-up re-push stores
  // the real join time instead of the time of the re-push.
  if(!eventState[evId].registeredAt)eventState[evId].registeredAt=new Date().toISOString();
  saveEventState();
  // Push to Supabase FIRST, before any re-render. A rendering error further down
  // must never be able to skip the database write, which is exactly what left
  // this button localStorage-only and the admin list empty.
  syncEventRegistration(evId);
  try{renderEvents();openEvent(evId);}catch(e){console.warn('[IncluEd] event view refresh failed:',e);}
  toast(already?'You are already registered for '+ev.title+'.':(full?'Event full — added to waitlist for ':'Registered for ')+ev.title+'!','success');
}
let pendingEventRegId=null;
function openEventRegistrationForm(evId){pendingEventRegId=evId;const ev=findLiveEvent(evId);if(!ev)return;const full=seatsRemaining(ev,evId)<=0;document.getElementById('event-reg-title').innerHTML=`<i class="fa-solid fa-user-plus"></i> ${full?'Join Waitlist':'Register'} — ${ev.title}`;document.getElementById('event-reg-subtitle').textContent=`${ev.date} · ${ev.time} · ${ev.venue}`;const nameParts=(currentUser.name||'').trim().split(/\s+/);document.getElementById('er-fname').value=nameParts[0]||'';document.getElementById('er-lname').value=nameParts.slice(1).join(' ')||'';document.getElementById('er-email').value=currentUser.email||'';document.getElementById('er-phone').value=currentUser.contactNumber||'';const err=document.getElementById('er-error');if(err)err.style.display='none';const btn=document.getElementById('er-submit-btn');if(btn)btn.innerHTML=full?'<i class="fa-solid fa-hourglass-half"></i> Join Waitlist':'<i class="fa-solid fa-user-plus"></i> Register Now';closeModal('eventModal');openModal('eventRegModal');}
function submitEventRegistration(){const err=document.getElementById('er-error');function showErr(m){if(err){err.textContent=m;err.style.display='block';}}if(err)err.style.display='none';const fn=document.getElementById('er-fname').value.trim();const ln=document.getElementById('er-lname').value.trim();const email=document.getElementById('er-email').value.trim();const phone=document.getElementById('er-phone').value.trim();if(!fn)return showErr('Please enter your first name.');if(!ln)return showErr('Please enter your last name.');if(!email||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))return showErr('Please enter a valid email address.');if(!phone||!/^[0-9+\-\s()]{7,15}$/.test(phone))return showErr('Please enter a valid phone number.');const evId=pendingEventRegId;if(!evId)return;if(!eventState[evId])eventState[evId]={registered:false,attended:false,certified:false,waitlisted:false};eventState[evId].registrant={firstName:fn,lastName:ln,email,phone};saveEventState();closeModal('eventRegModal');registerEvent(evId);}
function downloadEventICS(evId){const ev=LIVE_EVENTS[evId];const start=parseEventDate(ev);const timeParts=ev.time.split('–');const endTimeStr=(timeParts[1]||timeParts[0]).trim();const end=new Date(ev.date+' '+endTimeStr);const fmt=d=>{if(isNaN(d))d=new Date();return d.getFullYear()+String(d.getMonth()+1).padStart(2,'0')+String(d.getDate()).padStart(2,'0')+'T'+String(d.getHours()).padStart(2,'0')+String(d.getMinutes()).padStart(2,'0')+'00';};const ics=`BEGIN:VCALENDAR\nVERSION:2.0\nPRODID:-//IncluEd//Live Events//EN\nBEGIN:VEVENT\nUID:${evId}@inclued.edu.ph\nDTSTART:${fmt(start)}\nDTEND:${fmt(end)}\nSUMMARY:${ev.title}\nDESCRIPTION:${ev.desc.replace(/\n/g,' ')}\nLOCATION:${ev.venue}${ev.isOnline?' ('+ev.meetingLink+')':''}\nEND:VEVENT\nEND:VCALENDAR`;const blob=new Blob([ics],{type:'text/calendar'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=ev.title.replace(/[^a-z0-9]/gi,'_')+'.ics';document.body.appendChild(a);a.click();document.body.removeChild(a);URL.revokeObjectURL(url);toast('Calendar file downloaded!','success');}
function markEventAttended(evId){if(!eventState[evId])return;eventState[evId].attended=true;saveEventState();renderEvents();openEvent(evId);toast('Attendance recorded! Please share quick feedback to unlock your certificate.','success');syncEventRegistration(evId);}
function printEventCert(evId){const ev=findLiveEvent(evId); if(!ev) return;syncEventCertificate(evId);const w=window.open('','_blank');w.document.write(`<!DOCTYPE html><html lang="en"><head><title>Certificate – ${ev.title}</title><link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=DM+Sans:wght@400;600&display=swap" rel="stylesheet"><style>body{margin:0;padding:40px;font-family:'DM Sans',sans-serif;background:#fffbeb}.cert{border:6px solid #F4B41A;max-width:700px;margin:0 auto;padding:60px;text-align:center;background:linear-gradient(135deg,#fffbeb,#fff8dc);position:relative;border-radius:16px}.cert::before{content:'';position:absolute;inset:12px;border:1px solid rgba(244,180,26,.4);border-radius:10px;pointer-events:none}h1{font-family:'Playfair Display',serif;font-size:2.2rem;color:#052649;margin-bottom:8px}h2{font-family:'Playfair Display',serif;font-size:1.6rem;color:#0A3D73}p{color:#64748b;font-size:.9rem}.seal{font-size:5rem;margin:20px 0}.sigs{display:flex;justify-content:space-around;margin-top:30px;border-top:1px dashed #e2c060;padding-top:20px}.sig{text-align:center;font-size:.78rem;color:#64748b}@media print{body{padding:0}}</style></head><body><div class="cert"><p style="font-size:.7rem;font-weight:700;letter-spacing:3px;text-transform:uppercase;color:#94a3b8">CERTIFICATE OF PARTICIPATION</p><p style="font-size:.85rem;color:#94a3b8;margin:8px 0">This certifies that</p><h1>${currentUser.name}</h1><p>${currentUser.school||'DepEd Philippines'} | ${currentUser.role||''}</p><p style="margin:12px 0">successfully attended</p><h2>${ev.title}</h2><p style="margin-top:8px">${ev.date} · ${ev.duration} · ${ev.venue}</p><div class="seal">🏅</div><p style="font-size:.75rem;color:#94a3b8">Awarded by IncluEd Inclusive Education Platform<br>${new Date().toLocaleDateString('en-PH',{year:'numeric',month:'long',day:'numeric'})}</p><div class="sigs"><div class="sig"><div style="border-top:1px solid #94a3b8;padding-top:8px;margin-top:24px">${ev.speaker}<br><span style="font-size:.65rem">Facilitator</span></div></div><div class="sig"><div style="border-top:1px solid #94a3b8;padding-top:8px;margin-top:24px">IncluEd Platform<br><span style="font-size:.65rem">Official Seal</span></div></div></div></div><scr`+`ipt>window.onload=()=>window.print()<\/script></body></html>`);w.document.close();}
function renderDashboardEvents(){loadEventState();const msl=document.getElementById('my-events-list');if(!msl)return;const myReg=Object.entries(eventState).filter(([,s])=>s.registered||s.waitlisted);if(myReg.length===0){msl.innerHTML=`<p style="color:var(--muted);font-size:.85rem">No live events registered yet. <a onclick="go('events')" style="color:var(--blue);cursor:pointer;font-weight:600">Browse events →</a></p>`;}else{msl.innerHTML=myReg.map(([id,st])=>{const ev=LIVE_EVENTS[id];if(!ev)return'';const status=st.certified?'Certified ✓':st.attended?'Attended — awaiting feedback':st.waitlisted?'Waitlisted':'Registered — awaiting event';return`<div class="my-sem-item"><div class="my-sem-icon" style="background:${ev.bg};color:${ev.color}"><i class="fa-solid ${ev.icon}"></i></div><div class="my-sem-info"><h4>${ev.title}</h4><div class="my-sem-pct">${ev.date} · ${status}</div></div><button onclick="openEvent('${id}')" style="background:var(--blue);color:#fff;padding:6px 14px;border-radius:7px;font-size:.75rem;font-weight:700;border:none;cursor:pointer">Open</button></div>`;}).join('');}
const certSec=document.getElementById('event-cert-section');const certList=document.getElementById('my-event-certs-list');const myCerts=Object.entries(eventState).filter(([,s])=>s.certified);if(myCerts.length>0){certSec.style.display='block';certList.innerHTML=myCerts.map(([id,st])=>{const ev=findLiveEvent(id);if(!ev)return'';return`<div class="cert-item" onclick="printEventCert('${id}')" role="button" tabindex="0"><i class="fa-solid fa-certificate"></i><div><h4>Certificate – ${ev.title}</h4><p>${ev.date} · Attended</p></div><div class="cert-dl"><i class="fa-solid fa-download"></i> Download</div></div>`;}).join('');}else{certSec.style.display='none';}}
const DISABILITY_ASSESSMENT_TEXT={
fsl:{yn:['Are you familiar with Filipino Sign Language (FSL)?','Have you taught a Deaf student before?','Do you understand Deaf culture?','Can you communicate using basic signs?','Do you use visual teaching strategies?','Do you provide written instructions?','Are you familiar with Deaf-friendly classroom strategies?','Do you know how to communicate effectively with Deaf students?','Can you create accessible learning materials for Deaf students?','Have you attended Deaf awareness training?'],sc:['How confident are you in communicating with Deaf students?','How confident are you in using FSL?','How confident are you in teaching Deaf students?','How confident are you in adapting lessons for Deaf students?','How prepared are you to support Deaf students?']},
braille:{yn:['Are you familiar with visual impairment?','Have you taught a student with visual impairment?','Are you familiar with Braille?','Do you know basic Braille?','Can you provide accessible learning materials?','Do you know how to describe visual information verbally?','Are you familiar with screen readers?','Do you know classroom strategies for students with visual impairment?','Can you adapt activities for students with visual impairment?','Have you attended training about visual impairment?'],sc:['How confident are you in supporting students with visual impairment?','How confident are you in using accessible teaching materials?','How confident are you in using assistive technology?','How confident are you in adapting lessons?','How prepared are you to teach students with visual impairment?']},
autism:{yn:['Are you familiar with Autism Spectrum Disorder (ASD)?','Have you taught a student with autism?','Do you understand the characteristics of autism?','Are you familiar with sensory needs?','Do you know how to communicate with students with autism?','Do you know strategies for supporting students with autism?','Can you adapt classroom activities for students with autism?','Do you know how to provide clear instructions?','Are you familiar with positive behavior support?','Have you attended autism awareness training?'],sc:['How confident are you in supporting students with autism?','How confident are you in managing classroom behavior?','How confident are you in adapting lessons?','How confident are you in communicating with students with autism?','How prepared are you to teach students with autism?']},
physical:{yn:['Are you familiar with physical and orthopedic disabilities?','Have you taught a student with a physical disability?','Do you understand common mobility challenges in the classroom?','Are you familiar with assistive devices like wheelchairs and walkers?','Do you know how to make your classroom physically accessible?','Can you adapt seating and desk arrangements for mobility needs?','Do you know how to adapt writing tasks for limited hand function?','Are you familiar with Universal Design for Learning (UDL)?','Can you plan safe and inclusive physical activities?','Have you attended training on physical disability inclusion?'],sc:['How confident are you in supporting students with physical disabilities?','How confident are you in making your classroom accessible?','How confident are you in adapting lessons and materials?','How confident are you in using assistive technology?','How prepared are you to teach students with physical disabilities?']},
psychosocial:{yn:['Are you familiar with psychosocial and mental health conditions?','Have you taught a student with a mental health condition?','Do you understand common signs of emotional distress in students?','Are you familiar with trauma-informed teaching?','Do you know how to respond to a student in crisis?','Can you create a safe and supportive classroom environment?','Do you know when and how to refer a student to a counselor?','Are you familiar with social-emotional learning (SEL)?','Can you recognize signs of anxiety or depression in students?','Have you attended mental health awareness training?'],sc:['How confident are you in supporting students with mental health conditions?','How confident are you in creating a trauma-informed classroom?','How confident are you in responding to emotional crises?','How confident are you in referring students for support?','How prepared are you to teach students with psychosocial disabilities?']},
chronic:{yn:['Are you familiar with common chronic illnesses in children?','Have you taught a student with a chronic illness?','Do you understand how chronic illness affects school attendance?','Are you familiar with Health Action Plans?','Do you know how to handle medication or health emergencies in class?','Can you provide flexible deadlines and make-up work?','Do you know how to communicate with parents about health needs?','Are you familiar with signs of fatigue or medical distress?','Can you adjust classroom activities for a student\'s energy levels?','Have you attended training on supporting students with chronic illness?'],sc:['How confident are you in supporting students with chronic illness?','How confident are you in managing medical emergencies in class?','How confident are you in providing flexible accommodations?','How confident are you in communicating with families and health providers?','How prepared are you to teach students with chronic illness?']},
intellectual:{yn:['Are you familiar with intellectual disability?','Have you taught a student with an intellectual disability?','Do you understand the concept of adaptive behavior?','Are you familiar with task analysis and step-by-step instruction?','Do you know how to use concrete and hands-on learning materials?','Can you break down lessons into smaller, manageable steps?','Do you know how to teach functional life skills?','Are you familiar with differentiated instruction?','Can you set realistic, individualized learning goals?','Have you attended training on intellectual disability?'],sc:['How confident are you in supporting students with intellectual disability?','How confident are you in differentiating instruction?','How confident are you in teaching life skills?','How confident are you in adapting assessments?','How prepared are you to teach students with intellectual disability?']},
learningdisability:{yn:['Are you familiar with learning disabilities such as dyslexia, dyscalculia, and dysgraphia?','Have you taught a student with a learning disability?','Do you understand the difference between learning disability and intellectual disability?','Are you familiar with multi-sensory teaching strategies?','Do you know how to identify early signs of a learning disability?','Can you provide accommodations like extended time or read-aloud tests?','Do you know how to use scaffolding and chunking techniques?','Are you familiar with assistive technology for reading and writing?','Can you adapt assessments for students with learning disabilities?','Have you attended training on learning disabilities?'],sc:['How confident are you in supporting students with learning disabilities?','How confident are you in using multi-sensory teaching methods?','How confident are you in identifying learning disability signs?','How confident are you in adapting tests and assignments?','How prepared are you to teach students with learning disabilities?']},
speechlanguage:{yn:['Are you familiar with speech and language disorders?','Have you taught a student with a speech or language disorder?','Do you understand the difference between articulation, fluency, and language disorders?','Are you familiar with strategies for students who stutter?','Do you know how to give students extra time to communicate?','Can you provide alternative, non-verbal ways for students to respond?','Do you know how to reduce communication anxiety in the classroom?','Are you familiar with the role of a speech-language pathologist (SLP)?','Can you collaborate with an SLP on classroom strategies?','Have you attended training on speech and language disorders?'],sc:['How confident are you in supporting students with speech and language disorders?','How confident are you in communicating patiently with these students?','How confident are you in providing alternative response methods?','How confident are you in collaborating with speech-language pathologists?','How prepared are you to teach students with speech and language disorders?']},
multipledisabilities:{yn:['Are you familiar with the concept of multiple disabilities?','Have you taught a student with two or more co-occurring disabilities?','Do you understand how multiple disabilities can compound classroom challenges?','Are you familiar with Individualized Education Plans (IEPs)?','Do you know how to collaborate with a support team (therapists, parents, aides)?','Can you identify a student\'s communication needs beyond speech?','Do you know how to set individualized goals for complex needs?','Are you familiar with augmentative and alternative communication (AAC)?','Can you plan transitions and routines for students with complex needs?','Have you attended training on multiple disabilities?'],sc:['How confident are you in supporting students with multiple disabilities?','How confident are you in writing or contributing to an IEP?','How confident are you in using AAC or alternative communication tools?','How confident are you in working with a support team?','How prepared are you to teach students with multiple disabilities?']},
cerebralpalsy:{yn:['Are you familiar with cerebral palsy (CP)?','Have you taught a student with cerebral palsy?','Do you understand that CP does not always affect intelligence?','Are you familiar with the different types of CP (spastic, dyskinetic, ataxic)?','Do you know how to arrange accessible seating and desks?','Can you provide adapted writing tools for students with CP?','Do you know how to manage fatigue and physical effort in class?','Are you familiar with assistive technology used by students with CP?','Can you collaborate with physical or occupational therapists?','Have you attended training on cerebral palsy?'],sc:['How confident are you in supporting students with cerebral palsy?','How confident are you in adapting classroom materials?','How confident are you in using assistive technology?','How confident are you in managing physical fatigue in lessons?','How prepared are you to teach students with cerebral palsy?']},
downsyndrome:{yn:['Are you familiar with Down syndrome?','Have you taught a student with Down syndrome?','Do you understand the wide range of abilities among students with Down syndrome?','Are you familiar with visual learning strategies?','Do you know how to use repetition and routine effectively?','Can you set up a peer buddy system for social inclusion?','Do you know how to break lessons into short, chunked segments?','Are you familiar with strengths-based teaching approaches?','Can you communicate positively with families of students with Down syndrome?','Have you attended training on Down syndrome?'],sc:['How confident are you in supporting students with Down syndrome?','How confident are you in using visual teaching supports?','How confident are you in fostering peer relationships?','How confident are you in adapting lessons?','How prepared are you to teach students with Down syndrome?']},
adhd:{yn:['Are you familiar with Attention-Deficit/Hyperactivity Disorder (ADHD)?','Have you taught a student with ADHD?','Do you understand that ADHD is neurological, not a discipline problem?','Are you familiar with the different types of ADHD?','Do you know how to use visual schedules and structured routines?','Can you provide movement breaks during lessons?','Do you know how to break tasks into short, manageable steps?','Are you familiar with positive behavior support strategies?','Can you use preferential seating to reduce distractions?','Have you attended training on ADHD?'],sc:['How confident are you in supporting students with ADHD?','How confident are you in managing classroom behavior?','How confident are you in using structured routines?','How confident are you in applying positive reinforcement?','How prepared are you to teach students with ADHD?']},
neurological:{yn:['Are you familiar with neurological disabilities (e.g., epilepsy, Tourette syndrome)?','Have you taught a student with a neurological condition?','Do you know the correct first-aid response to a seizure?','Are you familiar with common seizure triggers?','Do you know how to create a safe physical classroom environment?','Can you recognize signs of a neurological episode?','Do you know how to support memory and processing difficulties?','Are you familiar with emergency response plans for medical episodes?','Can you communicate calmly and clearly during an emergency?','Have you attended training on neurological disabilities?'],sc:['How confident are you in supporting students with neurological disabilities?','How confident are you in responding to a medical emergency?','How confident are you in creating a safe classroom environment?','How confident are you in supporting memory and focus needs?','How prepared are you to teach students with neurological disabilities?']},
developmental:{yn:['Are you familiar with developmental disabilities?','Have you taught a student with a developmental disability?','Do you understand typical developmental milestones?','Are you familiar with early intervention practices?','Do you know how to use tiered or differentiated tasks?','Can you use visual and hands-on learning strategies?','Do you know how to monitor progress toward developmental goals?','Are you familiar with family-centered support practices?','Can you collaborate consistently with a student\'s family?','Have you attended training on developmental disabilities?'],sc:['How confident are you in supporting students with developmental disabilities?','How confident are you in using differentiated instruction?','How confident are you in monitoring student progress?','How confident are you in partnering with families?','How prepared are you to teach students with developmental disabilities?']},
tbi:{yn:['Are you familiar with Traumatic Brain Injury (TBI)?','Have you taught a student recovering from a TBI?','Do you understand that TBI recovery is often non-linear?','Are you familiar with common TBI symptoms like fatigue and memory loss?','Do you know how to manage cognitive fatigue in the classroom?','Can you provide memory aids like checklists and visual cues?','Do you know how to plan a gradual school re-entry?','Are you familiar with light and noise sensitivity accommodations?','Can you communicate with parents and healthcare providers about a student\'s needs?','Have you attended training on TBI or school re-entry planning?'],sc:['How confident are you in supporting students recovering from TBI?','How confident are you in managing cognitive fatigue?','How confident are you in planning a gradual re-entry schedule?','How confident are you in adapting lessons for memory difficulties?','How prepared are you to teach students with TBI?']},
spinalcord:{yn:['Are you familiar with spinal cord injury (SCI)?','Have you taught a student with a spinal cord injury?','Do you understand that SCI affects the body, not cognitive ability?','Are you familiar with wheelchair accessibility needs?','Do you know how to arrange an accessible classroom layout?','Can you adapt hands-on activities for limited arm or hand function?','Do you know how to maintain a student\'s privacy and dignity?','Are you familiar with barrier-free access requirements?','Can you maintain high academic expectations for students with SCI?','Have you attended training on spinal cord injury inclusion?'],sc:['How confident are you in supporting students with spinal cord injury?','How confident are you in ensuring physical accessibility?','How confident are you in adapting classroom activities?','How confident are you in protecting student privacy and dignity?','How prepared are you to teach students with spinal cord injury?']},
musculardystrophy:{yn:['Are you familiar with muscular dystrophy (MD)?','Have you taught a student with muscular dystrophy?','Do you understand that MD is a progressive condition?','Are you familiar with the different types of MD?','Do you know how to adapt writing and mobility tasks?','Can you anticipate and plan for a student\'s changing physical needs?','Do you know how to manage fatigue during lessons?','Are you familiar with emotional support strategies for progressive conditions?','Can you maintain dignity and normalcy for a student with MD?','Have you attended training on muscular dystrophy?'],sc:['How confident are you in supporting students with muscular dystrophy?','How confident are you in adapting to changing physical needs?','How confident are you in managing classroom fatigue?','How confident are you in providing emotional support?','How prepared are you to teach students with muscular dystrophy?']},
epilepsy:{yn:['Are you familiar with epilepsy?','Have you taught a student with epilepsy?','Do you know the correct first-aid steps during a seizure?','Are you familiar with common seizure types (tonic-clonic, absence, focal)?','Do you know when to call emergency services during a seizure?','Can you create and follow a seizure emergency plan?','Do you know how epilepsy medication can affect a student\'s learning?','Are you familiar with common seizure triggers?','Can you educate classmates about epilepsy to reduce stigma?','Have you attended seizure first-aid training?'],sc:['How confident are you in supporting students with epilepsy?','How confident are you in responding to a seizure?','How confident are you in following an emergency plan?','How confident are you in reducing stigma in your classroom?','How prepared are you to teach students with epilepsy?']},
dwarfism:{yn:['Are you familiar with dwarfism?','Have you taught a student with dwarfism?','Do you understand that dwarfism is a physical, not cognitive, condition?','Are you familiar with common physical accommodations like step stools?','Do you know how to adjust furniture and storage for accessibility?','Can you recognize and respond to teasing or bullying?','Do you know the respectful terms preferred by the short-stature community?','Are you familiar with strategies to promote social inclusion?','Can you maintain the same academic expectations for students with dwarfism?','Have you attended training on dwarfism or physical accessibility?'],sc:['How confident are you in supporting students with dwarfism?','How confident are you in making physical accommodations?','How confident are you in addressing bullying or teasing?','How confident are you in promoting an inclusive classroom culture?','How prepared are you to teach students with dwarfism?']},
antibullying:{yn:['Are you familiar with the different types of bullying?','Have you witnessed or responded to bullying in your classroom?','Do you understand why students with disabilities are at higher risk of bullying?','Are you familiar with verbal and physical bullying warning signs?','Do you know how to recognize social bullying and exclusion?','Are you familiar with cyberbullying and how it happens?','Do you have clear classroom rules against bullying?','Do you know your school\'s anti-bullying policy and reporting process?','Can you respond to a bullying report immediately and appropriately?','Have you attended training on bullying prevention or response?'],sc:['How confident are you in recognizing bullying when it happens?','How confident are you in responding to a bullying incident?','How confident are you in preventing bullying in your classroom?','How confident are you in supporting a student who was bullied?','How prepared are you to build a classroom culture of respect and inclusion?']}
};
const DISABILITY_ASSESSMENTS={};
const ASSESSMENT_CATEGORY_META={};
let assessmentQuestionsLoaded=false;
let assessmentQuestionsPromise=null;
let ACTIVE_ASSESSMENT_SLUGS=new Set();
Object.keys(DISABILITY_ASSESSMENT_TEXT).forEach(id=>{const t=DISABILITY_ASSESSMENT_TEXT[id];DISABILITY_ASSESSMENTS[id]=[...t.yn.map((text,i)=>({id:id+'_yn'+i,code:id+'_yn'+i,text,type:'yesno',order_num:i+1})),...t.sc.map((text,i)=>({id:id+'_sc'+i,code:id+'_sc'+i,text,type:'scale',order_num:i+11}))];ASSESSMENT_CATEGORY_META[id]={published:true,source:'fallback'};});
const SCALE_LABELS=['','Not confident','Slightly confident','Moderately confident','Confident','Very confident'];
let assessState={categoryId:null,qIndex:0,answers:{}};
let assessHistory=[];

function _aqStr(v){return v===null||v===undefined?'':String(v).trim();}
function _deriveSeminarTag(title,slug){
  var t=_aqStr(title)||_aqStr(slug);
  if(!t) return 'Seminar';
  var known={braille:'Braille',fsl:'FSL',autism:'ASD',physical:'Physical',psychosocial:'Psychosocial',chronic:'Chronic',intellectual:'Intellectual',learningdisability:'LD',speechlanguage:'SLD',multipledisabilities:'Multiple',cerebralpalsy:'CP',downsyndrome:'DS',adhd:'ADHD',neurological:'Neuro',developmental:'DevDis',tbi:'TBI',spinalcord:'SCI',musculardystrophy:'MD',epilepsy:'Epilepsy',dwarfism:'Dwarfism',antibullying:'Anti-Bullying'};
  var k=_aqNorm(slug);
  if(known[k]) return known[k];
  var first=t.split(/\s+/)[0];
  return first.length>18?first.slice(0,18):first;
}
function _aqNorm(v){return _aqStr(v).toLowerCase();}
function _aqCanonicalType(t){const n=_aqNorm(t);if(n==='scale'||n==='rating'||n==='rating_scale')return 'scale';if(n==='multiple'||n==='mc'||n==='multiple_choice'||n==='single_choice'||n==='checkbox'||n==='select')return 'multiple';return 'yesno';}
function _aqIsArchived(q){if(!q)return false;if(Object.prototype.hasOwnProperty.call(q,'is_active'))return q.is_active===false||_aqNorm(q.is_active)==='false';if(Object.prototype.hasOwnProperty.call(q,'active'))return q.active===false||_aqNorm(q.active)==='false';if(Object.prototype.hasOwnProperty.call(q,'archived'))return !!q.archived||_aqNorm(q.archived)==='true';if(Object.prototype.hasOwnProperty.call(q,'is_archived'))return !!q.is_archived||_aqNorm(q.is_archived)==='true';if(Object.prototype.hasOwnProperty.call(q,'status')){const s=_aqNorm(q.status);return s==='archived'||s==='inactive'||s==='draft';}return false;}
function _aqParseOptions(raw){if(raw==null)return[];if(Array.isArray(raw))return raw.map(function(x){return _aqStr(typeof x==='object'&&x?(x.label||x.value||x.text||''):x);}).filter(Boolean);const s=_aqStr(raw);if(!s)return[];try{const j=JSON.parse(s);if(Array.isArray(j))return j.map(function(x){return _aqStr(typeof x==='object'&&x?(x.label||x.value||x.text||''):x);}).filter(Boolean);}catch(e){}return s.split(/\r?\n|,/).map(function(x){return _aqStr(x);}).filter(Boolean);}
function _aqCatKeys(cat){return [cat&&cat.slug,cat&&cat.id,cat&&cat.code,cat&&cat.name,cat&&cat.categories_id,cat&&cat.cat_id,cat&&cat.category_slug,cat&&cat.category_code,cat&&cat.category].filter(function(v){return v!=null;}).map(function(v){return _aqStr(v);});}
function _aqCategoryForSlug(categories,slug){const key=_aqStr(slug);return (categories||[]).find(function(c){return _aqCatKeys(c).indexOf(key)!==-1;});}
function _aqQuestionMatchesCategory(q,cat,slug){if(!q)return false;const keys=_aqCatKeys(cat);keys.push(_aqStr(slug));const qkeys=[_aqStr(q.category_id),_aqStr(q.categories_id),_aqStr(q.cat_id),_aqStr(q.category_slug),_aqStr(q.category_code),_aqStr(q.category)];return keys.some(function(k){return qkeys.indexOf(k)!==-1;});}
function _aqPublishedStatus(cat){if(!cat)return 'published';const hasField=Object.prototype.hasOwnProperty.call(cat,'assessment_status')||Object.prototype.hasOwnProperty.call(cat,'publish_status');if(!hasField)return 'published';const s=_aqNorm(cat.assessment_status||cat.publish_status);return s==='draft'?'draft':'published';}

async function loadAssessmentQuestionsFromSupabase(force){
  // Prevent simultaneous loading conflicts via shared Promise
  if(!force && assessmentQuestionsPromise){
    return await assessmentQuestionsPromise;
  }

  const runLoad = async function(){
    let applied=0;
    console.log('[IncluEd assess] Starting loadAssessmentQuestionsFromSupabase(force='+force+')');

    // --- Auth/session diagnostics ---
    try{
      const sess = await supabaseClient.auth.getSession();
      console.log('[IncluEd assess] auth.getSession: session exists?', !!sess.session, '| user id:', sess.session && sess.session.user ? sess.session.user.id : '(none)');
      const userRes = await supabaseClient.auth.getUser();
      console.log('[IncluEd assess] auth.getUser: error?', userRes.error ? userRes.error.message : 'none', '| user?', !!userRes.data && userRes.data.user ? userRes.data.user.id : '(none)');
    }catch(e){ console.warn('[IncluEd assess] auth diagnostics failed:', e&&e.message?e.message:e); }

    console.log('[IncluEd assess] Supabase URL:', SUPABASE_URL);
    console.log('[IncluEd assess] anon key prefix:', SUPABASE_ANON_KEY ? SUPABASE_ANON_KEY.substring(0,12)+'...' : '(none)');
    console.log('[IncluEd assess] currentUser:', currentUser ? {email:currentUser.email, name:currentUser.name} : null);

    // Step 1: Load Assessment category memberships via category_modules
    // category_modules.category_id is TEXT matching categories.slug
    let assessmentSlugs=[];
    let membershipRows=[];
    try{
      const cmRes=await supabaseClient.from('category_modules').select('category_id,module_type').eq('module_type','assessment');
      if(cmRes.error){
        console.warn('[IncluEd assess] category_modules query ERROR:', cmRes.error.message, '| code:', cmRes.error.code, '| details:', cmRes.error.details);
      }
      else if(Array.isArray(cmRes.data)){
        membershipRows=cmRes.data;
        assessmentSlugs=cmRes.data.map(r=>r.category_id).filter(Boolean);
        console.log('[IncluEd assess] Membership rows:', JSON.stringify(cmRes.data));
        console.log('[IncluEd assess] Assessment slugs array:', assessmentSlugs);
      }
      else {
        console.log('[IncluEd assess] category_modules returned non-array data:', cmRes.data);
      }
    }catch(e){ console.warn('[IncluEd assess] category_modules query FAILED:', e&&e.message?e.message:e); }

    // Fallback: if category_modules returned no assessment rows, load all categories
    // and filter by module_type='assessment' client-side (migration 032 adds this column).
    if(assessmentSlugs.length===0){
      console.log('[IncluEd assess] category_modules returned no assessment rows — trying fallback: load all categories and filter by module_type.');
      try{
        const catFallback=await supabaseClient.from('categories').select('*').or('is_archived.is.null,is_archived.eq.false');
        if(catFallback.error){
          console.warn('[IncluEd assess] categories fallback query ERROR:', catFallback.error.message, '| code:', catFallback.error.code);
        }
        else if(Array.isArray(catFallback.data)){
          const assessmentCats=catFallback.data.filter(c=>String(c.module_type||'').toLowerCase()==='assessment');
          assessmentSlugs=assessmentCats.map(c=>c.slug).filter(Boolean);
          console.log('[IncluEd assess] Fallback: found assessment categories by module_type:', assessmentSlugs.length, assessmentSlugs);
          // Merge fallback categories into the main categories array
          categories=assessmentCats;
          console.log('[IncluEd assess] Fallback categories:', categories.map(c=>({id:c.id, slug:c.slug, title:c.title, module_type:c.module_type})));
        }
      }catch(e){ console.warn('[IncluEd assess] categories fallback query FAILED:', e&&e.message?e.message:e); }
    }

    let categoriesMain=[];
    if(assessmentSlugs.length>0){
      // Step 2: Load categories by slug (category_modules.category_id = categories.slug)
      // Include categories where is_archived is NULL (active) or false.
      // Archived categories (is_archived=true) remain hidden.
      try{
        const catRes=await supabaseClient.from('categories').select('*').in('slug',assessmentSlugs).or('is_archived.is.null,is_archived.eq.false');
        if(catRes.error){
          console.warn('[IncluEd assess] categories query ERROR:', catRes.error.message, '| code:', catRes.error.code, '| details:', catRes.error.details);
        }
        else if(Array.isArray(catRes.data)){
          categoriesMain=catRes.data;
          console.log('[IncluEd assess] Categories loaded:', categoriesMain.length, categoriesMain.map(c=>({id:c.id, slug:c.slug, title:c.title, assessment_status:c.assessment_status, is_archived:c.is_archived})));
        }
        else {
          console.log('[IncluEd assess] categories query returned non-array data:', catRes.data);
        }
      }catch(e){ console.warn('[IncluEd assess] categories query FAILED:', e&&e.message?e.message:e); }
    } else {
      console.log('[IncluEd assess] No assessment memberships found in category_modules or fallback — check that migration 032 has been run and category_modules contains assessment rows.');
    }

    // Use fallback categories if main query returned nothing
    const categories = categoriesMain.length>0 ? categoriesMain : (typeof categories!=='undefined' && categories||[]);

    // If categories query returned nothing (likely RLS blocking anon), create minimal
    // category entries from the known slugs so we can still attempt slug-based matching.
    if((categories||[]).length===0 && assessmentSlugs.length>0){
      console.log('[IncluEd assess] Categories query returned no rows — creating minimal category entries from slugs for fallback matching.');
      const minimalCats=assessmentSlugs.map(function(s){return {slug:s, id:null, title:s, assessment_status:'published'};});
      categories=minimalCats;
      console.log('[IncluEd assess] Minimal categories created:', minimalCats.map(c=>({slug:c.slug, id:c.id})));
    }

    // Step 3: Load all assessment questions (category_id is BIGINT referencing categories.id)
    let questions=[];
    try{
      const res=await supabaseClient.from('assessment_questions').select('*');
      if(res.error) throw res.error;
      questions=Array.isArray(res.data)?res.data:[];
      console.log('[IncluEd assess] Questions loaded:', questions.length, questions.map(q=>({id:q.id, category_id:q.category_id, question:q.question})));
    }catch(e){
      console.warn('[IncluEd assess] could not load assessment_questions:',e&&e.message?e.message:e);
      questions=[];
    }

    // Step 4: Build lookup maps by category id (BIGINT) and slug (TEXT)
    const catById = new Map();
    const catBySlug = new Map();
    (categories||[]).forEach(function(c){
      if(c.id!=null) catById.set(String(c.id), c);
      if(c.slug!=null) catBySlug.set(String(c.slug), c);
    });
    console.log('[IncluEd assess] catById keys:', Array.from(catById.keys()));
    console.log('[IncluEd assess] catBySlug keys:', Array.from(catBySlug.keys()));

    // Step 5: Match questions to categories by categories.id (BIGINT)
    // assessment_questions.category_id references categories.id (BIGINT), NOT categories.slug (TEXT)
    const questionsByCatId = new Map();
    // Fallback: also match questions by category_slug field if present
    const questionsBySlug = new Map();
    (questions||[]).forEach(function(q){
      if(!_aqIsArchived(q)){
        // Primary: match by BIGINT category_id -> categories.id
        var catId = q.category_id != null ? String(q.category_id) : null;
        if(catId && catById.has(catId)){
          if(!questionsByCatId.has(catId)) questionsByCatId.set(catId, []);
          questionsByCatId.get(catId).push(q);
        }
        // Fallback: match by category_slug/text field on the question row
        var qSlug = q.category_slug || q.category || q.slug || q.categories_id;
        if(qSlug){
          var qSlugStr = String(qSlug);
          if(!questionsBySlug.has(qSlugStr)) questionsBySlug.set(qSlugStr, []);
          questionsBySlug.get(qSlugStr).push(q);
        }
      }
    });
    console.log('[IncluEd assess] questionsByCatId keys:', Array.from(questionsByCatId.keys()), '| total matched by BIGINT:', Array.from(questionsByCatId.values()).reduce((sum,arr)=>sum+arr.length,0));
    console.log('[IncluEd assess] questionsBySlug keys:', Array.from(questionsBySlug.keys()), '| total matched by slug:', Array.from(questionsBySlug.values()).reduce((sum,arr)=>sum+arr.length,0));

    // Step 6: Process a single category — match questions by cat.id (BIGINT)
    function processCategory(cat, slug){
      if(!slug) return;
      var published=_aqPublishedStatus(cat)==='published';
      // Safely handle undefined cat (e.g., SEMINARS slug with no Supabase record)
      var catTitle = cat ? _aqStr(cat.title||cat.name||slug) : _aqStr(slug);
      var catTag = cat ? _aqStr(cat.badge||cat.tag||slug) : _aqStr(slug);
      var catId = cat ? cat.id : null;
      ASSESSMENT_CATEGORY_META[slug]={published:published,source:'supabase',categoryId:catId,title:catTitle,tag:catTag,bg:'var(--blue-light)',color:'var(--blue)',icon:'fa-clipboard-check'};

      // Get questions for this category using cat.id (BIGINT) first, fall back to slug
      var catIdKey = catId != null ? String(catId) : null;
      var rows = catIdKey && questionsByCatId.has(catIdKey) ? questionsByCatId.get(catIdKey).slice() : [];
      var matchMethod = 'BIGINT';
      if(!rows.length){
        var slugRows = questionsBySlug.has(String(slug)) ? questionsBySlug.get(String(slug)).slice() : [];
        if(slugRows.length){
          rows = slugRows;
          matchMethod = 'slug';
        }
      }
      console.log('[IncluEd assess] Category "'+slug+'" (id='+catId+') — published:'+published,' matched questions:', rows.length, '| method:', matchMethod);
      rows=rows.sort(function(a,b){return (Number(a.order_num)||0)-(Number(b.order_num)||0)||_aqStr(a.code).localeCompare(_aqStr(b.code))||_aqStr(a.id).localeCompare(_aqStr(b.id));});

      if(published&&rows.length){
        var mapped=rows.map(function(q,idx){
          var type=_aqCanonicalType(q.type);
          var qid=_aqStr(q.code||q.id||(slug+'_'+type+'_'+idx));
          return {id:qid,code:_aqStr(q.code||qid),dbId:q.id,text:_aqStr(q.question||q.text||''),type:type,options:_aqParseOptions(q.options||q.choices||q.answer_options),correct:_aqStr(q.correct||q.correct_answer||q.answer||''),order_num:Number(q.order_num)||(idx+1)};
        }).filter(function(q){return q.text;});
        if(mapped.length){DISABILITY_ASSESSMENTS[slug]=mapped;applied++;}
        // Diagnostic: show exact loaded counts
        if(slug==='mark2'){ console.log('[IncluEd assess] mark2 loaded: '+mapped.length+' question'); }
        if(slug==='blind'){ console.log('[IncluEd assess] blind loaded: '+mapped.length+' questions'); }
      }else if(!published){
        DISABILITY_ASSESSMENTS[slug]=[];
        console.log('[IncluEd assess] Category "'+slug+'" is not published (status:'+_aqPublishedStatus(cat)+') — hidden from teacher page.');
      }else{
        console.log('[IncluEd assess] Category "'+slug+'" has no questions — hidden from teacher page.');
      }
    }

    // Step 7: Process SEMINARS categories first (built-in)
    const slugs=Object.keys(SEMINARS||{});
    slugs.forEach(function(slug){
      const cat=_aqCategoryForSlug(categories,slug);
      processCategory(cat, slug);
    });

    // Step 8: Process Supabase categories not in SEMINARS (newly created by admin)
    (categories||[]).forEach(function(cat){
      var slug=_aqStr(cat.slug||cat.code||cat.id);
      if(!slug||SEMINARS[slug]) return;
      processCategory(cat, slug);
    });

    // Step 9: Remove stale categories no longer in Supabase (deleted by admin)
    // Build ACTIVE_ASSESSMENT_SLUGS ONLY from Supabase — NOT from hardcoded SEMINARS.
    ACTIVE_ASSESSMENT_SLUGS=new Set();
    (categories||[]).forEach(function(c){
      var s=_aqStr(c.slug||c.code||c.id);
      if(s) ACTIVE_ASSESSMENT_SLUGS.add(s);
    });
    console.log('[IncluEd assess] Active assessment categories loaded from Supabase:', Array.from(ACTIVE_ASSESSMENT_SLUGS));

    // Remove DISABILITY_ASSESSMENTS entries that are not active (from Supabase)
    Object.keys(DISABILITY_ASSESSMENTS).forEach(function(slug){
      if(!ACTIVE_ASSESSMENT_SLUGS.has(slug)){
        console.log('[IncluEd assess] Deleted category excluded from DISABILITY_ASSESSMENTS:', slug);
        delete DISABILITY_ASSESSMENTS[slug];
      }
    });

    // Remove ASSESSMENT_CATEGORY_META entries that are not active (from Supabase)
    // Keep SEMINARS entries but remove any supabase-sourced ones that were deleted.
    Object.keys(ASSESSMENT_CATEGORY_META).forEach(function(slug){
      if(!ACTIVE_ASSESSMENT_SLUGS.has(slug) && !SEMINARS[slug]){
        console.log('[IncluEd assess] Deleted category excluded:', slug);
        delete ASSESSMENT_CATEGORY_META[slug];
      }
    });

    assessmentQuestionsLoaded=true;
    console.log('[IncluEd assess] loadAssessmentQuestionsFromSupabase complete. applied:',applied, 'total categories in DISABILITY_ASSESSMENTS:', Object.keys(DISABILITY_ASSESSMENTS).length, '| DISABILITY_ASSESSMENTS keys:', Object.keys(DISABILITY_ASSESSMENTS));
    console.log('[IncluEd assess] Final mark2 questions:', DISABILITY_ASSESSMENTS.mark2 ? DISABILITY_ASSESSMENTS.mark2.length : 0);
    console.log('[IncluEd assess] Final blind questions:', DISABILITY_ASSESSMENTS.blind ? DISABILITY_ASSESSMENTS.blind.length : 0);
    return applied>0;
  };

  assessmentQuestionsPromise = runLoad();
  try{
    return await assessmentQuestionsPromise;
  }catch(e){
    console.warn('[IncluEd assess] loadAssessmentQuestionsFromSupabase FAILED:',e&&e.message?e.message:e);
    assessmentQuestionsLoaded=true;
    return false;
  }finally{
    // Reset Promise after completion so a retry with force=true is possible
    assessmentQuestionsPromise=null;
  }
}
// ---------------------------------------------------------------------------
// LIVE EVENTS FROM SUPABASE
//
// LIVE_EVENTS (above) is the hardcoded catalog the app shipped with. When the
// admin creates a new event in live_events.html it is stored in Supabase, so
// the teacher page must ALSO read those rows and merge them in. Otherwise a
// brand-new event like "paul" appears in the admin list but is invisible to
// teachers.
//
// supabaseLiveEvents is keyed by the app's event id (the numeric live_events.id
// coerced to string, e.g. "11"). renderEvents() merges it on top of LIVE_EVENTS
// so DB-created events show up alongside the built-in ones.
// ---------------------------------------------------------------------------
async function migrateSeminarsToSupabase(){
  if(!supabaseClient||!currentUser) return;
  try{
    const { error } = await supabaseClient.rpc('seed_training_content', { p_data: SEMINARS });
    if(error) throw error;
    console.log('[IncluEd] migration done via RPC');
  }catch(e){console.warn('[IncluEd] migrateSeminarsToSupabase failed:',e&&e.message?e.message:e);}
}
let supabaseLiveEvents = {};
// Load admin-created elearning categories into SEMINARS so they appear
// dynamically on the teacher page without hardcoding. Runs once before the
// four training loaders (modules/videos/quiz/activities) so those loaders can
// populate content for newly created categories.
async function loadCategoriesIntoSeminars(){
  if(!supabaseClient) return false;
  try{
    // Use the same category_modules relationship as Admin elearning.html:
    // category_modules.category_id = category slug, module_type = 'elearning'
    const cmRes=await supabaseClient.from('category_modules').select('category_id').eq('module_type', 'elearning');
    if(cmRes.error) throw cmRes.error;
    let elearningSlugs=(cmRes.data||[]).map(function(r){return r.category_id;}).filter(Boolean);
    // Exclude any category that is also registered as an Assessment category.
    // Assessment categories must never appear as Seminar cards.
    try{
      const asmtRes=await supabaseClient.from('category_modules').select('category_id').eq('module_type', 'assessment');
      if(!asmtRes.error){
        const asmtSlugs=new Set((asmtRes.data||[]).map(function(r){return String(r.category_id);}).filter(Boolean));
        elearningSlugs=elearningSlugs.filter(function(s){return !asmtSlugs.has(String(s));});
      }
    }catch(e){console.warn('[IncluEd] loadCategoriesIntoSeminars: assessment exclusion failed:',e&&e.message?e.message:e);}
    if(elearningSlugs.length===0){
      console.log('[IncluEd] loadCategoriesIntoSeminars: no E-Learning category memberships found');
      return true;
    }
    const catRes=await supabaseClient.from('categories').select('id,slug,title,description,is_archived').in('slug', elearningSlugs);
    if(catRes.error) throw catRes.error;
    const cats=Array.isArray(catRes.data)?catRes.data:[];
    let added=0;
    let updated=0;
    cats.forEach(function(c){
      const slug=String(c.slug||'').trim();
      if(!slug) return;
      if(c.is_archived===true||c.is_archived==='true') return;
      const dbDesc = _aqStr(c.description||'');
      const entry={
        id:slug,
        title:_aqStr(c.title||c.name||slug),
        desc:dbDesc,
        subtitle:'',
        color:'#1648A0',
        bg:'#E3F2FD',
        icon:'fa-book-open',
        tag:_deriveSeminarTag(c.title||c.name||slug,slug)
      };
      if(SEMINARS[slug]){
        // Update existing category metadata from the database so Admin
        // title/description changes are reflected on the Teacher page.
        // Preserve the original category label/colors when the seminar
        // already has a dedicated entry (e.g. Braille, FSL, ASD...).
        SEMINARS[slug].title=entry.title;
        SEMINARS[slug].desc=entry.desc;
        if(!SEMINARS[slug].tag||SEMINARS[slug].tag==='Training'){
          SEMINARS[slug].tag=entry.tag;
          SEMINARS[slug].color=entry.color;
          SEMINARS[slug].bg=entry.bg;
          SEMINARS[slug].icon=entry.icon;
        }
        updated++;
      } else {
        SEMINARS[slug]=Object.assign({},entry,{modules:[],activities:[],videos:[],quiz:[]});
        added++;
      }
    });
    console.log('[IncluEd] loadCategoriesIntoSeminars: added',added,'updated',updated,'E-Learning categories in SEMINARS');
    return true;
  }catch(e){console.warn('[IncluEd] loadCategoriesIntoSeminars failed:',e&&e.message?e.message:e);return false;}
}

async function loadTrainingModulesFromSupabase(){
  if(!supabaseClient) return false;
  try{
    const catRes=await supabaseClient.from('categories').select('id,slug');
    if(catRes.error) throw catRes.error;
    const cats=Array.isArray(catRes.data)?catRes.data:[];
    const modRes=await supabaseClient.from('training_modules').select('*');
    if(modRes.error) throw modRes.error;
    const mods=Array.isArray(modRes.data)?modRes.data:[];
    cats.forEach(function(c){
      const slug=String(c.slug||'').trim();
      if(!slug) return;
      if(!SEMINARS[slug]) return;
      const rows=mods.filter(function(m){return String(m.category_id)===String(c.id);}).sort(function(a,b){return (Number(a.module_order)||0)-(Number(b.module_order)||0);});
      if(rows.length){ SEMINARS[slug].modules=rows.map(function(m){var resolvedPdf=resolveResourceUrl(m.pdf_url||'');return {title:m.title,topics:(m.objectives||'').split('\n').filter(Boolean),resources:resolvedPdf?[{label:'Module PDF',link:resolvedPdf}]:[]};}); }
    });
    return true;
  }catch(e){console.warn('[IncluEd] loadTrainingModulesFromSupabase failed:',e&&e.message?e.message:e);return false;}
}
async function loadTrainingVideosFromSupabase(){
  if(!supabaseClient) return false;
  try{
    const catRes=await supabaseClient.from('categories').select('id,slug');
    if(catRes.error) throw catRes.error;
    const cats=Array.isArray(catRes.data)?catRes.data:[];
    const vidRes=await supabaseClient.from('training_videos').select('*').eq('is_active',true);
    if(vidRes.error) throw vidRes.error;
    const vids=Array.isArray(vidRes.data)?vidRes.data:[];
    cats.forEach(function(c){
      const slug=String(c.slug||'').trim();
      if(!slug) return;
      if(!SEMINARS[slug]) return;
       const rows=vids.filter(function(v){return String(v.category_slug)===String(slug);}).sort(function(a,b){return (Number(a.video_order)||0)-(Number(b.video_order)||0);});
       if(rows.length){ SEMINARS[slug].videos=rows.map(function(v){var resolved=resolveResourceUrl(v.video_url);console.log('[IncluEd teacher video] Video id=' + v.id + ' slug=' + v.category_slug + ' order=' + v.video_order + ' url=' + v.video_url + ' resolved=' + resolved);return {title:v.title,desc:v.description||'',src:resolved};}); }
    });
    return true;
  }catch(e){console.warn('[IncluEd] loadTrainingVideosFromSupabase failed:',e&&e.message?e.message:e);return false;}
}
async function loadTrainingQuizFromSupabase(){
  if(!supabaseClient) return false;
  try{
    const catRes=await supabaseClient.from('categories').select('id,slug');
    if(catRes.error) throw catRes.error;
    const cats=Array.isArray(catRes.data)?catRes.data:[];
    const qRes=await supabaseClient.from('training_quiz_questions').select('*');
    if(qRes.error) throw qRes.error;
    const qs=Array.isArray(qRes.data)?qRes.data:[];
    cats.forEach(function(c){
      const slug=String(c.slug||'').trim();
      if(!slug) return;
      if(!SEMINARS[slug]) return;
      const rows=qs.filter(function(q){return String(q.category_id)===String(c.id);});
      if(rows.length){
        SEMINARS[slug].quiz=rows.map(function(q){return {q:q.question,opts:[q.option_a,q.option_b,q.option_c,q.option_d].filter(Boolean),ans:['A','B','C','D'].indexOf(String(q.correct_option||'').toUpperCase())};});
      }
    });
    return true;
  }catch(e){console.warn('[IncluEd] loadTrainingQuizFromSupabase failed:',e&&e.message?e.message:e);return false;}
}
async function loadTrainingActivitiesFromSupabase() {
  if (!supabaseClient) {
    console.warn('[IncluEd] Supabase client is not available.');
    return false;
  }

  try {
    const catRes = await supabaseClient
      .from('categories')
      .select('id, slug');

    if (catRes.error) throw catRes.error;

    const actRes = await supabaseClient
      .from('training_activities')
      .select('*');

    if (actRes.error) throw actRes.error;

    const categories = catRes.data || [];
    const activities = actRes.data || [];

    categories.forEach(function(category) {
      const slug = String(category.slug || '').trim();
      if (!slug) return;
      if (!SEMINARS[slug]) return;

      const rows = activities
        .filter(function(activity) {
          return String(activity.category_id) === String(category.id);
        })
        .sort(function(a, b) {
          return (Number(a.activity_order) || 0) -
                 (Number(b.activity_order) || 0);
        });

      if (rows.length) {
        SEMINARS[slug].activities = rows.map(function(activity) {
          const topics = String(
            activity.instructions || activity.description || ''
          )
            .split(/\r?\n/)
            .map(function(line) {
              return line.trim();
            })
            .filter(Boolean);

          const resolvedWorksheet = resolveResourceUrl(activity.worksheet_url || '');
          const resources = resolvedWorksheet
            ? [{
                label: 'Activity Worksheet',
                link: resolvedWorksheet
              }]
            : [];

          return {
            id: activity.id,
            title: activity.title || 'Training Activity',
            topics: topics,
            resources: resources
          };
        });
      }
    });

    console.log(
      '[IncluEd] Training activities loaded:',
      activities.length
    );

    return true;

  } catch (error) {
    console.error(
      '[IncluEd] loadTrainingActivitiesFromSupabase failed:',
      error
    );

    return false;
  }
}
let supabaseEventsError = null;
async function loadLiveEventsFromSupabase(){
  if(!supabaseClient){ console.warn('[IncluEd events] supabaseClient not available'); return; }
  try{
    const { data, error } = await supabaseClient.rpc('list_live_events');
    if(error){ console.warn('[IncluEd events] list_live_events error:', error.message); supabaseEventsError = error.message; return; }
    supabaseEventsError = null;
    (data || []).forEach(row => {
      const ev = mapSupabaseEvent(row);
      if(ev) supabaseLiveEvents[String(row.id)] = ev;
    });
    console.log('[IncluEd events] loaded', (data||[]).length, 'events from Supabase');
    // Re-render so admin-created events (e.g. "paul", "Deaf awareness")
    // actually appear. renderEvents() must run AFTER the map is populated,
    // otherwise the first paint only ever shows the hardcoded catalog.
    if (typeof renderEvents === 'function') renderEvents();
  }catch(e){ console.warn('[IncluEd events] load failed:', e); supabaseEventsError = e.message; }
}
function mapSupabaseEvent(row){
  // Convert the DB row (date as YYYY-MM-DD, materials as jsonb array) into the
  // shape the app's renderEvents()/eventCard()/openEvent() expect.
  if(!row || !row.title) return null;
  const d = new Date(row.event_date + 'T00:00:00');
  const dateStr = isNaN(d) ? String(row.event_date) : d.toLocaleDateString('en-PH',{year:'numeric',month:'long',day:'numeric'});
  const isOnline = (row.venue || '').toLowerCase().includes('zoom') ||
                   (row.venue || '').toLowerCase().includes('online') ||
                   (row.venue || '').toLowerCase().includes('meet') ||
                   (row.venue || '').toLowerCase().includes('webinar');
  const mats = Array.isArray(row.materials) ? row.materials : [];
  return {
    id: String(row.id),
    title: row.title,
    category: row.category || 'Seminar',
    color: '#17478F',
    bg: '#E8EEFB',
    icon: 'fa-solid fa-video',
    desc: row.description || '',
    objectives: [],
    speaker: row.speaker || '—',
    speakerBio: row.speaker_bio || '',
    agenda: [],
    date: dateStr,
    time: row.event_time || '—',
    duration: row.duration || '',
    venue: row.venue || (isOnline ? 'Online' : '—'),
    isOnline: isOnline,
    meetingLink: row.meeting_link || '',
    targetParticipants: '',
    requirements: '',
    materials: mats.length ? mats : [{label:'(No materials)',link:'#'}],
    capacity: Number(row.capacity) || 40,
    seatsTakenBase: 0,
    reviews: [],
    createdAt: row.created_at,
  };
}
function allLiveEvents(){
  // Merge: DB events override hardcoded ones with the same id; hardcoded
  // events not present in the DB remain available.
  const merged = {};
  Object.keys(LIVE_EVENTS).forEach(k => { merged[k] = LIVE_EVENTS[k]; });
  Object.keys(supabaseLiveEvents).forEach(k => { merged[k] = supabaseLiveEvents[k]; });
  return merged;
}
async function refreshLiveEvents(){
  // Fetch fresh admin-created events and re-render immediately. Called from
  // go('events') so clicking the nav link always shows the latest catalog.
  await loadLiveEventsFromSupabase();
  renderEvents();
}
function findLiveEvent(evId){
  const key = String(evId);
  return supabaseLiveEvents[key] || LIVE_EVENTS[key];
}
function readinessBand(pct){if(pct<=40)return{key:'beginner',label:'Beginner',color:'#EF4444',bg:'#FEE2E2',desc:'Additional training is recommended for this category.'};if(pct<=70)return{key:'developing',label:'Developing',color:'#F59E0B',bg:'#FEF3C7',desc:'You have some foundation — continue learning through the recommended seminar.'};return{key:'ready',label:'Ready',color:'#10B981',bg:'#D1FAE5',desc:'Good foundation in this category. Keep sharpening your skills.'};}
function loadAssessHistory(){if(!currentUser){assessHistory=[];return;}try{assessHistory=JSON.parse(localStorage.getItem('ie_assess_'+currentUser.email)||'[]');}catch(e){assessHistory=[];}}
function saveAssessHistory(){if(!currentUser)return;try{localStorage.setItem('ie_assess_'+currentUser.email,JSON.stringify(assessHistory));}catch(e){}}
function latestAssessForCategory(categoryId){for(let i=assessHistory.length-1;i>=0;i--){if(assessHistory[i].categoryId===categoryId)return assessHistory[i];}return null;}
async function renderAssessmentPage(){const locked=document.getElementById('assessment-locked'),unlocked=document.getElementById('assessment-unlocked');if(!locked||!unlocked)return;if(!currentUser){locked.style.display='block';unlocked.style.display='none';return;}locked.style.display='none';unlocked.style.display='block';loadAssessHistory();assessmentQuestionsLoaded=false;
try{if(typeof loadAssessmentQuestionsFromSupabase==='function')await withRetry(function(){return loadAssessmentQuestionsFromSupabase(true);},2,1000).catch(function(e){console.warn('[IncluEd] loadAssessmentQuestionsFromSupabase failed:',e&&e.message?e.message:e);});}catch(e){}
const latestCard=document.getElementById('assessment-latest-card');
if(assessHistory.length===0){latestCard.innerHTML=`<div style="text-align:center;padding:30px;background:var(--white);border:2.5px dashed var(--border);border-radius:16px"><i class="fa-solid fa-clipboard-list" style="font-size:2.2rem;color:var(--border);margin-bottom:10px;display:block"></i><p style="color:var(--muted);font-size:.92rem">You haven't taken any assessment yet. Pick a category below to get your readiness score and personalized recommendation.</p></div>`;}
else{const latest=assessHistory[assessHistory.length-1];const band=readinessBand(latest.pct);const catTitle=(SEMINARS[latest.categoryId]||ASSESSMENT_CATEGORY_META[latest.categoryId]||{title:'General'}).title||'General';const prevSame=(()=>{for(let i=assessHistory.length-2;i>=0;i--){if(assessHistory[i].categoryId===latest.categoryId)return assessHistory[i];}return null;})();let deltaHtml='';if(prevSame){const diff=latest.pct-prevSame.pct;const up=diff>0;deltaHtml=`<span style="font-size:.85rem;font-weight:700;color:${up?'#15803D':diff<0?'var(--red)':'var(--muted)'}"><i class="fa-solid fa-${up?'arrow-up':diff<0?'arrow-down':'minus'}"></i> ${Math.abs(diff)}% vs your last ${catTitle} attempt</span>`;}
latestCard.innerHTML=`<div class="readiness-card" style="background:${band.bg}"><p style="font-size:.78rem;font-weight:800;letter-spacing:2px;text-transform:uppercase;color:${band.color}">Latest Result — ${catTitle}</p><div style="font-family:var(--font-h);font-size:3.2rem;font-weight:800;color:${band.color};margin:6px 0">${latest.pct}%</div><div class="readiness-badge" style="background:${band.color};color:#fff">${band.label}</div><p style="color:var(--text);font-size:.92rem;max-width:480px;margin:10px auto 6px">${band.desc}</p>${deltaHtml}<p style="font-size:.78rem;color:var(--muted);margin-top:10px">Taken on ${latest.date}</p></div>`;}
const grid=document.getElementById('assessment-category-grid');
if(grid){
  var _mergedCats=[];
  // Only include categories that exist in Supabase (ACTIVE_ASSESSMENT_SLUGS).
  // Do not auto-include hardcoded SEMINARS entries — they may have been deleted.
  ACTIVE_ASSESSMENT_SLUGS.forEach(function(slug){
    var s=ASSESSMENT_CATEGORY_META[slug]||SEMINARS[slug];
    if(s){ _mergedCats.push({id:slug,title:s.title||slug,tag:s.tag||slug,bg:s.bg||'var(--blue-light)',color:s.color||'var(--blue)',icon:s.icon||'fa-clipboard-check'}); }
  });
  grid.innerHTML=_mergedCats.map(s=>{const last=latestAssessForCategory(s.id);let scoreBadge='';if(last){const band=readinessBand(last.pct);scoreBadge=`<div class="sem-card-meta" style="padding-top:0"><span style="display:inline-flex;align-items:center;gap:6px;font-weight:700;color:${band.color}"><i class="fa-solid fa-chart-simple"></i> Last score: ${last.pct}% · ${band.label}</span></div>`;}
const meta=(typeof ASSESSMENT_CATEGORY_META!=='undefined'&&ASSESSMENT_CATEGORY_META[s.id])?ASSESSMENT_CATEGORY_META[s.id]:{published:true};
const qlist=(typeof DISABILITY_ASSESSMENTS!=='undefined'&&Array.isArray(DISABILITY_ASSESSMENTS[s.id]))?DISABILITY_ASSESSMENTS[s.id]:[];
const qCount=qlist.length; const isPub=meta.published!==false;
const qDesc=isPub?`${qCount} question${qCount===1?'':'s'} · Published assessment`:'Assessment not yet published';
const btnHtml=isPub?`<button class="btn-full ${last?'btn-continue':'btn-enroll'}" onclick="startAssessment('${s.id}')"><i class="fa-solid ${last?'fa-redo':'fa-clipboard-list'}"></i> ${last?'Retake Assessment':'Start Assessment'}</button>`:`<button class="btn-full" style="background:#e2e8f0;color:#64748b;cursor:not-allowed" disabled><i class="fa-solid fa-lock"></i> Not Published</button>`;
return`<div class="sem-card"><div class="sem-card-header"><div class="sem-tag" style="background:${s.bg};color:${s.color}">${s.tag}</div><h3>${s.title}</h3><p>${qDesc}</p></div>${scoreBadge}<div class="sem-card-footer">${btnHtml}</div></div>`;}).join('');}
const histList=document.getElementById('assessment-history-list');
if(assessHistory.length===0){histList.innerHTML=`<p style="color:var(--muted);font-size:.85rem">No previous attempts yet.</p>`;}
else{histList.innerHTML=assessHistory.slice().reverse().map((h,revIdx)=>{const idx=assessHistory.length-1-revIdx;const band=readinessBand(h.pct);const catTitle=(SEMINARS[h.categoryId]||ASSESSMENT_CATEGORY_META[h.categoryId]||{title:'General'}).title||'General';return`<div class="assess-hist-item"><div class="assess-hist-score" style="background:${band.bg};color:${band.color}">${h.pct}%</div><div style="flex:1"><h4 style="font-size:.98rem;font-weight:700;color:var(--text)">${catTitle} — ${band.label}</h4><p style="font-size:.8rem;color:var(--muted)">${h.date}</p></div><button onclick="viewAssessResult(${idx})" style="background:var(--bg);color:var(--blue);padding:7px 16px;border-radius:8px;font-size:.8rem;font-weight:700;border:2px solid var(--border);cursor:pointer">View</button></div>`;}).join('');}}
async function startAssessment(categoryId){if(!currentUser){openModal('loginModal');return;}
  // Safety check: do not start assessments for deleted categories
  if(!ACTIVE_ASSESSMENT_SLUGS.has(categoryId)){
    toast('This assessment is no longer available.','error');
    return;
  }
  const s=SEMINARS[categoryId]||ASSESSMENT_CATEGORY_META[categoryId]||{title:'Assessment',icon:'fa-clipboard-check',bg:'var(--blue-light)',color:'var(--blue)'};
try{ if(typeof loadAssessmentQuestionsFromSupabase==='function') await withRetry(function(){return loadAssessmentQuestionsFromSupabase(true);},2,1000).catch(function(e){console.warn('[IncluEd] loadAssessmentQuestionsFromSupabase failed:',e&&e.message?e.message:e);}); }catch(e){}
const meta=(typeof ASSESSMENT_CATEGORY_META!=='undefined'&&ASSESSMENT_CATEGORY_META[categoryId])?ASSESSMENT_CATEGORY_META[categoryId]:{published:true};
if(meta.published===false){ toast('This assessment is not published yet. Please check back later.','error'); return; }
const questions=(DISABILITY_ASSESSMENTS&&Array.isArray(DISABILITY_ASSESSMENTS[categoryId]))?DISABILITY_ASSESSMENTS[categoryId]:[];
if(!questions.length){ toast('No assessment questions are available for this category yet.','error'); return; }
assessState={categoryId,qIndex:0,answers:{}};document.getElementById('assess-modal-title').innerHTML=`<i class="fa-solid ${s.icon}"></i> ${s.title} — Readiness Check`;renderAssessQuestion();openModal('assessModal');}
function renderAssessQuestion(){const questions=DISABILITY_ASSESSMENTS[assessState.categoryId]||[];const total=questions.length;const i=assessState.qIndex;if(i>=total){finishAssessment();return;}const q=questions[i];const s=SEMINARS[assessState.categoryId]||ASSESSMENT_CATEGORY_META[assessState.categoryId]||{title:'Assessment',icon:'fa-clipboard-check',bg:'var(--blue-light)',color:'var(--blue)'};const pct=Math.round((i/total)*100);
let inputHtml='';
const qType=(q&&q.type)?String(q.type).toLowerCase():'yesno';
if(qType==='yesno'){const picked=assessState.answers[q.id];inputHtml=`<div class="assess-yesno"><button class="${picked==='yes'?'picked-yes':''}" onclick="answerYesNo('${q.id}','yes')"><i class="fa-solid fa-check"></i> Yes</button><button class="${picked==='no'?'picked-no':''}" onclick="answerYesNo('${q.id}','no')"><i class="fa-solid fa-xmark"></i> No</button></div>`;}
else if(qType==='scale'||qType==='rating'||qType==='rating_scale'){const rating=assessState.answers[q.id]||0;inputHtml=`<div class="assess-stars" id="assess-stars">${[1,2,3,4,5].map(n=>`<i class="fa-solid fa-star" data-n="${n}" onclick="answerScale('${q.id}',${n})" style="color:${n<=rating?'#F59E0B':'var(--border)'}"></i>`).join('')}</div><div class="assess-scale-label">${rating?SCALE_LABELS[rating]:'Tap a star to rate yourself'}</div>`;}
else if(qType==='multiple'){const picked=assessState.answers[q.id];const opts=(q&&q.options)||[];inputHtml=`<div class="assess-multiple">${opts.map(function(opt,optIdx){return '<label class="assess-option" style="display:block;margin:6px 0"><input type="radio" name="assess_'+q.id+'" value="'+opt+'"'+(picked===opt?' checked="checked"':'')+' onclick="answerChoice(\''+q.id+'\',\''+String(opt).replace(/'/g,"\\'")+'\')">'+opt+'</label>';}).join('')}</div>`;}
else{const rating=assessState.answers[q.id]||0;inputHtml="<div class=\"assess-stars\" id=\"assess-stars\">"+[1,2,3,4,5].map(function(n){return "<i class=\"fa-solid fa-star\" data-n=\""+n+"\" onclick=\"answerScale('"+q.id+"'"+","+n+")\" style=\"color:"+(n<=rating?"#F59E0B":"var(--border)")+"\"></i>";}).join("")+"</div><div class=\"assess-scale-label\">"+(rating?SCALE_LABELS[rating]:"Tap a star to rate yourself")+"</div>";}const typeLabel=qType==='yesno'?'Knowledge & Experience':qType==='multiple'?'Multiple Choice':'Confidence';
document.getElementById('assess-modal-body').innerHTML=`<div class="quiz-wrap"><div class="quiz-progress">Question ${i+1} of ${total}</div><div class="quiz-prog-bar"><div class="quiz-prog-fill" style="width:${pct}%"></div></div><span class="assess-section-badge" style="background:${s.bg};color:${s.color}"><i class="fa-solid ${s.icon}"></i> ${s.title} · ${typeLabel}</span><div class="quiz-q" style="margin-top:6px">${q.text||''}</div>${inputHtml}<div id="assess-nav" style="margin-top:20px;display:flex;justify-content:space-between"><button onclick="prevAssessQuestion()" ${i===0?'disabled style="opacity:.4;cursor:not-allowed;background:var(--border);color:#fff;padding:10px 20px;border-radius:9px;border:none"':'style="background:var(--bg);color:var(--text);padding:10px 20px;border-radius:9px;border:2px solid var(--border);cursor:pointer;font-weight:700"'}><i class="fa-solid fa-arrow-left"></i> Back</button><button onclick="nextAssessQuestion()" style="background:var(--blue);color:#fff;padding:10px 24px;border-radius:9px;border:none;cursor:pointer;font-weight:700">${i+1===total?'See My Results':'Next'} <i class="fa-solid fa-arrow-right"></i></button></div></div>`;}
function answerChoice(qid,val){assessState.answers[qid]=val;renderAssessQuestion();}
function answerYesNo(qid,val){assessState.answers[qid]=val;renderAssessQuestion();}
function answerScale(qid,val){assessState.answers[qid]=val;renderAssessQuestion();}
function answerChoice(qid,val){assessState.answers[qid]=val;renderAssessQuestion();}
function nextAssessQuestion(){const q=DISABILITY_ASSESSMENTS[assessState.categoryId][assessState.qIndex];if(assessState.answers[q.id]===undefined){toast('Please answer before continuing.','error');return;}assessState.qIndex++;renderAssessQuestion();}
function prevAssessQuestion(){if(assessState.qIndex>0){assessState.qIndex--;renderAssessQuestion();}}
function loadAssessAggregate(){try{return JSON.parse(localStorage.getItem('ie_assess_aggregate')||'{}');}catch(e){return{};}}
function saveAssessAggregate(agg){try{localStorage.setItem('ie_assess_aggregate',JSON.stringify(agg));}catch(e){}}
function recordAggregateAnswers(categoryId,answers){const agg=loadAssessAggregate();if(!agg[categoryId])agg[categoryId]={total:0,q:{}};agg[categoryId].total++;(DISABILITY_ASSESSMENTS[categoryId]||[]).forEach(q=>{if(!agg[categoryId].q[q.id]){if(q.type==='yesno')agg[categoryId].q[q.id]={yes:0,no:0};else if(q.type==='multiple')agg[categoryId].q[q.id]={};else agg[categoryId].q[q.id]={1:0,2:0,3:0,4:0,5:0};}const ans=answers[q.id];if(q.type==='yesno'){if(ans==='yes')agg[categoryId].q[q.id].yes++;else if(ans==='no')agg[categoryId].q[q.id].no++;}else if(q.type==='multiple'){if(ans){agg[categoryId].q[q.id][ans]=(agg[categoryId].q[q.id][ans]||0)+1;}}else if(ans>=1&&ans<=5){agg[categoryId].q[q.id][ans]++;}});saveAssessAggregate(agg);}
function pollBarRow(label,pct,color,labelWidth){return `<div style="display:flex;align-items:center;gap:8px;margin-bottom:4px"><span style="width:${labelWidth||36}px;font-size:.76rem;color:var(--muted);flex-shrink:0">${label}</span><div style="flex:1;background:var(--border);border-radius:99px;height:9px;overflow:hidden"><div style="width:${pct}%;height:100%;background:${color};transition:width .4s"></div></div><span style="width:38px;font-size:.76rem;font-weight:700;text-align:right;flex-shrink:0">${pct}%</span></div>`;}
function renderPieChartSVG(slices,size){size=size||170;const total=slices.reduce((a,s)=>a+s.value,0)||1;let cum=0;const gradParts=[],labels=[];slices.forEach(s=>{const pct=(s.value/total)*100;if(pct<=0)return;const startPct=cum,endPct=cum+pct;gradParts.push(`${s.color} ${startPct}% ${endPct}%`);const midPct=(startPct+endPct)/2;const angle=(midPct/100)*360-90;const rad=angle*Math.PI/180;const r=size*0.32;const x=size/2+r*Math.cos(rad),y=size/2+r*Math.sin(rad);if(pct>=4){labels.push(`<div style="position:absolute;left:${x}px;top:${y}px;transform:translate(-50%,-50%);background:rgba(15,23,42,.85);color:#fff;font-size:.72rem;font-weight:800;padding:3px 7px;border-radius:6px;white-space:nowrap;pointer-events:none">${Math.round(pct)}%</div>`);}cum=endPct;});const gradient=gradParts.length?gradParts.join(','):'var(--border) 0% 100%';return `<div style="position:relative;width:${size}px;height:${size}px;flex-shrink:0"><div style="width:100%;height:100%;border-radius:50%;background:conic-gradient(${gradient});box-shadow:0 4px 14px rgba(0,0,0,.15)"></div>${labels.join('')}</div>`;}
function renderPieLegend(slices){const total=slices.reduce((a,s)=>a+s.value,0)||1;return `<div style="display:flex;flex-direction:column;gap:10px;justify-content:center">${slices.map(s=>{const pct=Math.round((s.value/total)*100);return `<div style="display:flex;align-items:center;gap:8px;font-size:.86rem;white-space:nowrap"><span style="width:13px;height:13px;border-radius:4px;background:${s.color};flex-shrink:0"></span><span style="color:var(--text);font-weight:700">${s.label}</span><span style="color:var(--muted);margin-left:6px">${pct}%</span></div>`;}).join('')}</div>`;}
function renderQuestionBreakdown(categoryId){const agg=loadAssessAggregate();const catAgg=agg[categoryId];const total=catAgg?catAgg.total:0;const questions=DISABILITY_ASSESSMENTS[categoryId]||[];
let yesTotal=0,noTotal=0;const ratingTotals={1:0,2:0,3:0,4:0,5:0};const multiCounts={};
questions.forEach(q=>{const counts=(catAgg&&catAgg.q[q.id])||{};if(q.type==='yesno'){yesTotal+=counts.yes||0;noTotal+=counts.no||0;}else if(q.type==='multi'||q.type==='multiple'){multiCounts[q.id]=counts;}else{[1,2,3,4,5].forEach(n=>{ratingTotals[n]+=counts[n]||0;});}});
const yesNoSlices=[{label:'Yes',value:yesTotal,color:'#10B981'},{label:'No',value:noTotal,color:'#EF4444'}];
const ratingColors={1:'#EF4444',2:'#F59E0B',3:'#FACC15',4:'#3B82F6',5:'#10B981'};
const ratingSlices=[1,2,3,4,5].map(n=>({label:SCALE_LABELS[n],value:ratingTotals[n],color:ratingColors[n]}));
if(total===0){return `<div class="mod-card" style="margin-top:16px;margin-bottom:0"><div class="mod-header"><div class="mod-title"><i class="fa-solid fa-chart-pie"></i> Answer Totals — All Respondents</div><span class="mod-badge badge-avail">0 responses</span></div><p style="font-size:.85rem;color:var(--muted)">No responses recorded yet for this category.</p></div>`;}
return `<div class="mod-card" style="margin-top:16px;margin-bottom:0"><div class="mod-header"><div class="mod-title"><i class="fa-solid fa-chart-pie"></i> Survey Results — All Respondents</div><span class="mod-badge badge-avail">Total Respondents: ${total}</span></div>
<p style="font-size:.82rem;color:var(--muted);margin-bottom:6px">Totaled across all 10 Yes/No questions in this category</p>
<div style="display:flex;align-items:center;gap:24px;flex-wrap:wrap;margin-bottom:22px">${renderPieChartSVG(yesNoSlices,170)}${renderPieLegend(yesNoSlices)}</div>
<p style="font-size:.82rem;color:var(--muted);margin-bottom:6px">Totaled across all 5 confidence-rating questions</p>
<div style="display:flex;align-items:center;gap:24px;flex-wrap:wrap;margin-bottom:22px">${renderPieChartSVG(ratingSlices,170)}${renderPieLegend(ratingSlices)}</div>
<div style="border-top:2px solid var(--border);padding-top:18px;margin-top:6px">
<p style="font-size:.9rem;font-weight:800;color:var(--blue-dark);margin-bottom:12px"><i class="fa-solid fa-list-ol"></i> Per-Question Results</p>
${questions.map((q,idx)=>{const counts=(catAgg&&catAgg.q[q.id])||{};let rows='';if(q.type==='yesno'){const yes=counts.yes||0,no=counts.no||0,sum=yes+no;const yesPct=sum?Math.round((yes/sum)*100):0,noPct=sum?100-yesPct:0;rows=pollBarRow('Yes',yesPct,'#10B981')+pollBarRow('No',noPct,'#EF4444');}else if(q.type==='multiple'){const opts=(q&&q.options)||[];const total=opts.reduce((s,o)=>s+(counts[o]||0),0);rows=opts.map(function(o){const c=counts[o]||0;const pct=total?Math.round((c/total)*100):0;return pollBarRow(o,pct,'#3B82F6',72);}).join('');}else{const sum=[1,2,3,4,5].reduce((a,n)=>a+(counts[n]||0),0);rows=[1,2,3,4,5].map(n=>{const c=counts[n]||0;const pct=sum?Math.round((c/sum)*100):0;return pollBarRow(SCALE_LABELS[n],pct,'#3B82F6',72);}).join('');}return `<div style="margin-bottom:16px"><p style="font-size:.85rem;font-weight:700;color:var(--text);margin-bottom:8px">Question ${idx+1}: ${q.text}</p>${rows}</div>`;}).join('')}
</div>
</div>`;}
async function finishAssessment(){
  const questions = DISABILITY_ASSESSMENTS[assessState.categoryId] || [];
  if(!questions.length){
    toast('No assessment questions found for this category. Please try again.', 'error');
    return;
  }
  // Require all answers before submitting (prevents partial/invalid submissions).
  const missing = questions.filter(q => {
    const v = assessState.answers ? assessState.answers[q.id] : undefined;
    return v === undefined || v === null || v === '';
  });
  if(missing.length){
    toast('Please answer all questions before submitting. Missing: ' + missing.length + '.', 'error');
    return;
  }

  let totalPoints = 0;
  questions.forEach(q => {
    const ans = assessState.answers[q.id];
    if(q.type === 'yesno'){ totalPoints += ans === 'yes' ? 1 : 0; }
    else if(q.type === 'multiple'){ totalPoints += (q.correct ? (ans === q.correct ? 1 : 0) : (ans ? 1 : 0)); }
    else { totalPoints += (Number(ans) || 0) / 5; }
  });
  const pct = Math.round((totalPoints / questions.length) * 100);
  const entry = {
    categoryId: assessState.categoryId,
    date: new Date().toLocaleDateString('en-PH', { year:'numeric', month:'long', day:'numeric' }),
    pct,
    ts: new Date().toISOString(),
    answers: { ...assessState.answers },
    recommend: pct < 71 ? [assessState.categoryId] : []
  };

  // Show saving state; do not report completion until Supabase confirms.
  try{
    const body = document.getElementById('assess-modal-body');
    if(body){
      body.innerHTML = '<div class="mod-card" style="text-align:center;padding:28px"><i class="fa-solid fa-spinner fa-spin" style="font-size:1.6rem;color:var(--blue)"></i><p style="margin-top:12px;font-weight:700">Saving your assessment and all answers...</p><p class="mini-note" style="margin-top:6px">Please wait until saving is confirmed.</p></div>';
    }
  }catch(e){}

  const syncResult = await withRetry(function(){ return syncAssessment(entry); }, 3, 1500).catch(function(e){ console.error("[IncluEd] syncAssessment failed after retries:", e); return { ok:false, attemptId:null, saved:0, failed:0, missing:0, errors:[String(e && e.message ? e.message : e)] }; });
  if(!syncResult || !syncResult.ok){
    const detail = (syncResult && syncResult.errors && syncResult.errors.length)
      ? syncResult.errors.slice(0, 6).join('\n• ')
      : 'Unknown error while saving to Supabase.';
    try{
      const body = document.getElementById('assess-modal-body');
      if(body){
        const safe = String(detail).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\n/g,'<br>');
        body.innerHTML = '<div class="mod-card" style="border:1px solid #fecaca;background:#fff1f2;padding:18px">'
          + '<div style="font-weight:800;color:#b91c1c;margin-bottom:8px"><i class="fa-solid fa-triangle-exclamation"></i> Assessment NOT saved to admin</div>'
          + '<div style="font-size:.9rem;color:#7f1d1d;line-height:1.5">• ' + safe + '</div>'
          + '<div class="mini-note" style="margin-top:10px">No successful save was confirmed by Supabase. Your answers are still in this form. Fix the issue and submit again (saving is idempotent for this attempt).</div>'
          + '<div style="margin-top:14px;display:flex;gap:8px;justify-content:center"><button class="btn btn-primary" onclick="finishAssessment()">Try Save Again</button></div>'
          + '</div>';
      }
    }catch(e){}
    toast('Assessment NOT saved to admin. See details and try again.', 'error');
    renderAssessmentPage();
    return;
  }

  entry.synced = true;
  entry.attemptId = syncResult.attemptId;
  assessHistory.push(entry);
  saveAssessHistory();
  recordAggregateAnswers(entry.categoryId, entry.answers);
  renderAssessResultInModal(entry, assessHistory.length - 1);
  renderAssessmentPage();
  toast('Assessment saved successfully (' + syncResult.saved + '/' + questions.length + ' answers confirmed).', 'success');
}

function viewAssessResult(idx){loadAssessHistory();const entry=assessHistory[idx];if(!entry)return;const s=SEMINARS[entry.categoryId]||ASSESSMENT_CATEGORY_META[entry.categoryId]||{title:'Assessment',icon:'fa-clipboard-check',bg:'var(--blue-light)',color:'var(--blue)'};document.getElementById('assess-modal-title').innerHTML=`<i class="fa-solid ${s?s.icon:'fa-clipboard-check'}"></i> ${s?s.title:'Assessment'} Result — ${entry.date}`;renderAssessResultInModal(entry,idx);openModal('assessModal');}
function renderAssessResultInModal(entry,idx){const s=SEMINARS[entry.categoryId];
const recHtml=entry.recommend.length?entry.recommend.map(id=>{const rs=SEMINARS[id];if(!rs)return'';return`<div class="rec-mod-card"><div style="width:42px;height:42px;border-radius:10px;background:${rs.bg};color:${rs.color};display:flex;align-items:center;justify-content:center;font-size:1.1rem;flex-shrink:0"><i class="fa-solid ${rs.icon}"></i></div><div style="flex:1"><h4 style="font-size:.92rem;font-weight:700;color:var(--text)">${rs.title}</h4><p style="font-size:.78rem;color:var(--muted)">${rs.tag}</p></div><button onclick="closeModal('assessModal');go('seminars')" style="background:var(--blue-light);color:var(--blue);padding:6px 14px;border-radius:8px;font-size:.78rem;font-weight:700;border:none;cursor:pointer">View</button></div>`;}).join(''):`<p style="color:var(--muted);font-size:.88rem;text-align:center;padding:10px 0">Great news — you're ready for this category! Explore the seminar anytime to keep sharpening your skills.</p>`;
document.getElementById('assess-modal-body').innerHTML=`<div class="mod-card" style="margin-bottom:16px"><div class="mod-header"><div class="mod-title"><i class="fa-solid fa-star"></i> Recommended Training Module</div></div>${recHtml}</div>${renderQuestionBreakdown(entry.categoryId)}<div style="text-align:center;margin-top:20px"><button onclick="closeModal('assessModal');startAssessment('${entry.categoryId}')" style="background:var(--blue);color:#fff;padding:11px 26px;border-radius:10px;font-weight:700;border:none;cursor:pointer"><i class="fa-solid fa-redo"></i> Retake This Category</button></div>`;}
let currentUser=null,seminarState={},countersAnimated=false;
function simpleHash(s){if(!s)return'';let h=0;for(let i=0;i<s.length;i++){const c=s.charCodeAt(i);h=((h<<5)-h)+c;h=h&h;}return h.toString(16);}
function initSeminarState(){Object.keys(SEMINARS).forEach(id=>{if(!seminarState[id]){seminarState[id]={enrolled:false,moduleDone:new Array(SEMINARS[id].modules.length).fill(false),actDone:new Array((SEMINARS[id]&&SEMINARS[id].activities)||[]).fill(false),quizScore:null,certified:false};}});}
function loadState(){if(currentUser){try{seminarState=JSON.parse(localStorage.getItem('ie_state_'+currentUser.email)||'{}');}catch(e){seminarState={};}initSeminarState();}}
function saveState(){if(currentUser){try{localStorage.setItem('ie_state_'+currentUser.email,JSON.stringify(seminarState));}catch(e){}}}
function restoreSession(){try{const e=localStorage.getItem('ie_session');if(!e)return;const u=JSON.parse(localStorage.getItem('ie_users')||'{}');if(u[e]){currentUser={email:e,...u[e]};loadState();loadEventState();setLoggedIn();}}catch(e){}}
async function syncExistingActivityProgress() {
  if (!currentUser || !supabaseClient) return;

  const tid = await resolveTeacherId();
  if (!tid) return;

  for (const [semId, st] of Object.entries(seminarState || {})) {
    if (!st || !st.enrolled) continue;

    const activities = st.actDone || [];

    for (let i = 0; i < activities.length; i++) {
      if (!activities[i]) continue;

      const activityTitle =
        SEMINARS[semId]?.activities?.[i]?.title ||
        `Activity ${i + 1}`;

      const { error } = await supabaseClient
        .rpc('upsert_teacher_activity_progress', {
          p_email: currentUser.email,
          p_category: semId,
          p_activity_id: `activity_${i + 1}`,
          p_activity_title: activityTitle,
          p_status: 'Completed',
          p_completed_at: new Date().toISOString()
        });

      if (error) {
        console.error('Activity backfill failed:', error);
      }
    }
  }

  console.log('[Activity Progress] Existing records synchronized.');
}
function go(page){document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));const t=document.getElementById('page-'+page);if(!t)return;t.classList.add('active');document.querySelectorAll('.nav-links a').forEach(a=>a.classList.remove('active'));const nl=document.getElementById('nl-'+page);if(nl)nl.classList.add('active');window.scrollTo(0,0);if(page==='home'){animCounters();renderTrackGrid();}if(page==='seminars')renderSeminars();if(page==='dashboard')renderDashboard();if(page==='awareness')renderAwareness();if(page==='events'){renderEvents();if(currentUser){loadLiveEventsFromSupabase();loadEventsFromSupabase();}}if(page==='profile')renderProfilePage();if(page==='assessment')renderAssessmentPage();}
function toggleMobileMenu(){document.getElementById('mobile-menu').classList.toggle('open');document.getElementById('hamburger-btn').classList.toggle('open');}
function closeMobileMenu(){document.getElementById('mobile-menu').classList.remove('open');document.getElementById('hamburger-btn').classList.remove('open');}
function doLogin(){const loginErr=document.getElementById('login-error');if(loginErr)loginErr.style.display='none';const emailEl=document.getElementById('l-email'),passEl=document.getElementById('l-pass');if(!emailEl||!passEl)return;const email=emailEl.value.trim().toLowerCase(),pass=passEl.value;if(!email||!pass){if(loginErr){loginErr.textContent='Please enter both email and password.';loginErr.style.display='block';}return;}let users={};try{users=JSON.parse(localStorage.getItem('ie_users')||'{}');}catch(e){}if(users[email]&&users[email].password===simpleHash(pass)){
    // Check Supabase teacher status before allowing access
    if(supabaseClient){
      supabaseClient.rpc('get_teacher_status', { p_email: email }).then(function(res){
        if(res.error){ console.warn('Teacher status check failed:', res.error.message); return; }
        const row = (res.data && res.data[0]) ? res.data[0] : null;
        if(!row){
          if(loginErr){ loginErr.textContent = 'This account is not registered with the admin. Please register first.'; loginErr.style.display = 'block'; }
          return;
        }
        const teacherId = row.teacher_id;
        const status = row.status || 'pending';
        if(!teacherId){
          if(loginErr){ loginErr.textContent = 'This account is not registered with the admin. Please register first.'; loginErr.style.display = 'block'; }
          return;
        }
        if(status === 'pending'){
          if(loginErr){ loginErr.textContent = 'Your account is pending admin approval. Please wait for approval.'; loginErr.style.display = 'block'; }
          return;
        }
        if(status === 'rejected'){
          if(loginErr){ loginErr.textContent = 'Your account has been rejected. Contact admin for assistance.'; loginErr.style.display = 'block'; }
          return;
        }
        if(status === 'deactivated'){
          if(loginErr){ loginErr.textContent = 'Your account has been deactivated. Contact admin for assistance.'; loginErr.style.display = 'block'; }
          return;
        }
        // status === 'approved' - proceed with login
        proceedLogin(email, users[email]);
      });
    }else{
      // No Supabase client - proceed with local auth only
      proceedLogin(email, users[email]);
    }
  }else{
    if(loginErr){loginErr.textContent='Invalid email or password.';loginErr.style.display='block';}
  }
}
function proceedLogin(email, userData){
  try{ localStorage.removeItem('ie_teacher_id'); }catch(e){}
  currentUser={email,...userData};loadState();loadEventState();localStorage.setItem('ie_session',email);setLoggedIn();closeModal('loginModal');
  const passEl=document.getElementById('l-pass');if(passEl)passEl.value='';
  go('dashboard');catchUpToAdmin();loadEventsFromSupabase();toast('Welcome back, '+currentUser.name+'!','success');
}
function adminDashboardUrl(){try{const o=localStorage.getItem('ie_admin_url');if(o)return o;}catch(e){}return 'http://localhost:8091/';}
function getTeacherId(){try{const v=localStorage.getItem('ie_teacher_id');return v?Number(v):null;}catch(e){return null;}}
async function resolveTeacherId(){
  // Returns the teacher's `teachers.id`, looking it up by email and caching it
  // so enrollment/progress sync works for both new and existing accounts.
  //
  // WHY THIS MUST NOT USE A PLAIN SELECT: this app authenticates locally, so it
  // talks to Supabase as the `anon` role. The `teachers` table has RLS with
  // `using (auth.role() = 'authenticated')`, so a direct select is silently
  // filtered to zero rows and resolveTeacherId returned null — which is what
  // produced "catch-up skipped: no teacher id resolved". create_pending_teacher
  // is SECURITY DEFINER, so it bypasses RLS, matches on email, returns the
  // existing teachers.id, and only inserts a pending row when none exists.
  if(!currentUser || !supabaseClient) return null;
    const email = currentUser.email;
  console.log('[IncluEd sync] current user:', currentUser);
  try{
    let id = getTeacherId();
    if(id){ console.log('[IncluEd sync] teacher resolved:', { email, teacherId: id }); return id; }

    // Prefer get_teacher_id: it only reads, so it can never create a duplicate
    // teacher row. create_pending_teacher is the fallback for an account that
    // has no teachers row yet.
    //
    // get_teacher_id is now TOLERANT (see migration 015): it returns null when
    // the teacher is missing instead of erroring. Previously the throw here
    // aborted the whole try block and create_pending_teacher was never reached,
    // so every sync call was silently skipped for that account.
    const byId = await supabaseClient.rpc('get_teacher_id', { p_email: email });
    if(byId && byId.error){
      console.warn('[IncluEd sync] get_teacher_id errored, falling back to create_pending_teacher:', byId.error.message);
    } else {
      id = (byId && byId.data !== null && byId.data !== undefined) ? Number(byId.data) : null;
    }

    if(!id || !isFinite(id)){
      const created = await supabaseClient.rpc('create_pending_teacher', {
        p_email: email,
        p_name: currentUser.name || email,
        p_school: currentUser.school || null,
        p_role: currentUser.role || 'teacher',
        p_user_id: null
      });
      if(created && created.error) throw new Error('create_pending_teacher: ' + created.error.message);
      id = (created && created.data !== null && created.data !== undefined) ? Number(created.data) : null;
    }
    if(!id || !isFinite(id)){
      console.error('[IncluEd sync] ERROR: Teacher record not found:', email);
      return null;
    }
    try{ localStorage.setItem('ie_teacher_id', String(id)); }catch(e){}
    console.log('[IncluEd sync] teacher resolved:', { email, teacherId: id });
    return id;
  }catch(e){
    console.error('[IncluEd sync] ERROR: Teacher record not found:', email, (e&&e.message)?e.message:e);
    return null;
  }
}
// supabase-js v2 does NOT throw on an RPC error — it resolves with
// { data: null, error: {...} }. Without this wrapper the try/catch around every
// sync call was dead code and PGRST202-style failures were discarded silently,
// which is why the admin kept showing 0/3 with no visible error anywhere.
async function callRpc(name, params){
  const res = await supabaseClient.rpc(name, params);
  if(res && res.error) throw new Error(name + ': ' + res.error.message);
  return res ? res.data : null;
}
function reportSyncError(where, e){
  const msg = (e&&e.message)?e.message:e;
  console.warn('[IncluEd] ' + where + ' FAILED — admin will not see this update:', msg);
  console.error('[IncluEd sync] ERROR:', where, msg);
  showSyncBanner(where, msg);
}
// Persistent red banner so a broken sync is visible on the page itself and not
// only in devtools. Removed as soon as a sync succeeds.
let syncBannerEl = null;
function showSyncBanner(where, msg){
  if(!syncBannerEl){
    syncBannerEl = document.createElement('div');
    syncBannerEl.id = 'inclued-sync-banner';
    syncBannerEl.style.cssText = 'position:fixed;top:0;left:0;right:0;z-index:99999;background:#b91c1c;color:#fff;padding:12px 18px;font:600 .85rem/1.4 var(--font-b,system-ui);box-shadow:0 2px 10px rgba(0,0,0,.25)';
    document.body.appendChild(syncBannerEl);
  }
  syncBannerEl.textContent = 'Admin sync problem — your enrollment or progress was NOT saved. Press F12 and copy the [IncluEd sync] ERROR line. Details: ' + where + ': ' + msg;
  syncBannerEl.style.display = 'block';
}
function clearSyncBanner(){
  if(syncBannerEl){ syncBannerEl.remove(); syncBannerEl = null; }
}
// Tracks completions that exist only in this browser, so the dashboard can say
// "not yet saved to the admin" instead of quietly reporting 3/3 while the admin
// still shows 0/3. Kept in localStorage because it describes local state.
function unsyncedKey(semId, idx){ return 'ie_unsynced_' + semId + '_m' + (idx+1); }
function markUnsynced(semId, idx){ try{ localStorage.setItem(unsyncedKey(semId, idx), '1'); }catch(e){} }
function clearUnsynced(semId, idx){ try{ localStorage.removeItem(unsyncedKey(semId, idx)); }catch(e){} }
function unsyncedCount(semId){
  if(!semId) return 0;
  let n = 0;
  for(let i=0;i<(SEMINARS[semId] ? SEMINARS[semId].modules.length : 0);i++){
    try{ if(localStorage.getItem(unsyncedKey(semId, i)) === '1') n++; }catch(e){}
  }
  return n;
}
async function syncCategory(semId){
  // Push the seminar catalog row via the SECURITY DEFINER RPC (the Education app
  // authenticates locally, so it is the anon role and cannot insert into
  // categories directly). Idempotent upsert.
  if(!supabaseClient || !SEMINARS[semId]) return;
  const s = SEMINARS[semId];
  try{
    await callRpc('upsert_category', {
      p_slug: semId, p_title: s.title, p_subtitle: s.subtitle||null, p_color: s.color||null,
      p_bg: s.bg||null, p_icon: s.icon||null, p_tag: s.tag||null,
      p_instructor: s.instructor||null, p_duration: s.duration||null, p_schedule: s.schedule||null
    });
  }catch(e){ reportSyncError('syncCategory(' + semId + ')', e); }
}
async function syncModules(semId){
  // Push the module rows for a seminar via the SECURITY DEFINER RPC.
  // p_order_num is 1-based so modules.id is "<slug>-m1" / "-m2" / "-m3".
  // teacher_module_progress.module_id is built with the identical scheme, and
  // teacher_view.html sorts by order_num, so both apps agree on one ID format.
  if(!supabaseClient || !SEMINARS[semId]) return;
  const s = SEMINARS[semId];
  try{
    const rows = s.modules||[];
    for(let i=0;i<rows.length;i++){
      await callRpc('upsert_module', {
        p_category_slug: semId, p_order_num: i+1, p_title: rows[i].title||('Module '+(i+1))
      });
    }
  }catch(e){ reportSyncError('syncModules(' + semId + ')', e); }
}
async function syncEnrollment(semId){
  // Fire-and-forget: tell the admin the teacher enrolled in this seminar.
  // Uses the SECURITY DEFINER RPC (upsert_enrollment) so the anon Education
  // role can write its own enrollment row. Idempotent.
  // Returns true only when the database actually accepted the write.
  try{
    const tid = await resolveTeacherId();
    if(!tid){ console.warn('[IncluEd sync] no teachers.id for', semId, '- enrollment NOT saved'); showSyncBanner('syncEnrollment', 'no teachers.id resolved for ' + (currentUser?currentUser.email:'?')); return false; }
    console.log('[IncluEd sync] enrollment saving:', { teacherId: tid, categoryId: semId, teacherEmail: currentUser?.email });
    await syncCategory(semId);
    await syncModules(semId);
    const data = await callRpc('upsert_enrollment', { p_teacher_id: tid, p_category_id: semId });
    console.log('[IncluEd sync] enrollment saved:', { teacherId: tid, categoryId: semId, response: data });
    clearSyncBanner();
    return true;
  }catch(e){ reportSyncError('syncEnrollment(' + semId + ')', e); return false; }
}
async function syncModuleProgress(semId, idx, done){
  // Fire-and-forget: tell the admin the teacher marked module `idx` done/not.
  // Uses the SECURITY DEFINER RPC (upsert_module_progress). Idempotent.
  try{
    const tid = await resolveTeacherId();
    if(!tid) return;
    await syncCategory(semId);
    await syncModules(semId);
    // 1-based so the ID matches modules.id ("<slug>-m1", "-m2", "-m3"), which is
    // exactly what teacher_view.html matches teacher_module_progress.module_id on.
    const moduleId = semId + '-m' + (idx+1);
    console.log('[IncluEd sync] module progress saving:', { teacherId: tid, moduleId, categoryId: semId, done });
    const data = await callRpc('upsert_module_progress', {
      p_teacher_id: tid, p_module_id: moduleId, p_category_id: semId, p_done: done
    });
    console.log('[IncluEd sync] module progress saved:', data);
    clearSyncBanner();
    return true;
  }catch(e){ reportSyncError('syncModuleProgress(' + semId + ' m' + (idx+1) + ')', e); return false; }
}
// Stable key for one assessment attempt so catch-up/refresh replays update the
// same attempt (idempotent) instead of creating duplicates. Uses timestamp when
// available to distinguish distinct submissions of the same category/score.
function assessmentAttemptKey(entry){
  return String(entry && entry.categoryId || '') + '|' + String(entry && entry.pct != null ? entry.pct : '') + '|' + String(entry && (entry.ts || entry.date) || '');
}

// Build a lookup of assessment_questions for a category so each answer is saved
// against the correct existing question record/id (no hardcoded DB IDs).
// Matches by actual question code/id as stored in assessment_questions.
async function resolveAssessmentQuestionMap(categoryId, codes){
  const want = Array.isArray(codes) ? codes.map(c => String(c)) : [];
  const wantSet = new Set(want.filter(Boolean));
  const byCode = {};
  const catKey = String(categoryId == null ? '' : categoryId).trim();
  let err = null;

  async function runQuery(applyFilter){
    try{
      let q = supabaseClient.from('assessment_questions').select('*');
      if (typeof applyFilter === 'function') q = applyFilter(q);
      const { data, error } = await q;
      if (error) throw error;
      return Array.isArray(data) ? data : [];
    }catch(e){ err = e; return null; }
  }

  let rows = null;
  // Prefer fetching only the requested question codes (type-safe across schemas).
  if (want.length) {
    rows = await runQuery(q => q.in('code', want));
    // Some schemas may store the code in id instead of code; try id lookup if code query failed or found nothing.
    if ((rows == null || rows.length === 0) && err) {
      err = null;
      rows = await runQuery(q => q.in('id', want));
    }
  }
  // Fallback: category-scoped fetch only when category_id is numeric (avoids bigint 400 on slug ids like "braille").
  if (rows == null) {
    if (catKey && /^-?\d+$/.test(catKey)) {
      rows = await runQuery(q => q.eq('category_id', Number(catKey)));
      if (rows == null) rows = await runQuery(q => q.eq('category_id', catKey));
    }
  }
  // Final fallback: fetch all rows for tolerant in-memory matching.
  if (rows == null) rows = await runQuery(null);
  if (!Array.isArray(rows)) rows = [];

  rows.forEach(r => {
    if (!r) return;
    if (r.code != null) {
      const k = String(r.code);
      if (wantSet.has(k) && !byCode[k]) byCode[k] = r;
    }
    if (r.id != null) {
      const k = String(r.id);
      if (wantSet.has(k) && !byCode[k]) byCode[k] = r;
    }
  });

  // Ensure each requested code resolves to the row whose code/id actually matches it.
  want.forEach(code => {
    const hit = rows.find(r => r && (String(r.code) === code || String(r.id) === code));
    if (hit) byCode[code] = hit;
  });

  // If we fetched by code/id successfully but some remain unresolved, try a broad fetch once for tolerant matching.
  const unresolved = want.filter(c => !byCode[c]);
  if (unresolved.length && rows.length < want.length) {
    const broad = await runQuery(null);
    if (Array.isArray(broad) && broad.length) {
      rows = broad;
      rows.forEach(r => {
        if (!r) return;
        [r.code, r.id].forEach(v => { if (v != null){ const k=String(v); if (wantSet.has(k) && !byCode[k]) byCode[k]=r; } });
      });
      unresolved.forEach(code => {
        const hit = rows.find(r => r && (String(r.code) === code || String(r.id) === code));
        if (hit) byCode[code] = hit;
      });
    }
  }

  return { byCode, rowsCount: rows.length, error: err };
}

// Fallback for incompatible/broken upsert_assessment_answer RPC.
// Saves directly into existing assessment_answers using actual columns:
//   attempt_id, question_id, answer_value  (FK: question_id -> assessment_questions.id)
// Does NOT assume question_code exists in assessment_answers.
// Does NOT use ON CONFLICT (updates existing row first, then inserts if none).
// Does NOT fabricate success and does NOT create duplicates.
async function saveAssessmentAnswerFallback(attemptId, questionCode, answerValue, questionRecord){
  const qid = String(questionCode == null ? '' : questionCode);
  const val = String(answerValue == null ? '' : answerValue);
  const aid = attemptId;

  if (!questionRecord || questionRecord.id === undefined || questionRecord.id === null || String(questionRecord.id) === '') {
    return { ok: false, error: new Error(qid + ': question record/id not found in assessment_questions (question_id undefined). Verify assessment_questions contains this question code for the category.') };
  }

  const qDbId = questionRecord.id;
  let lastErr = null;

  async function tryWithQuestionId(qVal){
    try{
      // Update existing row first to avoid duplicates and avoid relying on ON CONFLICT constraints.
      const upd = await supabaseClient.from('assessment_answers')
        .update({ answer_value: val })
        .eq('attempt_id', aid)
        .eq('question_id', qVal)
        .select('id');
      if (upd.error) throw upd.error;
      const updated = Array.isArray(upd.data) ? upd.data : [];
      if (updated.length > 0) return { ok: true, mode: 'update', id: updated[0] && updated[0].id };

      const ins = await supabaseClient.from('assessment_answers')
        .insert({ attempt_id: aid, question_id: qVal, answer_value: val })
        .select('id')
        .single();
      if (ins.error) {
        // Race/idempotency: if a row now exists, update it instead of duplicating/failing.
        const chk = await supabaseClient.from('assessment_answers')
          .select('id').eq('attempt_id', aid).eq('question_id', qVal).limit(1);
        if (!chk.error && Array.isArray(chk.data) && chk.data.length > 0) {
          const upd2 = await supabaseClient.from('assessment_answers')
            .update({ answer_value: val }).eq('attempt_id', aid).eq('question_id', qVal).select('id');
          if (!upd2.error) return { ok: true, mode: 'update-after-conflict', id: (upd2.data||[])[0] && upd2.data[0].id || chk.data[0].id };
        }
        throw ins.error;
      }
      return { ok: true, mode: 'insert', id: ins.data && ins.data.id };
    }catch(e){ lastErr = e; return { ok: false, error: e }; }
  }

  // Use the actual assessment_questions.id (correct FK). Try numeric and string forms only if needed.
  let r = await tryWithQuestionId(qDbId);
  if (!r.ok && typeof qDbId === 'number') r = await tryWithQuestionId(String(qDbId));
  else if (!r.ok && typeof qDbId === 'string' && /^\d+$/.test(qDbId)) r = await tryWithQuestionId(Number(qDbId));
  if (r.ok) return r;

  return { ok: false, error: lastErr || new Error(qid + ': direct save to assessment_answers failed (check RLS/permissions/columns/constraints).') };
}

// Saves a Readiness Assessment header and ALL individual answers to Supabase.
// Returns { ok, attemptId, saved, failed, missing, errors[] }.
// IMPORTANT: does NOT report success unless Supabase confirms the attempt and
// every required answer save (no silent ignores, no false success).
async function syncAssessment(entry){
  const result = { ok:false, attemptId:null, saved:0, failed:0, missing:0, errors:[] };
  if(!entry || !entry.categoryId){ result.errors.push('Missing assessment entry/category.'); reportSyncError('syncAssessment', result.errors[0]); return result; }
  if(!supabaseClient){ result.errors.push('Supabase client is not available.'); reportSyncError('syncAssessment', result.errors[0]); return result; }
  // Safety check: do not synchronize deleted categories
  if(!ACTIVE_ASSESSMENT_SLUGS.has(entry.categoryId)){
    console.log('[IncluEd sync] Skipped sync for deleted category:', entry.categoryId);
    result.skipped = true;
    result.errors.push('Category is no longer available: ' + entry.categoryId);
    return result;
  }
  try{
    // Ensure Supabase assessment loader has completed before reading DISABILITY_ASSESSMENTS
    const loaded = await loadAssessmentQuestionsFromSupabase(true);
    if(!loaded){
      result.errors.push('Assessment questions could not be loaded from Supabase for category "' + entry.categoryId + '". Ensure migration 033 has been applied and category_modules has assessment rows for this slug.');
      reportSyncError('syncAssessment(' + entry.categoryId + ')', result.errors[0]);
      return result;
    }

    const tid = await resolveTeacherId();
    if(!tid){
      result.errors.push('No matching teachers.id for ' + (currentUser ? currentUser.email : 'current user') + '. Teacher/account may not be resolved.');
      reportSyncError('syncAssessment', result.errors[0]);
      return result;
    }

    let questions = (typeof DISABILITY_ASSESSMENTS !== 'undefined' && Array.isArray(DISABILITY_ASSESSMENTS[entry.categoryId]))
      ? DISABILITY_ASSESSMENTS[entry.categoryId] : [];
    if(!questions.length){
      result.errors.push('No assessment questions found locally for category "' + entry.categoryId + '". Supabase categories/questions may not be loadable — ensure migration 033 has been applied and category_modules has assessment rows for this slug.');
      reportSyncError('syncAssessment(' + entry.categoryId + ')', result.errors[0]);
      return result;
    }

    console.log('[IncluEd sync] Before save — category:', entry.categoryId, 'questionCount:', questions.length);

    const band = (typeof readinessBand === 'function') ? readinessBand(entry.pct) : { label: null };
    const attemptKey = assessmentAttemptKey(entry);
    console.log('[IncluEd sync] assessment saving:', { teacherId: tid, categoryId: entry.categoryId, pct: entry.pct, level: band && band.label, attemptKey, questionCount: questions.length });

    const data = await callRpc('upsert_assessment', {
      p_teacher_id: tid,
      p_category_slug: entry.categoryId,
      p_percentage: entry.pct,
      p_result_level: band && band.label,
      p_attempt_key: attemptKey,
      p_taken_at: entry.ts || null
    });
    console.log('[IncluEd sync] assessment header RPC result:', data);

    let attemptId = null;
    function pickId(v){
      if(v === null || v === undefined) return null;
      if(typeof v === 'number' || typeof v === 'string'){ const n = Number(v); return Number.isFinite(n) && n > 0 ? n : null; }
      if(Array.isArray(v)){ for(let i=0;i<v.length;i++){ const n = pickId(v[i]); if(n) return n; } return null; }
      if(typeof v === 'object'){
        return pickId(v.id ?? v.attempt_id ?? v.p_attempt_id ?? v.upsert_assessment ?? v.upsert_assessment_attempt);
      }
      return null;
    }
    attemptId = pickId(data);

    // Fallback: resolve by attempt_key for this teacher if RPC didn't return id (no duplicate attempt creation).
    if(!attemptId){
      try{
        const { data: row, error } = await supabaseClient
          .from('assessment_attempts')
          .select('id')
          .eq('teacher_id', tid)
          .eq('attempt_key', attemptKey)
          .order('id', { ascending: false })
          .limit(1)
          .maybeSingle();
        if(!error && row && row.id != null){ attemptId = Number(row.id); }
      }catch(e){ /* ignore, reported below if still missing */ }
    }

    if(!Number.isFinite(attemptId) || attemptId <= 0){
      result.errors.push('Assessment header saved but attempt id could not be resolved. RPC result: ' + JSON.stringify(data));
      reportSyncError('syncAssessment(' + entry.categoryId + ')', result.errors[0]);
      return result;
    }
    result.attemptId = attemptId;

    // Resolve each question to its correct existing assessment_questions record/id by question code.
    const codes = questions.map(q => q && q.id != null ? String(q.id) : '').filter(Boolean);
    const qMap = await resolveAssessmentQuestionMap(entry.categoryId, codes);
    if(qMap && qMap.error){
      console.warn('[IncluEd sync] could not prefetch assessment_questions for ' + entry.categoryId + ':', qMap.error);
    }

    // Save EVERY individual answer for this same attempt (correct attempt_id, question_id, answer_value).
    for (let i = 0; i < questions.length; i++) {
      const q = questions[i];
      const qid = q && q.id != null ? String(q.id) : '';
      if(!qid){
        result.failed++;
        result.errors.push('Question #' + (i + 1) + ': missing question code (not saved).');
        continue;
      }
      const hasAns = entry.answers && Object.prototype.hasOwnProperty.call(entry.answers, qid);
      const raw = hasAns ? entry.answers[qid] : undefined;
      if (raw === undefined || raw === null || raw === '') {
        result.missing++;
        result.failed++;
        result.errors.push(qid + ': missing answer value (not saved).');
        console.warn('[IncluEd sync] missing answer:', { attemptId, questionCode: qid });
        continue;
      }
      const val = q.type === 'yesno' ? String(raw) : String(Number(raw));
      const qRec = qMap && qMap.byCode ? qMap.byCode[qid] : null;
      const qDbId = qRec && qRec.id != null ? qRec.id : null;

      // Never use an undefined question ID. Question must exist in assessment_questions.
      if (qDbId === null || qDbId === undefined || String(qDbId) === '') {
        result.failed++;
        const msg = qid + ': question not found in assessment_questions (question_id undefined). Ensure this question code exists in assessment_questions for category "' + entry.categoryId + '".';
        result.errors.push(msg);
        console.error('[IncluEd sync] answer NOT saved - question not resolved:', { attemptId, questionCode: qid, questionRecordId: qDbId, qRec });
        continue;
      }

      let savedThis = false;
      let lastDetail = '';

      // Try RPC first (may be fixed live). Known DB-side issue if live RPC uses ON CONFLICT
      // without a matching unique/exclusion constraint: this cannot be fixed in frontend JS.
      try {
        const ansRes = await callRpc('upsert_assessment_answer', {
          p_attempt_id: attemptId,
          p_question_code: qid,
          p_answer_value: val
        });
        savedThis = true;
        result.saved++;
        console.log('[IncluEd sync] answer saved via RPC:', { attemptId, questionCode: qid, questionId: qDbId, result: ansRes });
      } catch (ae) {
        const rpcMsg = (ae && (ae.message || ae.error_description || ae.details || ae.hint)) ? (ae.message || ae.error_description || ae.details || ae.hint) : String(ae);
        lastDetail = 'RPC failed [' + rpcMsg + ']';
        console.error('[IncluEd sync] RPC answer save failed, trying direct table fallback:', { attemptId, questionCode: qid, questionId: qDbId, rpcError: ae });
      }

      // Direct table fallback uses actual columns (attempt_id, question_id, answer_value) and no ON CONFLICT.
      if (!savedThis) {
        const fb = await saveAssessmentAnswerFallback(attemptId, qid, val, qRec);
        if (fb && fb.ok) {
          savedThis = true;
          result.saved++;
          console.log('[IncluEd sync] answer saved via direct fallback (' + fb.mode + '):', { attemptId, questionCode: qid, questionId: qDbId, answerId: fb.id });
        } else {
          const fbMsg = fb && fb.error ? ((fb.error.message || fb.error.error_description || fb.error.details || fb.error.hint) ? (fb.error.message || fb.error.error_description || fb.error.details || fb.error.hint) : String(fb.error)) : 'Direct fallback failed';
          lastDetail = (lastDetail ? lastDetail + '; ' : '') + 'direct save failed [' + fbMsg + ']';
          console.error('[IncluEd sync] answer NOT saved:', { attemptId, questionCode: qid, questionId: qDbId, fallbackError: fb && fb.error });
        }
      }

      if (!savedThis) {
        result.failed++;
        result.errors.push(qid + ': ' + lastDetail);
      }
    }

    console.log('[IncluEd sync] assessment answers result:', { attemptId, saved: result.saved, failed: result.failed, missing: result.missing, total: questions.length, category: entry.categoryId });
    if (result.failed > 0) {
      const summary = result.failed + ' of ' + questions.length + ' answer(s) could not be saved for attempt ' + attemptId + ' (' + entry.categoryId + '). Details: ' + result.errors.slice(0, 12).join(' | ');
      reportSyncError('syncAssessment answers (' + entry.categoryId + ')', summary);
      result.ok = false;
      return result;
    }

    if (result.saved !== questions.length) {
      const summary = 'Only ' + result.saved + ' of ' + questions.length + ' answers were confirmed saved for attempt ' + attemptId + '.';
      reportSyncError('syncAssessment answers (' + entry.categoryId + ')', summary);
      result.errors.push(summary);
      result.ok = false;
      return result;
    }

    clearSyncBanner();
    result.ok = true;
    console.log('[IncluEd sync] assessment fully saved — category:', entry.categoryId, '| attemptId:', attemptId, '| answers saved:', result.saved + '/' + questions.length, '| failed:', result.failed, '| missing:', result.missing);
    return result;
  }catch(e){
    const msg = (e && (e.message || e.error_description || e.details)) ? (e.message || e.error_description || e.details) : String(e);
    result.errors.push(msg);
    console.error('[IncluEd sync] assessment save failed:', e);
    reportSyncError('syncAssessment(' + (entry && entry.categoryId) + ')', e);
    result.ok = false;
    return result;
  }
}
// Re-push every assessment already stored locally. attempt_key makes this idempotent.
async function catchUpAssessments(){
  // Ensure assessment questions are loaded before syncing history
  try{
    await loadAssessmentQuestionsFromSupabase(true);
  }catch(e){
    console.warn('[IncluEd sync] catchUpAssessments: loadAssessmentQuestionsFromSupabase failed:', e&&e.message?e.message:e);
  }
  loadAssessHistory();
  let okCount = 0, failCount = 0, skipCount = 0;
  for(const entry of assessHistory){
    if(!ACTIVE_ASSESSMENT_SLUGS.has(entry.categoryId)){
      console.log('[IncluEd sync] Skipped historical assessment sync for deleted category:', entry.categoryId);
      skipCount++;
      continue;
    }
    const r = await syncAssessment(entry);
    if(r && r.ok){ okCount++; if(entry) entry.synced = true; }
    else { failCount++; if(entry) entry.synced = false; }
  }
  try{ saveAssessHistory(); }catch(e){}
  console.log('[IncluEd sync] assessment catch-up:', { ok: okCount, failed: failCount, skipped: skipCount, total: assessHistory.length });
  return { ok: okCount, failed: failCount, skipped: skipCount };
}
// ===========================================================================
// LIVE EVENT REGISTRATION SYNC
//
// Registering for an event used to be localStorage-only, so the admin's
// teacher_view.html always reported "No live event registrations." Now every
// registration is written to Supabase through the SECURITY DEFINER function
// register_live_event, the same way module progress and assessments are.
//
// register_live_event is idempotent: it matches the event by slug (or title),
// creates the live_events row only if it is really missing, and then updates
// the teacher's existing (teacher_id, event_id) row instead of adding another.
// Clicking "Register" twice can therefore never create a duplicate, and no
// existing event or registration row is ever deleted.
// ===========================================================================

// The database keys events by bigint id, so the app sends the slug it already
// uses plus the display fields it wants stored.
function isoEventDate(ev){
  const d = parseEventDate(ev);
  if (isNaN(d)) return null;
  return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
}
// Tolerant field reader, so the sync keeps working if an event object ever
// carries snake_case instead of camelCase (or vice versa).
// The LIVE_EVENTS entries in this file really use: id, title, category, desc,
// speaker, date, time, duration, venue, meetingLink, capacity, isOnline.
// Note the description key is `desc`, NOT `description`.
function firstDefined(obj, keys){
  for (let i = 0; i < keys.length; i++){
    const v = obj[keys[i]];
    if (v !== undefined && v !== null && v !== '') return v;
  }
  return null;
}
function readEventFields(ev, slug){
  return {
    p_event_slug: String(slug || firstDefined(ev, ['id', 'slug', 'event_slug', 'eventSlug']) || ''),
    p_event_title: String(firstDefined(ev, ['title', 'event_title', 'name']) || 'Live Event'),
    p_event_date: firstDefined(ev, ['event_date', 'date']),
    p_event_time: firstDefined(ev, ['event_time', 'time']),
    p_event_description: firstDefined(ev, ['desc', 'description', 'event_description']),
    p_event_speaker: firstDefined(ev, ['speaker', 'instructor', 'host']),
    p_event_venue: firstDefined(ev, ['venue', 'location']),
    p_event_category: firstDefined(ev, ['category', 'type']),
    p_event_capacity: (function () {
      const c = firstDefined(ev, ['capacity', 'event_capacity']);
      const n = c === null ? NaN : Number(c);
      return Number.isFinite(n) ? n : null;
    })(),
    p_event_meeting_link: firstDefined(ev, ['meetingLink', 'meeting_link', 'link']),
    p_event_duration: firstDefined(ev, ['duration', 'event_duration'])
  };
}
async function eventRegPayload(evId, st){
  const ev = findLiveEvent(evId);
  if (!ev) return null;
  const f = readEventFields(ev, evId);
  return {
    p_teacher_id: await resolveTeacherId(),
    p_event_slug: f.p_event_slug,
    p_event_title: f.p_event_title,
    p_event_date: f.p_event_date || isoEventDate(ev),
    p_event_time: f.p_event_time,
    p_event_description: f.p_event_description,
    p_event_speaker: f.p_event_speaker,
    p_event_venue: f.p_event_venue,
    p_event_category: f.p_event_category,
    p_event_capacity: f.p_event_capacity,
    p_event_meeting_link: f.p_event_meeting_link,
    p_event_duration: f.p_event_duration,
    // The original join time when known, so re-running the catch-up never
    // rewrites the history of when the teacher registered.
    p_registered_at: (st && st.registeredAt) ? st.registeredAt : new Date().toISOString(),
    // null = "leave whatever the admin already has", so a stale local flag can
    // never clear an attended/certified flag that is already in Supabase.
    p_attended: (st && st.attended) ? 1 : null,
    p_certified: (st && st.certified) ? 1 : null
  };
}
// Write one event registration to Supabase. Resolves true/false and never
// throws, so a failed save leaves the local UI intact and reports honestly.
// This is the documented entry point:
//   schooldisability.html -> syncLiveEventRegistration() -> register_live_event()
//                           -> event_registrations -> teacher_view.html
async function syncEventRegistration(evId, st){
  console.log('[IncluEd sync] syncEventRegistration called for', evId);
  if (!currentUser) { console.warn('[IncluEd sync] live event: no signed-in user, skipped'); return false; }
  if (!supabaseClient) { console.warn('[IncluEd sync] live event: no supabase client, skipped'); return false; }
  const ev = findLiveEvent(evId);
  if (!ev) { console.warn('[IncluEd sync] live event: unknown event id', evId); return false; }
  const state = st || eventState[evId];
  if (!state || (!state.registered && !state.waitlisted && !state.attended && !state.certified)) { console.warn('[IncluEd sync] live event: nothing to save for', evId); return false; }
  try {
    const params = await eventRegPayload(evId, state);
    if (!params || !params.p_teacher_id) {
      console.warn('[IncluEd sync] event registration skipped: no teachers.id for', currentUser.email);
      return false;
    }
    console.log('[IncluEd sync] calling register_live_event:', { p_teacher_id: params.p_teacher_id, p_event_slug: params.p_event_slug, p_event_title: params.p_event_title });
    const regId = await callRpc('register_live_event', params);
    if (regId == null) throw new Error('register_live_event returned no id');
    clearSyncBanner();
    console.log('[IncluEd sync] live event SAVED:', ev.title, '-> event_registrations.id', regId);
    return true;
  } catch (e) {
    reportSyncError('Live event registration (' + ev.title + ')', e);
    try { toast('Saved on this device ONLY — the admin was NOT updated for ' + ev.title + '.', 'error'); } catch (t) {}
    return false;
  }
}
// Cancel a registration: clears the local flag AND removes the Supabase row.
// Both halves matter - clearing only the local flag leaves the registration on
// the admin list, and removing only the database row lets the catch-up put it
// straight back. Returns true/false and never throws.
async function cancelEventRegistration(evId){
  if(!currentUser || !supabaseClient) return false;
  const ev = findLiveEvent(evId);
  if(!ev){ console.warn('[IncluEd sync] cancel: unknown event id', evId); return false; }
  try{
    const tid = await resolveTeacherId();
    if(!tid){ console.warn('[IncluEd sync] cancel skipped: no teachers.id'); return false; }
    const keys = [];
    [evId, ev.id].forEach(v => { if(v!=null){ const k=String(v); if(keys.indexOf(k)===-1) keys.push(k);} });
    let removed = false;
    for(const key of keys){
      try { removed = await callRpc('unregister_live_event', { p_teacher_id: tid, p_event_slug: key }); if(removed) break; }
      catch(e){ /* try next key */ }
    }
    keys.forEach(k => { if(eventState[k]){ eventState[k].registered=false; eventState[k].waitlisted=false; eventState[k].attended=false; eventState[k].certified=false; eventState[k].registeredAt=null; } });
    saveEventState();
    clearSyncBanner();
    try{ renderEvents(); renderDashboardEvents(); }catch(e){}
    try{ openEvent(evId); }catch(e){}
    toast(removed ? ('Registration cancelled for ' + ev.title + '.') : ('Registration updated. Refresh to confirm with admin.'), removed ? 'success' : 'info');
    return true;
  }catch(e){
    reportSyncError('Cancel live event (' + (ev.title||evId) + ')', e);
    try{ toast('Could not cancel in the admin. It is still registered there.', 'error'); }catch(t){}
    return false;
  }
}
// ===========================================================================

// Save one seminar certificate. Returns true/false, never throws.
async function syncCertificate(semId, st){
  if(!currentUser || !supabaseClient) return false;
  const sem = SEMINARS[semId];
  if(!sem){ console.warn('[IncluEd sync] certificate: unknown seminar', semId); return false; }
  const state = st || seminarState[semId];
  if(!state || !state.certified) return false;
  try{
    const tid = await resolveTeacherId();
    if(!tid){ console.warn('[IncluEd sync] certificate skipped: no teachers.id for', currentUser.email); return false; }
    const score = (typeof state.quizScore === 'number') ? state.quizScore : null;
    console.log('[IncluEd sync] saving certificate:', { teacherId: tid, semId, title: sem.title, score });
    const certId = await callRpc('upsert_certificate', {
      p_teacher_id: tid,
      p_category_slug: semId,
      p_event_slug: null,
      p_type: 'seminar',
      p_score: score,
      // Keep the original issue time when it is known, so a re-sync never
      // rewrites the date the certificate was earned.
      p_issued_at: state.certifiedAt || null
    });
    if(certId == null) throw new Error('upsert_certificate returned no id');
    if(!state.certifiedAt) state.certifiedAt = new Date().toISOString();
    saveState();
    clearSyncBanner();
    console.log('[IncluEd sync] certificate SAVED:', sem.title, '-> certificates.id', certId);
    return true;
  }catch(e){
    reportSyncError('Certificate (' + sem.title + ')', e);
    try{ toast('Certificate saved on this device ONLY — the admin was NOT updated.', 'error'); }catch(t){}
    return false;
  }
}

// Save an event certificate (unlocked by submitting the event feedback).
async function syncEventCertificate(evId, st){
  if(!currentUser || !supabaseClient) return false;
  const ev = findLiveEvent(evId);
  if(!ev){ console.warn('[IncluEd sync] certificate: unknown event', evId); return false; }
  const state = st || eventState[evId];
  if(!state || !state.certified) return false;
  try{
    const tid = await resolveTeacherId();
    if(!tid) return false;
    const certId = await callRpc('upsert_certificate', {
      p_teacher_id: tid,
      p_category_slug: null,
      p_event_slug: String(evId),
      p_type: 'event',
      p_score: null,
      p_issued_at: state.certifiedAt || null
    });
    if(certId == null) throw new Error('upsert_certificate returned no id');
    if(!state.certifiedAt) state.certifiedAt = new Date().toISOString();
    saveEventState();
    clearSyncBanner();
    console.log('[IncluEd sync] event certificate SAVED:', ev.title, '-> certificates.id', certId);
    return true;
  }catch(e){
    reportSyncError('Event certificate (' + ev.title + ')', e);
    return false;
  }
}

// Re-push every certificate already unlocked locally, so the admin catches up
// for seminars completed before this sync existed.
async function catchUpCertificates(){
  const count = { seminar: 0, event: 0 };
  Object.keys(seminarState).forEach(semId => {
    if (seminarState[semId] && seminarState[semId].certified) count.seminar++;
  });
  for (const semId of Object.keys(seminarState)){
    if (seminarState[semId] && seminarState[semId].certified) await syncCertificate(semId);
  }
  loadEventState();
  for (const evId of Object.keys(eventState)){
    if (eventState[evId] && eventState[evId].certified) { count.event++; await syncEventCertificate(evId); }
  }
  console.log('[IncluEd sync] certificate catch-up: ' + count.seminar + ' seminar, ' + count.event + ' event');
  return count;
}

// Names used by the documented flow diagram. Thin aliases, not copies, so there
// is still exactly ONE implementation of each save.
//   syncCertificateToAdmin('braille')  -> syncCertificate('braille')
const syncCertificateToAdmin = (categorySlug, score) => syncCertificate(categorySlug, seminarState[categorySlug]);
const syncLiveEventRegistration  = (evId, st) => syncEventRegistration(evId, st);

// Re-push every event this account registered for locally. Idempotent, so this
// runs safely on each page load and back-fills registrations made before the
// sync existed. The local record lives in localStorage under
// "ie_events_<email>" as an OBJECT keyed by event slug (not an array), holding
// { registered, attended, certified, waitlisted, registrant, registeredAt }.
async function catchUpEventRegistrations(){
  loadEventState();
  const reg = Object.keys(eventState).filter(id => {
    const s = eventState[id];
    return s && (s.registered || s.waitlisted || s.attended || s.certified);
  });
  for (const evId of reg) await syncEventRegistration(evId);
  return reg.length;
}
// Alias matching the documented flow-diagram name. One implementation only.
const catchUpLiveEventRegistrations = () => catchUpEventRegistrations();
// Read the registrations back so a second device, or a cleared localStorage,
// still shows the teacher as registered.
//
// The server is the source of truth for whether a registration exists: a
// registration removed in the admin (or cancelled here) is cleared locally too,
// so the catch-up cannot push it straight back. Clearing only happens when the
// read genuinely succeeded - a failed read returns null and changes nothing.
async function loadEventsFromSupabase(){
  if (!currentUser || !supabaseClient) return null;
  try {
    const tid = await resolveTeacherId();
    if (!tid) return null;
    const rows = await callRpc('list_live_event_registrations', { p_teacher_id: tid }) || [];
    const serverIds = new Set();
    let merged = 0;
    rows.forEach(r => {
      const all = allLiveEvents();
      let evId = r.event_slug ? String(r.event_slug) : null;
      if (!evId || !all[evId]) {
        evId = Object.keys(all).find(id => {
          const ev = all[id];
          return ev && ev.title === r.event_title;
        }) || (r.event_id != null ? String(r.event_id) : evId);
      }
      if (!evId || !all[evId]) return;

      serverIds.add(String(evId));
      if (all[evId].id != null) serverIds.add(String(all[evId].id));
      if (r.event_slug) serverIds.add(String(r.event_slug));
      if (r.event_id != null) serverIds.add(String(r.event_id));

      if (!eventState[evId]) eventState[evId] = { registered:false, attended:false, certified:false, waitlisted:false };
      const st = eventState[evId];
      // Server registration row is authoritative for "registered"
      if (!st.registered && !st.waitlisted) { st.registered = true; merged++; }
      // Admin-updated attendance/certification are authoritative
      st.attended = !!r.attended;
      st.certified = !!r.certified;
      if (st.attended || st.certified) { st.registered = true; st.waitlisted = false; }
      if (r.registered_at && !st.registeredAt) st.registeredAt = r.registered_at;
    });

    // NOTE: We intentionally do NOT auto-clear local registrations here.
    // The server read is used only to ADD/confirm registrations (merge above).
    // Clearing on a slug/title mismatch was the bug that reset the button back
    // to "Register" right after a successful registration (openEvent() calls
    // this function on every open). Cancellations are handled explicitly by
    // cancelEventRegistration(), which removes both the DB row and the local flag.
    let cleared = 0;

    if (merged || cleared) { saveEventState(); }
    try{ renderEvents(); }catch(e){}
    try{ renderDashboardEvents(); }catch(e){}
    console.log('[IncluEd sync] live events reconciled: rows=' + rows.length + ', merged=' + merged + ', cleared=' + cleared);
    return rows;
  } catch (e) {
    console.warn('[IncluEd sync] could not read live event registrations back:', (e && e.message) ? e.message : e);
    return null;
  }
}
// Re-push every seminar this account has locally enrolled in, plus every module
// it already finished, so the admin catches up for state recorded before the
// sync functions existed. Every write is an idempotent upsert, so running this
// on each page load adds nothing and resets nothing.
let catchUpRunning = false;
async function catchUpToAdmin(){
  if(catchUpRunning || !currentUser || !supabaseClient) return;
  catchUpRunning = true;
  try{
    const tid = await resolveTeacherId();
    if(!tid){ console.warn('[IncluEd sync] catch-up skipped: no teachers.id resolved for', currentUser.email); return; }
    
    // 1. Reconcile live events first (admin may have cancelled)
    try{ await loadEventsFromSupabase(); }catch(recErr){
      console.warn('[IncluEd sync] event reconcile failed:', recErr?.message || recErr);
    }

    // 2. Push ALL locally-enrolled seminars to Supabase
    const enrolled = Object.keys(seminarState).filter(id => seminarState[id] && seminarState[id].enrolled);
    console.log('[IncluEd sync] catch-up starting for teachers.id = ' + tid + ' (' + enrolled.length + ' seminars)');
    
    for(const semId of enrolled){
      try{
        await syncEnrollment(semId);  // calls upsert_enrollment + upsert_category + upsert_module
      }catch(e){
        reportSyncError('catchUp syncEnrollment(' + semId + ')', e);
      }
      // Ensure seminarState entry exists (may be missing if enrolled on another device)
      if(!seminarState[semId]){
        if(SEMINARS[semId]){
          seminarState[semId]={enrolled:true,moduleDone:new Array(SEMINARS[semId].modules.length).fill(false),actDone:new Array((SEMINARS[semId]&&SEMINARS[semId].activities)||[]).fill(false),quizScore:null,certified:false};
        }else{
          console.warn('[IncluEd sync] skipping unknown seminar:', semId);
          continue;
        }
      }
      const md = seminarState[semId].moduleDone || [];
      for(let i=0;i<md.length;i++){
        if(md[i]){
          try{
            if(await syncModuleProgress(semId, i, true)) clearUnsynced(semId, i);
          }catch(e){
            reportSyncError('catchUp syncModuleProgress(' + semId + ' m' + (i+1) + ')', e);
          }
        }
      }
      // Assessment catch-up is handled by catchUpAssessments() below using local assessHistory
      // entries that include per-question answers. Do not fabricate answer-less attempts here.
      // Push certificate if exists
      if(seminarState[semId].certified){
        try{ await syncCertificate(semId); }catch(e){}
      }
    }
    
    // 3. Reload UI state FROM Supabase (source of truth)
    const fromServer = await reloadFromSupabase();
    console.log('[IncluEd sync] reloadFromSupabase returned:', fromServer);
    if(fromServer){
      // Rebuild seminarState from server data
      const serverEnrollments = fromServer.enrollments || [];
      const serverProgress = fromServer.moduleProgress || [];
      console.log('[IncluEd sync] Server enrollments:', serverEnrollments.map(e => ({ category_id: e.category_id, teacher_id: e.teacher_id })));
      console.log('[IncluEd sync] Server module progress:', serverProgress.map(p => ({ module_id: p.module_id, done: p.done, teacher_id: p.teacher_id })));
      
      // Initialize all seminars
      Object.keys(SEMINARS).forEach(id => {
        if(!seminarState[id]) seminarState[id] = {enrolled:false, moduleDone:new Array(SEMINARS[id].modules.length).fill(false), actDone:new Array((SEMINARS[id]&&SEMINARS[id].activities)||[]).fill(false), quizScore:null, certified:false};
      });
      
      // Mark enrolled seminars
      serverEnrollments.forEach(enr => {
        const semId = String(enr.category_id);
        if(seminarState[semId]) seminarState[semId].enrolled = true;
      });
      
      // Mark completed modules
      serverProgress.forEach(prog => {
        const moduleId = String(prog.module_id); // e.g., "fsl-m1"
        const match = moduleId.match(/^(.+)-m(\d+)$/);
        if(match && seminarState[match[1]]){
          const idx = parseInt(match[2], 10) - 1;
          if(idx >= 0 && idx < seminarState[match[1]].moduleDone.length){
            seminarState[match[1]].moduleDone[idx] = (prog.done === true || prog.done === 'true' || prog.done === 1);
          }
        }
      });
      
      saveState();
      renderSeminars();
      renderDashboard();
      console.log('[IncluEd sync] UI state rebuilt from Supabase for teacher', tid);
    }
    
    clearSyncBanner();
    await catchUpAssessments();
    await catchUpCertificates();
    console.log('[IncluEd sync] catch-up finished for teachers.id = ' + tid);
  }catch(e){
    reportSyncError('catchUpToAdmin', e);
  }finally{
    catchUpRunning = false;
  }
}
// Read enrollment + progress back out of Supabase so the UI renders the server
// state rather than whatever this tab happens to hold. Used after every
// enrollment / module completion, and on page load so a second device agrees.
async function reloadFromSupabase(){
  if(!supabaseClient) return null;
  try{
    const tid = await resolveTeacherId();
    if(!tid) return null;
    const [enr, prog] = await Promise.all([
      supabaseClient.from('teacher_enrollments').select('*').eq('teacher_id', tid),
      supabaseClient.from('teacher_module_progress').select('*').eq('teacher_id', tid)
    ]);
    if(enr.error) throw new Error('enrollments: ' + enr.error.message);
    if(prog.error) throw new Error('progress: ' + prog.error.message);
    console.log('[IncluEd sync] enrollments loaded:', enr.data);
    console.log('[IncluEd sync] module progress loaded:', prog.data);
    return { teacherId: tid, enrollments: enr.data||[], moduleProgress: prog.data||[] };
  }catch(e){
    reportSyncError('reloadFromSupabase', e);
    return null;
  }
}
function doRegister(){const regErr=document.getElementById('reg-error');if(regErr)regErr.style.display='none';const fn=document.getElementById('r-fname').value.trim(),ln=document.getElementById('r-lname').value.trim(),email=document.getElementById('r-email').value.trim().toLowerCase(),pass=document.getElementById('r-pass').value,pass2=document.getElementById('r-pass2').value,school=document.getElementById('r-school').value.trim(),role=document.getElementById('r-role').value;function showRE(m){if(regErr){regErr.textContent=m;regErr.style.display='block';}}if(!fn)return showRE('Please enter your first name.');if(!ln)return showRE('Please enter your last name.');if(!email)return showRE('Please enter your email address.');if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))return showRE('Please enter a valid email address.');if(!pass||pass.length<6)return showRE('Password must be at least 6 characters.');if(pass!==pass2)return showRE('Passwords do not match.');if(!school)return showRE('Please enter your school name.');if(!role)return showRE('Please select your role.');let users={};try{users=JSON.parse(localStorage.getItem('ie_users')||'{}');}catch(e){users={};}if(users[email])return showRE('This email is already registered. Please log in instead.');const name=fn+' '+ln,initials=(fn.charAt(0)+ln.charAt(0)).toUpperCase(),newUser={name,initials,school,role,password:simpleHash(pass),contactNumber:'',profilePic:null,emailNotifications:true};try{users[email]=newUser;localStorage.setItem('ie_users',JSON.stringify(users));}catch(e){return showRE('Could not save your account.');}if(supabaseClient){supabaseClient.rpc('create_pending_teacher',{p_email:email,p_name:name,p_school:school,p_role:role,p_user_id:null}).then(function(res){if(res.error){console.warn('Teacher registration sync failed:',res.error.message);toast('Account created locally. Admin will need to add you manually.','error');}else{toast('Account created! Waiting for admin approval.','success');}}).catch(function(e){console.warn('Teacher registration sync error:',e);toast('Account created locally. Admin will need to add you manually.','error');});}currentUser={email,...newUser};seminarState={};initSeminarState();saveState();eventState={};initEventState();saveEventState();try{localStorage.setItem('ie_session',email);}catch(e){}setLoggedIn();['r-fname','r-lname','r-email','r-pass','r-pass2','r-school'].forEach(function(id){const el=document.getElementById(id);if(el)el.value='';});document.getElementById('r-role').value='';closeModal('registerModal');go('dashboard');}
function setLoggedIn(){document.getElementById('auth-btns').style.display='none';document.getElementById('user-chip').classList.add('active');document.getElementById('nav-avatar').innerHTML=avatarHTML(currentUser);document.getElementById('nav-name').textContent=currentUser.name||'';document.getElementById('nl-dash-li').style.display='list-item';const md=document.getElementById('mob-dashboard');if(md)md.style.display='block';const mp=document.getElementById('mob-profile');if(mp)mp.style.display='block';const ma=document.getElementById('mob-auth-btns');if(ma)ma.style.display='none';}
function logout(){closeUserDropdown();currentUser=null;seminarState={};eventState={};assessHistory=[];try{localStorage.removeItem('ie_session');localStorage.removeItem('ie_teacher_id');}catch(e){}document.getElementById('auth-btns').style.display='flex';document.getElementById('user-chip').classList.remove('active');document.getElementById('nl-dash-li').style.display='none';const md=document.getElementById('mob-dashboard');if(md)md.style.display='none';const mp=document.getElementById('mob-profile');if(mp)mp.style.display='none';const ma=document.getElementById('mob-auth-btns');if(ma)ma.style.display='flex';go('home');toast('Logged out successfully.','success');}
function toggleUserDropdown(e){if(e)e.stopPropagation();const panel=document.getElementById('user-dropdown-panel');if(!panel)return;if(panel.classList.contains('open')){closeUserDropdown();}else{updateUserDropdownContent();panel.classList.add('open');}}
function closeUserDropdown(){const panel=document.getElementById('user-dropdown-panel');if(panel)panel.classList.remove('open');}
document.addEventListener('click',function(e){const chip=document.getElementById('user-chip');const panel=document.getElementById('user-dropdown-panel');if(!chip||!panel)return;if(panel.classList.contains('open')&&!chip.contains(e.target))closeUserDropdown();});
function updateUserDropdownContent(){if(!currentUser)return;const ua=document.getElementById('udp-avatar');if(ua)ua.innerHTML=avatarHTML(currentUser);const un=document.getElementById('udp-name');if(un)un.textContent=currentUser.name||'';const ur=document.getElementById('udp-role');if(ur)ur.textContent=currentUser.role||'Teacher';const ue=document.getElementById('udp-email');if(ue)ue.textContent=currentUser.email||'';}
function triggerQuickPhotoChange(){const inp=document.getElementById('udp-photo-input');if(inp)inp.click();}
function highlightRow(el){if(!el)return;el.scrollIntoView({behavior:'smooth',block:'center'});el.style.transition='background .3s';const prev=el.style.background;el.style.background='var(--blue-light)';setTimeout(()=>{el.style.background=prev;},1200);}
function menuGoLearningProgress(){closeUserDropdown();go('dashboard');setTimeout(()=>{const el=document.getElementById('my-seminars-list');highlightRow(el?el.closest('.dash-section'):null);},80);}
function menuGoCertificates(){closeUserDropdown();go('dashboard');setTimeout(()=>{const el=document.getElementById('cert-section')||document.getElementById('my-certs-list');highlightRow(el);},80);}
function menuGoNotifications(){closeUserDropdown();go('profile');setTimeout(()=>{const nt=document.getElementById('notif-toggle');highlightRow(nt?nt.closest('.settings-row'):null);},80);}
function handleQuickPhotoUpload(evt){const file=evt.target.files&&evt.target.files[0];if(!file)return;if(!file.type.startsWith('image/')){toast('Please choose an image file.','error');return;}if(file.size>3*1024*1024){toast('Image is too large. Please choose one under 3MB.','error');return;}const reader=new FileReader();reader.onload=function(e){currentUser.profilePic=e.target.result;persistCurrentUser();const ua=document.getElementById('udp-avatar');if(ua)ua.innerHTML=avatarHTML(currentUser);document.getElementById('nav-avatar').innerHTML=avatarHTML(currentUser);const pa=document.getElementById('profile-avatar');if(pa)pa.innerHTML=avatarHTML(currentUser);const da=document.getElementById('dash-avatar');if(da)da.innerHTML=avatarHTML(currentUser);toast('Profile picture updated!','success');};reader.readAsDataURL(file);evt.target.value='';}
function avatarHTML(user){if(user&&user.profilePic){return `<img src="${user.profilePic}" style="width:100%;height:100%;object-fit:cover;border-radius:50%">`;}return (user&&user.initials)||'??';}
function persistCurrentUser(){if(!currentUser)return;try{let users=JSON.parse(localStorage.getItem('ie_users')||'{}');users[currentUser.email]={name:currentUser.name,initials:currentUser.initials,school:currentUser.school,role:currentUser.role,password:currentUser.password,contactNumber:currentUser.contactNumber||'',profilePic:currentUser.profilePic||null,emailNotifications:currentUser.emailNotifications!==false};localStorage.setItem('ie_users',JSON.stringify(users));}catch(e){}}
function renderProfilePage(){if(!currentUser){go('home');return;}const av=document.getElementById('profile-avatar');if(av)av.innerHTML=avatarHTML(currentUser);const pn=document.getElementById('profile-name');if(pn)pn.textContent=currentUser.name||'';const pr=document.getElementById('profile-role');if(pr)pr.textContent=currentUser.role||'Teacher';const pe=document.getElementById('profile-email');if(pe)pe.textContent=currentUser.email||'—';const pc=document.getElementById('profile-contact');if(pc)pc.textContent=currentUser.contactNumber||'Not set';const ps=document.getElementById('profile-school');if(ps)ps.textContent=currentUser.school||'—';const pp=document.getElementById('profile-position');if(pp)pp.textContent=currentUser.role||'Not set';const se=document.getElementById('settings-email-view');if(se)se.textContent=currentUser.email||'—';const nt=document.getElementById('notif-toggle');if(nt)nt.checked=currentUser.emailNotifications!==false;}
let pendingProfilePic=null;
function openProfileEditModal(){if(!currentUser)return;pendingProfilePic=null;document.getElementById('pe-avatar-preview').innerHTML=avatarHTML(currentUser);document.getElementById('pe-name').value=currentUser.name||'';document.getElementById('pe-email').value=currentUser.email||'';document.getElementById('pe-contact').value=currentUser.contactNumber||'';document.getElementById('pe-school-view').textContent=currentUser.school||'—';document.getElementById('pe-role-view').textContent=currentUser.role||'Not set';const err=document.getElementById('pe-error');if(err)err.style.display='none';openModal('profileEditModal');}
function handlePhotoUpload(evt){const file=evt.target.files&&evt.target.files[0];if(!file)return;if(!file.type.startsWith('image/')){toast('Please choose an image file.','error');return;}if(file.size>3*1024*1024){toast('Image is too large. Please choose one under 3MB.','error');return;}const reader=new FileReader();reader.onload=function(e){pendingProfilePic=e.target.result;const prev=document.getElementById('pe-avatar-preview');if(prev)prev.innerHTML=`<img src="${pendingProfilePic}" style="width:100%;height:100%;object-fit:cover;border-radius:50%">`;};reader.readAsDataURL(file);}
async function saveProfileEdits(){const err=document.getElementById('pe-error');function showErr(m){if(err){err.textContent=m;err.style.display='block';}}if(err)err.style.display='none';const name=document.getElementById('pe-name').value.trim();const email=document.getElementById('pe-email').value.trim().toLowerCase();const contact=document.getElementById('pe-contact').value.trim();if(!name)return showErr('Please enter your full name.');if(!email)return showErr('Please enter your email address.');if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))return showErr('Please enter a valid email address.');if(contact&&!/^[0-9+\-\s()]{7,15}$/.test(contact))return showErr('Please enter a valid contact number.');
let users={};try{users=JSON.parse(localStorage.getItem('ie_users')||'{}');}catch(e){}
const emailChanged=email!==currentUser.email;
const oldEmail=currentUser.email;
if(emailChanged&&users[email])return showErr('That email address is already used by another account.');
const parts=name.split(/\s+/).filter(Boolean);const initials=((parts[0]||'').charAt(0)+(parts[parts.length-1]||'').charAt(0)).toUpperCase();
currentUser.name=name;currentUser.initials=initials;currentUser.contactNumber=contact;if(pendingProfilePic)currentUser.profilePic=pendingProfilePic;
if(emailChanged){const oldEmail=currentUser.email;try{users[email]=users[oldEmail]||{};delete users[oldEmail];localStorage.setItem('ie_users',JSON.stringify(users));const semState=localStorage.getItem('ie_state_'+oldEmail);if(semState){localStorage.setItem('ie_state_'+email,semState);localStorage.removeItem('ie_state_'+oldEmail);}const evState=localStorage.getItem('ie_events_'+oldEmail);if(evState){localStorage.setItem('ie_events_'+email,evState);localStorage.removeItem('ie_events_'+oldEmail);}localStorage.setItem('ie_session',email);}catch(e){}currentUser.email=email;}
persistCurrentUser();
// Propagate the profile change to the Supabase teachers row so the admin
// dashboard reflects the updated name/school. Uses the SECURITY DEFINER RPC
// (update_teacher_profile) which bypasses RLS and matches by email. Best-effort:
// a failure here never blocks the local save.
try{
  if(supabaseClient){
    await callRpc('update_teacher_profile', { p_email: oldEmail, p_name: name, p_school: currentUser.school || null, p_new_email: emailChanged ? email : null });
  }
}catch(e){ console.warn('[IncluEd] profile sync to admin failed:', (e&&e.message)?e.message:e); }
document.getElementById('nav-name').textContent=currentUser.name;document.getElementById('nav-avatar').innerHTML=avatarHTML(currentUser);
pendingProfilePic=null;closeModal('profileEditModal');renderProfilePage();toast('Profile updated successfully!','success');}
function openPasswordModal(){['pw-current','pw-new','pw-confirm'].forEach(id=>{const el=document.getElementById(id);if(el)el.value='';});const err=document.getElementById('pw-error');if(err)err.style.display='none';openModal('passwordModal');}
function submitChangePassword(){const err=document.getElementById('pw-error');function showErr(m){if(err){err.textContent=m;err.style.display='block';}}if(err)err.style.display='none';const cur=document.getElementById('pw-current').value;const nw=document.getElementById('pw-new').value;const cf=document.getElementById('pw-confirm').value;if(!cur||!nw||!cf)return showErr('Please fill in all password fields.');if(simpleHash(cur)!==currentUser.password)return showErr('Current password is incorrect.');if(nw.length<6)return showErr('New password must be at least 6 characters.');if(nw!==cf)return showErr('New passwords do not match.');currentUser.password=simpleHash(nw);persistCurrentUser();closeModal('passwordModal');toast('Password updated successfully!','success');}
function toggleEmailNotifications(checked){if(!currentUser)return;currentUser.emailNotifications=checked;persistCurrentUser();toast(checked?'Email notifications enabled.':'Email notifications disabled.','success');}
function renderTrackGrid(){const g=document.getElementById('track-grid');if(!g)return;g.innerHTML=Object.values(AWARENESS_DATA).map(d=>`<div style="background:${d.bg};border-radius:14px;padding:22px 18px;text-align:center;cursor:pointer;transition:.25s;border:2px solid ${d.color}33" onclick="go('awareness')" onmouseover="this.style.transform='translateY(-4px)'" onmouseout="this.style.transform='none'"><i class="fa-solid ${d.icon}" style="font-size:1.8rem;color:${d.color};margin-bottom:10px;display:block"></i><h3 style="font-family:var(--font-h);font-size:.9rem;color:var(--blue-dark);margin-bottom:6px">${d.title.replace('Understanding ','')}</h3></div>`).join('');}
function renderAwareness(){const grid=document.querySelector('#page-awareness .awareness-grid');if(!grid)return;grid.innerHTML=Object.entries(AWARENESS_DATA).map(([id,d])=>`<div class="aw-card" onclick="openAwareness('${id}')" role="button" tabindex="0"><div class="aw-card-top"><div class="aw-icon" style="background:${d.bg};color:${d.color}"><i class="fa-solid ${d.icon}"></i></div><div><h3>${d.title}</h3><p>Click to read the full awareness guide.</p></div></div><div class="aw-card-bottom"><span><i class="fa-solid fa-clock"></i> ~5 min read</span><button class="read-btn" onclick="event.stopPropagation();openAwareness('${id}')">Read Guide →</button></div></div>`).join('');}
function openAwareness(id){const d=AWARENESS_DATA[id];document.getElementById('aw-modal-title').innerHTML=`<i class="fa-solid ${d.icon}"></i> ${d.title}`;document.getElementById('aw-modal-body').innerHTML=`<div style="background:${d.bg};border-radius:10px;padding:16px 20px;margin-bottom:20px;display:flex;align-items:center;gap:14px"><div style="width:50px;height:50px;border-radius:10px;background:#fff;display:flex;align-items:center;justify-content:center;font-size:1.4rem;color:${d.color}"><i class="fa-solid ${d.icon}"></i></div><div><h3 style="font-family:var(--font-h);color:${d.color};font-size:1.1rem">${d.title}</h3><p style="font-size:.78rem;color:var(--muted)">${d.subtitle||'Awareness Guide — Read before starting the seminar'}</p></div></div>${d.content}<div style="margin-top:24px;padding:18px;background:var(--blue-light);border-radius:10px;text-align:center"><p style="font-size:.88rem;color:var(--blue);font-weight:600;margin-bottom:10px">Ready to go deeper?</p><button onclick="closeModal('awModal');go('seminars')" style="background:var(--blue);color:#fff;padding:10px 22px;border-radius:8px;font-weight:700;font-size:.85rem;border:none;cursor:pointer"><i class="fa-solid fa-arrow-right"></i> View Related Seminar</button></div>`;openModal('awModal');}
function renderSeminars(){const grid=document.getElementById('sem-grid');if(!grid)return;grid.innerHTML=Object.values(SEMINARS).map(s=>semCard(s)).join('');}
function semCard(s){const st=currentUser?(seminarState[s.id]||{}):{};const enrolled=st.enrolled;const mDone=enrolled?(st.moduleDone||[]).filter(Boolean).length:0;const total=s.modules.length;const pct=enrolled?Math.round((mDone/total)*100):0;const quizPassed=st.quizScore!=null&&st.quizScore>=80;let footer='';
if(!currentUser){footer=`<button class="btn-full btn-locked" onclick="openModal('loginModal')"><i class="fa-solid fa-lock"></i> Login to Enroll</button>`;}
else if(!enrolled){footer=`<button class="btn-full btn-enroll" onclick="preAssess('${s.id}')"><i class="fa-solid fa-user-plus"></i> Enroll Now</button>`;}
else{footer=`<div class="progress-bar-wrap"><div class="progress-bar-fill" style="width:${pct}%"></div></div><div class="progress-text">${mDone}/${total} modules done${quizPassed?' · <span style="color:var(--green);font-weight:600">Quiz Passed ✓</span>':''}</div><button class="btn-full btn-continue" onclick="openSeminar('${s.id}')"><i class="fa-solid fa-play-circle"></i> Continue Learning</button>`;}
return`<div class="sem-card"><div class="sem-card-header"><div class="sem-tag" style="background:${s.bg};color:${s.color}">${s.tag}</div><h3>${s.title}</h3>${s.desc?`<p>${s.desc}</p>`:''}</div><div class="sem-card-footer">${footer}</div></div>`;}
function preAssess(semId){const s=SEMINARS[semId];document.getElementById('pre-modal-body').innerHTML=`<div class="preassess-wrap"><div style="font-size:2.5rem;margin-bottom:10px"><i class="fa-solid ${s.icon}" style="color:${s.color}"></i></div><h3>Before You Enroll: Quick Self-Assessment</h3><p>Tell us about your current experience with <strong>${s.title}</strong>.</p><div class="skill-check"><label><input type="checkbox"> I have previously taught a student with this type of disability.</label><label><input type="checkbox"> I have received formal training on this topic before.</label><label><input type="checkbox"> I feel confident supporting such students currently.</label><label><input type="checkbox"> My school has students with this type of disability.</label></div><button onclick="enrollSeminar('${semId}')" style="width:100%;padding:13px;background:var(--blue);color:#fff;border:none;border-radius:9px;font-weight:700;font-size:.95rem;cursor:pointer"><i class="fa-solid fa-arrow-right"></i> Proceed to Enrollment</button></div>`;openModal('preModal');}
function enrollSeminar(semId){if(!seminarState[semId])seminarState[semId]={enrolled:false,moduleDone:new Array(SEMINARS[semId].modules.length).fill(false),actDone:new Array((SEMINARS[semId]&&SEMINARS[semId].activities)||[]).fill(false),quizScore:null,certified:false};seminarState[semId].enrolled=true;syncEnrollment(semId);saveState();closeModal('preModal');renderSeminars();openSeminar(semId);toast('Enrolled in '+SEMINARS[semId].title+'!','success');}
function openSeminar(semId){if(!currentUser){openModal('loginModal');return;}const s=SEMINARS[semId];const st=seminarState[semId]||{};const enrolled=st.enrolled;const quizPassed=st.quizScore!=null&&st.quizScore>=80;document.getElementById('sem-modal-title').innerHTML=`<i class="fa-solid ${s.icon}"></i> ${s.title}`;let html=`<div style="background:${s.bg};border-radius:12px;padding:18px 20px;margin-bottom:24px;display:flex;align-items:center;gap:16px"><div style="width:54px;height:54px;border-radius:12px;background:#fff;display:flex;align-items:center;justify-content:center;font-size:1.5rem;color:${s.color}"><i class="fa-solid ${s.icon}"></i></div><div><h3 style="font-family:var(--font-h);font-size:1rem;color:var(--blue-dark)">${s.title}</h3><p style="font-size:.8rem;color:var(--muted)">${s.desc||''}</p></div></div><div class="tabs"><button class="tab active" onclick="switchSemTab('${semId}','modules',this)"><i class="fa-solid fa-book-open"></i> Modules</button><button class="tab" onclick="switchSemTab('${semId}','activities',this)"><i class="fa-solid fa-pen-to-square"></i> Training</button><button class="tab" onclick="switchSemTab('${semId}','videos',this)"><i class="fa-solid fa-play-circle"></i> Videos</button><button class="tab" onclick="switchSemTab('${semId}','quiz',this)"><i class="fa-solid fa-clipboard-question"></i> Quiz</button><button class="tab" onclick="switchSemTab('${semId}','cert',this)"><i class="fa-solid fa-certificate"></i> Certificate</button></div>`;
html+=`<div id="st-${semId}-modules" class="sem-tab">`;s.modules.forEach((m,i)=>{const done=enrolled&&(st.moduleDone||[])[i];const cls=!enrolled?'locked-mod':done?'done':'';html+=`<div class="mod-card ${cls}"><div class="mod-header"><div class="mod-title"><i class="fa-solid fa-${done?'check-circle':'book'}"></i> ${m.title}</div><span class="mod-badge ${!enrolled?'badge-locked':done?'badge-done':'badge-avail'}">${!enrolled?'🔒 Locked':done?'✅ Done':'▶ Start'}</span></div><ul class="mod-topics">${m.topics.map(t=>`<li>${t}</li>`).join('')}</ul><div class="mod-resources">${m.resources.map(r=>enrolled?`<a href="${r.link}" target="_blank" class="res-btn"><i class="fa-solid fa-file-pdf"></i>${r.label}</a>`:`<span class="res-btn" style="cursor:not-allowed;opacity:.5"><i class="fa-solid fa-lock"></i>${r.label}</span>`).join('')}</div>${enrolled&&!done?`<button class="complete-btn" onclick="markModuleDone('${semId}',${i})"><i class="fa-solid fa-check"></i> Mark as Complete</button>`:''}</div>`;});if(!enrolled)html+=enrollAlert(semId);html+=`</div>`;
html+=`<div id="st-${semId}-activities" class="sem-tab" style="display:none">`;s.activities.forEach((a,i)=>{const done=enrolled&&(st.actDone||[])[i];const cls=!enrolled?'locked-mod':done?'done':'';html+=`<div class="mod-card ${cls}"><div class="mod-header"><div class="mod-title"><i class="fa-solid fa-pen-to-square"></i> ${a.title}</div><span class="mod-badge ${!enrolled?'badge-locked':done?'badge-done':'badge-avail'}">${!enrolled?'🔒 Locked':done?'✅ Done':'▶ Start'}</span></div><ul class="mod-topics">${a.topics.map(t=>`<li>${t}</li>`).join('')}</ul><div class="mod-resources">${a.resources.map(r=>enrolled?`<a href="${r.link}" target="_blank" class="res-btn"><i class="fa-solid fa-file-pdf"></i>${r.label}</a>`:`<span class="res-btn" style="cursor:not-allowed;opacity:.5"><i class="fa-solid fa-lock"></i>${r.label}</span>`).join('')}</div>${enrolled&&!done?`<button class="complete-btn" onclick="markActDone('${semId}',${i})"><i class="fa-solid fa-check"></i> Mark Activity Complete</button>`:''}</div>`;});if(!enrolled)html+=enrollAlert(semId);html+=`</div>`;
html+=`<div id="st-${semId}-videos" class="sem-tab" style="display:none">`;s.videos.forEach((v,i)=>{var resolvedSrc=resolveResourceUrl(v.src)||'';var videoType=resolvedSrc?(/\.webm$/i.test(resolvedSrc)?'video/webm':/\.ogg$/i.test(resolvedSrc)?'video/ogg':'video/mp4'):'video/mp4';var vFileName=resolvedSrc?resolvedSrc.split('/').pop():'';if(!enrolled){html+=`<div class="vid-card"><div class="vid-banner"><i class="fa-solid fa-circle-play"></i> Video ${i+1} of ${s.videos.length}</div><div class="vid-lock"><i class="fa-solid fa-lock"></i><p style="font-size:.85rem">Enroll to unlock this video</p></div><div class="vid-info"><h4>${v.title}</h4><p>${v.desc}</p></div></div>`;}else if(!resolvedSrc){html+=`<div class="vid-card"><div class="vid-banner"><i class="fa-solid fa-circle-play"></i> Video ${i+1} of ${s.videos.length}</div><div class="vid-lock"><i class="fa-solid fa-triangle-exclamation"></i><p style="font-size:.85rem;color:#ff9f9f">Video file not available</p></div><div class="vid-info"><h4>${v.title}</h4><p>${v.desc}</p></div></div>`;}else{html+=`<div class="vid-card"><div class="vid-banner"><i class="fa-solid fa-circle-play"></i> Video ${i+1} of ${s.videos.length}</div><div class="vid-player"><div class="video-loading" id="tload-${semId}-${i}" style="font-size:.74rem;color:var(--muted);margin-top:4px;display:none"><i class="fa-solid fa-circle-notch fa-spin"></i> Loading video...</div><video id="tvid-${semId}-${i}" controls preload="metadata" style="width:100%;display:block;max-height:300px;background:#0d1117" onloadstart="handleTeacherVideoLoadStart(this)" onloadedmetadata="handleTeacherVideoLoaded(this)" oncanplay="handleTeacherVideoCanPlay(this)" onwaiting="handleTeacherVideoWaiting(this)" onstalled="handleTeacherVideoStalled(this)" onerror="handleTeacherVideoError(this, '${vFileName}')"><source src="${resolvedSrc}" type="${videoType}">Your browser does not support video playback.</video></div><div class="vid-info"><h4>${v.title}</h4><p>${v.desc}</p></div></div>`;}});if(!enrolled)html+=enrollAlert(semId);html+=`</div>`;
html+=`<div id="st-${semId}-quiz" class="sem-tab" style="display:none">`;if(!enrolled){html+=enrollAlert(semId);}else{const mAllDone=(st.moduleDone||[]).every(Boolean);if(!mAllDone){html+=`<div style="text-align:center;padding:30px"><i class="fa-solid fa-lock" style="font-size:2.5rem;color:var(--muted);margin-bottom:12px"></i><h3 style="font-family:var(--font-h);color:var(--blue-dark);margin-bottom:8px">Complete All Modules First</h3><p style="color:var(--muted);font-size:.88rem">Please complete all ${s.modules.length} modules before taking the quiz.</p></div>`;}else if(quizPassed){html+=`<div style="text-align:center;padding:30px"><div style="font-size:3rem;margin-bottom:10px">🎉</div><h3 style="font-family:var(--font-h);color:var(--green);margin-bottom:8px">Quiz Passed!</h3><p style="color:var(--muted);font-size:.9rem">Your score: <strong>${st.quizScore}%</strong></p><button onclick="switchSemTab('${semId}','cert',null)" style="margin-top:16px;background:var(--yellow);color:var(--blue-dark);padding:10px 22px;border-radius:9px;font-weight:700;border:none;cursor:pointer"><i class="fa-solid fa-certificate"></i> View Certificate</button></div>`;}else{if(st.quizScore!=null)html+=`<div style="background:#fff3cd;border:1px solid #ffc107;border-radius:10px;padding:14px 18px;margin-bottom:16px;font-size:.88rem;color:#856404"><i class="fa-solid fa-info-circle"></i> Your last score: <strong>${st.quizScore}%</strong>. You need 80% to pass.</div>`;html+=`<div style="text-align:center;padding:10px 0 20px"><h3 style="font-family:var(--font-h);color:var(--blue-dark);margin-bottom:6px">${s.title} Quiz</h3><p style="color:var(--muted);font-size:.85rem">10 questions · 80% to pass · Unlimited attempts</p><button onclick="startQuiz('${semId}')" style="margin-top:16px;background:var(--blue);color:#fff;padding:12px 28px;border-radius:9px;font-weight:700;border:none;cursor:pointer;font-size:.95rem"><i class="fa-solid fa-play"></i> Start Quiz</button></div>`;}}html+=`</div>`;
html+=`<div id="st-${semId}-cert" class="sem-tab" style="display:none">`;if(!enrolled){html+=enrollAlert(semId);}else if(!quizPassed){html+=`<div style="text-align:center;padding:30px"><i class="fa-solid fa-lock" style="font-size:2.5rem;color:var(--muted);margin-bottom:12px"></i><h3 style="font-family:var(--font-h);color:var(--blue-dark);margin-bottom:8px">Certificate Locked</h3><p style="color:var(--muted);font-size:.88rem">Complete all modules and pass the quiz (80%+) to unlock your certificate.</p></div>`;}else{html+=`<div class="cert-preview"><div style="font-size:2rem;color:var(--blue);margin-bottom:10px"><i class="fa-solid fa-graduation-cap"></i></div><p style="font-size:.75rem;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:var(--muted);margin-bottom:4px">This certifies that</p><h2 style="font-family:var(--font-h);font-size:1.5rem;color:var(--blue-dark)">${currentUser.name}</h2><p style="color:var(--muted);font-size:.82rem;margin:6px 0">of ${currentUser.school||'DepEd Philippines'}</p><p style="font-size:.82rem;color:var(--muted)">has successfully completed</p><h1 style="font-family:var(--font-h);font-size:1.2rem;color:var(--blue);margin:10px 0">${s.title} Training Seminar</h1><p style="font-size:.8rem;color:var(--muted)">Quiz Score: <strong>${st.quizScore}%</strong></p><div style="font-size:3.5rem;margin:20px 0">🏅</div><p style="font-size:.72rem;color:var(--muted)">Awarded by IncluEd | ${new Date().toLocaleDateString('en-PH',{year:'numeric',month:'long',day:'numeric'})}</p></div><div style="text-align:center;margin-top:16px"><button onclick="printCert('${semId}')" style="background:var(--yellow);color:var(--blue-dark);padding:12px 30px;border-radius:10px;font-weight:700;font-size:.95rem;border:none;cursor:pointer;display:inline-flex;align-items:center;gap:8px"><i class="fa-solid fa-download"></i> Download Certificate</button></div>`;}html+=`</div>`;
document.getElementById('sem-modal-body').innerHTML=html;openModal('semModal');}
function enrollAlert(semId){return`<div style="background:#fff3cd;border:2px solid #ffc107;padding:20px;border-radius:10px;margin-top:10px;text-align:center"><i class="fa-solid fa-info-circle" style="font-size:2rem;color:#856404;margin-bottom:8px"></i><h4 style="color:#856404;margin-bottom:8px">Content Locked</h4><p style="color:#856404;font-size:.85rem;margin-bottom:12px">Enroll in this seminar to access all content.</p><button onclick="preAssess('${semId}');closeModal('semModal')" style="background:var(--blue);color:#fff;padding:9px 20px;border-radius:8px;font-weight:700;font-size:.85rem;border:none;cursor:pointer"><i class="fa-solid fa-user-plus"></i> Enroll Now</button></div>`;}
function switchSemTab(semId,tab,btn){document.querySelectorAll(`[id^="st-${semId}-"]`).forEach(el=>{el.style.display='none';});const panel=document.getElementById('st-'+semId+'-'+tab);if(panel)panel.style.display='block';const modal=document.getElementById('semModal');const allTabs=modal.querySelectorAll('.tab');allTabs.forEach(t=>t.classList.remove('active'));const tabOrder=['modules','activities','videos','quiz','cert'];const tabIdx=tabOrder.indexOf(tab);const targetTab=btn||(tabIdx>=0?allTabs[tabIdx]:null);if(targetTab)targetTab.classList.add('active');}
async function markModuleDone(semId,idx){
  if(!seminarState[semId])seminarState[semId]={enrolled:true,moduleDone:new Array(SEMINARS[semId].modules.length).fill(false),actDone:new Array((SEMINARS[semId]&&SEMINARS[semId].activities)||[]).fill(false),quizScore:null,certified:false};
  if(!seminarState[semId].moduleDone)seminarState[semId].moduleDone=new Array(SEMINARS[semId].modules.length).fill(false);
  seminarState[semId].moduleDone[idx]=true;
  saveState();
  // Save to Supabase FIRST and report what actually happened. Previously this
  // showed "Module marked as complete!" from localStorage and fired the sync in
  // the background, so the page reported 3/3 while nothing reached the database
  // and the admin stayed at 0/3. syncModuleProgress now returns true/false.
  const saved = await syncModuleProgress(semId, idx, true);
  if(saved){
    clearSyncBanner();
    toast('Module ' + (idx+1) + ' completed and saved to the admin.','success');
  }else{
    markUnsynced(semId, idx);
    toast('Module ' + (idx+1) + ' completed on this device ONLY — the admin was NOT updated.','error');
  }
  renderSeminars();
  openSeminar(semId);
  if(saved) reloadFromSupabase();
}
async function markActDone(semId, idx) {
  if (!currentUser || !supabaseClient) {
    toast('Please log in before completing an activity.', 'error');
    return;
  }

  if (!seminarState[semId]) {
    seminarState[semId] = {
      enrolled: true,
      moduleDone: [false, false, false],
      actDone: [false, false, false],
      quizScore: null,
      certified: false
    };
  }

  if (!seminarState[semId].actDone) {
    seminarState[semId].actDone = [false, false, false];
  }

  const activity = SEMINARS[semId]?.activities?.[idx];
  const activityTitle = activity?.title || `Activity ${idx + 1}`;

  seminarState[semId].actDone[idx] = true;
  saveState();

  // Update only this activity's card in place so the Training tab, scroll
  // position, and the rest of the modal stay exactly as they are.
  try {
    const panel = document.getElementById('st-' + semId + '-activities');
    const cards = panel ? panel.querySelectorAll('.mod-card') : [];
    const card = cards[idx];
    if (card) {
      card.classList.remove('locked-mod');
      card.classList.add('done');
      const badge = card.querySelector('.mod-badge');
      if (badge) { badge.className = 'mod-badge badge-done'; badge.textContent = '✅ Done'; }
      const btn = card.querySelector('.complete-btn');
      if (btn) btn.remove();
    }
  } catch (e) { console.warn('[IncluEd] activity card update failed:', e); }

  try {
    const { error } = await supabaseClient
      .rpc('upsert_teacher_activity_progress', {
        p_email: currentUser.email,
        p_category: semId,
        p_activity_id: `activity_${idx + 1}`,
        p_activity_title: activityTitle,
        p_status: 'Completed',
        p_completed_at: new Date().toISOString()
      });

    if (error) throw error;

    console.log('[Activity Progress] Saved via RPC');

    toast('Activity completed and saved to database!', 'success');

  } catch (error) {
    console.error('[Activity Progress] Save failed:', error);

    toast(
      'Activity completed locally, but database saving failed. Check console.',
      'error'
    );
  }
  }
let quizState={semId:null,q:0,score:0,answered:false};
function startQuiz(semId){quizState={semId,q:0,score:0,answered:false};document.getElementById('quiz-title').innerHTML=`<i class="fa-solid fa-pen-to-square"></i> ${SEMINARS[semId].title} Quiz`;renderQuizQ();openModal('quizModal');}
function renderQuizQ(){const{semId,q}=quizState;const quiz=SEMINARS[semId].quiz;if(q>=quiz.length){showQuizResult();return;}const item=quiz[q];document.getElementById('quiz-body').innerHTML=`<div class="quiz-wrap"><div class="quiz-progress">Question ${q+1} of ${quiz.length}</div><div class="quiz-prog-bar"><div class="quiz-prog-fill" style="width:${(q/quiz.length)*100}%"></div></div><div class="quiz-q">${item.q}</div><div class="quiz-opts">${item.opts.map((o,i)=>`<button class="quiz-opt" onclick="answerQ(${i})">${o}</button>`).join('')}</div></div>`;}
function answerQ(optIdx){if(quizState.answered)return;quizState.answered=true;const{semId,q}=quizState;const ans=SEMINARS[semId].quiz[q].ans;const btns=document.querySelectorAll('.quiz-opt');btns[optIdx].classList.add(optIdx===ans?'correct':'wrong');if(optIdx!==ans)btns[ans].classList.add('correct');if(optIdx===ans)quizState.score++;const body=document.getElementById('quiz-body').querySelector('.quiz-wrap');const nextBtn=document.createElement('button');nextBtn.className='btn-next';nextBtn.innerHTML=q+1<SEMINARS[semId].quiz.length?'Next Question →':'See Results →';nextBtn.onclick=()=>{quizState.q++;quizState.answered=false;renderQuizQ();};body.appendChild(nextBtn);}
function showQuizResult(){const{semId,score}=quizState;const total=SEMINARS[semId].quiz.length;const pct=Math.round((score/total)*100);const passed=pct>=80;seminarState[semId].quizScore=pct;if(passed){seminarState[semId].certified=true;if(!seminarState[semId].certifiedAt)seminarState[semId].certifiedAt=new Date().toISOString();}saveState();if(passed)syncCertificate(semId);renderSeminars();document.getElementById('quiz-body').innerHTML=`<div class="quiz-result"><div class="score-circle ${passed?'score-pass':'score-fail'}"><div class="score-num">${pct}%</div><div class="score-label">${passed?'PASSED':'TRY AGAIN'}</div></div><h3 style="font-family:var(--font-h);font-size:1.2rem;color:var(--blue-dark);margin-bottom:8px">${passed?'🎉 Congratulations!':'Almost there!'}</h3><p style="color:var(--muted);font-size:.88rem">You got ${score}/${total} correct (${pct}%). ${passed?'You passed! Your certificate is now unlocked.':'You need 80% to pass. Review the modules and try again.'}</p><div style="margin-top:20px;display:flex;gap:10px;justify-content:center;flex-wrap:wrap">${passed?`<button onclick="closeModal('quizModal');openSeminar('${semId}')" style="background:var(--yellow);color:var(--blue-dark);padding:10px 20px;border-radius:9px;font-weight:700;border:none;cursor:pointer"><i class="fa-solid fa-certificate"></i> Get Certificate</button>`:''}<button onclick="startQuiz('${semId}')" style="background:var(--blue);color:#fff;padding:10px 20px;border-radius:9px;font-weight:700;border:none;cursor:pointer"><i class="fa-solid fa-redo"></i> ${passed?'Retake':'Try Again'}</button></div></div>`;}
function printCert(semId){const s=SEMINARS[semId];const st=seminarState[semId];syncCertificate(semId);const w=window.open('','_blank');w.document.write(`<!DOCTYPE html><html lang="en"><head><title>Certificate – ${s.title}</title><link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=DM+Sans:wght@400;600&display=swap" rel="stylesheet"><style>body{margin:0;padding:40px;font-family:'DM Sans',sans-serif;background:#fffbeb}.cert{border:6px solid #F4B41A;max-width:700px;margin:0 auto;padding:60px;text-align:center;background:linear-gradient(135deg,#fffbeb,#fff8dc);position:relative;border-radius:16px}.cert::before{content:'';position:absolute;inset:12px;border:1px solid rgba(244,180,26,.4);border-radius:10px;pointer-events:none}h1{font-family:'Playfair Display',serif;font-size:2.2rem;color:#052649;margin-bottom:8px}h2{font-family:'Playfair Display',serif;font-size:1.6rem;color:#0A3D73}p{color:#64748b;font-size:.9rem}.seal{font-size:5rem;margin:20px 0}.sigs{display:flex;justify-content:space-around;margin-top:30px;border-top:1px dashed #e2c060;padding-top:20px}.sig{text-align:center;font-size:.78rem;color:#64748b}@media print{body{padding:0}}</style></head><body><div class="cert"><p style="font-size:.7rem;font-weight:700;letter-spacing:3px;text-transform:uppercase;color:#94a3b8">CERTIFICATE OF COMPLETION</p><p style="font-size:.85rem;color:#94a3b8;margin:8px 0">This certifies that</p><h1>${currentUser.name}</h1><p>${currentUser.school||'DepEd Philippines'} | ${currentUser.role||''}</p><p style="margin:12px 0">has successfully completed</p><h2>${s.title}<br>Training Seminar</h2><p style="margin-top:8px">Quiz Score: <strong>${st.quizScore}%</strong></p><div class="seal">🏅</div><p style="font-size:.75rem;color:#94a3b8">Awarded by IncluEd Inclusive Education Platform<br>${new Date().toLocaleDateString('en-PH',{year:'numeric',month:'long',day:'numeric'})}</p><div class="sigs"><div class="sig"><div style="border-top:1px solid #94a3b8;padding-top:8px;margin-top:24px">Dr. Maria Santos<br><span style="font-size:.65rem">Training Director</span></div></div><div class="sig"><div style="border-top:1px solid #94a3b8;padding-top:8px;margin-top:24px">IncluEd Platform<br><span style="font-size:.65rem">Official Seal</span></div></div></div></div><scr`+`ipt>window.onload=()=>window.print()<\/script></body></html>`);w.document.close();}
function renderDashboard(){if(!currentUser){go('home');return;}loadState();document.getElementById('dash-avatar').innerHTML=avatarHTML(currentUser);document.getElementById('dash-name').textContent=currentUser.name||'';document.getElementById('dash-school').textContent=currentUser.school||'';document.getElementById('dash-role').textContent=currentUser.role||'';const enrolled=Object.values(seminarState).filter(s=>s.enrolled).length;const completed=Object.values(seminarState).filter(s=>s.enrolled&&(s.moduleDone||[]).every(Boolean)).length;const certs=Object.values(seminarState).filter(s=>s.certified).length;const qpassed=Object.values(seminarState).filter(s=>s.quizScore!=null&&s.quizScore>=80).length;document.getElementById('ds-enrolled').textContent=enrolled;document.getElementById('ds-completed').textContent=completed;document.getElementById('ds-certs').textContent=certs;document.getElementById('ds-quizpassed').textContent=qpassed;const msl=document.getElementById('my-seminars-list');const myEnrolled=Object.entries(seminarState).filter(([,s])=>s.enrolled);if(myEnrolled.length===0){msl.innerHTML=`<p style="color:var(--muted);font-size:.85rem">No seminars enrolled yet. <a onclick="go('seminars')" style="color:var(--blue);cursor:pointer;font-weight:600">Browse seminars →</a></p>`;}else{msl.innerHTML=myEnrolled.map(([id,st])=>{const s=SEMINARS[id];if(!s)return'';const mDone=(st.moduleDone||[]).filter(Boolean).length;const pct=Math.round((mDone/s.modules.length)*100);const qp=st.quizScore!=null&&st.quizScore>=80;const uns=unsyncedCount(id);return`<div class="my-sem-item"><div class="my-sem-icon" style="background:${s.bg};color:${s.color}"><i class="fa-solid ${s.icon}"></i></div><div class="my-sem-info"><h4>${s.title}</h4><div class="mini-bar"><div class="mini-fill" style="width:${pct}%"></div></div><div class="my-sem-pct">${mDone}/${s.modules.length} modules${qp?' · Quiz Passed ✓':''}${uns?' · <span style="color:#b91c1c;font-weight:700">'+uns+' not saved to admin</span>':''}</div></div><button onclick="openSeminar('${id}')" style="background:var(--blue);color:#fff;padding:6px 14px;border-radius:7px;font-size:.75rem;font-weight:700;border:none;cursor:pointer">Open</button></div>`;}).join('');}const certSec=document.getElementById('cert-section');const certList=document.getElementById('my-certs-list');const myCerts=Object.entries(seminarState).filter(([,s])=>s.certified);if(myCerts.length>0){certSec.style.display='block';certList.innerHTML=myCerts.map(([id,st])=>{const s=SEMINARS[id];if(!s)return'';return`<div class="cert-item" onclick="printCert('${id}')" role="button" tabindex="0"><i class="fa-solid fa-certificate"></i><div><h4>Certificate – ${s.title}</h4><p>Score: ${st.quizScore}% · Completed</p></div><div class="cert-dl"><i class="fa-solid fa-download"></i> Download</div></div>`;}).join('');}else{certSec.style.display='none';}const upList=document.getElementById('upcoming-list');upList.innerHTML=Object.values(SEMINARS).slice(0,4).map(s=>`<div style="display:flex;align-items:center;gap:10px;padding:10px 0;border-bottom:1px solid var(--border)"><div style="width:8px;height:8px;border-radius:50%;background:${s.color};flex-shrink:0"></div><div><div style="font-size:.83rem;font-weight:600;color:var(--text)">${s.title}</div><div style="font-size:.75rem;color:var(--muted)">${s.tag}</div></div></div>`).join('');const recEl=document.getElementById('recommendations');const notEnrolled=Object.keys(SEMINARS).filter(id=>!seminarState[id]?.enrolled);if(notEnrolled.length===0){recEl.innerHTML=`<p style="color:var(--green);font-weight:600;font-size:.88rem">🎉 You've enrolled in all seminars! Keep completing modules and taking quizzes.</p>`;}else{recEl.innerHTML=notEnrolled.slice(0,3).map(id=>{const s=SEMINARS[id];return`<div style="display:flex;align-items:center;gap:12px;padding:10px 0;border-bottom:1px solid var(--border)"><div style="width:36px;height:36px;border-radius:8px;background:${s.bg};color:${s.color};display:flex;align-items:center;justify-content:center;font-size:.9rem;flex-shrink:0"><i class="fa-solid ${s.icon}"></i></div><div style="flex:1"><div style="font-size:.85rem;font-weight:600;color:var(--text)">${s.title}</div></div><button onclick="go('seminars')" style="background:var(--blue-light);color:var(--blue);padding:5px 12px;border-radius:6px;font-size:.75rem;font-weight:700;border:none;cursor:pointer">View</button></div>`;}).join('');}renderDashboardEvents();renderDashboardAssessment();}
function renderDashboardAssessment(){const el=document.getElementById('dash-assessment-summary');if(!el)return;loadAssessHistory();if(assessHistory.length===0){el.innerHTML=`<p style="color:var(--muted);font-size:.85rem">You haven't taken the Teacher Readiness Assessment yet. <a onclick="go('assessment')" style="color:var(--blue);cursor:pointer;font-weight:600">Take it now →</a></p>`;return;}const latest=assessHistory[assessHistory.length-1];const band=readinessBand(latest.pct);const catTitle=(SEMINARS[latest.categoryId]||ASSESSMENT_CATEGORY_META[latest.categoryId]||{title:'General'}).title||'General';el.innerHTML=`<div style="display:flex;align-items:center;gap:16px"><div class="assess-hist-score" style="background:${band.bg};color:${band.color}">${latest.pct}%</div><div style="flex:1"><h4 style="font-size:.98rem;font-weight:700;color:var(--text)">${catTitle} — ${band.label}</h4><p style="font-size:.8rem;color:var(--muted)">Last taken ${latest.date}</p></div><button onclick="go('assessment')" style="background:var(--blue);color:#fff;padding:7px 16px;border-radius:8px;font-size:.8rem;font-weight:700;border:none;cursor:pointer">View</button></div>`;}
// ===================== Contact Form (EmailJS) =====================
// CONFIG: replace the three values below with your EmailJS credentials.
//   1. EMAILJS_PUBLIC_KEY  -> EmailJS Dashboard > Account > Public Key
//   2. EMAILJS_SERVICE_ID  -> EmailJS Dashboard > Email Services > Service ID
//   3. EMAILJS_TEMPLATE_ID -> EmailJS Dashboard > Email Templates > Template ID
// The template must use these variables: from_name, reply_to, category, subject, message.
const EMAILJS_PUBLIC_KEY  = 'wU_UVPDXl7FxFiA-O';
const EMAILJS_SERVICE_ID  = 'service_e7q3dzh';
const EMAILJS_TEMPLATE_ID = 'template_z2g2d9z';
const CONTACT_RECIPIENT = 'enriquacalayan4@gmail.com';
let contactSending = false;
function toggleFaq(btn){
  const item = btn.closest('.faq-item');
  const wasOpen = item.classList.contains('open');
  document.querySelectorAll('.faq-item.open').forEach(el=>el.classList.remove('open'));
  if(!wasOpen) item.classList.add('open');
}
function setContactStatus(msg, type){
  const el = document.getElementById('c-status');
  if(!el) return;
  el.style.display = 'block';
  el.textContent = msg;
  el.style.background = type==='success' ? '#D1FAE5' : type==='error' ? '#FEE2E2' : '#FEF3C7';
  el.style.color = type==='success' ? '#065F46' : type==='error' ? '#991B1B' : '#92400E';
}
async function sendContact(){
  if(contactSending) return;
  const n = document.getElementById('c-name').value.trim();
  const e = document.getElementById('c-email').value.trim();
  const cat = document.getElementById('c-category').value;
  const s = document.getElementById('c-subj').value.trim();
  const m = document.getElementById('c-msg').value.trim();
  const website = document.getElementById('c-website').value.trim();
  if(website){ return; } // honeypot: silently ignore bots
  if(!n || !e || !s || !m){ setContactStatus('Please fill in all fields.','error'); toast('Please fill in all fields.','error'); return; }
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)){ setContactStatus('Please enter a valid email address.','error'); toast('Please enter a valid email address.','error'); return; }
  if(EMAILJS_PUBLIC_KEY.indexOf('YOUR_')===0 || EMAILJS_SERVICE_ID.indexOf('YOUR_')===0 || EMAILJS_TEMPLATE_ID.indexOf('YOUR_')===0){
    setContactStatus('Contact form is not configured yet. Please email '+CONTACT_RECIPIENT+' directly.','error');
    toast('Contact form not configured. Please email '+CONTACT_RECIPIENT+'.','error');
    return;
  }
  const btn = document.getElementById('c-send-btn');
  const original = btn.innerHTML;
  contactSending = true;
  btn.disabled = true;
  btn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> Sending...';
  setContactStatus('Sending your message...','info');
  try{
    const params = {
      from_name: n,
      reply_to: e,
      category: cat,
      subject: s,
      message: m,
      to_email: CONTACT_RECIPIENT
    };
    const res = await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, params, { publicKey: EMAILJS_PUBLIC_KEY });
    if(res && res.status === 200){
      setContactStatus('Thank you for contacting IncluEd! Your message has been sent successfully. We appreciate your feedback and will get back to you as soon as possible.','success');
      toast('Message sent successfully!','success');
      ['c-name','c-email','c-subj','c-msg'].forEach(id=>document.getElementById(id).value='');
      document.getElementById('c-category').selectedIndex = 0;
    } else {
      throw new Error('Unexpected response');
    }
  }catch(err){
    setContactStatus('Sorry, your message could not be sent. Please try again or email '+CONTACT_RECIPIENT+' directly.','error');
    toast('Failed to send message. Please try again.','error');
    console.error('[IncluEd] EmailJS send failed:', err);
  }finally{
    contactSending = false;
    btn.disabled = false;
    btn.innerHTML = original;
  }
}
function openModal(id){const modal=document.getElementById(id);if(!modal)return;modal.classList.add('active');document.body.style.overflow='hidden';}
function closeModal(id){const modal=document.getElementById(id);if(!modal)return;modal.classList.remove('active');document.body.style.overflow='auto';if(id==='semModal'){document.querySelectorAll('#semModal video').forEach(v=>{v.pause();v.currentTime=0;});}}
function overlayClose(e,id){if(e.target.id===id)closeModal(id);}
function toast(msg,type=''){const t=document.getElementById('toast'),tm=document.getElementById('toast-msg');if(!t||!tm)return;t.className='toast '+(type==='success'?'success':type==='error'?'error':'');tm.textContent=msg;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),3500);}
function animCounters(){if(countersAnimated)return;countersAnimated=true;document.querySelectorAll('.counter').forEach(c=>{const target=+c.dataset.target;c.textContent='0';const tick=()=>{const v=+c.textContent.replace(/,/g,'');const inc=Math.ceil(target/60);if(v<target){c.textContent=Math.min(v+inc,target).toLocaleString();setTimeout(tick,20);}};tick();});}
function forceLoggedOutUI(){currentUser=null;try{localStorage.removeItem('ie_session');}catch(e){}const ab=document.getElementById('auth-btns');if(ab)ab.style.display='flex';const uc=document.getElementById('user-chip');if(uc)uc.classList.remove('active');const nl=document.getElementById('nl-dash-li');if(nl)nl.style.display='none';const md=document.getElementById('mob-dashboard');if(md)md.style.display='none';const mp=document.getElementById('mob-profile');if(mp)mp.style.display='none';const ma=document.getElementById('mob-auth-btns');if(ma)ma.style.display='flex';const nn=document.getElementById('nav-name');if(nn)nn.textContent='';const na=document.getElementById('nav-avatar');if(na)na.innerHTML='';}
document.addEventListener('DOMContentLoaded',async()=>{
  restoreSession();
  if(!currentUser)forceLoggedOutUI();
  initSeminarState();
  initEventState();
  renderAwareness();
  renderSeminars();
  renderEvents();          // immediate first paint (hardcoded catalog)
  renderTrackGrid();
  animCounters();
  // Load admin-created events from Supabase. renderEvents() is called again
  // inside loadLiveEventsFromSupabase() once the DB rows arrive, so admin
  // events (e.g. "paul", "Deaf awareness") replace the placeholder catalog.
  loadLiveEventsFromSupabase();
  // Load admin-created elearning categories into SEMINARS before the four
  // training loaders so they can populate modules/activities/videos/quiz for
  // newly created categories (not just hardcoded ones).
  function reloadTrainingContent(){
    loadCategoriesIntoSeminars().then(function(){
      loadTrainingModulesFromSupabase().then(function(){ try{ renderSeminars(); }catch(e){} });
      loadTrainingActivitiesFromSupabase().then(function(){ try{ renderSeminars(); }catch(e){} });
      loadTrainingVideosFromSupabase().then(function(){ try{ renderSeminars(); }catch(e){} });
      loadTrainingQuizFromSupabase().then(function(){ try{ renderSeminars(); }catch(e){} });
    });
  }
  reloadTrainingContent();
  if(currentUser){
    catchUpToAdmin();
    syncExistingActivityProgress();
    // Seeding done manually by admin via SQL Editor; not auto-run here.
  }
  // Keep E-Learning content in step with the admin
  setInterval(()=>{if(currentUser&&!document.hidden)reloadTrainingContent();},15000);
  document.addEventListener('visibilitychange',()=>{if(currentUser&&!document.hidden)reloadTrainingContent();});
  // Keep this page in step with the admin
  setInterval(()=>{if(currentUser&&!document.hidden)loadLiveEventsFromSupabase();},15000);
  document.addEventListener('visibilitychange',()=>{if(currentUser&&!document.hidden)loadLiveEventsFromSupabase();});
  // Handle deep link from admin: ?seminar=<slug> opens that seminar directly
  const params=new URLSearchParams(window.location.search);
  const seminarSlug=params.get('seminar');
  if(seminarSlug && SEMINARS[seminarSlug]){
    go('seminars');
    setTimeout(()=>openSeminar(seminarSlug), 100);
  }
});