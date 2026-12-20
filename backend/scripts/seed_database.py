import os
import sys
from dotenv import load_dotenv

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))
load_dotenv()

from app import create_app
from app.extensions import db
from app.models.auth import Role

app = create_app()
with app.app_context():
    for role_name, desc in [
        ("Student", "University student participant"),
        ("Company", "Industry partner organization"),
        ("Mentor", "Industry or academic mentor"),
        ("Administrator", "Platform administrator"),
    ]:
        if not Role.query.filter_by(role_name=role_name).first():
            db.session.add(Role(role_name=role_name, description=desc))
    db.session.commit()
    print("Core roles verified/seeded.")
