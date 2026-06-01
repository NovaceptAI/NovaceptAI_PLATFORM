import time
from collections import defaultdict, deque
from functools import wraps
from threading import Lock

from flask import jsonify, request, session

# Shared session key — novastudy reads the same key from the same signed cookie.
SESSION_KEY = "novacept_uid"

RATE_WINDOW_SECONDS = 15 * 60
RATE_MAX_ATTEMPTS = 5

_attempts: dict[str, deque] = defaultdict(deque)
_attempts_lock = Lock()


def _client_ip() -> str:
    xff = request.headers.get("X-Forwarded-For", "")
    if xff:
        return xff.split(",")[0].strip()
    return request.remote_addr or "unknown"


def check_rate_limit(key: str) -> bool:
    now = time.time()
    cutoff = now - RATE_WINDOW_SECONDS
    with _attempts_lock:
        bucket = _attempts[key]
        while bucket and bucket[0] < cutoff:
            bucket.popleft()
        if len(bucket) >= RATE_MAX_ATTEMPTS:
            return False
        bucket.append(now)
    return True


def reset_rate_limit(key: str) -> None:
    with _attempts_lock:
        _attempts.pop(key, None)


def current_user_id() -> int | None:
    uid = session.get(SESSION_KEY)
    return int(uid) if uid is not None else None


def login_user(user_id: int) -> None:
    session.clear()
    session[SESSION_KEY] = int(user_id)
    session.permanent = True


def logout_user() -> None:
    session.pop(SESSION_KEY, None)


def require_auth(fn):
    @wraps(fn)
    def wrapper(*args, **kwargs):
        if current_user_id() is None:
            return jsonify({"status": "error", "message": "Authentication required."}), 401
        return fn(*args, **kwargs)

    return wrapper
