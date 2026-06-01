import os
import re
import smtplib
from datetime import datetime, timezone, timedelta
from email.message import EmailMessage
from pathlib import Path

from dotenv import load_dotenv
from flask import Flask, jsonify, request

from .core_assistant import generate_briefing
from .extensions import db, migrate

load_dotenv()

EMAIL_PATTERN = re.compile(r"^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$")


def _sanitize_header_value(value):
    return (value or "").replace("\r", "").replace("\n", "").strip()


def _send_early_access_email(user_email, user_name):
    smtp_host = os.getenv("SMTP_HOST")
    smtp_port = int(os.getenv("SMTP_PORT", "587"))
    smtp_username = os.getenv("SMTP_USERNAME")
    smtp_password = os.getenv("SMTP_PASSWORD")
    smtp_use_tls = os.getenv("SMTP_USE_TLS", "1") != "0"
    from_email = os.getenv("SMTP_FROM_EMAIL")
    from_name = os.getenv("SMTP_FROM_NAME", "Novacept AI")
    reply_to = os.getenv("EARLY_ACCESS_REPLY_TO", from_email or "")
    notify_email = os.getenv("EARLY_ACCESS_NOTIFY_EMAIL", "")

    if not smtp_host or not smtp_username or not smtp_password or not from_email:
        return False, "Email service is not configured yet."

    user_email = _sanitize_header_value(user_email)
    user_name = _sanitize_header_value(user_name)

    confirmation = EmailMessage()
    confirmation["Subject"] = "Novacept AI Early Access Registration"
    confirmation["From"] = f"{_sanitize_header_value(from_name)} <{_sanitize_header_value(from_email)}>"
    confirmation["To"] = user_email
    if reply_to:
        confirmation["Reply-To"] = _sanitize_header_value(reply_to)

    greeting_name = user_name if user_name else "there"
    confirmation.set_content(
        f"""Hi {greeting_name},

You are now registered for Novacept AI Early Access.

Thank you for signing up. We will notify you first when platform access opens.

Regards,
Novacept AI Team
"""
    )

    notify_message = None
    if notify_email:
        notify_message = EmailMessage()
        notify_message["Subject"] = "New Early Access Signup"
        notify_message["From"] = f"{_sanitize_header_value(from_name)} <{_sanitize_header_value(from_email)}>"
        notify_message["To"] = _sanitize_header_value(notify_email)
        notify_message.set_content(
            f"""New early access signup received.

Name: {user_name or '(not provided)'}
Email: {user_email}
Time (UTC): {datetime.now(timezone.utc).isoformat()}
"""
        )

    with smtplib.SMTP(smtp_host, smtp_port, timeout=20) as smtp:
        if smtp_use_tls:
            smtp.starttls()
        smtp.login(smtp_username, smtp_password)
        smtp.send_message(confirmation)
        if notify_message:
            smtp.send_message(notify_message)

    return True, "You are registered. You will be among the first to access the platform."


def _log_early_access_signup(user_name, user_email):
    logs_dir = Path(__file__).resolve().parents[1] / "logs"
    logs_dir.mkdir(parents=True, exist_ok=True)
    signup_file = logs_dir / "early_access_signups.csv"

    line = f'{datetime.now(timezone.utc).isoformat()},{user_name.replace(",", " ")},{user_email.replace(",", " ")}\n'
    if not signup_file.exists():
        signup_file.write_text("timestamp_utc,name,email\n", encoding="utf-8")
    with signup_file.open("a", encoding="utf-8") as handle:
        handle.write(line)


def create_app():
    app = Flask(__name__)

    # --- Identity / session config --------------------------------------------
    secret_key = os.getenv("SECRET_KEY")
    if not secret_key:
        if os.getenv("FLASK_ENV") == "production":
            raise RuntimeError("SECRET_KEY must be set in production")
        secret_key = "dev-insecure-change-me"
    app.config["SECRET_KEY"] = secret_key

    app.config["SQLALCHEMY_DATABASE_URI"] = os.getenv(
        "DATABASE_URL",
        "postgresql+psycopg://novastudy_app:password@127.0.0.1:5432/novastudy_db",
    )
    app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False

    is_prod = os.getenv("FLASK_ENV") == "production"
    # Cookie is scoped to "/" and shares name + SECRET_KEY with every tool backend
    # on this domain, so a single sign-in is valid across the platform and tools.
    app.config.update(
        SESSION_COOKIE_HTTPONLY=True,
        SESSION_COOKIE_SAMESITE="Lax",
        SESSION_COOKIE_SECURE=is_prod,
        SESSION_COOKIE_NAME="novacept_session",
        SESSION_COOKIE_PATH="/",
        PERMANENT_SESSION_LIFETIME=timedelta(days=7),
    )

    db.init_app(app)
    migrate.init_app(
        app, db, directory=str(Path(__file__).resolve().parents[1] / "migrations")
    )

    from .models import TestUserid, User  # noqa: F401
    from .auth_routes import auth_bp
    app.register_blueprint(auth_bp)

    allowed_origins = {
        origin.strip()
        for origin in os.getenv("CORS_ORIGINS", "http://localhost:5173,http://localhost:3000").split(",")
        if origin.strip()
    }

    @app.after_request
    def add_cors_headers(response):
        origin = request.headers.get("Origin")
        if origin and origin in allowed_origins:
            response.headers["Access-Control-Allow-Origin"] = origin
            response.headers["Access-Control-Allow-Credentials"] = "true"
            response.headers["Vary"] = "Origin"
        response.headers["Access-Control-Allow-Headers"] = "Content-Type"
        response.headers["Access-Control-Allow-Methods"] = "GET, POST, OPTIONS"
        return response

    @app.route('/api/health')
    def health():
        return jsonify({"status": "healthy", "service": "backend"})

    @app.route('/api/core/respond', methods=['POST', 'OPTIONS'])
    def core_respond():
        if request.method == 'OPTIONS':
            return ("", 204)

        payload = request.get_json(silent=True) or {}
        query = (payload.get("query") or "").strip()
        session_id = (payload.get("session_id") or "default-session").strip()

        result = generate_briefing(query=query, session_id=session_id)
        return jsonify(result)

    @app.route('/api/early-access/register', methods=['POST', 'OPTIONS'])
    def register_early_access():
        if request.method == 'OPTIONS':
            return ("", 204)

        payload = request.get_json(silent=True) or {}
        name = (payload.get("name") or "").strip()
        email = (payload.get("email") or "").strip().lower()

        if not email or not EMAIL_PATTERN.match(email):
            return jsonify({"status": "error", "message": "Please enter a valid email address."}), 400

        _log_early_access_signup(name, email)

        try:
            sent, message = _send_early_access_email(email, name)
            if not sent:
                return jsonify({"status": "ok", "message": "You are registered. We will notify you as soon as early access opens."})
            return jsonify({"status": "ok", "message": message})
        except Exception:
            return jsonify({"status": "ok", "message": "You are registered. We will notify you as soon as early access opens."})

    return app
