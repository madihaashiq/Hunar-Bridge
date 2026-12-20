from datetime import datetime
from ..extensions import db


class Project(db.Model):
    __tablename__ = "projects"
    project_id = db.Column(db.BigInteger, primary_key=True)
    company_id = db.Column(db.BigInteger, db.ForeignKey("company_profiles.company_id"), nullable=False)
    title = db.Column(db.String(220), nullable=False)
    summary = db.Column(db.String(600), nullable=False)
    description = db.Column(db.Text, nullable=False)
    difficulty = db.Column(db.String(30), default="Intermediate", nullable=False)
    participation_type = db.Column(db.String(30), default="Individual", nullable=False)
    required_students = db.Column(db.Integer, default=1, nullable=False)
    is_paid = db.Column(db.Boolean, default=False, nullable=False)
    budget = db.Column(db.Numeric(12, 2))
    deadline = db.Column(db.DateTime)
    status = db.Column(db.String(30), default="Draft", nullable=False)
    moderation_status = db.Column(db.String(30), default="Pending", nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow, nullable=False)


class ProjectMilestone(db.Model):
    __tablename__ = "project_milestones"
    milestone_id = db.Column(db.BigInteger, primary_key=True)
    project_id = db.Column(db.BigInteger, db.ForeignKey("projects.project_id"), nullable=False)
    title = db.Column(db.String(200), nullable=False)
    description = db.Column(db.Text)
    sequence_order = db.Column(db.Integer, default=1, nullable=False)


class ProjectBookmark(db.Model):
    __tablename__ = "project_bookmarks"
    bookmark_id = db.Column(db.BigInteger, primary_key=True)
    project_id = db.Column(db.BigInteger, db.ForeignKey("projects.project_id"), nullable=False)
    user_id = db.Column(db.BigInteger, db.ForeignKey("users.user_id"), nullable=False)
