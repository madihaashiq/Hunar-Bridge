from flask import Blueprint, request
from flask_jwt_extended import jwt_required, get_jwt_identity
from ..utils.responses import api_success

student_bp = Blueprint("student", __name__, url_prefix="/api/students")


@student_bp.get("/me")
@jwt_required()
def me_resource():
    return api_success("Endpoint active", {"user_id": get_jwt_identity(), "module": "student_routes"})


@student_bp.get("/")
def list_resources():
    return api_success("List retrieved", {"items": [], "module": "student_routes"})
