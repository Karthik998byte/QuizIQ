# =====================================================
# QuizIQ – app.py
# Flask backend with SQLite – serves the existing
# frontend and exposes REST APIs for auth + quiz data.
# Run:  python app.py
# Open: http://localhost:5000
# =====================================================

import os
import sqlite3
import hashlib
import secrets
from datetime import datetime
from functools import wraps
from flask import (
    Flask, request, jsonify, session,
    send_from_directory, g
)

# ── App setup ─────────────────────────────────────────
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DB_PATH  = os.path.join(BASE_DIR, 'database.db')

app = Flask(__name__, static_folder=BASE_DIR, static_url_path='')
app.secret_key = secrets.token_hex(32)   # random key each restart (fine for dev)
app.config['SESSION_COOKIE_HTTPONLY'] = True
app.config['SESSION_COOKIE_SAMESITE'] = 'Lax'

# ── Question bank (mirrors app.js) ────────────────────
QUESTION_BANK = {
    'programming': [
        {"q": "What does 'DOM' stand for in web development?",
         "opts": ["Document Object Model","Data Object Management","Dynamic Object Markup","Document Oriented Module"], "ans": 0},
        {"q": "Which data structure operates on a LIFO principle?",
         "opts": ["Queue","Stack","Linked List","Heap"], "ans": 1},
        {"q": "What is the time complexity of binary search?",
         "opts": ["O(n)","O(n²)","O(log n)","O(n log n)"], "ans": 2},
        {"q": "What does 'encapsulation' mean in OOP?",
         "opts": ["Inheriting from parent","Bundling data and methods","Running at compile time","Converting data types"], "ans": 1},
        {"q": "Which keyword prevents class inheritance in Java?",
         "opts": ["static","abstract","final","sealed"], "ans": 2},
        {"q": "What does '===' check in JavaScript?",
         "opts": ["Value only","Reference","Value and type","Logical equality"], "ans": 2},
        {"q": "Which sort has best average-case O(n log n)?",
         "opts": ["Bubble Sort","Insertion Sort","Merge Sort","Selection Sort"], "ans": 2},
        {"q": "What is a 'deadlock' in operating systems?",
         "opts": ["Program runs too fast","Two processes wait for each other","Stack overflow","Memory leak"], "ans": 1},
        {"q": "Which Python function returns number of items?",
         "opts": ["count()","size()","len()","num()"], "ans": 2},
        {"q": "What does REST stand for?",
         "opts": ["Representational State Transfer","Remote Execution Service Template","Resourceful State Technology","Relational Entity Service Tool"], "ans": 0},
        {"q": "Which data structure uses FIFO ordering?",
         "opts": ["Stack","Queue","Tree","Graph"], "ans": 1},
        {"q": "What does SQL stand for?",
         "opts": ["Structured Query Language","Simple Query Logic","Sequential Query List","Standard Query Layer"], "ans": 0},
        {"q": "Which HTTP method updates an existing resource?",
         "opts": ["GET","POST","PUT","DELETE"], "ans": 2},
        {"q": "What is the output of 2 ** 10 in Python?",
         "opts": ["20","100","512","1024"], "ans": 3},
        {"q": "Which design pattern ensures only one instance of a class?",
         "opts": ["Factory","Observer","Singleton","Decorator"], "ans": 2},
        {"q": "What does CSS stand for?",
         "opts": ["Computer Style Sheets","Cascading Style Sheets","Creative Style System","Coded Style Syntax"], "ans": 1},
        {"q": "Which symbol is used for single-line comments in Python?",
         "opts": ["//","/*","#","--"], "ans": 2},
        {"q": "What is the base of the hexadecimal number system?",
         "opts": ["2","8","10","16"], "ans": 3},
        {"q": "Which of these is NOT a JavaScript framework?",
         "opts": ["React","Angular","Django","Vue"], "ans": 2},
        {"q": "What does API stand for?",
         "opts": ["Application Programming Interface","Automated Process Integration","Applied Program Index","Application Process Interpreter"], "ans": 0},
        {"q": "Which keyword declares a constant in JavaScript?",
         "opts": ["var","let","const","static"], "ans": 2},
        {"q": "What is the worst-case time complexity of QuickSort?",
         "opts": ["O(n)","O(n log n)","O(n²)","O(log n)"], "ans": 2},
        {"q": "Which protocol is used to send emails?",
         "opts": ["HTTP","FTP","SMTP","SSH"], "ans": 2},
        {"q": "What is a primary key in a database?",
         "opts": ["A key that can be null","A unique identifier for each record","A foreign reference key","An encrypted password field"], "ans": 1},
        {"q": "Which HTML tag links an external CSS file?",
         "opts": ["<style>","<script>","<link>","<css>"], "ans": 2},
        {"q": "What does 'git clone' do?",
         "opts": ["Creates a new branch","Copies a remote repository locally","Merges two branches","Deletes a repository"], "ans": 1},
        {"q": "Which OSI layer handles routing?",
         "opts": ["Physical","Data Link","Network","Transport"], "ans": 2},
        {"q": "What is recursion in programming?",
         "opts": ["A loop that runs forever","A function that calls itself","A type of array","A database query"], "ans": 1},
        {"q": "Which Python keyword handles exceptions?",
         "opts": ["catch","except","error","handle"], "ans": 1},
        {"q": "What does JSON stand for?",
         "opts": ["JavaScript Object Notation","Java Serialized Object Network","JavaScript Online Node","Java Standard Object Name"], "ans": 0},
    ],
    'aptitude': [
        {"q": "Train travels 360 km in 4 hours. Average speed?",
         "opts": ["80 km/h","90 km/h","100 km/h","72 km/h"], "ans": 1},
        {"q": "Item sold for ₹1200 at 20% profit. Cost price?",
         "opts": ["₹960","₹1000","₹900","₹1050"], "ans": 1},
        {"q": "Next in sequence: 2, 6, 12, 20, 30, ___",
         "opts": ["40","42","44","38"], "ans": 1},
        {"q": "8 workers build wall in 6 days. 12 workers take?",
         "opts": ["3","4","5","6"], "ans": 1},
        {"q": "What is 15% of 240?",
         "opts": ["28","32","36","42"], "ans": 2},
        {"q": "Pipe fills in 4h, empties in 12h. Both open: fill time?",
         "opts": ["4h","6h","8h","3h"], "ans": 1},
        {"q": "Boys:Girls = 4:5. 36 boys. How many girls?",
         "opts": ["40","42","45","48"], "ans": 2},
        {"q": "Ravi is twice Priya's age. After 6 years ratio 7:4. Priya's age?",
         "opts": ["6","8","10","12"], "ans": 0},
        {"q": "Area of circle radius 7 cm (pi=22/7)?",
         "opts": ["154 cm2","144 cm2","132 cm2","176 cm2"], "ans": 0},
        {"q": "Man walks 4 km North, 3 km East. Distance from start?",
         "opts": ["5 km","6 km","7 km","4 km"], "ans": 0},
        {"q": "Simple interest on Rs.5000 at 8% per year for 3 years?",
         "opts": ["Rs.1000","Rs.1200","Rs.1500","Rs.1800"], "ans": 1},
        {"q": "5 cats catch 5 mice in 5 minutes. Cats needed for 100 mice in 100 minutes?",
         "opts": ["5","10","20","100"], "ans": 0},
        {"q": "Number increased by 20% then decreased by 20%. Net change?",
         "opts": ["0%","4% increase","4% decrease","2% decrease"], "ans": 2},
        {"q": "LCM of 12 and 18?",
         "opts": ["6","24","36","72"], "ans": 2},
        {"q": "Car covers 150 km in 2.5 hours. Speed in m/s?",
         "opts": ["15 m/s","16.67 m/s","20 m/s","25 m/s"], "ans": 1},
        {"q": "Two numbers in ratio 3:5. Sum is 96. Larger number?",
         "opts": ["36","48","60","72"], "ans": 2},
        {"q": "HCF of 36 and 48?",
         "opts": ["6","9","12","18"], "ans": 2},
        {"q": "Shopkeeper gives 10% discount on Rs.500. Selling price?",
         "opts": ["Rs.400","Rs.450","Rs.460","Rs.480"], "ans": 1},
        {"q": "If 3x + 7 = 22, what is x?",
         "opts": ["3","4","5","6"], "ans": 2},
        {"q": "Average of 5 numbers is 20. Remove one, average becomes 18. Removed number?",
         "opts": ["24","26","28","30"], "ans": 2},
        {"q": "Boat: 30 km upstream in 6h, 30 km downstream in 3h. Speed of stream?",
         "opts": ["2 km/h","2.5 km/h","3 km/h","5 km/h"], "ans": 1},
        {"q": "What percentage is 75 of 300?",
         "opts": ["20%","25%","30%","35%"], "ans": 1},
        {"q": "Find the missing term: 1, 4, 9, 16, 25, ___",
         "opts": ["30","34","36","40"], "ans": 2},
        {"q": "A can do a job in 10 days, B in 15 days. Together they finish in?",
         "opts": ["5 days","6 days","7 days","8 days"], "ans": 1},
        {"q": "Compound interest on Rs.1000 at 10% for 2 years?",
         "opts": ["Rs.200","Rs.210","Rs.220","Rs.250"], "ans": 1},
        {"q": "Square with side 6 cm. What is its diagonal?",
         "opts": ["6 cm","6 root 2 cm","8 cm","9 cm"], "ans": 1},
        {"q": "Train 200 m long passes a pole in 10 seconds. Speed?",
         "opts": ["15 m/s","18 m/s","20 m/s","25 m/s"], "ans": 2},
        {"q": "What is 40% of 40% of 400?",
         "opts": ["16","32","64","128"], "ans": 2},
        {"q": "Sum of first 10 natural numbers?",
         "opts": ["45","50","55","60"], "ans": 2},
        {"q": "If a:b = 2:3 and b:c = 4:5, then a:c = ?",
         "opts": ["6:10","8:15","8:12","10:15"], "ans": 1},
    ],
    'gk': [
        {"q": "Which planet is the 'Red Planet'?",
         "opts": ["Venus","Mars","Jupiter","Saturn"], "ans": 1},
        {"q": "Who wrote '1984'?",
         "opts": ["Aldous Huxley","George Orwell","Ray Bradbury","Franz Kafka"], "ans": 1},
        {"q": "Chemical symbol for Gold?",
         "opts": ["Gd","Go","Au","Ag"], "ans": 2},
        {"q": "World War II ended in which year?",
         "opts": ["1943","1944","1945","1946"], "ans": 2},
        {"q": "Great Barrier Reef is in which country?",
         "opts": ["New Zealand","Fiji","Australia","Indonesia"], "ans": 2},
        {"q": "Which organ produces insulin?",
         "opts": ["Liver","Kidney","Pancreas","Stomach"], "ans": 2},
        {"q": "Longest river in the world?",
         "opts": ["Amazon","Nile","Yangtze","Mississippi"], "ans": 1},
        {"q": "Which country invented the printing press?",
         "opts": ["China","France","Germany","England"], "ans": 2},
        {"q": "First human to travel to space?",
         "opts": ["Neil Armstrong","Buzz Aldrin","Yuri Gagarin","Alan Shepard"], "ans": 2},
        {"q": "Currency of Japan?",
         "opts": ["Yuan","Won","Yen","Baht"], "ans": 2},
        {"q": "Which is the largest ocean on Earth?",
         "opts": ["Atlantic","Indian","Arctic","Pacific"], "ans": 3},
        {"q": "How many continents are there on Earth?",
         "opts": ["5","6","7","8"], "ans": 2},
        {"q": "Which country has the largest population?",
         "opts": ["USA","India","China","Russia"], "ans": 2},
        {"q": "What is the capital of Australia?",
         "opts": ["Sydney","Melbourne","Canberra","Brisbane"], "ans": 2},
        {"q": "Who painted the Mona Lisa?",
         "opts": ["Michelangelo","Raphael","Leonardo da Vinci","Donatello"], "ans": 2},
        {"q": "Which gas makes up most of Earth's atmosphere?",
         "opts": ["Oxygen","Carbon Dioxide","Nitrogen","Argon"], "ans": 2},
        {"q": "How many bones are in the adult human body?",
         "opts": ["196","206","216","226"], "ans": 1},
        {"q": "Which country is known as the Land of the Rising Sun?",
         "opts": ["China","South Korea","Japan","Thailand"], "ans": 2},
        {"q": "What is the smallest country in the world?",
         "opts": ["Monaco","San Marino","Vatican City","Liechtenstein"], "ans": 2},
        {"q": "Which planet is closest to the Sun?",
         "opts": ["Venus","Earth","Mars","Mercury"], "ans": 3},
        {"q": "Who invented the telephone?",
         "opts": ["Thomas Edison","Nikola Tesla","Alexander Graham Bell","Guglielmo Marconi"], "ans": 2},
        {"q": "What is the hardest natural substance on Earth?",
         "opts": ["Gold","Iron","Diamond","Quartz"], "ans": 2},
        {"q": "Which country gifted the Statue of Liberty to the USA?",
         "opts": ["UK","France","Germany","Italy"], "ans": 1},
        {"q": "How many sides does a hexagon have?",
         "opts": ["5","6","7","8"], "ans": 1},
        {"q": "What is the capital of Brazil?",
         "opts": ["Rio de Janeiro","Sao Paulo","Brasilia","Salvador"], "ans": 2},
        {"q": "Which animal is the fastest on land?",
         "opts": ["Lion","Horse","Cheetah","Leopard"], "ans": 2},
        {"q": "In which year did India gain independence?",
         "opts": ["1945","1946","1947","1948"], "ans": 2},
        {"q": "Which is the tallest mountain in the world?",
         "opts": ["K2","Kangchenjunga","Mount Everest","Lhotse"], "ans": 2},
        {"q": "How many players are in a basketball team on court?",
         "opts": ["4","5","6","7"], "ans": 1},
        {"q": "Which is the largest desert in the world?",
         "opts": ["Sahara","Arabian","Gobi","Antarctic"], "ans": 3},
    ],
    'science': [
        {"q": "Chemical formula for water?",
         "opts": ["H2O2","HO2","H2O","H3O"], "ans": 2},
        {"q": "Gas plants absorb during photosynthesis?",
         "opts": ["Oxygen","Nitrogen","Carbon Dioxide","Hydrogen"], "ans": 2},
        {"q": "Speed of light in vacuum?",
         "opts": ["3x10^6 m/s","3x10^8 m/s","3x10^10 m/s","3x10^4 m/s"], "ans": 1},
        {"q": "Element with atomic number 1?",
         "opts": ["Helium","Oxygen","Carbon","Hydrogen"], "ans": 3},
        {"q": "Newton's Second Law of Motion?",
         "opts": ["Action-reaction","F = ma","Object in motion stays in motion","Energy conservation"], "ans": 1},
        {"q": "Powerhouse of the cell?",
         "opts": ["Nucleus","Ribosome","Mitochondria","Golgi Apparatus"], "ans": 2},
        {"q": "Planet with most moons?",
         "opts": ["Jupiter","Saturn","Uranus","Neptune"], "ans": 1},
        {"q": "Bond involving sharing of electrons?",
         "opts": ["Ionic","Metallic","Hydrogen","Covalent"], "ans": 3},
        {"q": "Unit of electric resistance?",
         "opts": ["Volt","Ampere","Ohm","Watt"], "ans": 2},
        {"q": "Who proposed general relativity?",
         "opts": ["Isaac Newton","Niels Bohr","Albert Einstein","Max Planck"], "ans": 2},
        {"q": "Chemical symbol for iron?",
         "opts": ["Ir","In","Fe","Fr"], "ans": 2},
        {"q": "Which part of the plant conducts photosynthesis?",
         "opts": ["Root","Stem","Leaf","Flower"], "ans": 2},
        {"q": "Unit of force?",
         "opts": ["Joule","Watt","Newton","Pascal"], "ans": 2},
        {"q": "Gas produced when acid reacts with a metal?",
         "opts": ["Oxygen","Carbon Dioxide","Hydrogen","Nitrogen"], "ans": 2},
        {"q": "pH of pure water?",
         "opts": ["5","6","7","8"], "ans": 2},
        {"q": "Which planet is known as the Blue Planet?",
         "opts": ["Neptune","Uranus","Earth","Venus"], "ans": 2},
        {"q": "Boiling point of water at sea level?",
         "opts": ["90 C","95 C","100 C","105 C"], "ans": 2},
        {"q": "Vitamin produced when skin is exposed to sunlight?",
         "opts": ["Vitamin A","Vitamin B","Vitamin C","Vitamin D"], "ans": 3},
        {"q": "Atomic number of carbon?",
         "opts": ["4","6","8","12"], "ans": 1},
        {"q": "Which organ pumps blood?",
         "opts": ["Lungs","Liver","Kidney","Heart"], "ans": 3},
        {"q": "Energy a moving object possesses?",
         "opts": ["Potential energy","Chemical energy","Kinetic energy","Nuclear energy"], "ans": 2},
        {"q": "Hottest planet in our solar system?",
         "opts": ["Mercury","Venus","Mars","Jupiter"], "ans": 1},
        {"q": "Process by which plants make food?",
         "opts": ["Respiration","Transpiration","Photosynthesis","Digestion"], "ans": 2},
        {"q": "Most abundant element in Earth's crust?",
         "opts": ["Silicon","Iron","Oxygen","Aluminium"], "ans": 2},
        {"q": "Speed of sound in air at room temperature?",
         "opts": ["243 m/s","343 m/s","443 m/s","543 m/s"], "ans": 1},
        {"q": "Universal blood donor type?",
         "opts": ["A","B","AB","O"], "ans": 3},
        {"q": "Chemical formula for table salt?",
         "opts": ["KCl","NaCl","CaCl2","MgCl2"], "ans": 1},
        {"q": "Part of the eye that controls light entering?",
         "opts": ["Retina","Cornea","Iris","Lens"], "ans": 2},
        {"q": "Half-life concept is related to?",
         "opts": ["Chemical reactions","Radioactive decay","Cell division","Photosynthesis"], "ans": 1},
        {"q": "Who discovered penicillin?",
         "opts": ["Louis Pasteur","Alexander Fleming","Joseph Lister","Robert Koch"], "ans": 1},
    ],
    'history': [
        {"q": "French Revolution began in which year?",
         "opts": ["1776","1789","1804","1815"], "ans": 1},
        {"q": "First President of the United States?",
         "opts": ["Abraham Lincoln","Thomas Jefferson","John Adams","George Washington"], "ans": 3},
        {"q": "Ancient wonder in Alexandria, Egypt?",
         "opts": ["Colossus of Rhodes","Hanging Gardens","Lighthouse of Alexandria","Statue of Zeus"], "ans": 2},
        {"q": "Magna Carta signed in which year?",
         "opts": ["1066","1215","1348","1492"], "ans": 1},
        {"q": "Who led Indian independence movement?",
         "opts": ["Jawaharlal Nehru","Subhas Chandra Bose","Mahatma Gandhi","Bhagat Singh"], "ans": 2},
        {"q": "Julius Caesar ruled which empire?",
         "opts": ["Greek","Ottoman","Roman","Persian"], "ans": 2},
        {"q": "Berlin Wall fell in which year?",
         "opts": ["1987","1988","1989","1991"], "ans": 2},
        {"q": "First female Prime Minister of UK?",
         "opts": ["Queen Victoria","Margaret Thatcher","Theresa May","Elizabeth II"], "ans": 1},
        {"q": "Battle of Waterloo was fought in?",
         "opts": ["1805","1812","1815","1820"], "ans": 2},
        {"q": "First country to grant women the right to vote?",
         "opts": ["USA","UK","New Zealand","France"], "ans": 2},
        {"q": "First Emperor of China?",
         "opts": ["Kublai Khan","Genghis Khan","Qin Shi Huang","Sun Yat-sen"], "ans": 2},
        {"q": "Christopher Columbus reached the Americas in?",
         "opts": ["1488","1490","1492","1498"], "ans": 2},
        {"q": "Which civilization built Machu Picchu?",
         "opts": ["Aztec","Maya","Inca","Olmec"], "ans": 2},
        {"q": "First man to walk on the Moon?",
         "opts": ["Buzz Aldrin","Yuri Gagarin","Neil Armstrong","John Glenn"], "ans": 2},
        {"q": "Renaissance period began in which country?",
         "opts": ["France","Spain","England","Italy"], "ans": 3},
        {"q": "War fought between North and South USA?",
         "opts": ["World War I","Revolutionary War","Civil War","Mexican-American War"], "ans": 2},
        {"q": "Last Pharaoh of ancient Egypt?",
         "opts": ["Nefertiti","Cleopatra VII","Hatshepsut","Ramesses II"], "ans": 1},
        {"q": "The Titanic sank in which year?",
         "opts": ["1910","1911","1912","1913"], "ans": 2},
        {"q": "Largest empire in history by land area?",
         "opts": ["Roman Empire","British Empire","Mongol Empire","Ottoman Empire"], "ans": 2},
        {"q": "Who wrote the Declaration of Independence?",
         "opts": ["George Washington","Benjamin Franklin","Thomas Jefferson","John Adams"], "ans": 2},
        {"q": "Cold War was primarily between which two countries?",
         "opts": ["USA and China","USA and Germany","USA and USSR","UK and USSR"], "ans": 2},
        {"q": "World War I began in which year?",
         "opts": ["1912","1913","1914","1915"], "ans": 2},
        {"q": "The ancient city of Troy was in modern-day?",
         "opts": ["Greece","Italy","Turkey","Egypt"], "ans": 2},
        {"q": "Which country was formerly known as Persia?",
         "opts": ["Iraq","Iran","Afghanistan","Pakistan"], "ans": 1},
        {"q": "Who invented the steam engine?",
         "opts": ["James Watt","Thomas Edison","Nikola Tesla","George Stephenson"], "ans": 0},
        {"q": "Hundred Years War was fought between?",
         "opts": ["England and Spain","France and Germany","England and France","Spain and Portugal"], "ans": 2},
        {"q": "Which Indian emperor spread Buddhism?",
         "opts": ["Chandragupta","Vikramaditya","Ashoka","Harsha"], "ans": 2},
        {"q": "Eiffel Tower was built for which World's Fair?",
         "opts": ["1876 Philadelphia","1889 Paris","1893 Chicago","1900 Paris"], "ans": 1},
        {"q": "First Prime Minister of India?",
         "opts": ["Mahatma Gandhi","Sardar Patel","Jawaharlal Nehru","B.R. Ambedkar"], "ans": 2},
        {"q": "Which war ended with the Treaty of Versailles?",
         "opts": ["World War II","Napoleonic Wars","World War I","Crimean War"], "ans": 2},
    ],
    'sports': [
        {"q": "Players in a standard football (soccer) team?",
         "opts": ["9","10","11","12"], "ans": 2},
        {"q": "Sport where 'love' means zero?",
         "opts": ["Badminton","Tennis","Squash","Table Tennis"], "ans": 1},
        {"q": "Country with most FIFA World Cup titles?",
         "opts": ["Germany","Argentina","Italy","Brazil"], "ans": 3},
        {"q": "Rings on the Olympic flag?",
         "opts": ["4","5","6","7"], "ans": 1},
        {"q": "Balls in a cricket over?",
         "opts": ["4","5","6","8"], "ans": 2},
        {"q": "Athlete known as 'The Lightning Bolt'?",
         "opts": ["Carl Lewis","Michael Johnson","Usain Bolt","Tyson Gay"], "ans": 2},
        {"q": "Points for a touchdown in American Football?",
         "opts": ["3","5","6","7"], "ans": 2},
        {"q": "Sport where you perform a 'slam dunk'?",
         "opts": ["Volleyball","Basketball","Handball","Water Polo"], "ans": 1},
        {"q": "Ashes cricket series: which two countries?",
         "opts": ["India & Pakistan","England & South Africa","Australia & England","West Indies & Australia"], "ans": 2},
        {"q": "2020 Summer Olympics host country?",
         "opts": ["China","South Korea","Japan","Australia"], "ans": 2},
        {"q": "Players in a volleyball team on court?",
         "opts": ["5","6","7","8"], "ans": 1},
        {"q": "Country with most Olympic gold medals overall?",
         "opts": ["China","Russia","Germany","USA"], "ans": 3},
        {"q": "Davis Cup is awarded in which sport?",
         "opts": ["Golf","Tennis","Badminton","Squash"], "ans": 1},
        {"q": "Length of a standard marathon race?",
         "opts": ["40 km","41.195 km","42.195 km","43 km"], "ans": 2},
        {"q": "Which country invented chess?",
         "opts": ["China","Persia","India","Egypt"], "ans": 2},
        {"q": "Holes in a standard golf course?",
         "opts": ["9","12","18","21"], "ans": 2},
        {"q": "Which sport uses a shuttlecock?",
         "opts": ["Tennis","Squash","Badminton","Pickleball"], "ans": 2},
        {"q": "Highest score in a single dart throw?",
         "opts": ["50","51","57","60"], "ans": 3},
        {"q": "In which sport is a hat-trick scored?",
         "opts": ["Basketball","Cricket","Rugby","Swimming"], "ans": 1},
        {"q": "Players on each side in a polo match?",
         "opts": ["2","3","4","5"], "ans": 2},
        {"q": "First modern Olympic Games held in?",
         "opts": ["France","UK","Greece","USA"], "ans": 2},
        {"q": "Diameter of a basketball hoop in inches?",
         "opts": ["16","18","20","22"], "ans": 1},
        {"q": "Which boxer was known as 'The Greatest'?",
         "opts": ["Mike Tyson","Joe Frazier","Muhammad Ali","George Foreman"], "ans": 2},
        {"q": "Sets in a standard men's Wimbledon final?",
         "opts": ["3","4","5","6"], "ans": 2},
        {"q": "Country that won the first FIFA World Cup in 1930?",
         "opts": ["Brazil","Argentina","Uruguay","Italy"], "ans": 2},
        {"q": "DRS in Formula 1 stands for?",
         "opts": ["Dynamic Racing System","Drag Reduction System","Driver Response Speed","Direct Race Signal"], "ans": 1},
        {"q": "Bull's-eye score in archery?",
         "opts": ["8","9","10","12"], "ans": 2},
        {"q": "Which sport is played at Wimbledon?",
         "opts": ["Badminton","Squash","Tennis","Table Tennis"], "ans": 2},
        {"q": "National sport of Canada?",
         "opts": ["Ice Hockey","Lacrosse","Both Ice Hockey and Lacrosse","Baseball"], "ans": 2},
        {"q": "How many players are in a rugby union team?",
         "opts": ["11","13","15","17"], "ans": 2},
    ],
}

