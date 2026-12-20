from functools import wraps
from flask_jwt_extended import verify_jwt_in_request, get_jwt
from ..utils.responses import api_error


def roles_required(*allowed_roles):
    def decorator(fn):
        @wraps(fn)
        def wrapper(*args, **kwargs):
            verify_jwt_in_request()
            claims = get_jwt()
            user_roles = set(claims.get("roles", []))
            if not user_roles.intersection(set(allowed_roles)):
                return api_error("Insufficient role permissions", 403)
            return fn(*args, **kwargs)
        return wrapper
    return decorator
