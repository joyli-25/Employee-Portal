-- Employee Portal Database Schema for SQL Server

-- Create database
CREATE DATABASE EmployeePortal;
GO

USE EmployeePortal;
GO

-- Users table for authentication
CREATE TABLE Users (
    Id UNIQUEIDENTIFIER PRIMARY KEY DEFAULT NEWID(),
    Email NVARCHAR(255) NOT NULL UNIQUE,
    PasswordHash NVARCHAR(255) NOT NULL,
    Salt NVARCHAR(255) NOT NULL,
    IsActive BIT DEFAULT 1,
    IsAdmin BIT DEFAULT 0,
    MfaEnabled BIT DEFAULT 1,
    MfaSecret NVARCHAR(255),
    CreatedAt DATETIME2 DEFAULT GETUTCDATE(),
    UpdatedAt DATETIME2 DEFAULT GETUTCDATE(),
    LastLoginAt DATETIME2,
    FailedLoginAttempts INT DEFAULT 0,
    LockedUntil DATETIME2
);

-- Employee profiles
CREATE TABLE Profiles (
    Id UNIQUEIDENTIFIER PRIMARY KEY DEFAULT NEWID(),
    UserId UNIQUEIDENTIFIER NOT NULL FOREIGN KEY REFERENCES Users(Id),
    EmployeeId NVARCHAR(50) NOT NULL UNIQUE,
    FirstName NVARCHAR(100) NOT NULL,
    LastName NVARCHAR(100) NOT NULL,
    PhoneNumber NVARCHAR(20),
    Department NVARCHAR(100),
    Position NVARCHAR(100),
    JoinDate DATE,
    Bio NVARCHAR(MAX),
    AvatarUrl NVARCHAR(500),
    CreatedAt DATETIME2 DEFAULT GETUTCDATE(),
    UpdatedAt DATETIME2 DEFAULT GETUTCDATE()
);

-- Training modules
CREATE TABLE Trainings (
    Id UNIQUEIDENTIFIER PRIMARY KEY DEFAULT NEWID(),
    Title NVARCHAR(255) NOT NULL,
    Description NVARCHAR(MAX),
    Duration INT, -- in minutes
    IsRequired BIT DEFAULT 0,
    CreatedAt DATETIME2 DEFAULT GETUTCDATE(),
    UpdatedAt DATETIME2 DEFAULT GETUTCDATE()
);

-- User training progress
CREATE TABLE UserTrainings (
    Id UNIQUEIDENTIFIER PRIMARY KEY DEFAULT NEWID(),
    UserId UNIQUEIDENTIFIER NOT NULL FOREIGN KEY REFERENCES Users(Id),
    TrainingId UNIQUEIDENTIFIER NOT NULL FOREIGN KEY REFERENCES Trainings(Id),
    Status NVARCHAR(50) DEFAULT 'Not Started', -- Not Started, In Progress, Completed
    Progress INT DEFAULT 0, -- percentage
    StartedAt DATETIME2,
    CompletedAt DATETIME2,
    Score INT,
    CreatedAt DATETIME2 DEFAULT GETUTCDATE()
);

-- Documents
CREATE TABLE Documents (
    Id UNIQUEIDENTIFIER PRIMARY KEY DEFAULT NEWID(),
    UserId UNIQUEIDENTIFIER NOT NULL FOREIGN KEY REFERENCES Users(Id),
    Title NVARCHAR(255) NOT NULL,
    Description NVARCHAR(MAX),
    Content NVARCHAR(MAX),
    Tags NVARCHAR(500),
    IsShared BIT DEFAULT 0,
    CreatedAt DATETIME2 DEFAULT GETUTCDATE(),
    UpdatedAt DATETIME2 DEFAULT GETUTCDATE()
);

-- Assessments
CREATE TABLE Assessments (
    Id UNIQUEIDENTIFIER PRIMARY KEY DEFAULT NEWID(),
    Title NVARCHAR(255) NOT NULL,
    Description NVARCHAR(MAX),
    Duration INT, -- in minutes
    PassingScore INT DEFAULT 70,
    CreatedAt DATETIME2 DEFAULT GETUTCDATE(),
    UpdatedAt DATETIME2 DEFAULT GETUTCDATE()
);

-- User assessment results
CREATE TABLE UserAssessments (
    Id UNIQUEIDENTIFIER PRIMARY KEY DEFAULT NEWID(),
    UserId UNIQUEIDENTIFIER NOT NULL FOREIGN KEY REFERENCES Users(Id),
    AssessmentId UNIQUEIDENTIFIER NOT NULL FOREIGN KEY REFERENCES Assessments(Id),
    Score INT,
    Feedback NVARCHAR(MAX),
    CompletedAt DATETIME2,
    CreatedAt DATETIME2 DEFAULT GETUTCDATE()
);

