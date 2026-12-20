/* ============================================================================
   02_create_tables.sql — Normalized 3NF SQL Server Schema for HunarBridgeDB
   Compatible with SQL Server 2019/2022+ (DATETIME2, NVARCHAR, UNIQUEIDENTIFIER)
   ============================================================================ */
USE [HunarBridgeDB];
GO

-- 1. Authentication & Users
CREATE TABLE dbo.roles (
    role_id INT IDENTITY(1,1) PRIMARY KEY,
    role_name NVARCHAR(50) NOT NULL UNIQUE,
    description NVARCHAR(255) NULL,
    created_at DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME()
);

CREATE TABLE dbo.users (
    user_id BIGINT IDENTITY(1,1) PRIMARY KEY,
    user_uuid UNIQUEIDENTIFIER NOT NULL DEFAULT NEWID() UNIQUE,
    email NVARCHAR(255) NOT NULL UNIQUE,
    password_hash NVARCHAR(255) NOT NULL,
    full_name NVARCHAR(150) NOT NULL,
    is_active BIT NOT NULL DEFAULT 1,
    is_email_verified BIT NOT NULL DEFAULT 0,
    last_login_at DATETIME2 NULL,
    deleted_at DATETIME2 NULL,
    created_at DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME(),
    updated_at DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME()
);

CREATE TABLE dbo.user_roles (
    user_role_id BIGINT IDENTITY(1,1) PRIMARY KEY,
    user_id BIGINT NOT NULL,
    role_id INT NOT NULL,
    assigned_at DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME(),
    CONSTRAINT UQ_user_roles UNIQUE (user_id, role_id)
);

CREATE TABLE dbo.user_sessions (
    session_id BIGINT IDENTITY(1,1) PRIMARY KEY,
    user_id BIGINT NOT NULL,
    jti NVARCHAR(128) NOT NULL UNIQUE,
    ip_address NVARCHAR(64) NULL,
    user_agent NVARCHAR(512) NULL,
    is_revoked BIT NOT NULL DEFAULT 0,
    expires_at DATETIME2 NOT NULL,
    created_at DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME()
);

CREATE TABLE dbo.email_verification_tokens (
    token_id BIGINT IDENTITY(1,1) PRIMARY KEY,
    user_id BIGINT NOT NULL,
    token_hash NVARCHAR(255) NOT NULL UNIQUE,
    expires_at DATETIME2 NOT NULL,
    used_at DATETIME2 NULL,
    created_at DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME()
);

CREATE TABLE dbo.password_reset_tokens (
    token_id BIGINT IDENTITY(1,1) PRIMARY KEY,
    user_id BIGINT NOT NULL,
    token_hash NVARCHAR(255) NOT NULL UNIQUE,
    expires_at DATETIME2 NOT NULL,
    used_at DATETIME2 NULL,
    created_at DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME()
);

CREATE TABLE dbo.refresh_tokens (
    refresh_token_id BIGINT IDENTITY(1,1) PRIMARY KEY,
    user_id BIGINT NOT NULL,
    jti NVARCHAR(128) NOT NULL UNIQUE,
    is_revoked BIT NOT NULL DEFAULT 0,
    expires_at DATETIME2 NOT NULL,
    created_at DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME()
);

CREATE TABLE dbo.login_audit_logs (
    login_log_id BIGINT IDENTITY(1,1) PRIMARY KEY,
    user_id BIGINT NULL,
    email_attempted NVARCHAR(255) NOT NULL,
    success BIT NOT NULL,
    failure_reason NVARCHAR(255) NULL,
    ip_address NVARCHAR(64) NULL,
    created_at DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME()
);

CREATE TABLE dbo.audit_logs (
    audit_id BIGINT IDENTITY(1,1) PRIMARY KEY,
    actor_user_id BIGINT NULL,
    action NVARCHAR(100) NOT NULL,
    entity_type NVARCHAR(100) NOT NULL,
    entity_id NVARCHAR(100) NULL,
    details_json NVARCHAR(MAX) NULL,
    ip_address NVARCHAR(64) NULL,
    created_at DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME()
);

