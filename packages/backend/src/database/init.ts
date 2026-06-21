import pool from '../config/database';

const initializeDatabase = async () => {
  const client = await pool.connect();

  try {
    // Create users table
    await client.query(`
      CREATE TABLE IF NOT EXISTS users (
        id VARCHAR(36) PRIMARY KEY,
        email VARCHAR(255) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL,
        firstName VARCHAR(100),
        lastName VARCHAR(100),
        company VARCHAR(255),
        phone VARCHAR(20),
        createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
    await client.query(`CREATE INDEX IF NOT EXISTS idx_email ON users(email)`);
    console.log('✓ Users table created');

    // Create requirements_forms table
    await client.query(`
      CREATE TABLE IF NOT EXISTS requirements_forms (
        id VARCHAR(36) PRIMARY KEY,
        userId VARCHAR(36) NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        title VARCHAR(255) NOT NULL,
        description TEXT,
        status VARCHAR(20) DEFAULT 'draft' CHECK (status IN ('draft', 'submitted', 'in-review', 'approved', 'rejected')),
        completionPercentage INT DEFAULT 0,
        formData JSONB,
        createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        submittedAt TIMESTAMP NULL
      )
    `);
    await client.query(`CREATE INDEX IF NOT EXISTS idx_userId ON requirements_forms(userId)`);
    await client.query(`CREATE INDEX IF NOT EXISTS idx_status ON requirements_forms(status)`);
    console.log('✓ Requirements forms table created');

    // Create form_sections table for tracking completion
    await client.query(`
      CREATE TABLE IF NOT EXISTS form_sections (
        id VARCHAR(36) PRIMARY KEY,
        formId VARCHAR(36) NOT NULL REFERENCES requirements_forms(id) ON DELETE CASCADE,
        sectionName VARCHAR(100) NOT NULL,
        isComplete BOOLEAN DEFAULT FALSE,
        completionPercentage INT DEFAULT 0,
        lastModified TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        UNIQUE(formId, sectionName)
      )
    `);
    await client.query(`CREATE INDEX IF NOT EXISTS idx_formId ON form_sections(formId)`);
    console.log('✓ Form sections table created');

    // Create file_uploads table
    await client.query(`
      CREATE TABLE IF NOT EXISTS file_uploads (
        id VARCHAR(36) PRIMARY KEY,
        formId VARCHAR(36) NOT NULL REFERENCES requirements_forms(id) ON DELETE CASCADE,
        fileName VARCHAR(255) NOT NULL,
        fileSize INT NOT NULL,
        fileType VARCHAR(50),
        filePath VARCHAR(255) NOT NULL,
        uploadedBy VARCHAR(36) REFERENCES users(id) ON DELETE SET NULL,
        uploadedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
    await client.query(`CREATE INDEX IF NOT EXISTS idx_formId_files ON file_uploads(formId)`);
    await client.query(`CREATE INDEX IF NOT EXISTS idx_uploadedBy ON file_uploads(uploadedBy)`);
    console.log('✓ File uploads table created');

    // Create form_comments table
    await client.query(`
      CREATE TABLE IF NOT EXISTS form_comments (
        id VARCHAR(36) PRIMARY KEY,
        formId VARCHAR(36) NOT NULL REFERENCES requirements_forms(id) ON DELETE CASCADE,
        userId VARCHAR(36) NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        comment TEXT NOT NULL,
        createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
    await client.query(`CREATE INDEX IF NOT EXISTS idx_formId_comments ON form_comments(formId)`);
    await client.query(`CREATE INDEX IF NOT EXISTS idx_userId_comments ON form_comments(userId)`);
    console.log('✓ Form comments table created');

    // Create form_revisions table for history tracking
    await client.query(`
      CREATE TABLE IF NOT EXISTS form_revisions (
        id VARCHAR(36) PRIMARY KEY,
        formId VARCHAR(36) NOT NULL REFERENCES requirements_forms(id) ON DELETE CASCADE,
        revisionNumber INT NOT NULL,
        changesSummary TEXT,
        formDataSnapshot JSONB,
        createdBy VARCHAR(36) REFERENCES users(id) ON DELETE SET NULL,
        createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        UNIQUE(formId, revisionNumber)
      )
    `);
    await client.query(`CREATE INDEX IF NOT EXISTS idx_formId_rev ON form_revisions(formId)`);
    console.log('✓ Form revisions table created');

    console.log('✅ Database initialization completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Database initialization failed:', error);
    process.exit(1);
  } finally {
    client.release();
  }
};

initializeDatabase();
