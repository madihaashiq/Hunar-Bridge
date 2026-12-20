from datetime import datetime
from ..extensions import db


class MentorAssignment(db.Model):
    __tablename__ = "mentor_assignments"
    assignment_id = db.Column(db.BigInteger, primary_key=True)
    project_id = db.Column(db.BigInteger, db.ForeignKey("projects.project_id"), nullable=False)
    mentor_profile_id = db.Column(db.BigInteger, db.ForeignKey("mentor_profiles.mentor_profile_id"), nullable=False)
    assigned_by_user_id = db.Column(db.BigInteger, nullable=False)


class MentorshipSession(db.Model):
    __tablename__ = "mentorship_sessions"
    session_id = db.Column(db.BigInteger, primary_key=True)
    assignment_id = db.Column(db.BigInteger, db.ForeignKey("mentor_assignments.assignment_id"), nullable=False)
    topic = db.Column(db.String(200), nullable=False)
    scheduled_at = db.Column(db.DateTime, nullable=False)
    meeting_url = db.Column(db.String(500))
    notes = db.Column(db.Text)


class ProjectSubmission(db.Model):
    __tablename__ = "project_submissions"
    submission_id = db.Column(db.BigInteger, primary_key=True)
    project_id = db.Column(db.BigInteger, db.ForeignKey("projects.project_id"), nullable=False)
    submitted_by_user_id = db.Column(db.BigInteger, db.ForeignKey("users.user_id"), nullable=False)
    repository_url = db.Column(db.String(500), nullable=False)
    demo_url = db.Column(db.String(500))
    summary = db.Column(db.Text, nullable=False)
    status = db.Column(db.String(30), default="Submitted", nullable=False)
    version_number = db.Column(db.Integer, default=1, nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow, nullable=False)


class SubmissionReview(db.Model):
    __tablename__ = "submission_reviews"
    review_id = db.Column(db.BigInteger, primary_key=True)
    submission_id = db.Column(db.BigInteger, db.ForeignKey("project_submissions.submission_id"), nullable=False)
    reviewer_user_id = db.Column(db.BigInteger, nullable=False)
    reviewer_role = db.Column(db.String(30), nullable=False)
    decision = db.Column(db.String(30), nullable=False)
    score = db.Column(db.Numeric(5, 2))
    feedback = db.Column(db.Text)