-- 2. Student Module
CREATE TABLE dbo.universities (
    university_id INT IDENTITY(1,1) PRIMARY KEY,
    name NVARCHAR(200) NOT NULL UNIQUE,
    city NVARCHAR(100) NULL,
    province NVARCHAR(100) NULL,
    created_at DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME()
);

CREATE TABLE dbo.development_fields (
    field_id INT IDENTITY(1,1) PRIMARY KEY,
    name NVARCHAR(120) NOT NULL UNIQUE,
    description NVARCHAR(255) NULL
);

CREATE TABLE dbo.skills (
    skill_id INT IDENTITY(1,1) PRIMARY KEY,
    name NVARCHAR(120) NOT NULL UNIQUE,
    category NVARCHAR(80) NULL
);

CREATE TABLE dbo.student_profiles (
    student_profile_id BIGINT IDENTITY(1,1) PRIMARY KEY,
    user_id BIGINT NOT NULL UNIQUE,
    university_id INT NULL,
    headline NVARCHAR(200) NULL,
    bio NVARCHAR(MAX) NULL,
    profile_photo_url NVARCHAR(500) NULL,
    profile_completion_pct TINYINT NOT NULL DEFAULT 0,
    created_at DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME(),
    updated_at DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME()
);

CREATE TABLE dbo.student_education (
    education_id BIGINT IDENTITY(1,1) PRIMARY KEY,
    student_profile_id BIGINT NOT NULL,
    university_id INT NULL,
    degree NVARCHAR(150) NOT NULL,
    major NVARCHAR(150) NULL,
    semester TINYINT NULL,
    graduation_year SMALLINT NULL,
    gpa DECIMAL(4,2) NULL,
    created_at DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME()
);

CREATE TABLE dbo.student_development_fields (
    id BIGINT IDENTITY(1,1) PRIMARY KEY,
    student_profile_id BIGINT NOT NULL,
    field_id INT NOT NULL,
    CONSTRAINT UQ_student_field UNIQUE (student_profile_id, field_id)
);

CREATE TABLE dbo.student_skills (
    student_skill_id BIGINT IDENTITY(1,1) PRIMARY KEY,
    student_profile_id BIGINT NOT NULL,
    skill_id INT NOT NULL,
    proficiency_level TINYINT NOT NULL DEFAULT 1,
    is_verified BIT NOT NULL DEFAULT 0,
    CONSTRAINT UQ_student_skill UNIQUE (student_profile_id, skill_id)
);

CREATE TABLE dbo.student_certifications (
    certification_id BIGINT IDENTITY(1,1) PRIMARY KEY,
    student_profile_id BIGINT NOT NULL,
    title NVARCHAR(200) NOT NULL,
    issuer NVARCHAR(200) NOT NULL,
    issue_date DATE NULL,
    credential_url NVARCHAR(500) NULL
);

CREATE TABLE dbo.student_experience (
    experience_id BIGINT IDENTITY(1,1) PRIMARY KEY,
    student_profile_id BIGINT NOT NULL,
    role_title NVARCHAR(150) NOT NULL,
    organization NVARCHAR(200) NOT NULL,
    start_date DATE NULL,
    end_date DATE NULL,
    summary NVARCHAR(MAX) NULL
);

CREATE TABLE dbo.student_social_links (
    link_id BIGINT IDENTITY(1,1) PRIMARY KEY,
    student_profile_id BIGINT NOT NULL,
    platform NVARCHAR(50) NOT NULL,
    url NVARCHAR(500) NOT NULL
);

CREATE TABLE dbo.student_resume_files (
    resume_id BIGINT IDENTITY(1,1) PRIMARY KEY,
    student_profile_id BIGINT NOT NULL,
    file_name NVARCHAR(255) NOT NULL,
    storage_path NVARCHAR(500) NOT NULL,
    file_size_bytes BIGINT NOT NULL,
    is_active BIT NOT NULL DEFAULT 1,
    uploaded_at DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME()
);

-- 3. Company Module
CREATE TABLE dbo.industries (
    industry_id INT IDENTITY(1,1) PRIMARY KEY,
    name NVARCHAR(150) NOT NULL UNIQUE
);

