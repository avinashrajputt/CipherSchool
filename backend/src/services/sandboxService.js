const pool = require('../config/postgres');

class SandboxService {
  /**
   * Create a workspace schema for a user session
   * @param {string} workspaceId - Unique identifier for the workspace
   */
  async createWorkspace(workspaceId) {
    const schemaName = `workspace_${workspaceId}`;
    const client = await pool.connect();
    
    try {
      // Create schema
      await client.query(`CREATE SCHEMA IF NOT EXISTS ${schemaName}`);
      return { success: true, schemaName };
    } catch (error) {
      console.error('Error creating workspace:', error);
      throw error;
    } finally {
      client.release();
    }
  }

  /**
   * Setup tables for an assignment in a specific workspace
   * @param {string} workspaceId - Workspace identifier
   * @param {Array} sampleTables - Tables with columns and rows
   */
  async setupAssignmentTables(workspaceId, sampleTables) {
    const schemaName = `workspace_${workspaceId}`;
    const client = await pool.connect();

    try {
      await client.query('BEGIN');
      
      // Set search path to the workspace schema
      await client.query(`SET search_path TO ${schemaName}`);

      // Create tables and insert data
      for (const table of sampleTables) {
        // Drop table if exists
        await client.query(`DROP TABLE IF EXISTS ${table.tableName} CASCADE`);

        // Build CREATE TABLE statement
        const columnDefs = table.columns.map(col => 
          `${col.columnName} ${col.dataType}`
        ).join(', ');

        await client.query(`CREATE TABLE ${table.tableName} (${columnDefs})`);

        // Insert sample data
        if (table.rows && table.rows.length > 0) {
          const columnNames = table.columns.map(col => col.columnName).join(', ');
          
          for (const row of table.rows) {
            const values = table.columns.map(col => {
              const value = row[col.columnName];
              if (value === null || value === undefined) return 'NULL';
              if (typeof value === 'string') return `'${value.replace(/'/g, "''")}'`;
              return value;
            }).join(', ');

            await client.query(
              `INSERT INTO ${table.tableName} (${columnNames}) VALUES (${values})`
            );
          }
        }
      }

      await client.query('COMMIT');
      return { success: true, schemaName };
    } catch (error) {
      await client.query('ROLLBACK');
      console.error('Error setting up assignment tables:', error);
      throw error;
    } finally {
      client.release();
    }
  }

  /**
   * Execute a user's SQL query in their workspace
   * @param {string} workspaceId - Workspace identifier
   * @param {string} sqlQuery - SQL query to execute
   */
  async executeQuery(workspaceId, sqlQuery) {
    const schemaName = `workspace_${workspaceId}`;
    const client = await pool.connect();

    try {
      // Set search path to the workspace schema
      await client.query(`SET search_path TO ${schemaName}`);

      // Validate query (basic security check)
      if (!this.isQuerySafe(sqlQuery)) {
        throw new Error('Query contains potentially unsafe operations');
      }

      // Execute the query with a timeout
      const result = await client.query({
        text: sqlQuery,
        rowMode: 'array'
      });

      return {
        success: true,
        rows: result.rows,
        fields: result.fields.map(field => field.name),
        rowCount: result.rowCount
      };
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    } finally {
      client.release();
    }
  }

  /**
   * Get table structure and data for display
   * @param {string} workspaceId - Workspace identifier
   * @param {string} tableName - Name of the table
   */
  async getTableData(workspaceId, tableName) {
    const schemaName = `workspace_${workspaceId}`;
    const client = await pool.connect();

    try {
      await client.query(`SET search_path TO ${schemaName}`);
      
      const result = await client.query(`SELECT * FROM ${tableName} LIMIT 100`);
      
      return {
        success: true,
        rows: result.rows,
        fields: result.fields.map(field => ({
          name: field.name,
          dataType: field.dataTypeID
        }))
      };
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    } finally {
      client.release();
    }
  }

  /**
   * Clean up a workspace (delete schema and all tables)
   * @param {string} workspaceId - Workspace identifier
   */
  async cleanupWorkspace(workspaceId) {
    const schemaName = `workspace_${workspaceId}`;
    const client = await pool.connect();

    try {
      await client.query(`DROP SCHEMA IF EXISTS ${schemaName} CASCADE`);
      return { success: true };
    } catch (error) {
      console.error('Error cleaning up workspace:', error);
      throw error;
    } finally {
      client.release();
    }
  }

  /**
   * Basic SQL injection prevention
   * @param {string} query - SQL query to validate
   */
  isQuerySafe(query) {
    const upperQuery = query.toUpperCase();
    
    // Block dangerous operations
    const dangerousKeywords = [
      'DROP SCHEMA',
      'DROP DATABASE',
      'CREATE SCHEMA',
      'ALTER SCHEMA',
      'DROP TABLE',
      'CREATE TABLE',
      'ALTER TABLE',
      'TRUNCATE',
      'INSERT',
      'UPDATE',
      'DELETE',
      'GRANT',
      'REVOKE'
    ];

    for (const keyword of dangerousKeywords) {
      if (upperQuery.includes(keyword)) {
        return false;
      }
    }

    return true;
  }
}

module.exports = new SandboxService();
