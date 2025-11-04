import React, { useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { doneAndReplace } from "../../Redux/Slice/UserSlice";
import "./signUp.css";

const SignIn = () => {
  const userReg = useSelector((state) => state.User.userInfo);
  const searchId = useSelector((state) => state.User.searchId);
  const userMailRef = useRef();
  const userPasswordRef = useRef();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const done = (e) => {
    e.preventDefault();

    const submitted = {
      userMail: (userMailRef.current?.value || "").trim(),
      userPassword: userPasswordRef.current?.value || "",
    };

    const matchedUser = userReg.find(
      (u) => u.userMail === submitted.userMail && u.userPassword === submitted.userPassword
    );

    if (matchedUser) {
    
      
      dispatch(doneAndReplace(matchedUser));
      navigate("/results"); 
    } else {
      alert("Invalid email or password");
    }
  };

  return (
    <div className="auth-wrap">
      <div className="auth-card">
        <h1 className="auth-title">
          {searchId ? <>Welcome <span className="id-badge">#{searchId}</span></> : "Login"}
        </h1>
        <form onSubmit={done} className="form-control-mother">
          <div className="form-group">
            <label>Email address</label>
            <input
              type="email"
              className="form-control"
              placeholder="name@example.com"
              ref={userMailRef}
              required
            />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              className="form-control"
              placeholder="Password"
              ref={userPasswordRef}
              required
              minLength={6}
            />
          </div>

          <div className="auth-actions">
            <button className="btn-gold" type="submit">Login</button>
            <p className="muted">
              New here?{" "}
              <Link to="/signup" className="link-gold">Register Now!</Link>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SignIn;
