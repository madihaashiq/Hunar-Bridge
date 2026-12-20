USE [HunarBridgeDB];
GO
MERGE dbo.skills AS target
USING (VALUES
    (N'Python', N'Backend'),
    (N'Flask', N'Backend'),
    (N'SQL Server', N'Database'),
    (N'React', N'Frontend'),
    (N'JavaScript', N'Frontend'),
    (N'Docker', N'DevOps'),
    (N'Git', N'Tooling'),
    (N'PyTorch', N'AI/ML'),
    (N'REST APIs', N'Architecture')
) AS source (name, category)
ON target.name = source.name
WHEN NOT MATCHED THEN
    INSERT (name, category) VALUES (source.name, source.category);
GO
