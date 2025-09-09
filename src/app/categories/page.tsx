"use client";

import { useEffect, useState } from "react";
import { CategoryAPI } from "../lib/api";
import { Category } from "../types";
import ProtectedRoute from "../components/ProtectedRoute";
import {
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  CardMedia,
  Box,
} from "@mui/material";

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [newCategory, setNewCategory] = useState({ name: "" });
  const [editCategory, setEditCategory] = useState<Category | null>(null);

  const fetchData = async () => setCategories(await CategoryAPI.getAll());

  useEffect(() => {
    fetchData();
  }, []);

  const handleAdd = async () => {
    await CategoryAPI.create({ ...newCategory, image: "https://placeimg.com/640/480/any" });
    setNewCategory({ name: "" });
    fetchData();
  };

  const handleDelete = async (id: number) => {
    await CategoryAPI.remove(id);
    fetchData();
  };

  const handleUpdate = async () => {
    if (editCategory) {
      await CategoryAPI.update(editCategory.id, {
        name: editCategory.name,
        image: editCategory.image,
      });
      setEditCategory(null);
      fetchData();
    }
  };

  return (
    <ProtectedRoute>
      <Typography variant="h4" gutterBottom>Categories</Typography>

      {/* Create */}
      <TextField
        label="Name"
        value={newCategory.name}
        onChange={(e) => setNewCategory({ name: e.target.value })}
      />
      <Button variant="contained" onClick={handleAdd} style={{marginLeft:"6px",marginTop:"9px"}}>Add</Button>

      {/* List */}
     <Box
  display="flex"
  flexWrap="wrap"
  gap={2}
  marginTop={"5px"}
>
  {categories.map((c) => (
    <Box key={c.id} flex="1 1 300px">
            <Card>
                {c.image && (
                <CardMedia
                  component="img"
                  height="200"
                  image={c.image}
                  alt={c.name}
                />
              )}
              <CardContent>
                <Typography variant="h6">{c.name}</Typography>
                <Button onClick={() => setEditCategory(c)}>Edit</Button>
                <Button color="error" onClick={() => handleDelete(c.id)}>Delete</Button>
              </CardContent>
            </Card>
          </Box>
        ))}
      </Box>

      {/* Update Dialog */}
      <Dialog open={!!editCategory} onClose={() => setEditCategory(null)}>
        <DialogTitle>Edit Category</DialogTitle>
        <DialogContent>
          <TextField
            fullWidth
            label="Name"
            margin="dense"
            value={editCategory?.name || ""}
            onChange={(e) => setEditCategory({ ...editCategory!, name: e.target.value })}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setEditCategory(null)}>Cancel</Button>
          <Button variant="contained" onClick={handleUpdate}>Save</Button>
        </DialogActions>
      </Dialog>
    </ProtectedRoute>
  );
}
