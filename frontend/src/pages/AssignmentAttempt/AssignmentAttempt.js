import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Editor from '@monaco-editor/react';
import { assignmentAPI, queryAPI, hintAPI } from '../../services/api';
import './AssignmentAttempt.scss';

const AssignmentAttempt = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [assignment, setAssignment] = useState(null);
  const [workspaceId, setWorkspaceId] = useState(null);
  const [sqlQuery, setSqlQuery] = useState('');
  const [queryResult, setQueryResult] = useState(null);
  const [hint, setHint] = useState('');
  const [loading, setLoading] = useState(true);
  const [executing, setExecuting] = useState(false);
  const [gettingHint, setGettingHint] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState('');

  // Generate a simple user ID (in real app, use authentication)
  const userId = 'user_' + Math.random().toString(36).substr(2, 9);

  useEffect(() => {
    initializeAssignment();
  }, [id]);

  const initializeAssignment = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Fetch assignment details
      const assignmentResponse = await assignmentAPI.getById(id);
      setAssignment(assignmentResponse.data.data);
      
      // Initialize workspace
      const workspaceResponse = await queryAPI.initializeWorkspace(id, userId);
      setWorkspaceId(workspaceResponse.data.workspaceId);
    } catch (err) {
      setError('Failed to load assignment. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleExecuteQuery = async () => {
    if (!sqlQuery.trim()) {
      setError('Please write a SQL query first.');
      return;
    }

    try {
      setExecuting(true);
      setError(null);
      setSuccess('');
      
      const response = await queryAPI.executeQuery(
        workspaceId,
        sqlQuery,
        userId,
        id
      );

      if (response.data.success) {
        setQueryResult(response.data);
        setSuccess('Query executed successfully!');
        
        // Optionally verify result
        try {
          const verifyResponse = await queryAPI.verifyQuery(id, response.data);
          if (verifyResponse.data.isCorrect) {
            setSuccess('🎉 Correct! Your query matches the expected output.');
          }
        } catch (verifyErr) {
          console.error('Verification error:', verifyErr);
        }
      } else {
        setError(response.data.error || 'Query execution failed.');
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to execute query.');
      console.error(err);
    } finally {
      setExecuting(false);
    }
  };

  const handleGetHint = async () => {
    try {
      setGettingHint(true);
      setError(null);
      
      const response = await hintAPI.getHint(id, sqlQuery);
      setHint(response.data.hint);
    } catch (err) {
      setError('Failed to get hint. Please try again.');
      console.error(err);
    } finally {
      setGettingHint(false);
    }
  };

  const handleReset = () => {
    setSqlQuery('');
    setQueryResult(null);
    setHint('');
    setError(null);
    setSuccess('');
  };

  const getDifficultyClass = (difficulty) => {
    return `assignment-attempt__difficulty--${difficulty.toLowerCase()}`;
  };

  if (loading) {
    return (
      <div className="spinner">
        <div className="spinner__circle"></div>
      </div>
    );
  }

  if (!assignment) {
    return (
      <div className="assignment-attempt">
        <div className="error-message">Assignment not found.</div>
      </div>
    );
  }

  return (
    <div className="assignment-attempt">
      <div className="assignment-attempt__header">
        <button
          className="assignment-attempt__back"
          onClick={() => navigate('/')}
        >
          ← Back to Assignments
        </button>
        
        <div className="assignment-attempt__title-row">
          <h1>{assignment.title}</h1>
          <span className={`assignment-attempt__difficulty ${getDifficultyClass(assignment.description)}`}>
            {assignment.description}
          </span>
        </div>
      </div>

      <div className="assignment-attempt__layout">
        {/* Question and Sample Data Panel */}
        <div className="assignment-attempt__panel">
          <h2 className="assignment-attempt__panel-title">Question</h2>
          <p className="assignment-attempt__question">{assignment.question}</p>
          
          <h3 className="assignment-attempt__panel-title" style={{ marginTop: '2rem' }}>
            Sample Data
          </h3>
          <div className="sample-data">
            <div className="sample-data__tables">
              {assignment.sampleTables.map((table, idx) => (
                <div key={idx}>
                  <h4 className="sample-data__table-name">{table.tableName}</h4>
                  <div style={{ overflowX: 'auto' }}>
                    <table className="sample-data__table">
                      <thead>
                        <tr>
                          {table.columns.map((col, colIdx) => (
                            <th key={colIdx}>
                              {col.columnName}
                              <span style={{ fontSize: '0.75rem', color: '#9ca3af', marginLeft: '4px' }}>
                                ({col.dataType})
                              </span>
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {table.rows.map((row, rowIdx) => (
                          <tr key={rowIdx}>
                            {table.columns.map((col, colIdx) => (
                              <td key={colIdx}>{row[col.columnName]}</td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* SQL Editor and Results Panel */}
        <div className="assignment-attempt__panel">
          <div className="assignment-attempt__editor">
            <div className="assignment-attempt__editor-header">
              <h2 className="assignment-attempt__panel-title" style={{ marginBottom: 0 }}>
                SQL Editor
              </h2>
              <div className="assignment-attempt__editor-actions">
                <button
                  className="assignment-attempt__button assignment-attempt__button--hint"
                  onClick={handleGetHint}
                  disabled={gettingHint}
                >
                  {gettingHint ? 'Getting Hint...' : '💡 Get Hint'}
                </button>
                <button
                  className="assignment-attempt__button assignment-attempt__button--secondary"
                  onClick={handleReset}
                >
                  Reset
                </button>
                <button
                  className="assignment-attempt__button"
                  onClick={handleExecuteQuery}
                  disabled={executing}
                >
                  {executing ? 'Executing...' : '▶ Execute'}
                </button>
              </div>
            </div>

            <div className="assignment-attempt__editor-container">
              <Editor
                height="300px"
                defaultLanguage="sql"
                value={sqlQuery}
                onChange={(value) => setSqlQuery(value || '')}
                theme="vs-light"
                options={{
                  minimap: { enabled: false },
                  fontSize: 14,
                  lineNumbers: 'on',
                  scrollBeyondLastLine: false,
                  wordWrap: 'on',
                  automaticLayout: true,
                }}
              />
            </div>

            {hint && (
              <div className="assignment-attempt__hint">
                <div className="assignment-attempt__hint-title">💡 Hint:</div>
                <div className="assignment-attempt__hint-text">{hint}</div>
              </div>
            )}

            {error && <div className="error-message">{error}</div>}
            {success && <div className="success-message">{success}</div>}

            {/* Results Section */}
            {queryResult && (
              <div className="results">
                <h3 className="assignment-attempt__panel-title">Query Results</h3>
                {queryResult.rows && queryResult.rows.length > 0 ? (
                  <>
                    <div className="results__table-container">
                      <table className="results__table">
                        <thead>
                          <tr>
                            {queryResult.fields.map((field, idx) => (
                              <th key={idx}>{field}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {queryResult.rows.map((row, rowIdx) => (
                            <tr key={rowIdx}>
                              {row.map((cell, cellIdx) => (
                                <td key={cellIdx}>{cell !== null ? cell : 'NULL'}</td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    <div className="results__info">
                      {queryResult.rowCount} row(s) returned
                    </div>
                  </>
                ) : (
                  <div className="results__empty">
                    Query executed successfully but returned no rows.
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AssignmentAttempt;
