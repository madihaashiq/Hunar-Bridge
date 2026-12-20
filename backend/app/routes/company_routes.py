from flask import Blueprint, request
from flask_jwt_extended import jwt_required, get_jwt_identity
from ..utils.responses import api_success

company_bp = Blueprint("company", __name__, url_prefix="/api/companies")


@company_bp.get("/me")
@jwt_required()
def me_resource():
    return api_success("Endpoint active", {"user_id": get_jwt_identity(), "module": "company_routes"})


@company_bp.get("/")
def list_resources():
    return api_success("List retrieved", {"items": [], "module": "company_routes"})
