function ProgressCard({ percentage, completedTasks }) {
  return (
   <div className="progress-section">
  <h3>Overall Progress</h3>

  <div className="progress-bar">
    <div
      className="progress-fill"
      style={{ width: `${percentage}%` }}
    ></div>
  </div>

  <p>{percentage}% Completed ({completedTasks} tasks)</p>
</div>
  );
}

export default ProgressCard;