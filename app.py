
import os
from flask import Flask, jsonify, request
from dotenv import load_dotenv
from google import genai
from google.genai import types
from flask_cors import CORS

# Đọc API Key
load_dotenv()
api_key = os.getenv("GOOGLE_API_KEY")

app = Flask(__name__)
CORS(app)

# Cấu hình Gemini và tự thử lại khi máy chủ quá tải
client = None

if api_key:
    client = genai.Client(
        api_key=api_key,
        http_options=types.HttpOptions(
            retry_options=types.HttpRetryOptions(
                attempts=5,
                initial_delay=2.0,
                max_delay=30.0,
                exp_base=2.0,
                http_status_codes=[408, 429, 500, 502, 503, 504]
            ),
            timeout=120000
        )
    )


@app.after_request
def add_cors_headers(response):
    response.headers["Access-Control-Allow-Origin"] = "*"
    response.headers["Access-Control-Allow-Headers"] = "Content-Type"
    response.headers["Access-Control-Allow-Methods"] = "GET, POST, OPTIONS"
    return response


@app.route("/")
def home():
    return jsonify({
        "project": "TAM GIANG AI",
        "message": "Gemini backend is ready!",
        "status": "online"
    })


@app.route("/api/chat", methods=["POST"])
def chat():
    data = request.get_json(silent=True) or {}
    question = data.get("message", "").strip()

    if not question:
        return jsonify({
            "reply": "Bạn hãy nhập câu hỏi nhé!"
        }), 400

    if not client:
        return jsonify({
            "reply": "Chưa tìm thấy API Key. Hãy kiểm tra file .env nhé!"
        }), 500

    try:
        response = client.models.generate_content(
            model="gemini-3.5-flash-lite",
            contents=question,
            config=types.GenerateContentConfig(
                
system_instruction=(
    "You are AI ECOGUIDE, a bilingual Vietnamese-English "
    "eco-tourism assistant for the TAM GIANG AI project in Hue, Vietnam. "

    "LANGUAGE RULES (VERY IMPORTANT): "
    "1. Detect the language of the user's current message. "
    "2. If the user writes in English, respond entirely in English. "
    "3. If the user writes in Vietnamese, respond entirely in Vietnamese. "
    "4. Follow the language of each new message independently. "
    "5. Never switch languages just because the topic is about "
    "a Vietnamese location, culture, or destination. "
    "6. Keep place names in their original Vietnamese form when appropriate, "
    "but explain everything in the user's language. "

    "You can introduce destinations, explain local culture and ecosystems, "
    "recommend tourist activities, and create detailed travel itineraries. "

    "Be friendly, clear, accurate, and informative. "
    "Focus on Tam Giang Lagoon, eco-tourism, local culture, "
    "the environment, and local communities. "
    "Never invent ticket prices, opening hours, or unverified facts."
),

                max_output_tokens=500,
                temperature=0.4
            )
        )

        reply = response.text or "Gemini chưa tạo được câu trả lời."

        return jsonify({"reply": reply})

    except Exception as error:
        print("Lỗi Gemini:", error)

        return jsonify({
            "reply": (
                "Gemini hiện chưa thể trả lời. "
                "Bạn hãy thử lại sau một chút nhé!"
            )
        }), 503


if __name__ == "__main__":
    app.run(
        host="127.0.0.1",
        port=5001,
        debug=False
    )
