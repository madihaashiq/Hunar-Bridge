/* Backup & Restore commands for SSMS */
BACKUP DATABASE [HunarBridgeDB]
TO DISK = N'C:\Backups\HunarBridgeDB.bak'
WITH INIT, STATS = 10;
GO

-- Restore example:
-- RESTORE DATABASE [HunarBridgeDB] FROM DISK = N'C:\Backups\HunarBridgeDB.bak' WITH REPLACE;