CREATE TABLE dbo.company_profiles (
    company_id BIGINT IDENTITY(1,1) PRIMARY KEY,
    company_uuid UNIQUEIDENTIFIER NOT NULL DEFAULT NEWID() UNIQUE,
    company_name NVARCHAR(200) NOT NULL,
    official_email NVARCHAR(255) NOT NULL,
    website NVARCHAR(300) NULL,
    industry_id INT NULL,
    location NVARCHAR(200) NULL,
    description NVARCHAR(MAX) NULL,
    logo_url NVARCHAR(500) NULL,
    contact_person NVARCHAR(150) NULL,
    verification_status NVARCHAR(30) NOT NULL DEFAULT 'Pending',
    deleted_at DATETIME2 NULL,
    created_at DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME(),
    updated_at DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME()
);

CREATE TABLE dbo.company_members (
    company_member_id BIGINT IDENTITY(1,1) PRIMARY KEY,
    company_id BIGINT NOT NULL,
    user_id BIGINT NOT NULL,
    member_role NVARCHAR(30) NOT NULL DEFAULT 'Member',
    joined_at DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME(),
    CONSTRAINT UQ_company_member UNIQUE (company_id, user_id)
);

CREATE TABLE dbo.company_verifications (
    verification_id BIGINT IDENTITY(1,1) PRIMARY KEY,
    company_id BIGINT NOT NULL,
    submitted_by_user_id BIGINT NOT NULL,
    status NVARCHAR(30) NOT NULL DEFAULT 'Pending',
    notes NVARCHAR(MAX) NULL,
    reviewed_by_admin_id BIGINT NULL,
    reviewed_at DATETIME2 NULL,
    created_at DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME()
);

CREATE TABLE dbo.company_documents (
    document_id BIGINT IDENTITY(1,1) PRIMARY KEY,
    company_id BIGINT NOT NULL,
    doc_type NVARCHAR(80) NOT NULL,
    file_name NVARCHAR(255) NOT NULL,
    storage_path NVARCHAR(500) NOT NULL,
    uploaded_at DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME()
);

CREATE TABLE dbo.company_social_links (
    link_id BIGINT IDENTITY(1,1) PRIMARY KEY,
    company_id BIGINT NOT NULL,
    platform NVARCHAR(50) NOT NULL,
    url NVARCHAR(500) NOT NULL
);

-- 4. Mentor Module
CREATE TABLE dbo.mentor_profiles (
    mentor_profile_id BIGINT IDENTITY(1,1) PRIMARY KEY,
    user_id BIGINT NOT NULL UNIQUE,
    title NVARCHAR(150) NULL,
    organization NVARCHAR(200) NULL,
    years_of_experience TINYINT NOT NULL DEFAULT 0,
    bio NVARCHAR(MAX) NULL,
    is_verified BIT NOT NULL DEFAULT 0,
    created_at DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME(),
    updated_at DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME()
);

CREATE TABLE dbo.mentor_expertise (
    expertise_id BIGINT IDENTITY(1,1) PRIMARY KEY,
    mentor_profile_id BIGINT NOT NULL,
    skill_id INT NOT NULL,
    CONSTRAINT UQ_mentor_skill UNIQUE (mentor_profile_id, skill_id)
);

CREATE TABLE dbo.mentor_experience (
    experience_id BIGINT IDENTITY(1,1) PRIMARY KEY,
    mentor_profile_id BIGINT NOT NULL,
    role_title NVARCHAR(150) NOT NULL,
    company_name NVARCHAR(200) NOT NULL,
    start_year SMALLINT NULL,
    end_year SMALLINT NULL
);

CREATE TABLE dbo.mentor_availability (
    availability_id BIGINT IDENTITY(1,1) PRIMARY KEY,
    mentor_profile_id BIGINT NOT NULL,
    day_of_week TINYINT NOT NULL,
    start_time TIME NOT NULL,
    end_time TIME NOT NULL,
    timezone NVARCHAR(64) NOT NULL DEFAULT 'Asia/Karachi'
);

-- 5. Projects Module
CREATE TABLE dbo.project_categories (
    category_id INT IDENTITY(1,1) PRIMARY KEY,
    name NVARCHAR(120) NOT NULL UNIQUE
);

