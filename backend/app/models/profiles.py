from ..extensions import db


class StudentProfile(db.Model):
    __tablename__ = "student_profiles"
    student_profile_id = db.Column(db.BigInteger, primary_key=True)
    user_id = db.Column(db.BigInteger, db.ForeignKey("users.user_id"), unique=True, nullable=False)
    headline = db.Column(db.String(200))
    bio = db.Column(db.Text)
    profile_completion_pct = db.Column(db.Integer, default=20, nullable=False)


class CompanyProfile(db.Model):
    __tablename__ = "company_profiles"
    company_id = db.Column(db.BigInteger, primary_key=True)
    company_name = db.Column(db.String(200), nullable=False)
    official_email = db.Column(db.String(255), nullable=False)
    website = db.Column(db.String(300))
    location = db.Column(db.String(200))
    description = db.Column(db.Text)
    verification_status = db.Column(db.String(30), default="Pending", nullable=False)


class CompanyMember(db.Model):
    __tablename__ = "company_members"
    company_member_id = db.Column(db.BigInteger, primary_key=True)
    company_id = db.Column(db.BigInteger, db.ForeignKey("company_profiles.company_id"), nullable=False)
    user_id = db.Column(db.BigInteger, db.ForeignKey("users.user_id"), nullable=False)
    member_role = db.Column(db.String(30), default="Owner", nullable=False)


class MentorProfile(db.Model):
    __tablename__ = "mentor_profiles"
    mentor_profile_id = db.Column(db.BigInteger, primary_key=True)
    user_id = db.Column(db.BigInteger, db.ForeignKey("users.user_id"), unique=True, nullable=False)
    title = db.Column(db.String(150))
    organization = db.Column(db.String(200))
    years_of_experience = db.Column(db.Integer, default=0, nullable=False)
    bio = db.Column(db.Text)
    is_verified = db.Column(db.Boolean, default=False, nullable=False)