CATEGORY_META = {
    'programming': {'label': 'Programming',       'emoji': '💻'},
    'aptitude':    {'label': 'Aptitude',           'emoji': '🧮'},
    'gk':          {'label': 'General Knowledge',  'emoji': '🌍'},
    'science':     {'label': 'Science',            'emoji': '🔬'},
    'history':     {'label': 'History',            'emoji': '🏛️'},
    'sports':      {'label': 'Sports',             'emoji': '🏆'},
}

# ── Password helpers ───────────────────────────────────
def hash_password(password: str) -> str:
    """SHA-256 hash with a fixed salt prefix (simple, no extra deps)."""
    salted = f"quiziq_salt_{password}_quiziq"
    return hashlib.sha256(salted.encode()).hexdigest()

def verify_password(password: str, hashed: str) -> bool:
    return hash_password(password) == hashed

# ── Database helpers ───────────────────────────────────
def get_db():
    if 'db' not in g:
        g.db = sqlite3.connect(DB_PATH)
        g.db.row_factory = sqlite3.Row
        g.db.execute("PRAGMA foreign_keys = ON")
    return g.db

@app.teardown_appcontext
def close_db(exc=None):
    db = g.pop('db', None)
    if db:
        db.close()

def init_db():
    """Create tables and seed questions if needed."""
    with sqlite3.connect(DB_PATH) as db:
        db.execute("PRAGMA foreign_keys = ON")
        db.executescript("""
            CREATE TABLE IF NOT EXISTS users (
                id       INTEGER PRIMARY KEY AUTOINCREMENT,
                username TEXT    NOT NULL UNIQUE COLLATE NOCASE,
                email    TEXT    NOT NULL UNIQUE COLLATE NOCASE,
                password TEXT    NOT NULL,
                created  TEXT    NOT NULL DEFAULT (datetime('now'))
            );

            CREATE TABLE IF NOT EXISTS quiz_results (
                id        INTEGER PRIMARY KEY AUTOINCREMENT,
                user_id   INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
                category  TEXT    NOT NULL,
                score     INTEGER NOT NULL,
                total     INTEGER NOT NULL DEFAULT 10,
                pct       INTEGER NOT NULL,
                played_at TEXT    NOT NULL DEFAULT (datetime('now'))
            );

            CREATE TABLE IF NOT EXISTS questions (
                id       INTEGER PRIMARY KEY AUTOINCREMENT,
                category TEXT    NOT NULL,
                question TEXT    NOT NULL,
                option_a TEXT    NOT NULL,
                option_b TEXT    NOT NULL,
                option_c TEXT    NOT NULL,
                option_d TEXT    NOT NULL,
                answer   INTEGER NOT NULL
            );
        """)

        # Seed questions only once
        count = db.execute("SELECT COUNT(*) FROM questions").fetchone()[0]
        if count == 0:
            rows = []
            for cat, qs in QUESTION_BANK.items():
                for q in qs:
                    rows.append((
                        cat,
                        q['q'],
                        q['opts'][0], q['opts'][1],
                        q['opts'][2], q['opts'][3],
                        q['ans']
                    ))
            db.executemany(
                "INSERT INTO questions (category,question,option_a,option_b,option_c,option_d,answer) "
                "VALUES (?,?,?,?,?,?,?)",
                rows
            )
        db.commit()

