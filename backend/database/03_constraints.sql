/* ============================================================================
   03_constraints.sql — Foreign Keys & Check Constraints for HunarBridgeDB
   ============================================================================ */
USE [HunarBridgeDB];
GO

ALTER TABLE dbo.user_roles ADD CONSTRAINT FK_user_roles_user FOREIGN KEY (user_id) REFERENCES dbo.users(user_id);
ALTER TABLE dbo.user_roles ADD CONSTRAINT FK_user_roles_role FOREIGN KEY (role_id) REFERENCES dbo.roles(role_id);
ALTER TABLE dbo.user_sessions ADD CONSTRAINT FK_user_sessions_user FOREIGN KEY (user_id) REFERENCES dbo.users(user_id);
ALTER TABLE dbo.email_verification_tokens ADD CONSTRAINT FK_email_tokens_user FOREIGN KEY (user_id) REFERENCES dbo.users(user_id);
ALTER TABLE dbo.password_reset_tokens ADD CONSTRAINT FK_reset_tokens_user FOREIGN KEY (user_id) REFERENCES dbo.users(user_id);
ALTER TABLE dbo.refresh_tokens ADD CONSTRAINT FK_refresh_tokens_user FOREIGN KEY (user_id) REFERENCES dbo.users(user_id);

ALTER TABLE dbo.student_profiles ADD CONSTRAINT FK_student_profiles_user FOREIGN KEY (user_id) REFERENCES dbo.users(user_id);
ALTER TABLE dbo.student_profiles ADD CONSTRAINT FK_student_profiles_univ FOREIGN KEY (university_id) REFERENCES dbo.universities(university_id);
ALTER TABLE dbo.student_education ADD CONSTRAINT FK_student_edu_profile FOREIGN KEY (student_profile_id) REFERENCES dbo.student_profiles(student_profile_id);
ALTER TABLE dbo.student_development_fields ADD CONSTRAINT FK_sdf_profile FOREIGN KEY (student_profile_id) REFERENCES dbo.student_profiles(student_profile_id);
ALTER TABLE dbo.student_development_fields ADD CONSTRAINT FK_sdf_field FOREIGN KEY (field_id) REFERENCES dbo.development_fields(field_id);
ALTER TABLE dbo.student_skills ADD CONSTRAINT FK_ss_profile FOREIGN KEY (student_profile_id) REFERENCES dbo.student_profiles(student_profile_id);
ALTER TABLE dbo.student_skills ADD CONSTRAINT FK_ss_skill FOREIGN KEY (skill_id) REFERENCES dbo.skills(skill_id);
ALTER TABLE dbo.student_certifications ADD CONSTRAINT FK_sc_profile FOREIGN KEY (student_profile_id) REFERENCES dbo.student_profiles(student_profile_id);
ALTER TABLE dbo.student_experience ADD CONSTRAINT FK_se_profile FOREIGN KEY (student_profile_id) REFERENCES dbo.student_profiles(student_profile_id);
ALTER TABLE dbo.student_social_links ADD CONSTRAINT FK_ssl_profile FOREIGN KEY (student_profile_id) REFERENCES dbo.student_profiles(student_profile_id);
ALTER TABLE dbo.student_resume_files ADD CONSTRAINT FK_srf_profile FOREIGN KEY (student_profile_id) REFERENCES dbo.student_profiles(student_profile_id);

ALTER TABLE dbo.company_profiles ADD CONSTRAINT FK_company_industry FOREIGN KEY (industry_id) REFERENCES dbo.industries(industry_id);
ALTER TABLE dbo.company_members ADD CONSTRAINT FK_cm_company FOREIGN KEY (company_id) REFERENCES dbo.company_profiles(company_id);
ALTER TABLE dbo.company_members ADD CONSTRAINT FK_cm_user FOREIGN KEY (user_id) REFERENCES dbo.users(user_id);
ALTER TABLE dbo.company_verifications ADD CONSTRAINT FK_cv_company FOREIGN KEY (company_id) REFERENCES dbo.company_profiles(company_id);
ALTER TABLE dbo.company_documents ADD CONSTRAINT FK_cd_company FOREIGN KEY (company_id) REFERENCES dbo.company_profiles(company_id);
ALTER TABLE dbo.company_social_links ADD CONSTRAINT FK_csl_company FOREIGN KEY (company_id) REFERENCES dbo.company_profiles(company_id);

ALTER TABLE dbo.mentor_profiles ADD CONSTRAINT FK_mentor_user FOREIGN KEY (user_id) REFERENCES dbo.users(user_id);
ALTER TABLE dbo.mentor_expertise ADD CONSTRAINT FK_me_mentor FOREIGN KEY (mentor_profile_id) REFERENCES dbo.mentor_profiles(mentor_profile_id);
ALTER TABLE dbo.mentor_expertise ADD CONSTRAINT FK_me_skill FOREIGN KEY (skill_id) REFERENCES dbo.skills(skill_id);
ALTER TABLE dbo.mentor_experience ADD CONSTRAINT FK_mexp_mentor FOREIGN KEY (mentor_profile_id) REFERENCES dbo.mentor_profiles(mentor_profile_id);
ALTER TABLE dbo.mentor_availability ADD CONSTRAINT FK_mavail_mentor FOREIGN KEY (mentor_profile_id) REFERENCES dbo.mentor_profiles(mentor_profile_id);

