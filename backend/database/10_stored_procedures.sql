USE [HunarBridgeDB];
GO
CREATE OR ALTER PROCEDURE dbo.sp_record_audit_log
    @actor_user_id BIGINT = NULL,
    @action NVARCHAR(100),
    @entity_type NVARCHAR(100),
    @entity_id NVARCHAR(100) = NULL,
    @details_json NVARCHAR(MAX) = NULL,
    @ip_address NVARCHAR(64) = NULL
AS
BEGIN
    SET NOCOUNT ON;
    INSERT INTO dbo.audit_logs (actor_user_id, action, entity_type, entity_id, details_json, ip_address)
    VALUES (@actor_user_id, @action, @entity_type, @entity_id, @details_json, @ip_address);
END;
GO
