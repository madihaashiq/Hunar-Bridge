from flask import Blueprint, request
from flask_jwt_extended import create_access_token, create_refresh_token, jwt_required, get_jwt_identity, get_jwt
from ..extensions import db
from ..models.auth import Role, User, UserRole, RefreshToken
from ..models.profiles import StudentProfile, CompanyProfile, CompanyMember, MentorProfile
from ..utils.responses import api_success, api_error

auth_bp = Blueprint("auth", __name__, url_prefix="/api/auth")


@auth_bp.post("/register")
def register():
    payload = request.get_json(silent=True) or {}
    email = (payload.get("email") or "").lower().strip()
    password = payload.get("password") or ""
    full_name = (payload.get("full_name") or "").strip()
    role_name = (payload.get("role") or "Student").strip().capitalize()

    if not email or not password or not full_name:
        return api_error("email, password, and full_name are required", 400)
    if role_name == "Administrator":
        return api_error("Public administrator registration is forbidden", 403)
    if role_name not in {"Student", "Company", "Mentor"}:
        return api_error("Invalid role", 400)
    if User.query.filter_by(email=email).first():
        return api_error("Email is already registered", 409)

    role = Role.query.filter_by(role_name=role_name).first()
    if not role:
        role = Role(role_name=role_name)
        db.session.add(role)
        db.session.flush()

    user = User(email=email, full_name=full_name)
    user.set_password(password)
    db.session.add(user)
    db.session.flush()
    db.session.add(UserRole(user_id=user.user_id, role_id=role.role_id))

    if role_name == "Student":
        db.session.add(StudentProfile(user_id=user.user_id))
    elif role_name == "Company":
        company = CompanyProfile(company_name=payload.get("company_name") or full_name, official_email=email)
        db.session.add(company)
        db.session.flush()
        db.session.add(CompanyMember(company_id=company.company_id, user_id=user.user_id, member_role="Owner"))
    elif role_name == "Mentor":
        db.session.add(MentorProfile(user_id=user.user_id))

    db.session.commit()
    return api_success(
        "Registration successful",
        {"user": {"id": user.user_id, "email": user.email, "full_name": user.full_name, "roles": [role_name]}},
        201,
    )


@auth_bp.post("/login")
def login():
    payload = request.get_json(silent=True) or {}
    email = (payload.get("email") or "").lower().strip()
    password = payload.get("password") or ""
    user = User.query.filter_by(email=email, deleted_at=None).first()
    if not user or not user.check_password(password):
        return api_error("Invalid credentials", 401)
    if not user.is_active:
        return api_error("Account is deactivated", 403)

    roles = user.role_names()
    access_token = create_access_token(identity=str(user.user_id), additional_claims={"roles": roles})
    refresh_token = create_refresh_token(identity=str(user.user_id), additional_claims={"roles": roles})
    return api_success(
        "Login successful",
        {
            "access_token": access_token,
            "refresh_token": refresh_token,
            "user": {"id": user.user_id, "email": user.email, "full_name": user.full_name, "roles": roles},
        },
    )


@auth_bp.post("/refresh")
@jwt_required(refresh=True)
def refresh():
    identity = get_jwt_identity()
    claims = get_jwt()
    access_token = create_access_token(identity=identity, additional_claims={"roles": claims.get("roles", [])})
    return api_success("Token refreshed", {"access_token": access_token})


@auth_bp.get("/me")
@jwt_required()
def me():
    user = User.query.get(int(get_jwt_identity()))
    if not user:
        return api_error("User not found", 404)
    return api_success("Profile retrieved", {"user": {"id": user.user_id, "email": user.email, "full_name": user.full_name, "roles": user.role_names()}})


@auth_bp.post("/logout")
@jwt_required()
def logout():
    jti = get_jwt().get("jti")
    if jti:
        db.session.add(RefreshToken(user_id=int(get_jwt_identity()), jti=jti, is_revoked=True, expires_at=db.func.now()))
        db.session.commit()
    return api_success("Logged out")