ALTER TABLE dbo.projects ADD CONSTRAINT FK_projects_company FOREIGN KEY (company_id) REFERENCES dbo.company_profiles(company_id);
ALTER TABLE dbo.projects ADD CONSTRAINT FK_projects_category FOREIGN KEY (category_id) REFERENCES dbo.project_categories(category_id);
ALTER TABLE dbo.project_development_fields ADD CONSTRAINT FK_pdf_project FOREIGN KEY (project_id) REFERENCES dbo.projects(project_id);
ALTER TABLE dbo.project_development_fields ADD CONSTRAINT FK_pdf_field FOREIGN KEY (field_id) REFERENCES dbo.development_fields(field_id);
ALTER TABLE dbo.project_required_skills ADD CONSTRAINT FK_prs_project FOREIGN KEY (project_id) REFERENCES dbo.projects(project_id);
ALTER TABLE dbo.project_required_skills ADD CONSTRAINT FK_prs_skill FOREIGN KEY (skill_id) REFERENCES dbo.skills(skill_id);
ALTER TABLE dbo.project_documents ADD CONSTRAINT FK_pdoc_project FOREIGN KEY (project_id) REFERENCES dbo.projects(project_id);
ALTER TABLE dbo.project_milestones ADD CONSTRAINT FK_pm_project FOREIGN KEY (project_id) REFERENCES dbo.projects(project_id);
ALTER TABLE dbo.project_status_history ADD CONSTRAINT FK_psh_project FOREIGN KEY (project_id) REFERENCES dbo.projects(project_id);
ALTER TABLE dbo.project_bookmarks ADD CONSTRAINT FK_pb_project FOREIGN KEY (project_id) REFERENCES dbo.projects(project_id);
ALTER TABLE dbo.project_bookmarks ADD CONSTRAINT FK_pb_user FOREIGN KEY (user_id) REFERENCES dbo.users(user_id);

ALTER TABLE dbo.project_teams ADD CONSTRAINT FK_teams_leader FOREIGN KEY (leader_user_id) REFERENCES dbo.users(user_id);
ALTER TABLE dbo.project_team_members ADD CONSTRAINT FK_ptm_team FOREIGN KEY (team_id) REFERENCES dbo.project_teams(team_id);
ALTER TABLE dbo.project_team_members ADD CONSTRAINT FK_ptm_user FOREIGN KEY (user_id) REFERENCES dbo.users(user_id);
ALTER TABLE dbo.team_invitations ADD CONSTRAINT FK_ti_team FOREIGN KEY (team_id) REFERENCES dbo.project_teams(team_id);
ALTER TABLE dbo.team_invitations ADD CONSTRAINT FK_ti_invitee FOREIGN KEY (invitee_user_id) REFERENCES dbo.users(user_id);

ALTER TABLE dbo.project_applications ADD CONSTRAINT FK_pa_project FOREIGN KEY (project_id) REFERENCES dbo.projects(project_id);
ALTER TABLE dbo.project_applications ADD CONSTRAINT FK_pa_user FOREIGN KEY (applicant_user_id) REFERENCES dbo.users(user_id);
ALTER TABLE dbo.project_applications ADD CONSTRAINT FK_pa_team FOREIGN KEY (team_id) REFERENCES dbo.project_teams(team_id);
ALTER TABLE dbo.team_applications ADD CONSTRAINT FK_ta_app FOREIGN KEY (application_id) REFERENCES dbo.project_applications(application_id);
ALTER TABLE dbo.application_skills ADD CONSTRAINT FK_as_app FOREIGN KEY (application_id) REFERENCES dbo.project_applications(application_id);
ALTER TABLE dbo.application_status_history ADD CONSTRAINT FK_ash_app FOREIGN KEY (application_id) REFERENCES dbo.project_applications(application_id);
ALTER TABLE dbo.application_documents ADD CONSTRAINT FK_ad_app FOREIGN KEY (application_id) REFERENCES dbo.project_applications(application_id);

