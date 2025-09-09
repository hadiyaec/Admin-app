"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Typography, Button, Box } from "@mui/material";

export default function HomePage() {
  const [auth, setAuth] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/login");
    } else {
      setAuth(true);
    }
  }, [router]);

  if (!auth) return null; // avoid flashing

  return (
    <Box textAlign="center" mt={8}>
      <Typography variant="h3" gutterBottom>
        Welcome to Admin Dashboard
      </Typography>
      <Typography variant="subtitle1" gutterBottom>
        Manage your products and categories easily 🚀
      </Typography>

      <Box mt={4}>
        <Button
          variant="contained"
          color="primary"
          sx={{ mr: 2 }}
          onClick={() => router.push("/products")}
        >
          Manage Products
        </Button>
        <Button
          variant="contained"
          color="secondary"
          onClick={() => router.push("/categories")}
        >
          Manage Categories
        </Button>
      </Box>
    </Box>
  );
}
