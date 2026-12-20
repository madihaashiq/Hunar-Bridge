/* ============================================================================
   04_indexes.sql — Performance Indexes for HunarBridgeDB
   ============================================================================ */
USE [HunarBridgeDB];
GO

CREATE NONCLUSTERED INDEX IX_projects_status_deadline ON dbo.projects (status, deadline) WHERE deleted_at IS NULL;
CREATE NONCLUSTERED INDEX IX_projects_company ON dbo.projects (company_id) WHERE deleted_at IS NULL;
CREATE NONCLUSTERED INDEX IX_applications_project_status ON dbo.project_applications (project_id, status);
CREATE NONCLUSTERED INDEX IX_applications_applicant ON dbo.project_applications (applicant_user_id, created_at DESC);
CREATE NONCLUSTERED INDEX IX_submissions_project ON dbo.project_submissions (project_id, created_at DESC);
CREATE NONCLUSTERED INDEX IX_notifications_user_unread ON dbo.notifications (user_id, is_read, created_at DESC);
CREATE NONCLUSTERED INDEX IX_knowledge_docs_scope ON dbo.knowledge_documents (access_scope, company_id, project_id);
CREATE NONCLUSTERED INDEX IX_audit_logs_actor ON dbo.audit_logs (actor_user_id, created_at DESC);
GO
