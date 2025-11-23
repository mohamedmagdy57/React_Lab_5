import React, { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";

const emailRegex = /^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/;
const usernameRegex = /^\S+$/;
const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/;

export default function Register() {
  const navigate = useNavigate();
  const [errors, setErrors] = useState({});
  const formRef = useRef(null);

  function validate(values) {
    const errs = {};
    if (!values.email) errs.email = "Email is required.";
    else if (!emailRegex.test(values.email))
      errs.email = "Email format invalid.";

    if (!values.name) errs.name = "Name is required.";
    if (!values.username) errs.username = "Username is required.";
    else if (!usernameRegex.test(values.username))
      errs.username = "Username must not contain spaces.";

    if (!values.password) errs.password = "Password is required.";
    else if (!passwordRegex.test(values.password))
      errs.password =
        "Password must be at least 8 chars, include upper, lower, digit and special char.";

    if (!values.confirm) errs.confirm = "Confirm password is required.";
    else if (values.password !== values.confirm)
      errs.confirm = "Passwords do not match.";

    return errs;
  }
  function handleSubmit(e) {
    e.preventDefault();
    const form = new FormData(formRef.current);
    const values = Object.fromEntries(form.entries());
    const v = validate(values);
    setErrors(v);
    if (Object.keys(v).length === 0) {
      alert(JSON.stringify(values, null, 2));
      navigate("/products");
    }
  }

  return (
    <div className="card p-4 mx-auto" style={{ maxWidth: 720 }}>
      <h3 className="mb-3">Register</h3>
      <form ref={formRef} onSubmit={handleSubmit} noValidate>
        <div className="mb-3">
          <label htmlFor="email" className="form-label">
            Email address
          </label>
          <input
            id="email"
            name="email"
            type="email"
            className={`form-control ${errors.email ? "is-invalid" : ""}`}
            placeholder="you@example.com"
          />
          {errors.email && (
            <div className="invalid-feedback">{errors.email}</div>
          )}
        </div>

        <div className="mb-3">
          <label htmlFor="name" className="form-label">
            Name
          </label>
          <input
            id="name"
            name="name"
            className={`form-control ${errors.name ? "is-invalid" : ""}`}
          />
          {errors.name && <div className="invalid-feedback">{errors.name}</div>}
        </div>

        <div className="mb-3">
          <label htmlFor="username" className="form-label">
            Username
          </label>
          <input
            id="username"
            name="username"
            className={`form-control ${errors.username ? "is-invalid" : ""}`}
          />
          {errors.username && (
            <div className="invalid-feedback">{errors.username}</div>
          )}
        </div>

        <div className="mb-3">
          <label htmlFor="password" className="form-label">
            Password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            className={`form-control ${errors.password ? "is-invalid" : ""}`}
          />
          {errors.password && (
            <div className="invalid-feedback">{errors.password}</div>
          )}
        </div>

        <div className="mb-3">
          <label htmlFor="confirm" className="form-label">
            Confirm Password
          </label>
          <input
            id="confirm"
            name="confirm"
            type="password"
            className={`form-control ${errors.confirm ? "is-invalid" : ""}`}
          />
          {errors.confirm && (
            <div className="invalid-feedback">{errors.confirm}</div>
          )}
        </div>

        <div className="d-flex gap-2">
          <button className="btn btn-primary">Register</button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => {
              formRef.current.reset();
              setErrors({});
            }}
          >
            Reset
          </button>
        </div>

        <div className="mt-3">
          <small className="text-muted">
            Password: min 8 chars, include upper, lower, digit and special char.
            Example: P@ssword1234
          </small>
        </div>
      </form>
    </div>
  );
}
