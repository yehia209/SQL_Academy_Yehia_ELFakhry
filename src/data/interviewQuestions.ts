/**
 * ═══════════════════════════════════════════
 * Yehia Khalaf SQL Academy — Interview Questions
 * © 2026 Yehia Khalaf. All Rights Reserved.
 * ═══════════════════════════════════════════
 */

export interface InterviewQuestion {
  id: number;
  question: string;
  level: 'beginner' | 'intermediate' | 'advanced';
  answer: string;
  explanation: string;
  codeExample: string;
  tips: string[];
}

export const interviewQuestions: InterviewQuestion[] = [
  {
    id: 1,
    question: 'What is the difference between DELETE, TRUNCATE, and DROP?',
    level: 'beginner',
    answer: 'DELETE removes specific rows with optional WHERE clause and can be rolled back. TRUNCATE removes all rows, resets identity, minimal logging, cannot use WHERE. DROP removes the entire table structure and data permanently.',
    explanation: `**DELETE**: DML command that removes rows one by one. It fires triggers, can be rolled back within a transaction, and maintains identity counter.

**TRUNCATE**: DDL command that removes ALL rows by deallocating data pages. It's faster than DELETE, resets identity counter, uses minimal logging, but cannot use WHERE clause.

**DROP**: DDL command that completely removes the table structure, data, indexes, triggers, constraints, and permissions from the database.`,
    codeExample: `-- DELETE: Remove specific rows (can rollback)
DELETE FROM Students WHERE Grade = 'F';

-- TRUNCATE: Remove all rows (faster, resets identity)
TRUNCATE TABLE Students;

-- DROP: Remove the entire table
DROP TABLE Students;

-- DELETE with rollback
BEGIN TRANSACTION;
DELETE FROM Students WHERE Age < 18;
ROLLBACK; -- Undo the delete!`,
    tips: [
      'Always mention the logging difference — DELETE uses full logging, TRUNCATE uses minimal logging',
      'Mention that DELETE fires triggers, TRUNCATE does not',
      'Highlight that TRUNCATE resets IDENTITY, DELETE does not',
      'Say that DELETE can be used with WHERE, TRUNCATE cannot'
    ]
  },
  {
    id: 2,
    question: 'What is the difference between WHERE and HAVING?',
    level: 'beginner',
    answer: 'WHERE filters individual rows before grouping. HAVING filters groups after GROUP BY and can use aggregate functions.',
    explanation: `**WHERE**: Filters rows BEFORE they are grouped. Cannot use aggregate functions. Applied to individual rows from the table.

**HAVING**: Filters groups AFTER GROUP BY is applied. Can use aggregate functions like COUNT(), SUM(), AVG(). Applied to grouped results.

**Execution Order**: FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY`,
    codeExample: `-- WHERE: Filter individual rows
SELECT * FROM Students
WHERE Age > 18;

-- HAVING: Filter groups
SELECT Grade, COUNT(*) AS StudentCount
FROM Students
GROUP BY Grade
HAVING COUNT(*) > 5;

-- Combined: WHERE first, then HAVING
SELECT Grade, AVG(Age) AS AvgAge
FROM Students
WHERE Age >= 18          -- Filter rows first
GROUP BY Grade
HAVING AVG(Age) > 20;   -- Then filter groups`,
    tips: [
      'Explain the execution order of SQL clauses',
      'Give a practical example using both WHERE and HAVING',
      'Mention that WHERE is more efficient since it filters early',
      'Say that HAVING without GROUP BY acts like WHERE'
    ]
  },
  {
    id: 3,
    question: 'What is the difference between Clustered and Non-Clustered Index?',
    level: 'intermediate',
    answer: 'A Clustered Index sorts and stores data physically in the table. Only one per table. A Non-Clustered Index creates a separate structure with pointers. Multiple allowed per table.',
    explanation: `**Clustered Index**: 
- Determines the physical order of data in the table
- Only ONE per table (like a phone book sorted by name)
- The leaf nodes contain the actual data
- Created automatically on PRIMARY KEY

**Non-Clustered Index**:
- Creates a separate structure with key values and pointers
- Multiple per table (up to 999)
- The leaf nodes contain pointers to the data
- Like an index at the back of a book`,
    codeExample: `-- Clustered Index (usually on Primary Key)
CREATE CLUSTERED INDEX IX_Students_ID
ON Students (StudentID);

-- Non-Clustered Index
CREATE NONCLUSTERED INDEX IX_Students_Name
ON Students (LastName, FirstName);

-- Check indexes on a table
EXEC sp_helpindex 'Students';

-- Covering Index (includes extra columns)
CREATE INDEX IX_Students_Grade
ON Students (Grade)
INCLUDE (FirstName, LastName);`,
    tips: [
      'Use the analogy: Clustered = Phone book, Non-Clustered = Book index',
      'Mention that a table without a clustered index is called a HEAP',
      'Talk about covering indexes for query optimization',
      'Explain that Primary Key creates a clustered index by default'
    ]
  },
  {
    id: 4,
    question: 'What is Normalization? Explain the normal forms.',
    level: 'intermediate',
    answer: 'Normalization is the process of organizing a database to reduce redundancy and dependency. The main normal forms are 1NF, 2NF, 3NF, and BCNF.',
    explanation: `**1NF (First Normal Form)**:
- Each column contains atomic (indivisible) values
- Each column has a unique name
- No repeating groups

**2NF (Second Normal Form)**:
- Must be in 1NF
- No partial dependencies (every non-key column depends on the ENTIRE primary key)

**3NF (Third Normal Form)**:
- Must be in 2NF
- No transitive dependencies (non-key columns don't depend on other non-key columns)

**BCNF (Boyce-Codd Normal Form)**:
- Must be in 3NF
- Every determinant must be a candidate key`,
    codeExample: `-- ❌ NOT in 1NF (multiple values in one column)
-- | StudentID | Courses          |
-- | 1         | Math, Science    |

-- ✅ 1NF (atomic values)
-- | StudentID | Course   |
-- | 1         | Math     |
-- | 1         | Science  |

-- ❌ NOT in 2NF (partial dependency)
-- | StudentID | CourseID | CourseName | Grade |
-- CourseName depends only on CourseID, not full PK

-- ✅ 2NF (separate tables)
-- Students(StudentID, Name)
-- Courses(CourseID, CourseName)
-- Enrollments(StudentID, CourseID, Grade)

-- ✅ 3NF Example
CREATE TABLE Students (
    StudentID INT PRIMARY KEY,
    FirstName NVARCHAR(50),
    LastName NVARCHAR(50),
    DepartmentID INT FOREIGN KEY REFERENCES Departments(DeptID)
);

CREATE TABLE Departments (
    DeptID INT PRIMARY KEY,
    DeptName NVARCHAR(100)
);`,
    tips: [
      'Use simple examples to explain each normal form',
      'Mention that over-normalization can hurt performance',
      'Talk about denormalization for read-heavy systems',
      'Explain the trade-off between data integrity and query speed'
    ]
  },
  {
    id: 5,
    question: 'What is the difference between Primary Key and Foreign Key?',
    level: 'beginner',
    answer: 'A Primary Key uniquely identifies each record in a table and cannot be NULL. A Foreign Key is a field that references the Primary Key of another table, establishing a relationship between tables.',
    explanation: `**Primary Key**:
- Uniquely identifies each row
- Cannot contain NULL values
- Only ONE per table
- Creates a clustered index by default
- Can be single or composite (multiple columns)

**Foreign Key**:
- References a Primary Key in another table
- Can contain NULL values
- Multiple per table
- Establishes relationships between tables
- Enforces referential integrity`,
    codeExample: `-- Primary Key
CREATE TABLE Departments (
    DeptID INT PRIMARY KEY,
    DeptName NVARCHAR(100) NOT NULL
);

-- Foreign Key referencing Primary Key
CREATE TABLE Employees (
    EmpID INT PRIMARY KEY,
    EmpName NVARCHAR(100),
    DeptID INT,
    FOREIGN KEY (DeptID) REFERENCES Departments(DeptID)
);

-- Composite Primary Key
CREATE TABLE Enrollments (
    StudentID INT,
    CourseID INT,
    Grade NVARCHAR(2),
    PRIMARY KEY (StudentID, CourseID)
);

-- Foreign Key with CASCADE
CREATE TABLE Orders (
    OrderID INT PRIMARY KEY,
    CustomerID INT,
    FOREIGN KEY (CustomerID) 
        REFERENCES Customers(CustomerID)
        ON DELETE CASCADE
        ON UPDATE CASCADE
);`,
    tips: [
      'Mention ON DELETE CASCADE and ON UPDATE CASCADE',
      'Explain referential integrity',
      'Talk about composite keys when needed',
      'Mention that FK can reference UNIQUE constraints too'
    ]
  },
  {
    id: 6,
    question: 'Explain the different types of JOINs in SQL.',
    level: 'beginner',
    answer: 'INNER JOIN returns matching rows. LEFT JOIN returns all left rows + matches. RIGHT JOIN returns all right rows + matches. FULL OUTER JOIN returns all rows from both. CROSS JOIN returns cartesian product. SELF JOIN joins a table with itself.',
    explanation: `**INNER JOIN**: Only rows that have matching values in both tables.

**LEFT (OUTER) JOIN**: ALL rows from the left table, plus matching rows from the right. Non-matching right rows show as NULL.

**RIGHT (OUTER) JOIN**: ALL rows from the right table, plus matching rows from the left. Non-matching left rows show as NULL.

**FULL (OUTER) JOIN**: ALL rows from both tables. Non-matching rows from either side show as NULL.

**CROSS JOIN**: Every row from table A combined with every row from table B (Cartesian product). If A has 10 rows and B has 5, result = 50 rows.

**SELF JOIN**: A table joined with itself. Useful for hierarchical data.`,
    codeExample: `-- INNER JOIN
SELECT e.Name, d.DeptName
FROM Employees e
INNER JOIN Departments d ON e.DeptID = d.DeptID;

-- LEFT JOIN (all employees, even without department)
SELECT e.Name, d.DeptName
FROM Employees e
LEFT JOIN Departments d ON e.DeptID = d.DeptID;

-- RIGHT JOIN (all departments, even without employees)
SELECT e.Name, d.DeptName
FROM Employees e
RIGHT JOIN Departments d ON e.DeptID = d.DeptID;

-- FULL OUTER JOIN
SELECT e.Name, d.DeptName
FROM Employees e
FULL OUTER JOIN Departments d ON e.DeptID = d.DeptID;

-- CROSS JOIN
SELECT e.Name, d.DeptName
FROM Employees e
CROSS JOIN Departments d;

-- SELF JOIN (find employee's manager)
SELECT e.Name AS Employee, m.Name AS Manager
FROM Employees e
LEFT JOIN Employees m ON e.ManagerID = m.EmpID;`,
    tips: [
      'Draw Venn diagrams to explain visually',
      'Always mention which table is LEFT and which is RIGHT',
      'Explain when to use each type with real scenarios',
      'Mention that OUTER keyword is optional (LEFT JOIN = LEFT OUTER JOIN)'
    ]
  },
  {
    id: 7,
    question: 'What is the difference between UNION and UNION ALL?',
    level: 'intermediate',
    answer: 'UNION combines result sets and removes duplicates (slower). UNION ALL combines result sets and keeps all rows including duplicates (faster).',
    explanation: `**UNION**: 
- Combines results from two or more SELECT statements
- Removes duplicate rows
- Performs a DISTINCT operation (slower)
- Requires same number of columns with compatible data types

**UNION ALL**:
- Combines results from two or more SELECT statements
- Keeps ALL rows including duplicates
- Faster because no duplicate checking
- Use this when you know there are no duplicates or you want all rows`,
    codeExample: `-- UNION (removes duplicates)
SELECT City FROM Customers
UNION
SELECT City FROM Suppliers;

-- UNION ALL (keeps duplicates, faster)
SELECT City FROM Customers
UNION ALL
SELECT City FROM Suppliers;

-- UNION with ORDER BY (only at the end)
SELECT FirstName, 'Student' AS Type FROM Students
UNION
SELECT FirstName, 'Teacher' AS Type FROM Teachers
ORDER BY FirstName;

-- Multiple UNIONs
SELECT Name, 'Employee' AS Role FROM Employees
UNION ALL
SELECT Name, 'Manager' AS Role FROM Managers
UNION ALL
SELECT Name, 'Director' AS Role FROM Directors;`,
    tips: [
      'Always prefer UNION ALL if duplicates are not an issue — it is faster',
      'Both require same number of columns and compatible types',
      'ORDER BY can only be at the very end of the combined query',
      'Column names come from the FIRST SELECT statement'
    ]
  },
  {
    id: 8,
    question: 'What is the difference between a Stored Procedure and a Function?',
    level: 'intermediate',
    answer: 'Functions MUST return a value and can be used in SELECT/WHERE. Procedures may or may not return values and can perform DML operations. Functions cannot modify data; procedures can.',
    explanation: `**Stored Procedure**:
- May or may not return a value
- Can use DML (INSERT, UPDATE, DELETE)
- Cannot be called from SELECT/WHERE
- Supports TRY-CATCH error handling
- Can have output parameters
- Supports transactions

**Function**:
- MUST return a value (scalar or table)
- Cannot use DML operations
- Can be used in SELECT, WHERE, JOIN
- Cannot use TRY-CATCH
- Cannot call stored procedures
- Cannot use temp tables`,
    codeExample: `-- Stored Procedure
CREATE PROCEDURE sp_UpdateGrade
    @StudentID INT,
    @NewGrade NVARCHAR(2)
AS
BEGIN
    UPDATE Students SET Grade = @NewGrade
    WHERE StudentID = @StudentID;
END;

EXEC sp_UpdateGrade @StudentID = 1, @NewGrade = 'A';

-- Scalar Function
CREATE FUNCTION fn_GetStudentCount(@Grade NVARCHAR(2))
RETURNS INT
AS
BEGIN
    DECLARE @Count INT;
    SELECT @Count = COUNT(*) FROM Students
    WHERE Grade = @Grade;
    RETURN @Count;
END;

-- Use function in SELECT
SELECT dbo.fn_GetStudentCount('A') AS CountA;

-- Use function in WHERE
SELECT * FROM Grades
WHERE StudentCount > dbo.fn_GetStudentCount('B');`,
    tips: [
      'Key difference: Functions can be used in SELECT, procedures cannot',
      'Functions are deterministic (same input = same output ideally)',
      'Procedures are better for operations that modify data',
      'Functions should not have side effects'
    ]
  },
  {
    id: 9,
    question: 'What are ACID Properties in database transactions?',
    level: 'advanced',
    answer: 'ACID stands for Atomicity (all or nothing), Consistency (valid state), Isolation (concurrent transactions don\'t interfere), Durability (committed changes are permanent).',
    explanation: `**Atomicity**: A transaction is "all or nothing". If any part fails, the entire transaction is rolled back. Either ALL operations succeed, or NONE do.

**Consistency**: A transaction brings the database from one valid state to another. All rules, constraints, and triggers must be satisfied.

**Isolation**: Concurrent transactions execute as if they were sequential. One transaction shouldn't see intermediate results of another.

**Durability**: Once a transaction is committed, the changes are permanent, even if the system crashes immediately after.`,
    codeExample: `-- ACID in action with a bank transfer
BEGIN TRANSACTION;

BEGIN TRY
    -- Atomicity: Both operations must succeed
    UPDATE Accounts SET Balance = Balance - 1000
    WHERE AccountID = 1;
    
    UPDATE Accounts SET Balance = Balance + 1000
    WHERE AccountID = 2;
    
    -- Consistency: Check constraints
    IF (SELECT Balance FROM Accounts WHERE AccountID = 1) < 0
    BEGIN
        THROW 50001, 'Insufficient funds', 1;
    END
    
    -- Durability: Changes are permanent after commit
    COMMIT TRANSACTION;
    PRINT 'Transfer successful!';
END TRY
BEGIN CATCH
    -- Atomicity: Rollback everything on error
    ROLLBACK TRANSACTION;
    PRINT 'Transfer failed: ' + ERROR_MESSAGE();
END CATCH;

-- Isolation Levels
SET TRANSACTION ISOLATION LEVEL READ COMMITTED;
SET TRANSACTION ISOLATION LEVEL SERIALIZABLE;`,
    tips: [
      'Use a real-world example like bank transfer to explain',
      'Mention the different isolation levels and their trade-offs',
      'Explain what happens when ACID is violated',
      'Talk about the CAP theorem in distributed databases as a bonus'
    ]
  },
  {
    id: 10,
    question: 'What are Window Functions and how do they differ from GROUP BY?',
    level: 'advanced',
    answer: 'Window Functions perform calculations across a set of rows related to the current row WITHOUT reducing the number of rows (unlike GROUP BY which collapses rows into groups).',
    explanation: `**GROUP BY**: Collapses multiple rows into a single summary row per group. You lose individual row details.

**Window Functions**: Perform calculations across a window of rows while keeping ALL individual rows in the result. The window is defined by OVER() clause.

**Common Window Functions**:
- ROW_NUMBER(): Unique sequential number
- RANK(): Rank with gaps for ties
- DENSE_RANK(): Rank without gaps
- NTILE(n): Divide into n groups
- LEAD(): Access next row
- LAG(): Access previous row
- SUM/AVG/COUNT() OVER(): Running aggregates`,
    codeExample: `-- GROUP BY: Collapses rows
SELECT Grade, AVG(Age) AS AvgAge
FROM Students
GROUP BY Grade;
-- Result: One row per grade

-- Window Function: Keeps all rows
SELECT 
    FirstName, Grade, Age,
    AVG(Age) OVER(PARTITION BY Grade) AS AvgAgeInGrade
FROM Students;
-- Result: All rows preserved with extra column

-- Running Total
SELECT 
    OrderDate, Amount,
    SUM(Amount) OVER(ORDER BY OrderDate) AS RunningTotal
FROM Orders;

-- Ranking within partitions
SELECT 
    FirstName, Grade, Age,
    RANK() OVER(PARTITION BY Grade ORDER BY Age DESC) AS RankInGrade
FROM Students;

-- LAG and LEAD
SELECT 
    OrderDate, Amount,
    LAG(Amount, 1) OVER(ORDER BY OrderDate) AS PrevAmount,
    LEAD(Amount, 1) OVER(ORDER BY OrderDate) AS NextAmount
FROM Orders;`,
    tips: [
      'Key point: Window functions DON\'T reduce the number of rows',
      'Explain PARTITION BY as "GROUP BY for window functions"',
      'Mention that OVER() without PARTITION BY uses the entire result set',
      'Give practical examples: running totals, rankings, comparisons with previous rows'
    ]
  },
  {
    id: 11,
    question: 'What is a CTE (Common Table Expression) and when would you use it?',
    level: 'advanced',
    answer: 'A CTE is a temporary named result set defined within a single statement using the WITH keyword. It improves readability and can be used for recursive queries.',
    explanation: `**CTE Benefits**:
- Improves query readability
- Can reference itself (recursive CTE)
- Scoped to a single statement
- Better alternative to subqueries for complex logic

**Recursive CTE**:
- Has an anchor member (base case)
- Has a recursive member (references itself)
- Must have a termination condition
- Great for hierarchical data (org charts, tree structures)`,
    codeExample: `-- Simple CTE
WITH HighPerformers AS (
    SELECT FirstName, LastName, Grade
    FROM Students
    WHERE Grade = 'A'
)
SELECT * FROM HighPerformers;

-- Multiple CTEs
WITH 
StudentStats AS (
    SELECT Grade, COUNT(*) AS Cnt, AVG(Age) AS AvgAge
    FROM Students
    GROUP BY Grade
),
TopGrades AS (
    SELECT Grade FROM StudentStats
    WHERE Cnt > 10
)
SELECT s.* FROM Students s
INNER JOIN TopGrades t ON s.Grade = t.Grade;

-- Recursive CTE (Employee Hierarchy)
WITH EmpHierarchy AS (
    -- Anchor: Top-level managers
    SELECT EmpID, EmpName, ManagerID, 0 AS Level
    FROM Employees
    WHERE ManagerID IS NULL
    
    UNION ALL
    
    -- Recursive: Get subordinates
    SELECT e.EmpID, e.EmpName, e.ManagerID, h.Level + 1
    FROM Employees e
    INNER JOIN EmpHierarchy h ON e.ManagerID = h.EmpID
)
SELECT * FROM EmpHierarchy
ORDER BY Level, EmpName;`,
    tips: [
      'Compare CTE with subqueries and temp tables',
      'Mention that CTEs exist only for the duration of the query',
      'Recursive CTEs are a common interview topic — practice them',
      'CTEs make complex queries much more readable'
    ]
  },
  {
    id: 12,
    question: 'Explain Transaction Isolation Levels in SQL Server.',
    level: 'advanced',
    answer: 'SQL Server has 5 isolation levels: READ UNCOMMITTED, READ COMMITTED (default), REPEATABLE READ, SERIALIZABLE, and SNAPSHOT. Each provides different trade-offs between concurrency and consistency.',
    explanation: `**READ UNCOMMITTED**: Allows dirty reads. No locks. Fastest but least consistent.

**READ COMMITTED** (Default): Prevents dirty reads. Shared locks released after read.

**REPEATABLE READ**: Prevents dirty and non-repeatable reads. Shared locks held until end of transaction.

**SERIALIZABLE**: Prevents dirty reads, non-repeatable reads, and phantom reads. Range locks. Most consistent but slowest.

**SNAPSHOT**: Uses row versioning. Readers don't block writers. Good for read-heavy workloads.

**Concurrency Issues**:
- Dirty Read: Reading uncommitted changes
- Non-Repeatable Read: Same query returns different results
- Phantom Read: New rows appear between reads`,
    codeExample: `-- Set isolation level
SET TRANSACTION ISOLATION LEVEL READ UNCOMMITTED;

-- READ UNCOMMITTED (with hint)
SELECT * FROM Students WITH (NOLOCK);

-- SERIALIZABLE example
SET TRANSACTION ISOLATION LEVEL SERIALIZABLE;
BEGIN TRANSACTION;
    SELECT * FROM Students WHERE Grade = 'A';
    -- No other transaction can INSERT/UPDATE/DELETE
    -- rows that would affect this query
    WAITFOR DELAY '00:00:05';
    SELECT * FROM Students WHERE Grade = 'A';
    -- Guaranteed same result
COMMIT;

-- SNAPSHOT isolation (database level)
ALTER DATABASE MyDB SET ALLOW_SNAPSHOT_ISOLATION ON;
SET TRANSACTION ISOLATION LEVEL SNAPSHOT;`,
    tips: [
      'Know the default level (READ COMMITTED)',
      'Explain each concurrency problem: dirty read, non-repeatable read, phantom read',
      'SNAPSHOT is unique to SQL Server — mention it as a bonus',
      'Higher isolation = more consistency but less concurrency'
    ]
  }
];
