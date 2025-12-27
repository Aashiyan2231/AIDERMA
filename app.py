import os
from dotenv import load_dotenv
from flask import Flask, render_template, request, jsonify
import requests
from flask_cors import CORS

load_dotenv()

app = Flask(__name__)
CORS(app)

GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")

# ----------------- ROUTES FOR PAGES -----------------

@app.route("/")
def login_page():
    return render_template("login.html")

@app.route("/signup")
def signup_page():
    return render_template("signup.html")

@app.route("/chatbot")
def chatbot_page():
    return render_template("chatbot.html")

# ----------------- CHAT API -----------------

@app.route("/chat", methods=["POST"])
def chat():
    try:
        user_message = request.json.get("message", "").strip()
        if not user_message:
            return jsonify({"response": "Please describe your skin issue clearly."}), 400

        url = f"https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key={GEMINI_API_KEY}"

        headers = {"Content-Type": "application/json"}

        data = {
            "contents": [{
                "parts": [{
                    "text": f"You are DermaCare, a dermatologist assistant. Help with this issue:\n{user_message}"
                }]
            }]
        }

        res = requests.post(url, headers=headers, json=data)

        if res.status_code != 200:
            return jsonify({"response": f"Gemini API Error: {res.text}"}), 500

        result = res.json()

        reply = result["candidates"][0]["content"]["parts"][0]["text"]

        return jsonify({"response": reply})

    except Exception as e:
        return jsonify({"response": str(e)}), 500


if __name__ == "__main__":
    app.run(debug=True)
