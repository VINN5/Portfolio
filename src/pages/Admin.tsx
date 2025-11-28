import { useState, useEffect } from "react";
import { TextField, Button, Select, MenuItem, Box, List, ListItem, ListItemText, IconButton, Container, Typography } from "@mui/material";
import { Edit, Delete } from "@mui/icons-material";
import api from "../services/api.ts";

export default function Admin() {
  const [token, setToken] = useState(localStorage.getItem("token") || "");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [items, setItems] = useState<any[]>([]);
  const [form, setForm] = useState({ section: "about", title: "", description: "", link: "", image: null as File | null, _id: "" });

  useEffect(() => { if (token) fetchItems(); }, [token]);

  const fetchItems = () => api.get("/items").then(res => setItems(res.data));

  const login = async () => {
    const res = await api.post("/auth/login", { username, password });
    localStorage.setItem("token", res.data.token);
    setToken(res.data.token);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const data = new FormData();
    data.append("section", form.section);
    data.append("title", form.title);
    data.append("description", form.description);
    if (form.link) data.append("link", form.link);
    if (form.image) data.append("image", form.image);

    if (form._id) {
      await api.put(`/items/${form._id}`, data);
    } else {
      await api.post("/items", data);
    }
    setForm({ section: "about", title: "", description: "", link: "", image: null, _id: "" });
    fetchItems();
  };

  const startEdit = (item: any) => setForm({ ...item, image: null });
  const remove = async (id: string) => { if (window.confirm("Delete?")) { await api.delete(`/items/${id}`); fetchItems(); }};

  if (!token) {
    return (
      <Container maxWidth="sm" sx={{ mt: 10 }}>
        <Typography variant="h5" gutterBottom>Admin Login</Typography>
        <TextField label="Username" fullWidth margin="normal" value={username} onChange={e => setUsername(e.target.value)} />
        <TextField label="Password" type="password" fullWidth margin="normal" value={password} onChange={e => setPassword(e.target.value)} />
        <Button variant="contained" onClick={login}>Login</Button>
      </Container>
    );
  }

  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>Admin Panel</Typography>
      <Box component="form" onSubmit={handleSubmit} encType="multipart/form-data" sx={{ mb: 4 }}>
        <Select value={form.section} onChange={e => setForm({ ...form, section: e.target.value })} fullWidth margin="normal">
          <MenuItem value="about">About Me</MenuItem>
          <MenuItem value="project">Project</MenuItem>
        </Select>
        <TextField label="Title" fullWidth margin="normal" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} />
        <TextField label="Description" multiline rows={4} fullWidth margin="normal" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
        {form.section === "project" && <TextField label="Link (optional)" fullWidth margin="normal" value={form.link} onChange={e => setForm({ ...form, link: e.target.value })} />}
        <input type="file" accept="image/*" onChange={e => setForm({ ...form, image: e.target.files?.[0] || null })} style={{ margin: "16px 0" }} />
        <Button type="submit" variant="contained" color="primary">{form._id ? "Update" : "Add"}</Button>
      </Box>

      <List>
        {items.map(item => (
          <ListItem key={item._id} secondaryAction={
            <>
              <IconButton onClick={() => startEdit(item)}><Edit /></IconButton>
              <IconButton onClick={() => remove(item._id)}><Delete /></IconButton>
            </>
          }>
            <ListItemText primary={item.title} secondary={item.section} />
          </ListItem>
        ))}
      </List>
    </Container>
  );
}