# ── Auth decorator ─────────────────────────────────────
def login_required(f):
    @wraps(f)
    def decorated(*args, **kwargs):
        if 'user_id' not in session:
            return jsonify({'error': 'Not authenticated'}), 401
        return f(*args, **kwargs)
    return decorated

# ── Serve frontend ─────────────────────────────────────
@app.route('/')
def index():
    return send_from_directory(BASE_DIR, 'index.html')

@app.route('/<path:filename>')
def static_files(filename):
    return send_from_directory(BASE_DIR, filename)

# ══════════════════════════════════════════════════════
# AUTH ROUTES
# ══════════════════════════════════════════════════════

@app.route('/api/signup', methods=['POST'])
def signup():
    data = request.get_json(silent=True) or {}
    username = (data.get('username') or '').strip()
    email    = (data.get('email')    or '').strip().lower()
    password = (data.get('password') or '')

    # Validation
    if not username or len(username) < 3:
        return jsonify({'error': 'Username must be at least 3 characters'}), 400
    if not email or '@' not in email:
        return jsonify({'error': 'Please enter a valid email address'}), 400
    if not password or len(password) < 6:
        return jsonify({'error': 'Password must be at least 6 characters'}), 400

    db = get_db()
    if db.execute("SELECT id FROM users WHERE username=? COLLATE NOCASE", (username,)).fetchone():
        return jsonify({'error': f'Username "{username}" is already taken'}), 409
    if db.execute("SELECT id FROM users WHERE email=?", (email,)).fetchone():
        return jsonify({'error': 'Email is already registered'}), 409

    db.execute(
        "INSERT INTO users (username, email, password) VALUES (?, ?, ?)",
        (username, email, hash_password(password))
    )
    db.commit()
    return jsonify({'message': 'Account created successfully'}), 201


