from datetime import datetime
from ..extensions import db


class StudentPortfolio(db.Model):
    __tablename__ = "student_portfolios"
    portfolio_id = db.Column(db.BigInteger, primary_key=True)
    student_profile_id = db.Column(db.BigInteger, db.ForeignKey("student_profiles.student_profile_id"), unique=True, nullable=False)
    headline = db.Column(db.String(200))
    summary = db.Column(db.Text)
    is_public = db.Column(db.Boolean, default=False, nullable=False)


class PortfolioShare(db.Model):
    __tablename__ = "portfolio_shares"
    share_id = db.Column(db.BigInteger, primary_key=True)
    portfolio_id = db.Column(db.BigInteger, db.ForeignKey("student_portfolios.portfolio_id"), nullable=False)
    share_token = db.Column(db.String(128), unique=True, nullable=False)
    is_active = db.Column(db.Boolean, default=True, nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow, nullable=False)


class Certificate(db.Model):
    __tablename__ = "certificates"
    certificate_id = db.Column(db.BigInteger, primary_key=True)
    portfolio_id = db.Column(db.BigInteger, db.ForeignKey("student_portfolios.portfolio_id"), nullable=False)
    project_id = db.Column(db.BigInteger, nullable=False)
    certificate_code = db.Column(db.String(64), unique=True, nullable=False)
