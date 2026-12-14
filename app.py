from flask import Flask, render_template, request, jsonify

app = Flask(__name__)

FAQ_ANSWERS = {
    "admission": "For admission details, contact the college admission office or check the official college website.",
    "fees": "For the latest fee structure, please contact the college accounts office.",
    "library": "The library provides books, journals and study resources. Visit the library desk for membership details.",
    "hostel": "For hostel availability, room details and rules, contact the college hostel office.",
    "exam": "For exam dates and timetables, check the department notice board or the official college portal.",
    "contact": "Please contact your department office or the college reception for official contact details."
}


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/about")
def about():
    return render_template("about.html")


@app.route("/ask", methods=["POST"])
def ask():
    data = request.get_json(silent=True) or request.form
    question = data.get("question", "").strip().lower()

    if not question:
        return jsonify({"answer": "Please type a question first."}), 400

    for keyword, answer in FAQ_ANSWERS.items():
        if keyword in question:
            return jsonify({"answer": answer})

    return jsonify({
        "answer": "I don't have that answer yet. Please ask your department office or try a question about admission, fees, library, hostel, exams or contact details."
    })


if __name__ == "__main__":
    app.run(debug=True)
