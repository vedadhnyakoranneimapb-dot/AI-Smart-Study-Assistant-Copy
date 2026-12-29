from flask import Flask, render_template, request, jsonify
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.pipeline import Pipeline
import json, random

app = Flask(__name__)

with open("intents.json", "r", encoding="utf-8") as file:
    INTENTS = json.load(file)

texts, labels = [], []
for category, data in INTENTS.items():
    for example in data["examples"]:
        texts.append(example)
        labels.append(category)

model = Pipeline([
    ("tfidf", TfidfVectorizer(ngram_range=(1, 2), lowercase=True)),
    ("classifier", LogisticRegression(max_iter=1500))
])
model.fit(texts, labels)

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/ask", methods=["POST"])
def ask():
    data = request.get_json(silent=True) or {}
    question = (data.get("message") or "").strip()
    if not question:
        return jsonify({"answer": "Please type a question first."}), 400

    category = model.predict([question])[0]
    confidence = max(model.predict_proba([question])[0])
    if confidence < 0.18:
        answer = ("Sorry, I do not have a good answer for that question yet. "
                  "Try asking about C, HTML, JavaScript, Python, SQL, DBMS, "
                  "Mathematics, Science, English, Computer Basics, or Study Tips.")
    else:
        answer = random.choice(INTENTS[category]["responses"])
    return jsonify({"answer": answer, "topic": category.replace("_", " ").title()})

if __name__ == "__main__":
    app.run(debug=True)
