DAY 7 - INTERACTIVE COLLEGE FAQ HELPER

FILES
- app.py
- requirements.txt
- templates/index.html
- templates/about.html
- static/style.css
- static/script.js

HOW TO UPDATE YOUR EXISTING PROJECT
1. Stop the old Flask server by pressing Ctrl + C in the terminal.
2. Copy the new app.py into your D:\Day7_Flask folder and replace the old one.
3. Create a folder named templates. Put index.html and about.html inside it.
4. Create a folder named static. Put style.css and script.js inside it.
5. Keep your existing requirements.txt. It should contain: Flask==3.1.3

RUN
Open the terminal in D:\Day7_Flask and run:
py -3.12 -m pip install -r requirements.txt
py -3.12 app.py

OPEN
Home:  http://127.0.0.1:5000
About: http://127.0.0.1:5000/about

INTERACTIVE FEATURES
- Search FAQs as you type
- Filter by topic
- Expand and collapse FAQ answers
- Dark mode
- Ask a question and receive a Flask response

NOTE
The question helper uses simple keyword matching. It is a beginner project, not an AI chatbot.
