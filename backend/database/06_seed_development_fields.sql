USE [HunarBridgeDB];
GO
MERGE dbo.development_fields AS target
USING (VALUES
    (N'Full-Stack Web', N'Frontend and backend web systems'),
    (N'Mobile App', N'Android and iOS applications'),
    (N'AI / Machine Learning', N'Applied ML, NLP, and RAG systems'),
    (N'Data Engineering', N'ETL pipelines and data warehousing'),
    (N'Cloud & DevOps', N'CI/CD, containers, and cloud infrastructure'),
    (N'Cybersecurity', N'Application security and auditing'),
    (N'UI/UX Design', N'Product design and design systems')
) AS source (name, description)
ON target.name = source.name
WHEN NOT MATCHED THEN
    INSERT (name, description) VALUES (source.name, source.description);
GO
