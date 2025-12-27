import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { assignmentAPI } from '../../services/api';
import './AssignmentList.scss';

const AssignmentList = () => {
  const [assignments, setAssignments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchAssignments();
  }, []);

  const fetchAssignments = async () => {
    try {
      setLoading(true);
      const response = await assignmentAPI.getAll();
      setAssignments(response.data.data);
    } catch (err) {
      setError('Failed to load assignments. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAttempt = (assignmentId) => {
    navigate(`/assignment/${assignmentId}`);
  };

  const getDifficultyClass = (difficulty) => {
    return `assignment-card__difficulty--${difficulty.toLowerCase()}`;
  };

  if (loading) {
    return (
      <div className="spinner">
        <div className="spinner__circle"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="assignment-list">
        <div className="error-message">{error}</div>
      </div>
    );
  }

  return (
    <div className="assignment-list">
      <div className="assignment-list__header">
        <h1 className="assignment-list__title">SQL Assignments</h1>
        <p className="assignment-list__description">
          Practice your SQL skills with interactive assignments. Write queries, get hints, and see results in real-time.
        </p>
      </div>

      <div className="assignment-list__grid">
        {assignments.map((assignment) => (
          <div
            key={assignment._id}
            className="assignment-card"
            onClick={() => handleAttempt(assignment._id)}
          >
            <span
              className={`assignment-card__difficulty ${getDifficultyClass(
                assignment.description
              )}`}
            >
              {assignment.description}
            </span>
            <h3 className="assignment-card__title">{assignment.title}</h3>
            <p className="assignment-card__question">{assignment.question}</p>
            <div className="assignment-card__footer">
              <button className="assignment-card__button">
                Start Assignment →
              </button>
            </div>
          </div>
        ))}
      </div>

      {assignments.length === 0 && !loading && (
        <div className="text-center text-muted">
          No assignments available at the moment.
        </div>
      )}
    </div>
  );
};

export default AssignmentList;
