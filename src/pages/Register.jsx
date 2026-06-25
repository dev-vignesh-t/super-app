import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useStore } from "../store/useStore";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MOBILE_PATTERN = /^\d{10}$/;

const Register = () => {
  const setUser = useStore((state) => state.setUser);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    username: "",
    email: "",
    mobile: "",
    consent: false,
  });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const next = {};
    if (!formData.name.trim()) next.name = "Field is required";
    if (!formData.username.trim()) next.username = "Field is required";
    if (!EMAIL_PATTERN.test(formData.email)) next.email = "Field is required";
    if (!MOBILE_PATTERN.test(formData.mobile)) next.mobile = "Field is required";
    if (!formData.consent) next.consent = "Check this box if you want to proceed";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      setUser(formData);
      navigate("/categories");
    }
  };

  const field = (label, key, type = "text") => (
    <div className="mb-4">
      <input
        type={type}
        placeholder={label}
        value={formData[key]}
        onChange={(e) => setFormData({ ...formData, [key]: e.target.value })}
        className={`w-full rounded-md bg-neutral-800 px-4 py-3 text-white placeholder-neutral-400 outline-none ${
          errors[key] ? "border border-red-500" : "border border-transparent"
        }`}
      />
      {errors[key] && <p className="mt-1 text-sm text-red-500">{errors[key]}</p>}
    </div>
  );

  return (
    <div className="flex min-h-screen bg-black text-white">
      <div className="relative hidden w-1/2 overflow-hidden md:block">
        {/* Stage-light gradient stands in for the concert photo — no external asset needed */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 30% 20%, rgba(99,102,241,0.55), transparent 45%), radial-gradient(circle at 75% 15%, rgba(244,63,94,0.45), transparent 40%), radial-gradient(circle at 50% 90%, rgba(34,197,94,0.25), transparent 50%), #0a0a0a",
          }}
        />
        <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(0,0,0,0.85),transparent_60%)]" />
        <p className="absolute bottom-10 left-8 max-w-sm text-3xl font-bold">
          Discover new things on Superapp
        </p>
      </div>

      <div className="flex w-full md:w-1/2 flex-col justify-center px-10 py-12">
        <h1 className="logo-font mb-1 text-4xl text-green-400">Super app</h1>
        <p className="mb-6 text-neutral-300">Create your new account</p>

        <form onSubmit={handleSubmit}>
          {field("Name", "name")}
          {field("UserName", "username")}
          {field("Email", "email", "email")}
          {field("Mobile", "mobile")}

          <div className="mb-4 flex items-center gap-2">
            <input
              type="checkbox"
              checked={formData.consent}
              onChange={(e) => setFormData({ ...formData, consent: e.target.checked })}
            />
            <span className="text-sm text-neutral-300">
              Share my registration data with Superapp
            </span>
          </div>
          {errors.consent && <p className="-mt-3 mb-3 text-sm text-red-500">{errors.consent}</p>}

          <button
            type="submit"
            className="w-full rounded-md bg-green-400 py-3 font-bold text-black hover:bg-green-300"
          >
            SIGN UP
          </button>

          <p className="mt-4 text-xs text-neutral-400">
            By clicking on Sign up, you agree to Superapp{" "}
            <span className="text-green-400">Terms and Conditions of Use</span>. To learn more
            about how Superapp collects, uses, shares and protects your personal data please head
            Superapp <span className="text-green-400">Privacy Policy</span>.
          </p>
        </form>
      </div>
    </div>
  );
};

export default Register;
