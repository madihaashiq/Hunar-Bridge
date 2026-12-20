import argparse
import os
import sys
from dotenv import load_dotenv

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))
load_dotenv()

from app import create_app
from app.extensions import db
from app.models.auth import Role, User, UserRole

parser = argparse.ArgumentParser(description="Create a Hunar Bridge Administrator account")
parser.add_argument("--email", required=True)
parser.add_argument("--name", required=True)
parser.add_argument("--password", required=True)
args = parser.parse_args()

app = create_app()
with app.app_context():
    existing = User.query.filter_by(email=args.email.lower().strip()).first()
    if existing:
        print("User already exists.")
        sys.exit(1)

    admin_role = Role.query.filter_by(role_name="Administrator").first()
    if not admin_role:
        admin_role = Role(role_name="Administrator", description="Platform administrator")
        db.session.add(admin_role)
        db.session.flush()

    user = User(email=args.email.lower().strip(), full_name=args.name.strip(), is_email_verified=True)
    user.set_password(args.password)
    db.session.add(user)
    db.session.flush()
    db.session.add(UserRole(user_id=user.user_id, role_id=admin_role.role_id))
    db.session.commit()
    print(f"Administrator created: {user.email}")
