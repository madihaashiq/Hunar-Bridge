from flask import Blueprint, request
from flask_jwt_extended import jwt_required, get_jwt_identity
from ..utils.responses import api_success

team_bp = Blueprint("team", __name__, url_prefix="/api/teams")


@team_bp.get("/me")
@jwt_required()
def me_resource():
    return api_success("Endpoint active", {"user_id": get_jwt_identity(), "module": "team_routes"})


@team_bp.get("/")
def list_resources():
    return api_success("List retrieved", {"items": [], "module": "team_routes"})