CREATE TABLE dbo.projects (
    project_id BIGINT IDENTITY(1,1) PRIMARY KEY,
    project_uuid UNIQUEIDENTIFIER NOT NULL DEFAULT NEWID() UNIQUE,
    company_id BIGINT NOT NULL,
    category_id INT NULL,
    title NVARCHAR(220) NOT NULL,
    summary NVARCHAR(600) NOT NULL,
    description NVARCHAR(MAX) NOT NULL,
    problem_statement NVARCHAR(MAX) NULL,
    deliverables NVARCHAR(MAX) NULL,
    difficulty NVARCHAR(30) NOT NULL DEFAULT 'Intermediate',
    participation_type NVARCHAR(30) NOT NULL DEFAULT 'Individual',
    required_students TINYINT NOT NULL DEFAULT 1,
    is_paid BIT NOT NULL DEFAULT 0,
    budget DECIMAL(12,2) NULL,
    deadline DATETIME2 NULL,
    status NVARCHAR(30) NOT NULL DEFAULT 'Draft',
    moderation_status NVARCHAR(30) NOT NULL DEFAULT 'Pending',
    deleted_at DATETIME2 NULL,
    created_at DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME(),
    updated_at DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME()
);

CREATE TABLE dbo.project_development_fields (
    id BIGINT IDENTITY(1,1) PRIMARY KEY,
    project_id BIGINT NOT NULL,
    field_id INT NOT NULL,
    CONSTRAINT UQ_project_field UNIQUE (project_id, field_id)
);

CREATE TABLE dbo.project_required_skills (
    id BIGINT IDENTITY(1,1) PRIMARY KEY,
    project_id BIGINT NOT NULL,
    skill_id INT NOT NULL,
    is_mandatory BIT NOT NULL DEFAULT 1,
    CONSTRAINT UQ_project_skill UNIQUE (project_id, skill_id)
);

CREATE TABLE dbo.project_documents (
    document_id BIGINT IDENTITY(1,1) PRIMARY KEY,
    project_id BIGINT NOT NULL,
    title NVARCHAR(200) NOT NULL,
    storage_path NVARCHAR(500) NOT NULL,
    is_public BIT NOT NULL DEFAULT 0,
    uploaded_at DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME()
);

CREATE TABLE dbo.project_milestones (
    milestone_id BIGINT IDENTITY(1,1) PRIMARY KEY,
    project_id BIGINT NOT NULL,
    title NVARCHAR(200) NOT NULL,
    description NVARCHAR(MAX) NULL,
    due_date DATE NULL,
    sequence_order TINYINT NOT NULL DEFAULT 1
);

CREATE TABLE dbo.project_status_history (
    history_id BIGINT IDENTITY(1,1) PRIMARY KEY,
    project_id BIGINT NOT NULL,
    old_status NVARCHAR(30) NULL,
    new_status NVARCHAR(30) NOT NULL,
    changed_by_user_id BIGINT NOT NULL,
    changed_at DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME()
);

CREATE TABLE dbo.project_bookmarks (
    bookmark_id BIGINT IDENTITY(1,1) PRIMARY KEY,
    project_id BIGINT NOT NULL,
    user_id BIGINT NOT NULL,
    created_at DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME(),
    CONSTRAINT UQ_project_bookmark UNIQUE (project_id, user_id)
);

-- 6. Teams Module
CREATE TABLE dbo.project_teams (
    team_id BIGINT IDENTITY(1,1) PRIMARY KEY,
    name NVARCHAR(150) NOT NULL,
    leader_user_id BIGINT NOT NULL,
    created_at DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME()
);

CREATE TABLE dbo.project_team_members (
    member_id BIGINT IDENTITY(1,1) PRIMARY KEY,
    team_id BIGINT NOT NULL,
    user_id BIGINT NOT NULL,
    role_in_team NVARCHAR(50) NOT NULL DEFAULT 'Member',
    joined_at DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME(),
    CONSTRAINT UQ_team_member UNIQUE (team_id, user_id)
);