@app.route('/api/login', methods=['POST'])
def login():
    data = request.get_json(silent=True) or {}
    username = (data.get('username') or '').strip()
    password = (data.get('password') or '')

    if not username or not password:
        return jsonify({'error': 'Username and password are required'}), 400

    db   = get_db()
    user = db.execute(
        "SELECT id, username, email, password FROM users WHERE username=? COLLATE NOCASE",
        (username,)
    ).fetchone()

    if not user or not verify_password(password, user['password']):
        return jsonify({'error': 'Invalid username or password'}), 401

    session.permanent = True
    session['user_id']  = user['id']
    session['username'] = user['username']
    session['email']    = user['email']

    return jsonify({
        'message':  'Login successful',
        'username': user['username'],
        'email':    user['email']
    })


@app.route('/api/logout', methods=['POST'])
def logout():
    session.clear()
    return jsonify({'message': 'Logged out'})


@app.route('/api/me', methods=['GET'])
@login_required
def me():
    return jsonify({
        'username': session['username'],
        'email':    session['email']
    })

# ══════════════════════════════════════════════════════
# QUIZ ROUTES
# ══════════════════════════════════════════════════════

@app.route('/api/questions/<category>', methods=['GET'])
@login_required
def get_questions(category):
    if category not in QUESTION_BANK:
        return jsonify({'error': 'Unknown category'}), 404

    db   = get_db()
    rows = db.execute(
        "SELECT id, question, option_a, option_b, option_c, option_d, answer "
        "FROM questions WHERE category=? ORDER BY RANDOM() LIMIT 10",
        (category,)
    ).fetchall()

    questions = [{
        'id':   r['id'],
        'q':    r['question'],
        'opts': [r['option_a'], r['option_b'], r['option_c'], r['option_d']],
        'ans':  r['answer']
    } for r in rows]

    return jsonify({
        'category': category,
        'meta':     CATEGORY_META[category],
        'questions': questions
    })