ALTER TABLE dbo.project_participants ADD CONSTRAINT FK_pp_project FOREIGN KEY (project_id) REFERENCES dbo.projects(project_id);
ALTER TABLE dbo.project_participants ADD CONSTRAINT FK_pp_user FOREIGN KEY (user_id) REFERENCES dbo.users(user_id);
ALTER TABLE dbo.mentor_assignments ADD CONSTRAINT FK_ma_project FOREIGN KEY (project_id) REFERENCES dbo.projects(project_id);
ALTER TABLE dbo.mentor_assignments ADD CONSTRAINT FK_ma_mentor FOREIGN KEY (mentor_profile_id) REFERENCES dbo.mentor_profiles(mentor_profile_id);
ALTER TABLE dbo.mentorship_sessions ADD CONSTRAINT FK_ms_assignment FOREIGN KEY (assignment_id) REFERENCES dbo.mentor_assignments(assignment_id);
ALTER TABLE dbo.project_submissions ADD CONSTRAINT FK_psub_project FOREIGN KEY (project_id) REFERENCES dbo.projects(project_id);
ALTER TABLE dbo.project_submissions ADD CONSTRAINT FK_psub_user FOREIGN KEY (submitted_by_user_id) REFERENCES dbo.users(user_id);
ALTER TABLE dbo.submission_versions ADD CONSTRAINT FK_sv_sub FOREIGN KEY (submission_id) REFERENCES dbo.project_submissions(submission_id);
ALTER TABLE dbo.submission_files ADD CONSTRAINT FK_sf_sub FOREIGN KEY (submission_id) REFERENCES dbo.project_submissions(submission_id);
ALTER TABLE dbo.submission_reviews ADD CONSTRAINT FK_sr_sub FOREIGN KEY (submission_id) REFERENCES dbo.project_submissions(submission_id);

ALTER TABLE dbo.student_portfolios ADD CONSTRAINT FK_sp_profile FOREIGN KEY (student_profile_id) REFERENCES dbo.student_profiles(student_profile_id);
ALTER TABLE dbo.portfolio_projects ADD CONSTRAINT FK_pop_portfolio FOREIGN KEY (portfolio_id) REFERENCES dbo.student_portfolios(portfolio_id);
ALTER TABLE dbo.portfolio_projects ADD CONSTRAINT FK_pop_project FOREIGN KEY (project_id) REFERENCES dbo.projects(project_id);
ALTER TABLE dbo.verified_skills ADD CONSTRAINT FK_vs_portfolio FOREIGN KEY (portfolio_id) REFERENCES dbo.student_portfolios(portfolio_id);
ALTER TABLE dbo.certificates ADD CONSTRAINT FK_cert_portfolio FOREIGN KEY (portfolio_id) REFERENCES dbo.student_portfolios(portfolio_id);
ALTER TABLE dbo.portfolio_shares ADD CONSTRAINT FK_psh_portfolio FOREIGN KEY (portfolio_id) REFERENCES dbo.student_portfolios(portfolio_id);

ALTER TABLE dbo.knowledge_documents ADD CONSTRAINT FK_kd_user FOREIGN KEY (uploaded_by_user_id) REFERENCES dbo.users(user_id);
ALTER TABLE dbo.document_processing_jobs ADD CONSTRAINT FK_dpj_doc FOREIGN KEY (document_id) REFERENCES dbo.knowledge_documents(document_id);
ALTER TABLE dbo.document_chunks_metadata ADD CONSTRAINT FK_dcm_doc FOREIGN KEY (document_id) REFERENCES dbo.knowledge_documents(document_id);
ALTER TABLE dbo.ai_conversations ADD CONSTRAINT FK_aic_user FOREIGN KEY (user_id) REFERENCES dbo.users(user_id);
ALTER TABLE dbo.ai_messages ADD CONSTRAINT FK_aim_conv FOREIGN KEY (conversation_id) REFERENCES dbo.ai_conversations(conversation_id);

ALTER TABLE dbo.notifications ADD CONSTRAINT FK_notif_user FOREIGN KEY (user_id) REFERENCES dbo.users(user_id);
ALTER TABLE dbo.notification_delivery_logs ADD CONSTRAINT FK_ndl_notif FOREIGN KEY (notification_id) REFERENCES dbo.notifications(notification_id);

-- Check constraints
ALTER TABLE dbo.student_profiles ADD CONSTRAINT CK_student_completion CHECK (profile_completion_pct BETWEEN 0 AND 100);
ALTER TABLE dbo.student_skills ADD CONSTRAINT CK_student_skill_prof CHECK (proficiency_level BETWEEN 1 AND 5);
ALTER TABLE dbo.projects ADD CONSTRAINT CK_project_difficulty CHECK (difficulty IN ('Beginner', 'Intermediate', 'Advanced'));
ALTER TABLE dbo.projects ADD CONSTRAINT CK_project_participation CHECK (participation_type IN ('Individual', 'Team', 'Both'));
ALTER TABLE dbo.projects ADD CONSTRAINT CK_project_status CHECK (
    status IN ('Draft','Published','ApplicationsOpen','InProgress','UnderReview','Completed','Rejected','Cancelled','Archived')
);
ALTER TABLE dbo.project_applications ADD CONSTRAINT CK_app_status CHECK (
    status IN ('Submitted','Shortlisted','Accepted','Rejected','Withdrawn')
);
ALTER TABLE dbo.knowledge_documents ADD CONSTRAINT CK_doc_scope CHECK (access_scope IN ('Public','Project','Company','Private'));
GO