CREATE TABLE dbo.team_invitations (
    invitation_id BIGINT IDENTITY(1,1) PRIMARY KEY,
    team_id BIGINT NOT NULL,
    invitee_user_id BIGINT NOT NULL,
    invited_by_user_id BIGINT NOT NULL,
    status NVARCHAR(20) NOT NULL DEFAULT 'Pending',
    created_at DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME()
);

-- 7. Applications Module
CREATE TABLE dbo.project_applications (
    application_id BIGINT IDENTITY(1,1) PRIMARY KEY,
    project_id BIGINT NOT NULL,
    applicant_user_id BIGINT NOT NULL,
    team_id BIGINT NULL,
    cover_letter NVARCHAR(MAX) NULL,
    status NVARCHAR(30) NOT NULL DEFAULT 'Submitted',
    created_at DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME(),
    updated_at DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME()
);

CREATE TABLE dbo.team_applications (
    team_application_id BIGINT IDENTITY(1,1) PRIMARY KEY,
    application_id BIGINT NOT NULL UNIQUE,
    team_id BIGINT NOT NULL
);

CREATE TABLE dbo.application_skills (
    id BIGINT IDENTITY(1,1) PRIMARY KEY,
    application_id BIGINT NOT NULL,
    skill_id INT NOT NULL
);

CREATE TABLE dbo.application_status_history (
    history_id BIGINT IDENTITY(1,1) PRIMARY KEY,
    application_id BIGINT NOT NULL,
    old_status NVARCHAR(30) NULL,
    new_status NVARCHAR(30) NOT NULL,
    changed_by_user_id BIGINT NOT NULL,
    notes NVARCHAR(500) NULL,
    changed_at DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME()
);

CREATE TABLE dbo.application_documents (
    doc_id BIGINT IDENTITY(1,1) PRIMARY KEY,
    application_id BIGINT NOT NULL,
    file_name NVARCHAR(255) NOT NULL,
    storage_path NVARCHAR(500) NOT NULL
);

-- 8. Project Execution & Mentorship Assignments
CREATE TABLE dbo.project_participants (
    participant_id BIGINT IDENTITY(1,1) PRIMARY KEY,
    project_id BIGINT NOT NULL,
    user_id BIGINT NOT NULL,
    team_id BIGINT NULL,
    status NVARCHAR(30) NOT NULL DEFAULT 'Active',
    joined_at DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME(),
    CONSTRAINT UQ_project_participant UNIQUE (project_id, user_id)
);

CREATE TABLE dbo.mentor_assignments (
    assignment_id BIGINT IDENTITY(1,1) PRIMARY KEY,
    project_id BIGINT NOT NULL,
    mentor_profile_id BIGINT NOT NULL,
    assigned_by_user_id BIGINT NOT NULL,
    assigned_at DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME(),
    CONSTRAINT UQ_project_mentor UNIQUE (project_id, mentor_profile_id)
);

CREATE TABLE dbo.mentorship_sessions (
    session_id BIGINT IDENTITY(1,1) PRIMARY KEY,
    assignment_id BIGINT NOT NULL,
    topic NVARCHAR(200) NOT NULL,
    scheduled_at DATETIME2 NOT NULL,
    meeting_url NVARCHAR(500) NULL,
    notes NVARCHAR(MAX) NULL,
    created_at DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME()
);

CREATE TABLE dbo.mentorship_session_participants (
    id BIGINT IDENTITY(1,1) PRIMARY KEY,
    session_id BIGINT NOT NULL,
    user_id BIGINT NOT NULL,
    attended BIT NOT NULL DEFAULT 0
);

CREATE TABLE dbo.mentorship_feedback (
    feedback_id BIGINT IDENTITY(1,1) PRIMARY KEY,
    session_id BIGINT NOT NULL,
    author_user_id BIGINT NOT NULL,
    rating TINYINT NOT NULL,
    comments NVARCHAR(MAX) NULL,
    created_at DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME()
);

CREATE TABLE dbo.project_tasks (
    task_id BIGINT IDENTITY(1,1) PRIMARY KEY,
    project_id BIGINT NOT NULL,
    milestone_id BIGINT NULL,
    title NVARCHAR(200) NOT NULL,
    status NVARCHAR(30) NOT NULL DEFAULT 'Todo',
    created_at DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME()
);