@app.route('/api/result', methods=['POST'])
@login_required
def save_result():
    data     = request.get_json(silent=True) or {}
    category = data.get('category', '')
    score    = data.get('score', 0)
    total    = data.get('total', 10)

    if category not in CATEGORY_META:
        return jsonify({'error': 'Invalid category'}), 400
    if not isinstance(score, int) or not isinstance(total, int):
        return jsonify({'error': 'score and total must be integers'}), 400

    pct = round((score / total) * 100) if total > 0 else 0
    db  = get_db()
    db.execute(
        "INSERT INTO quiz_results (user_id, category, score, total, pct) VALUES (?,?,?,?,?)",
        (session['user_id'], category, score, total, pct)
    )
    db.commit()
    return jsonify({'message': 'Result saved', 'pct': pct}), 201


@app.route('/api/history', methods=['GET'])
@login_required
def get_history():
    db   = get_db()
    rows = db.execute(
        "SELECT id, category, score, total, pct, played_at "
        "FROM quiz_results WHERE user_id=? ORDER BY played_at DESC",
        (session['user_id'],)
    ).fetchall()

    history = [{
        'id':        r['id'],
        'category':  r['category'],
        'score':     r['score'],
        'total':     r['total'],
        'pct':       r['pct'],
        'played_at': r['played_at'],
        'meta':      CATEGORY_META.get(r['category'], {'label': r['category'], 'emoji': '📝'})
    } for r in rows]

    return jsonify({'history': history})


