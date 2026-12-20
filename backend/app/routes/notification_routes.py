from flask import Blueprint, request
from flask_jwt_extended import jwt_required, get_jwt_identity
from ..utils.responses import api_success

notification_bp = Blueprint("notification", __name__, url_prefix="/api/notifications")


@notification_bp.get("/me")
@jwt_required()
def me_resource():
    return api_success("Endpoint active", {"user_id": get_jwt_identity(), "module": "notification_routes"})


@notification_bp.get("/")
def list_resources():
    return api_success("List retrieved", {"items": [], "module": "notification_routes"})
