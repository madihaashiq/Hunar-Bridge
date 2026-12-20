from datetime import datetime
from ..extensions import db


class ProjectTeam(db.Model):
    __tablename__ = "project_teams"
    team_id = db.Column(db.BigInteger, primary_key=True)
    name = db.Column(db.String(150), nullable=False)
    leader_user_id = db.Column(db.BigInteger, db.ForeignKey("users.user_id"), nullable=False)


class ProjectTeamMember(db.Model):
    __tablename__ = "project_team_members"
    member_id = db.Column(db.BigInteger, primary_key=True)
    team_id = db.Column(db.BigInteger, db.ForeignKey("project_teams.team_id"), nullable=False)
    user_id = db.Column(db.BigInteger, db.ForeignKey("users.user_id"), nullable=False)
    role_in_team = db.Column(db.String(50), default="Member", nullable=False)


class TeamInvitation(db.Model):
    __tablename__ = "team_invitations"
    invitation_id = db.Column(db.BigInteger, primary_key=True)
    team_id = db.Column(db.BigInteger, db.ForeignKey("project_teams.team_id"), nullable=False)
    invitee_user_id = db.Column(db.BigInteger, db.ForeignKey("users.user_id"), nullable=False)
    invited_by_user_id = db.Column(db.BigInteger, nullable=False)
    status = db.Column(db.String(20), default="Pending", nullable=False)


class ProjectApplication(db.Model):
    __tablename__ = "project_applications"
    application_id = db.Column(db.BigInteger, primary_key=True)
    project_id = db.Column(db.BigInteger, db.ForeignKey("projects.project_id"), nullable=False)
    applicant_user_id = db.Column(db.BigInteger, db.ForeignKey("users.user_id"), nullable=False)
    team_id = db.Column(db.BigInteger, db.ForeignKey("project_teams.team_id"))
    cover_letter = db.Column(db.Text)
    status = db.Column(db.String(30), default="Submitted", nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow, nullable=False)