-- Weekly tasks/activities
CREATE TABLE Tasks (
    Id UNIQUEIDENTIFIER PRIMARY KEY DEFAULT NEWID(),
    UserId UNIQUEIDENTIFIER NOT NULL FOREIGN KEY REFERENCES Users(Id),
    Title NVARCHAR(255) NOT NULL,
    Description NVARCHAR(MAX),
    Priority NVARCHAR(20) DEFAULT 'Medium', -- Low, Medium, High
    Status NVARCHAR(20) DEFAULT 'Pending', -- Pending, In Progress, Completed
    DueDate DATETIME2,
    CompletedAt DATETIME2,
    CreatedAt DATETIME2 DEFAULT GETUTCDATE(),
    UpdatedAt DATETIME2 DEFAULT GETUTCDATE()
);

-- Effort tracking
CREATE TABLE EffortLogs (
    Id UNIQUEIDENTIFIER PRIMARY KEY DEFAULT NEWID(),
    UserId UNIQUEIDENTIFIER NOT NULL FOREIGN KEY REFERENCES Users(Id),
    ProjectName NVARCHAR(255) NOT NULL,
    Hours DECIMAL(4,2) NOT NULL,
    Description NVARCHAR(MAX),
    LogDate DATE NOT NULL,
    CreatedAt DATETIME2 DEFAULT GETUTCDATE()
);

-- Attendance tracking
CREATE TABLE Attendance (
    Id UNIQUEIDENTIFIER PRIMARY KEY DEFAULT NEWID(),
    UserId UNIQUEIDENTIFIER NOT NULL FOREIGN KEY REFERENCES Users(Id),
    AttendanceDate DATE NOT NULL,
    CheckInTime TIME,
    CheckOutTime TIME,
    Status NVARCHAR(20) DEFAULT 'Present', -- Present, Absent, Late, Excuse
    Reason NVARCHAR(500),
    CreatedAt DATETIME2 DEFAULT GETUTCDATE()
);

-- Expense tracking
CREATE TABLE Expenses (
    Id UNIQUEIDENTIFIER PRIMARY KEY DEFAULT NEWID(),
    UserId UNIQUEIDENTIFIER NOT NULL FOREIGN KEY REFERENCES Users(Id),
    Title NVARCHAR(255) NOT NULL,
    Amount DECIMAL(10,2) NOT NULL,
    Category NVARCHAR(100),
    Description NVARCHAR(MAX),
    ExpenseDate DATE NOT NULL,
    Status NVARCHAR(20) DEFAULT 'Pending', -- Pending, Approved, Rejected
    ReceiptUrl NVARCHAR(500),
    CreatedAt DATETIME2 DEFAULT GETUTCDATE(),
    UpdatedAt DATETIME2 DEFAULT GETUTCDATE()
);

-- Chat messages for employee chatbot
CREATE TABLE ChatMessages (
    Id UNIQUEIDENTIFIER PRIMARY KEY DEFAULT NEWID(),
    UserId UNIQUEIDENTIFIER NOT NULL FOREIGN KEY REFERENCES Users(Id),
    Message NVARCHAR(MAX) NOT NULL,
    Response NVARCHAR(MAX),
    IsFromUser BIT NOT NULL,
    CreatedAt DATETIME2 DEFAULT GETUTCDATE()
);

-- Flash news/announcements
CREATE TABLE Announcements (
    Id UNIQUEIDENTIFIER PRIMARY KEY DEFAULT NEWID(),
    Title NVARCHAR(255) NOT NULL,
    Content NVARCHAR(MAX) NOT NULL,
    Priority NVARCHAR(20) DEFAULT 'Normal', -- Low, Normal, High, Critical
    IsActive BIT DEFAULT 1,
    ExpiresAt DATETIME2,
    CreatedBy UNIQUEIDENTIFIER NOT NULL FOREIGN KEY REFERENCES Users(Id),
    CreatedAt DATETIME2 DEFAULT GETUTCDATE(),
    UpdatedAt DATETIME2 DEFAULT GETUTCDATE()
);

-- Audit log for security
CREATE TABLE AuditLogs (
    Id UNIQUEIDENTIFIER PRIMARY KEY DEFAULT NEWID(),
    UserId UNIQUEIDENTIFIER FOREIGN KEY REFERENCES Users(Id),
    Action NVARCHAR(255) NOT NULL,
    EntityType NVARCHAR(100),
    EntityId UNIQUEIDENTIFIER,
    Details NVARCHAR(MAX),
    IpAddress NVARCHAR(45),
    UserAgent NVARCHAR(500),
    CreatedAt DATETIME2 DEFAULT GETUTCDATE()
);

-- Create indexes for better performance
CREATE INDEX IX_Users_Email ON Users(Email);
CREATE INDEX IX_Profiles_UserId ON Profiles(UserId);
CREATE INDEX IX_Profiles_EmployeeId ON Profiles(EmployeeId);
CREATE INDEX IX_UserTrainings_UserId ON UserTrainings(UserId);
CREATE INDEX IX_Documents_UserId ON Documents(UserId);
CREATE INDEX IX_Tasks_UserId ON Tasks(UserId);
CREATE INDEX IX_EffortLogs_UserId ON EffortLogs(UserId);
CREATE INDEX IX_Attendance_UserId ON Attendance(UserId);
CREATE INDEX IX_Expenses_UserId ON Expenses(UserId);
CREATE INDEX IX_ChatMessages_UserId ON ChatMessages(UserId);
CREATE INDEX IX_AuditLogs_UserId ON AuditLogs(UserId);