CREATE TABLE dbo.project_task_assignments (
    id BIGINT IDENTITY(1,1) PRIMARY KEY,
    task_id BIGINT NOT NULL,
    user_id BIGINT NOT NULL
);

CREATE TABLE dbo.project_submissions (
    submission_id BIGINT IDENTITY(1,1) PRIMARY KEY,
    project_id BIGINT NOT NULL,
    submitted_by_user_id BIGINT NOT NULL,
    repository_url NVARCHAR(500) NOT NULL,
    demo_url NVARCHAR(500) NULL,
    summary NVARCHAR(MAX) NOT NULL,
    status NVARCHAR(30) NOT NULL DEFAULT 'Submitted',
    version_number INT NOT NULL DEFAULT 1,
    created_at DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME(),
    updated_at DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME()
);

CREATE TABLE dbo.submission_versions (
    version_id BIGINT IDENTITY(1,1) PRIMARY KEY,
    submission_id BIGINT NOT NULL,
    version_number INT NOT NULL,
    repository_url NVARCHAR(500) NOT NULL,
    summary NVARCHAR(MAX) NULL,
    created_at DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME()
);

CREATE TABLE dbo.submission_files (
    file_id BIGINT IDENTITY(1,1) PRIMARY KEY,
    submission_id BIGINT NOT NULL,
    file_name NVARCHAR(255) NOT NULL,
    storage_path NVARCHAR(500) NOT NULL,
    uploaded_at DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME()
);

CREATE TABLE dbo.submission_reviews (
    review_id BIGINT IDENTITY(1,1) PRIMARY KEY,
    submission_id BIGINT NOT NULL,
    reviewer_user_id BIGINT NOT NULL,
    reviewer_role NVARCHAR(30) NOT NULL,
    decision NVARCHAR(30) NOT NULL,
    score DECIMAL(5,2) NULL,
    feedback NVARCHAR(MAX) NULL,
    created_at DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME()
);

CREATE TABLE dbo.mentor_reviews (
    mentor_review_id BIGINT IDENTITY(1,1) PRIMARY KEY,
    submission_id BIGINT NOT NULL,
    mentor_profile_id BIGINT NOT NULL,
    score DECIMAL(5,2) NULL,
    feedback NVARCHAR(MAX) NOT NULL,
    created_at DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME()
);

CREATE TABLE dbo.company_reviews (
    company_review_id BIGINT IDENTITY(1,1) PRIMARY KEY,
    project_id BIGINT NOT NULL,
    student_user_id BIGINT NOT NULL,
    company_id BIGINT NOT NULL,
    rating TINYINT NOT NULL,
    review_text NVARCHAR(MAX) NULL,
    is_verified BIT NOT NULL DEFAULT 0,
    created_at DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME()
);

CREATE TABLE dbo.project_ratings (
    rating_id BIGINT IDENTITY(1,1) PRIMARY KEY,
    project_id BIGINT NOT NULL,
    rater_user_id BIGINT NOT NULL,
    rating TINYINT NOT NULL,
    comment NVARCHAR(500) NULL
);

-- 9. Portfolio & Verification
CREATE TABLE dbo.student_portfolios (
    portfolio_id BIGINT IDENTITY(1,1) PRIMARY KEY,
    student_profile_id BIGINT NOT NULL UNIQUE,
    headline NVARCHAR(200) NULL,
    summary NVARCHAR(MAX) NULL,
    is_public BIT NOT NULL DEFAULT 0,
    updated_at DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME()
);

CREATE TABLE dbo.portfolio_projects (
    portfolio_project_id BIGINT IDENTITY(1,1) PRIMARY KEY,
    portfolio_id BIGINT NOT NULL,
    project_id BIGINT NOT NULL,
    is_verified BIT NOT NULL DEFAULT 0,
    verified_by_user_id BIGINT NULL,
    verified_at DATETIME2 NULL
);

CREATE TABLE dbo.verified_skills (
    verified_skill_id BIGINT IDENTITY(1,1) PRIMARY KEY,
    portfolio_id BIGINT NOT NULL,
    skill_id INT NOT NULL,
    verified_by_project_id BIGINT NULL,
    verified_at DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME()
);

