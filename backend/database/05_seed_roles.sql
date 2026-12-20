USE [HunarBridgeDB];
GO
MERGE dbo.roles AS target
USING (VALUES
    (N'Student', N'University student participant'),
    (N'Company', N'Industry partner organization'),
    (N'Mentor', N'Industry or academic mentor'),
    (N'Administrator', N'Platform administrator')
) AS source (role_name, description)
ON target.role_name = source.role_name
WHEN NOT MATCHED THEN
    INSERT (role_name, description) VALUES (source.role_name, source.description);
GO
