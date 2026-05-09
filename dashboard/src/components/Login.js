import * as React from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Avatar from "@mui/material/Avatar";
import Button from "@mui/material/Button";
import CssBaseline from "@mui/material/CssBaseline";
import TextField from "@mui/material/TextField";
import Box from "@mui/material/Box";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import Typography from "@mui/material/Typography";
import Container from "@mui/material/Container";
import Alert from "@mui/material/Alert";
import { createTheme, ThemeProvider } from "@mui/material/styles";

import { useAuth } from "../hooks/useAuth";
import { API_BASE_URL } from "../config/api";

const defaultTheme = createTheme();

export default function Login() {
  const [alert, setAlert] = React.useState({ st: false, msg: "" });
  const [credentials, setCredentials] = React.useState({
    prn: "",
    name: "",
  });
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const navigate = useNavigate();
  const { login, user } = useAuth();

  React.useEffect(() => {
    if (user) {
      navigate("/", { replace: true });
    }
  }, [navigate, user]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setCredentials((currentCredentials) => ({
      ...currentCredentials,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const data = {
      prn: credentials.prn.trim(),
      name: credentials.name.trim(),
    };

    if (!data.prn || !data.name) {
      setAlert({ st: true, msg: "Please enter both PRN and Name" });
      return;
    }

    setAlert({ st: false, msg: "" });
    setIsSubmitting(true);
    console.debug("[login] Sending login request", {
      prn: data.prn,
      name: data.name,
    });

    try {
      const res = await axios.post(`${API_BASE_URL}/user/login`, data, {
        headers: {
          "Content-Type": "application/json",
        },
      });

      console.debug("[login] Backend response", {
        success: res.data?.success,
        message: res.data?.message,
        hasToken: Boolean(res.data?.token),
      });

      if (!res.data?.success || !res.data?.token) {
        setAlert({ st: true, msg: res.data?.message || "Login failed" });
        return;
      }

      login(res.data.token);
    } catch (error) {
      console.debug("[login] Login failed", error);

      if (error.response) {
        setAlert({
          st: true,
          msg:
            error.response.data?.message ||
            error.response.data?.error ||
            "Invalid credentials",
        });
      } else if (error.request) {
        setAlert({ st: true, msg: "Network Error" });
      } else {
        setAlert({ st: true, msg: "Something Went Wrong" });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <ThemeProvider theme={defaultTheme}>
      <Container component="main" maxWidth="xs">
        <CssBaseline />
        <Box
          sx={{
            marginTop: 8,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <Avatar sx={{ m: 1, bgcolor: "secondary.main" }}>
            <LockOutlinedIcon />
          </Avatar>
          <Typography component="h1" variant="h5">
            Login
          </Typography>
          <Box
            component="form"
            onSubmit={handleSubmit}
            noValidate
            sx={{ mt: 1 }}
          >
            {alert.st === true ? (
              <Alert severity="error">{alert.msg}</Alert>
            ) : null}
            <TextField
              margin="normal"
              required
              fullWidth
              id="prn"
              label="PRN"
              name="prn"
              autoComplete="username"
              autoFocus
              value={credentials.prn}
              onChange={handleChange}
            />
            <TextField
              margin="normal"
              required
              fullWidth
              name="name"
              label="Name"
              type="password"
              id="name"
              autoComplete="name"
              value={credentials.name}
              onChange={handleChange}
            />
            <Button
              type="submit"
              fullWidth
              variant="contained"
              sx={{ mt: 3, mb: 2 }}
              disabled={isSubmitting}
            >
              {isSubmitting ? "Signing In..." : "Sign In"}
            </Button>
          </Box>
        </Box>
      </Container>
    </ThemeProvider>
  );
}
