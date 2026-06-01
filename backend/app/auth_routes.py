"""Platform identity API. This is the single login for all Novacept AI tools.

The session cookie set here (signed with the shared SECRET_KEY, named
`novacept_session`, scoped to path `/`) is read directly by every tool backend
mounted on the same domain (e.g. novastudy under /novastudy), giving SSO with no
shared session store.
"""

from datetime import datetime, timezone

from flask import Blueprint, jsonify, request
from sqlalchemy import select
from werkzeug.security import check_password_hash

from .extensions import db
from .auth import (
    check_rate_limit,
    current_user_id,
    login_user,
    logout_user,
    require_auth,
    reset_rate_limit,
    _client_ip,
)
from .models import TestUserid, User

auth_bp = Blueprint("auth", __name__, url_prefix="/api/auth")

# werkzeug check_password_hash returns False for this — blocks password login for test users.
TESTING_UNUSABLE_PASSWORD_HASH = "!"


@auth_bp.route("/ping", methods=["GET"])
def ping():
    return jsonify({"status": "ok", "service": "novacept-identity"})


@auth_bp.route("/login", methods=["POST", "OPTIONS"])
def login():
    if request.method == "OPTIONS":
        return ("", 204)

    payload = request.get_json(silent=True) or {}
    email = (payload.get("email") or "").strip().lower()
    password = payload.get("password") or ""

    if not email or not password:
        return jsonify({"status": "error", "message": "Email and password are required."}), 400

    rate_key = f"login:{_client_ip()}:{email}"
    if not check_rate_limit(rate_key):
        return jsonify({"status": "error", "message": "Too many attempts. Try again later."}), 429

    user = db.session.execute(select(User).where(User.email == email)).scalar_one_or_none()

    if user is None or not user.is_active or not check_password_hash(user.password_hash, password):
        return jsonify({"status": "error", "message": "Invalid credentials."}), 401

    user.last_login_at = datetime.now(timezone.utc)
    db.session.commit()
    reset_rate_limit(rate_key)

    login_user(user.id)
    return jsonify({"status": "ok", "user": {"id": user.id, "email": user.email}})


@auth_bp.route("/login-userid", methods=["POST", "OPTIONS"])
def login_userid():
    """Testing-phase passwordless login. Allows a fixed set of user IDs to create a session.

    This route will be removed before production. It does not bypass the rate limiter.
    """
    if request.method == "OPTIONS":
        return ("", 204)

    payload = request.get_json(silent=True) or {}
    userid = (payload.get("userid") or "").strip()

    if not userid:
        return jsonify({"status": "error", "message": "User ID is required."}), 400

    rate_key = f"login-userid:{_client_ip()}:{userid}"
    if not check_rate_limit(rate_key):
        return jsonify({"status": "error", "message": "Too many attempts. Try again later."}), 429

    allow = db.session.execute(
        select(TestUserid).where(TestUserid.userid == userid, TestUserid.is_active.is_(True))
    ).scalar_one_or_none()
    if allow is None:
        return jsonify({"status": "error", "message": "This User ID is not enabled for testing."}), 401

    # Load the linked user if we already provisioned one; otherwise find-or-create by email
    # and link it back to the allowlist row so future logins are a single lookup.
    user = None
    if allow.user_id is not None:
        user = db.session.get(User, allow.user_id)
    if user is None:
        user = db.session.execute(select(User).where(User.email == userid)).scalar_one_or_none()
        if user is None:
            user = User(
                email=userid,
                password_hash=TESTING_UNUSABLE_PASSWORD_HASH,
                is_active=True,
            )
            db.session.add(user)
            db.session.flush()
        allow.user_id = user.id

    if not user.is_active:
        return jsonify({"status": "error", "message": "Account is disabled."}), 401

    user.last_login_at = datetime.now(timezone.utc)
    db.session.commit()
    reset_rate_limit(rate_key)

    login_user(user.id)
    return jsonify({"status": "ok", "user": {"id": user.id, "email": user.email}})


@auth_bp.route("/logout", methods=["POST", "OPTIONS"])
def logout():
    if request.method == "OPTIONS":
        return ("", 204)
    logout_user()
    return jsonify({"status": "ok"})


@auth_bp.route("/me", methods=["GET"])
@require_auth
def me():
    uid = current_user_id()
    user = db.session.get(User, uid)
    if user is None or not user.is_active:
        logout_user()
        return jsonify({"status": "error", "message": "Session invalid."}), 401
    return jsonify({"status": "ok", "user": {"id": user.id, "email": user.email}})
