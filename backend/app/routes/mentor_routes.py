from flask import Blueprint, request
from flask_jwt_extended import jwt_required, get_jwt_identity
from ..utils.responses import api_success

mentor_bp = Blueprint("mentor", __name__, url_prefix="/api/mentors")


@mentor_bp.get("/me")
@jwt_required()
def me_resource():
    return api_success("Endpoint active", {"user_id": get_jwt_identity(), "module": "mentor_routes"})


@mentor_bp.get("/")
def list_resources():
    return api_success("List retrieved", {"items": [], "module": "mentor_routes"})
