// Register.jsx (only handleRegister part changed)

const handleRegister = async (e) => {
  e.preventDefault();

  if (!validateForm()) return;

  setLoading(true);
  try {
    const response = await fetch("http://localhost:5000/api/createUser", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        username,
        email,
        phone,
        dob,
        password,
      }),
    });

    const data = await response.json();

    if (response.ok) {
      toast.success(`Registration successful! Welcome, ${username}`);
      setUsername("");
      setEmail("");
      setPhone("");
      setDob("");
      setPassword("");
    } else {
      toast.error(data.message || "Registration failed");
    }
  } catch (error) {
    toast.error("Server error. Please try again.");
  } finally {
    setLoading(false);
  }
};