CREATE TABLE dbo.achievements (
    achievement_id BIGINT IDENTITY(1,1) PRIMARY KEY,
    portfolio_id BIGINT NOT NULL,
    title NVARCHAR(200) NOT NULL,
    description NVARCHAR(MAX) NULL,
    is_verified BIT NOT NULL DEFAULT 0
);

CREATE TABLE dbo.achievement_evidence (
    evidence_id BIGINT IDENTITY(1,1) PRIMARY KEY,
    achievement_id BIGINT NOT NULL,
    evidence_url NVARCHAR(500) NOT NULL
);

CREATE TABLE dbo.certificates (
    certificate_id BIGINT IDENTITY(1,1) PRIMARY KEY,
    portfolio_id BIGINT NOT NULL,
    project_id BIGINT NOT NULL,
    certificate_code NVARCHAR(64) NOT NULL UNIQUE,
    issued_at DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME()
);

CREATE TABLE dbo.portfolio_shares (
    share_id BIGINT IDENTITY(1,1) PRIMARY KEY,
    portfolio_id BIGINT NOT NULL,
    share_token NVARCHAR(128) NOT NULL UNIQUE,
    expires_at DATETIME2 NULL,
    is_active BIT NOT NULL DEFAULT 1,
    created_at DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME()
);

-- 10. AI & RAG Module
CREATE TABLE dbo.knowledge_documents (
    document_id BIGINT IDENTITY(1,1) PRIMARY KEY,
    uploaded_by_user_id BIGINT NOT NULL,
    project_id BIGINT NULL,
    company_id BIGINT NULL,
    title NVARCHAR(255) NOT NULL,
    storage_path NVARCHAR(500) NOT NULL,
    access_scope NVARCHAR(30) NOT NULL DEFAULT 'Private',
    processing_status NVARCHAR(30) NOT NULL DEFAULT 'Pending',
    chroma_collection NVARCHAR(120) NOT NULL DEFAULT 'hunar_bridge_docs',
    created_at DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME()
);

CREATE TABLE dbo.document_processing_jobs (
    job_id BIGINT IDENTITY(1,1) PRIMARY KEY,
    document_id BIGINT NOT NULL,
    status NVARCHAR(30) NOT NULL DEFAULT 'Queued',
    error_message NVARCHAR(MAX) NULL,
    started_at DATETIME2 NULL,
    completed_at DATETIME2 NULL
);

CREATE TABLE dbo.document_chunks_metadata (
    chunk_id BIGINT IDENTITY(1,1) PRIMARY KEY,
    document_id BIGINT NOT NULL,
    chunk_index INT NOT NULL,
    chroma_vector_id NVARCHAR(128) NOT NULL UNIQUE,
    page_number INT NULL,
    token_count INT NULL
);

CREATE TABLE dbo.ai_conversations (
    conversation_id BIGINT IDENTITY(1,1) PRIMARY KEY,
    user_id BIGINT NOT NULL,
    title NVARCHAR(200) NULL,
    created_at DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME()
);

CREATE TABLE dbo.ai_messages (
    message_id BIGINT IDENTITY(1,1) PRIMARY KEY,
    conversation_id BIGINT NOT NULL,
    sender_role NVARCHAR(20) NOT NULL,
    content NVARCHAR(MAX) NOT NULL,
    citations_json NVARCHAR(MAX) NULL,
    created_at DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME()
);

CREATE TABLE dbo.ai_recommendations (
    recommendation_id BIGINT IDENTITY(1,1) PRIMARY KEY,
    user_id BIGINT NOT NULL,
    project_id BIGINT NOT NULL,
    match_score DECIMAL(5,2) NOT NULL,
    rationale NVARCHAR(MAX) NULL,
    created_at DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME()
);

CREATE TABLE dbo.skill_gap_reports (
    report_id BIGINT IDENTITY(1,1) PRIMARY KEY,
    user_id BIGINT NOT NULL,
    target_role NVARCHAR(150) NOT NULL,
    missing_skills_json NVARCHAR(MAX) NOT NULL,
    recommended_plan_json NVARCHAR(MAX) NOT NULL,
    created_at DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME()
);

