import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { setUserInfo } from "../../Redux/Slice/UserSlice";
import "./signUp.css";

const SignUp = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [form, setForm] = useState({
    userName: "",
    userMail: "",
    userPassword: "",
    nationalId: "",
    age: "",
    phone: "",
    track: "frontend",
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.userName.trim()) e.userName = "الاسم مطلوب";
    if (!/^\S+@\S+\.\S+$/.test(form.userMail)) e.userMail = "ايميل غير صالح";
    if (form.userPassword.length < 6) e.userPassword = "الرقم السري لا يقل عن 6 أحرف";
    if (!/^\d{14}$/.test(form.nationalId)) e.nationalId = "الرقم القومي 14 رقم";
    const ageNum = Number(form.age);
    if (!ageNum || ageNum < 12 || ageNum > 60) e.age = "العمر بين 12 و 60";
    if (!/^\d{11,15}$/.test(form.phone)) e.phone = "رقم تليفون من 11 لـ 15 رقم";
    if (!["frontend", "backend"].includes(form.track)) e.track = "اختار التراك المطلوب";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
  };

  const reg = (e) => {
    e.preventDefault();
    if (!validate()) return;


    const user = { ...form };
    dispatch(setUserInfo(user));
    navigate("/login");
  };

  return (
    <div className="auth-wrap">
      <div className="auth-card">
        <h1 className="auth-title">Register</h1>
        <form onSubmit={reg} className="form-control-mother">
          <div className="form-group ">
            <label>Full Name</label>
            <input
              name="userName"
              value={form.userName}
              onChange={onChange}
              className={`form-control ${errors.userName ? "is-invalid" : ""}`}
              placeholder="Enter your name"
            />
            {errors.userName && <small className="invalid">{errors.userName}</small>}
          </div>

          <div className="form-group">
            <label>Email address</label>
            <input
              type="email"
              name="userMail"
              value={form.userMail}
              onChange={onChange}
              className={`form-control ${errors.userMail ? "is-invalid" : ""}`}
              placeholder="name@example.com"
            />
            {errors.userMail && <small className="invalid">{errors.userMail}</small>}
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              name="userPassword"
              value={form.userPassword}
              onChange={onChange}
              className={`form-control ${errors.userPassword ? "is-invalid" : ""}`}
              placeholder="Password"
            />
            {errors.userPassword && (
              <small className="invalid">{errors.userPassword}</small>
            )}
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>National ID</label>
              <input
                name="nationalId"
                value={form.nationalId}
                onChange={onChange}
                className={`form-control ${errors.nationalId ? "is-invalid" : ""}`}
                placeholder="14 digits"
              />
              {errors.nationalId && (
                <small className="invalid">{errors.nationalId}</small>
              )}
            </div>

            <div className="form-group">
              <label>Age</label>
              <input
                name="age"
                value={form.age}
                onChange={onChange}
                className={`form-control ${errors.age ? "is-invalid" : ""}`}
                placeholder="e.g. 22"
              />
              {errors.age && <small className="invalid">{errors.age}</small>}
            </div>

            <div className="form-group">
              <label>Phone Number</label>
              <input
                name="phone"
                value={form.phone}
                onChange={onChange}
                className={`form-control ${errors.phone ? "is-invalid" : ""}`}
                placeholder="e.g. 01012345678"
              />
              {errors.phone && <small className="invalid">{errors.phone}</small>}
            </div>
          </div>

          <div className="form-group">
            <label>Track</label>
            <select
              name="track"
              value={form.track}
              onChange={onChange}
              className={`form-control ${errors.track ? "is-invalid" : ""}`}
            >
              <option value="frontend">Front-End</option>
              <option value="backend">Back-End</option>
            </select>
            {errors.track && <small className="invalid">{errors.track}</small>}
          </div>

          <div className="auth-actions">
            <button className="btn-gold" type="submit">
              Register
            </button>
            <p className="muted">
              Already have an account?{" "}
              <Link to="/login" className="link-gold">
                Login
              </Link>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SignUp;
