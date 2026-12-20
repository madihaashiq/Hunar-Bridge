/* ============================================================================
   01_create_database.sql — Run once in SSMS to create HunarBridgeDB
   ============================================================================ */
IF DB_ID(N'HunarBridgeDB') IS NULL
BEGIN
    CREATE DATABASE [HunarBridgeDB];
END
GO

USE [HunarBridgeDB];
GO

ALTER DATABASE [HunarBridgeDB] SET RECOVERY SIMPLE;
GO
