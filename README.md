# AI Smart Study Assistant – Advanced Version

A beginner-friendly educational chatbot prototype for SDG 4: Quality Education.

## Topics included
C Programming, HTML, JavaScript, Python, SQL & DBMS, Mathematics, Science,
English Grammar, Computer Basics, Study Tips, and Exam Help.

## Run on Linux
1. Extract this ZIP.
2. Open Terminal inside the project folder.
3. Run `python3 -m venv venv`
4. Run `source venv/bin/activate`
5. Run `pip install -r requirements.txt`
6. Run `python app.py`
7. Open `http://127.0.0.1:5000` in your browser.

## How it works
The app uses TF-IDF text features and a Logistic Regression classifier to
recognise the topic of a question. It then selects an educational response
from `intents.json`. Add more examples and responses there to expand it.

## Limitation
This is a classroom machine-learning chatbot, not a general-purpose
generative AI model. It can answer within the topics and examples provided.
