import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

import "./UserResults.css";

const UserResults = () => {
  const user = useSelector((state) => state.User.userDone);
  let _id = 47248; // موقت
 //  \ لو مفيش يوزر مسجل دخول
  if (!user) {
    return (
      <div className="results-wrap">
        <div className="results-card">
          <h2 className="results-title">No user session</h2>
          <p className="muted">Please sign in to view your results</p>
          <Link to="/login" className="btn-gold">
            Go to Login
          </Link>
        </div>
      </div>
    );
  }


  // لحد الداتا ما تتحط
  const scores = [
    { subject: "HTML", score: 85 },
    { subject: "CSS", score: 90 },
  ];
  
  const rows = user.scores ?  user.scores : scores; 

  const avg =
    rows.length > 0
      ? Math.round(
          (rows.reduce((sum, r) => sum + (r.score || 0), 0) / rows.length) * 10
        ) / 10
      : 0;

  const status = avg >= 70 ? "Passed" : "Pending";

  return (
    <div className="results-wrap">
      <div className="results-card">
        <header className="user-head">
          <div>
            <h1 className="results-title">SEF Academy — Results</h1>
            <p className="muted">
              Welcome <span className="id-badge">#{user.id?user.id:_id}</span>
            </p>
          </div>

          <div className="user-meta">
            <div>
              <span>Name:</span> {user.userName}
            </div>
            <div>
              <span>Track:</span>{" "}
              {user.track === "backend" ? "Back-End" : "Front-End"}
            </div>
            <div>
              <span>Email:</span> {user.userMail}
            </div>
            <div>
              <span>Phone:</span> {user.phone}
            </div>
          </div>
        </header>

        
        {rows.length > 0 ? (
          <>
            <div className="table-wrap">
              <table className="gold-table">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Subject</th>
                    <th>Score</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r, i) => (
                    <tr key={r.subject || i}>
                      <td>{i + 1}</td>
                      <td>{r.subject}</td>
                      <td>{r.score}</td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr>
                    <td colSpan="2">Average</td>
                    <td>{avg}</td>
                  </tr>
                </tfoot>
              </table>
            </div>

            <div className="status-line">
              <span className={`status ${status === "Passed" ? "ok" : "wait"}`}>
                {status}
              </span>
            </div>
          </>
        ) : (
          
          <p className="muted text-center mt-4">
            No grades available yet. Please check back later.
          </p>
        )}
      </div>
    </div>
  );
};

export default UserResults;
