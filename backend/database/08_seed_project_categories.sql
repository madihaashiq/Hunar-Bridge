USE [HunarBridgeDB];
GO
MERGE dbo.project_categories AS target
USING (VALUES
    (N'Capstone Prototype'),
    (N'Internal Tooling'),
    (N'AI / RAG Pilot'),
    (N'API & Data Integration'),
    (N'Security Hardening')
) AS source (name)
ON target.name = source.name
WHEN NOT MATCHED THEN
    INSERT (name) VALUES (source.name);
GO
