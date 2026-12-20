USE [HunarBridgeDB];
GO
CREATE OR ALTER VIEW dbo.vw_admin_platform_kpis AS
SELECT
    (SELECT COUNT(*) FROM dbo.users WHERE deleted_at IS NULL) AS total_users,
    (SELECT COUNT(*) FROM dbo.student_profiles) AS total_students,
    (SELECT COUNT(*) FROM dbo.company_profiles WHERE deleted_at IS NULL) AS total_companies,
    (SELECT COUNT(*) FROM dbo.mentor_profiles) AS total_mentors,
    (SELECT COUNT(*) FROM dbo.projects WHERE deleted_at IS NULL) AS total_projects,
    (SELECT COUNT(*) FROM dbo.company_profiles WHERE verification_status = N'Pending') AS pending_company_verifications;
GO