@app.route('/api/stats', methods=['GET'])
@login_required
def get_stats():
    db  = get_db()
    uid = session['user_id']

    row = db.execute(
        "SELECT COUNT(*) as played, MAX(score) as best, ROUND(AVG(CAST(score AS FLOAT)),1) as avg "
        "FROM quiz_results WHERE user_id=?",
        (uid,)
    ).fetchone()

    last_row = db.execute(
        "SELECT score, total FROM quiz_results WHERE user_id=? ORDER BY played_at DESC LIMIT 1",
        (uid,)
    ).fetchone()

    return jsonify({
        'played': row['played'] or 0,
        'best':   f"{row['best']}/10"  if row['best']  is not None else '--',
        'avg':    f"{row['avg']}/10"   if row['avg']   is not None else '--',
        'last':   f"{last_row['score']}/{last_row['total']}" if last_row else '--',
        'last_score_num': last_row['score'] if last_row else None,
        'last_total_num': last_row['total'] if last_row else None,
    })


@app.route('/api/categories', methods=['GET'])
@login_required
def get_categories():
    return jsonify({'categories': CATEGORY_META})

# ── Boot ───────────────────────────────────────────────
if __name__ == '__main__':
    init_db()
    print("=" * 50)
    print("  QuizIQ backend running")
    print("  Open: http://localhost:5000")
    print("=" * 50)
    app.run(debug=True, port=5000)