CREATE TABLE dbo.ai_usage_logs (
    usage_id BIGINT IDENTITY(1,1) PRIMARY KEY,
    user_id BIGINT NULL,
    feature_name NVARCHAR(80) NOT NULL,
    model_name NVARCHAR(100) NOT NULL,
    prompt_tokens INT NOT NULL DEFAULT 0,
    completion_tokens INT NOT NULL DEFAULT 0,
    created_at DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME()
);

-- 11. Notifications Module
CREATE TABLE dbo.notifications (
    notification_id BIGINT IDENTITY(1,1) PRIMARY KEY,
    user_id BIGINT NOT NULL,
    category NVARCHAR(60) NOT NULL,
    title NVARCHAR(200) NOT NULL,
    message NVARCHAR(1000) NOT NULL,
    is_read BIT NOT NULL DEFAULT 0,
    created_at DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME()
);

CREATE TABLE dbo.notification_preferences (
    preference_id BIGINT IDENTITY(1,1) PRIMARY KEY,
    user_id BIGINT NOT NULL UNIQUE,
    email_enabled BIT NOT NULL DEFAULT 1,
    in_app_enabled BIT NOT NULL DEFAULT 1
);

CREATE TABLE dbo.notification_delivery_logs (
    delivery_id BIGINT IDENTITY(1,1) PRIMARY KEY,
    notification_id BIGINT NOT NULL,
    channel NVARCHAR(30) NOT NULL,
    status NVARCHAR(30) NOT NULL,
    error_message NVARCHAR(500) NULL,
    delivered_at DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME()
);

-- 12. Administration & Moderation Module
CREATE TABLE dbo.platform_settings (
    setting_key NVARCHAR(120) PRIMARY KEY,
    setting_value NVARCHAR(MAX) NOT NULL,
    updated_by_user_id BIGINT NULL,
    updated_at DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME()
);

CREATE TABLE dbo.administrator_actions (
    action_id BIGINT IDENTITY(1,1) PRIMARY KEY,
    admin_user_id BIGINT NOT NULL,
    action_type NVARCHAR(100) NOT NULL,
    target_entity NVARCHAR(100) NOT NULL,
    target_id NVARCHAR(100) NOT NULL,
    notes NVARCHAR(MAX) NULL,
    created_at DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME()
);

CREATE TABLE dbo.company_verification_logs (
    log_id BIGINT IDENTITY(1,1) PRIMARY KEY,
    company_id BIGINT NOT NULL,
    admin_user_id BIGINT NOT NULL,
    decision NVARCHAR(30) NOT NULL,
    reason NVARCHAR(MAX) NULL,
    created_at DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME()
);

CREATE TABLE dbo.project_moderation_logs (
    log_id BIGINT IDENTITY(1,1) PRIMARY KEY,
    project_id BIGINT NOT NULL,
    admin_user_id BIGINT NOT NULL,
    decision NVARCHAR(30) NOT NULL,
    notes NVARCHAR(MAX) NULL,
    created_at DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME()
);

CREATE TABLE dbo.report_submissions (
    report_id BIGINT IDENTITY(1,1) PRIMARY KEY,
    reporter_user_id BIGINT NOT NULL,
    reason NVARCHAR(255) NOT NULL,
    details NVARCHAR(MAX) NULL,
    status NVARCHAR(30) NOT NULL DEFAULT 'Open',
    resolved_by_admin_id BIGINT NULL,
    resolved_at DATETIME2 NULL,
    created_at DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME()
);

CREATE TABLE dbo.reported_content (
    id BIGINT IDENTITY(1,1) PRIMARY KEY,
    report_id BIGINT NOT NULL,
    entity_type NVARCHAR(80) NOT NULL,
    entity_id NVARCHAR(100) NOT NULL
);

CREATE TABLE dbo.system_audit_logs (
    log_id BIGINT IDENTITY(1,1) PRIMARY KEY,
    event_name NVARCHAR(120) NOT NULL,
    severity NVARCHAR(20) NOT NULL DEFAULT 'INFO',
    payload_json NVARCHAR(MAX) NULL,
    created_at DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME()
);
GO
