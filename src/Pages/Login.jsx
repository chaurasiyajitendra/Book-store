import { useFormik } from "formik";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router";
import * as Yup from "yup";
import { login } from "../App/features/userSlice";
import { toast } from "react-toastify";

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const users = useSelector(state => state.user.users);

  const validationSchema = Yup.object({
    email: Yup.string()
      .email("Invalid email address")
      .required("Email is required"),
    password: Yup.string()
      .min(6, "Password must be at least 6 characters")
      .required("Password is required"),
  });

  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    validationSchema,
    onSubmit: async (values, { setSubmitting }) => {
        await new Promise(resolve => setTimeout(resolve, 1000));
        setSubmitting(false);

        const user = users.find(user => user.email === values.email && user.password === values.password);
        if (!user) {
            toast.error("Invalid email or password");
            return; 
        } 
        toast.success("Logged in successfully!");
        dispatch(login(values));
        navigate("/");
    },
  });

  const { values, handleChange, handleBlur, handleSubmit, errors, touched, isSubmitting } = formik;

  return (
    // Changed to match the Alabaster background (#f8fafc) and Slate Charcoal theme
    <div className="min-h-screen bg-[#f8fafc] text-[#111827] font-sans antialiased flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        {/* Crisp crisp border layout instead of heavy colored shadows */}
        <div className="bg-white border border-[#e2e8f0] rounded p-8 shadow-sm">
          
          {/* Editorial-style Minimalist Header */}
          <div className="mb-8 pb-4 border-b border-[#e2e8f0]">
            <span className="text-[10px] font-mono tracking-[0.25em] text-[#64748b] uppercase block mb-1">
              Authentication // System
            </span>
            <h1 className="text-2xl font-light tracking-tight text-[#111827]">
              Sign In
            </h1>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            
            {/* Email Field */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="email" className="text-xs font-mono tracking-wider uppercase text-[#475569]">
                Email Address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="hello@example.com"
                value={values.email}
                onChange={handleChange}
                onBlur={handleBlur}
                className={`
                  w-full px-3 py-2 text-sm rounded border transition-all outline-none font-mono
                  ${errors.email && touched.email
                    ? "border-red-500 bg-red-50 focus:ring-1 focus:ring-red-200"
                    : "border-[#e2e8f0] bg-[#f8fafc] focus:border-[#111827] focus:bg-white"
                  }
                `}
              />
              {errors.email && touched.email && (
                <p className="text-[11px] font-mono text-red-600 mt-0.5">
                  error: {errors.email}
                </p>
              )}
            </div>

            {/* Password Field */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="password" className="text-xs font-mono tracking-wider uppercase text-[#475569]">
                Password
              </label>
              <input
                type="password"
                id="password"
                name="password"
                placeholder="••••••"
                value={values.password}
                onChange={handleChange}
                onBlur={handleBlur}
                className={`
                  w-full px-3 py-2 text-sm rounded border transition-all outline-none font-mono
                  ${errors.password && touched.password
                    ? "border-red-500 bg-red-50 focus:ring-1 focus:ring-red-200"
                    : "border-[#e2e8f0] bg-[#f8fafc] focus:border-[#111827] focus:bg-white"
                  }
                `}
              />
              {errors.password && touched.password && (
                <p className="text-[11px] font-mono text-red-600 mt-0.5">
                  error: {errors.password}
                </p>
              )}
            </div>

            {/* Solid Onyx Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full mt-2 py-2.5 rounded bg-[#111827] hover:bg-[#1f2937] text-white font-mono text-xs tracking-widest uppercase transition-all duration-150 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <div className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-3 w-3 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  [ Syncing... ]
                </div>
              ) : (
                "[ Execute Access ]"
              )}
            </button>

            {/* Footer Link */}
            <div className="text-center pt-4 border-t border-[#e2e8f0]">
              <p className="text-xs font-mono text-[#64748b]">
                No account?{" "}
                <Link to="/register" className="text-[#111827] font-bold hover:underline transition-colors">
                  Create Registry
                </Link>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;