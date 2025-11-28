// src/pages/Home.tsx
import { useState, useEffect } from "react";
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Chip,
  Link,
  Divider,
  Avatar,
  Stack,
  IconButton,
  TextField,
  Button,
  Switch,
  FormControlLabel,
  Stepper,
  Step,
  StepLabel,
  StepContent,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import {
  GitHub,
  LinkedIn,
  Twitter,
  Email as EmailIcon,
  Language,
  Phone,
  MailOutline,
  DarkMode,
  LightMode,
  Download,
  ArrowForward,
} from "@mui/icons-material";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";

// Your photo in public/images/
const profilePic = "/images/vincent.jpg";

const projects = [
  {
    title: "ShopWave – E-Commerce Platform",
    desc: "Full-stack online store with Stripe payments, cart persistence, and admin dashboard",
    tech: ["Next.js", "TypeScript", "MongoDB", "Stripe", "Tailwind"],
    live: "https://shopwave-demo.vercel.app",
    github: "https://github.com/VINN5/shopwave",
    img: "https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "TaskFlow – Real-Time Collaboration",
    desc: "Trello-like app with WebSockets, drag & drop, and team invites",
    tech: ["React", "Node.js", "Socket.io", "PostgreSQL"],
    live: "https://taskflow.vincent.dev",
    github: "https://github.com/VINN5/taskflow",
    img: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "AI Content Engine",
    desc: "SaaS tool using OpenAI GPT-4 to generate blog posts, emails & social content",
    tech: ["Next.js", "OpenAI API", "Prisma", "Stripe Billing"],
    live: "https://aicontent.vincent.dev",
    github: "https://github.com/VINN5/ai-content",
    img: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=800&q=80",
  },
];

const testimonials = [
  { quote: "Vincent delivered a flawless app ahead of schedule. Code quality is top-tier!", author: "Sarah K., Startup Founder" },
  { quote: "Best developer I've worked with. Fast, clean code, and great communication.", author: "Mike Chen, Tech Lead @ Nexus" },
  { quote: "Turned our idea into a scalable product in just 6 weeks. Highly recommend!", author: "Emma R., Product Manager" },
];

const blogPosts = [
  { title: "How I Reduced Bundle Size by 70% in Next.js", link: "https://dev.to/vinn" },
  { title: "Building Real-Time Apps with Socket.io & React", link: "https://dev.to/vinn" },
  { title: "TypeScript Tips Every Developer Should Know", link: "https://dev.to/vinn" },
];

export default function Home() {
  const [darkMode, setDarkMode] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  useEffect(() => {
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    setDarkMode(prefersDark);
  }, []);

  const sendEmail = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    emailjs
      .send("service_rufpk68", "template_oznb1nn", { name, email, message }, "_zWiZXiGCZV4KIcQf")
      .then(() => {
        setSent(true);
        setName("");
        setEmail("");
        setMessage("");
      })
      .catch(() => {
        alert("Failed to send. Email me directly: vinnwambui2@gmail.com");
      })
      .finally(() => setLoading(false));
  };

  return (
    <>
      {/* Dark Mode Toggle */}
      <Box sx={{ position: "fixed", top: 16, right: 16, zIndex: 1000, bgcolor: "background.paper", borderRadius: 10, p: 1 }}>
        <FormControlLabel
          control={
            <Switch
              checked={darkMode}
              onChange={() => setDarkMode(!darkMode)}
              icon={<LightMode sx={{ color: "#ffd700" }} />}
              checkedIcon={<DarkMode sx={{ color: "#bb86fc" }} />}
            />
          }
          label={isMobile ? "" : darkMode ? "Dark" : "Light"}
        />
      </Box>

      {/* Hero */}
      <Box sx={{ bgcolor: "background.default", color: "text.primary", pt: { xs: 12, md: 20 }, pb: { xs: 14, md: 20 }, textAlign: "center" }}>
        <Container maxWidth="lg">
          <motion.div initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9 }}>
            <Avatar
              src={profilePic}
              alt="Vincent Wambugu"
              sx={{
                width: { xs: 180, sm: 240, md: 280 },
                height: { xs: 180, sm: 240, md: 280 },
                mx: "auto",
                mb: 5,
                border: "12px solid",
                borderColor: "primary.main",
                boxShadow: "0 30px 80px rgba(0,0,0,0.3)",
              }}
            />
          </motion.div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}>
            <Typography variant="h3" fontWeight="bold" gutterBottom>
              Hi, I'm <span style={{ color: "#1976d2" }}>Vincent Wambugu</span>
            </Typography>
            <Typography variant="h5" color="text.secondary" sx={{ mb: 6, maxWidth: "900px", mx: "auto" }}>
              Full-Stack Developer • React • TypeScript • Node.js • Building fast, beautiful, scalable apps
            </Typography>

            <Stack direction="row" spacing={3} justifyContent="center" mb={6}>
              <Box sx={{ display: 'inline-block' }}>
                <a
                  href="/resume-vincent-wambugu.pdf"
                  download="Vincent_Wambugu_Resume_2025.pdf"
                  style={{ textDecoration: 'none' }}
                >
                  <Button
                    variant="contained"
                    size="large"
                    endIcon={<Download />}
                  >
                    Download Resume
                  </Button>
                </a>
              </Box>
              <Button variant="outlined" size="large" href="#contact" endIcon={<ArrowForward />}>
                Let's Talk
              </Button>
            </Stack>

            <Stack direction="row" spacing={4} justifyContent="center">
              {[
                { icon: <GitHub />, link: "https://github.com/VINN5" },
                { icon: <LinkedIn />, link: "https://linkedin.com/in/vinn-wambugu-43991b23a" },
                { icon: <Twitter />, link: "https://x.com/itsviiin" },
                { icon: <EmailIcon />, link: "mailto:vinnwambui2@gmail.com" },
                { icon: <Language />, link: "https://vincentwambugu.dev" },
              ].map((s, i) => (
                <motion.div key={i} whileHover={{ scale: 1.25 }} whileTap={{ scale: 0.9 }}>
                  <IconButton href={s.link} target="_blank" size="large">
                    {s.icon}
                  </IconButton>
                </motion.div>
              ))}
            </Stack>
          </motion.div>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: { xs: 8, md: 12 } }}>

        {/* About */}
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
          <Typography variant="h3" fontWeight="bold" textAlign="center" mb={8}>About Me</Typography>
          <Box maxWidth={1000} mx="auto" textAlign="center">
            <Typography variant="h5" color="primary.main" mb={4}>
              I build fast, scalable, and beautiful web apps that users love.
            </Typography>
            <Typography color="text.secondary" paragraph sx={{ fontSize: "1.2rem", lineHeight: 2 }}>
              Full-Stack Developer with 2+ years building production MERN & Next.js apps. I turn ideas into clean, performant, type-safe code that scales.
            </Typography>
            <Typography color="text.secondary" paragraph>
              Reduced load times by <strong>60%+</strong> • Scaled apps to <strong>10k+ users</strong> • Mentor juniors • Open-source contributor
            </Typography>
            <Stack direction="row" spacing={2} flexWrap="wrap" justifyContent="center" mt={6} useFlexGap>
              {["React", "TypeScript", "Next.js", "Node.js", "PostgreSQL", "MongoDB", "Docker", "AWS", "Tailwind", "Git"].map((skill) => (
                <Chip key={skill} label={skill} sx={{ fontWeight: "bold", fontSize: "1rem", py: 2.8, bgcolor: "primary.main", color: "white" }} />
              ))}
            </Stack>
          </Box>
        </motion.div>

        <Divider sx={{ my: 16 }} />

        {/* Experience */}
        <Typography variant="h3" fontWeight="bold" textAlign="center" mb={10}>Experience</Typography>
        <Box maxWidth={900} mx="auto">
          <Stepper orientation="vertical">
            {[
              { title: "Full-Stack Developer • Freelance", period: "2023 — Present", desc: "Built 10+ production apps with React/Next.js + Node.js" },
              { title: "Junior Developer • Tech Startup", period: "2022 — 2023", desc: "Contributed to SaaS dashboard used by 5,000+ users" },
              { title: "Self-Taught Journey", period: "2021", desc: "Mastered JavaScript/React, built 20+ projects" },
            ].map((job, i) => (
              <Step key={i} active>
                <StepLabel>
                  <Typography variant="h6" fontWeight="bold">{job.title}</Typography>
                  <Typography color="primary">{job.period}</Typography>
                </StepLabel>
                <StepContent><Typography>{job.desc}</Typography></StepContent>
              </Step>
            ))}
          </Stepper>
        </Box>

        <Divider sx={{ my: 16 }} />

        {/* Projects */}
        <Typography variant="h3" fontWeight="bold" textAlign="center" mb={10}>Featured Projects</Typography>
        <Grid container spacing={6}>
          {projects.map((p, i) => (
            <Grid item xs={12} md={6} lg={4} key={i}>
              <motion.div initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.2 }} viewport={{ once: true }} whileHover={{ y: -12 }}>
                <Card sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
                  <CardMedia component="img" height="240" image={p.img} alt={p.title} />
                  <CardContent sx={{ flexGrow: 1 }}>
                    <Typography variant="h5" fontWeight="bold" gutterBottom>{p.title}</Typography>
                    <Typography color="text.secondary" paragraph>{p.desc}</Typography>
                    <Stack direction="row" spacing={1} flexWrap="wrap" mb={3}>
                      {p.tech.map(t => <Chip key={t} label={t} size="small" />)}
                    </Stack>
                    <Stack direction="row" spacing={2}>
                      <Button variant="contained" href={p.live} target="_blank">Live Demo</Button>
                      <Button variant="outlined" href={p.github} target="_blank">Code</Button>
                    </Stack>
                  </CardContent>
                </Card>
              </motion.div>
            </Grid>
          ))}
        </Grid>

        <Divider sx={{ my: 16 }} />

        {/* Testimonials */}
        <Typography variant="h3" fontWeight="bold" textAlign="center" mb={10}>What People Say</Typography>
        <Grid container spacing={6} mb={16}>
          {testimonials.map((t, i) => (
            <Grid item xs={12} md={4} key={i}>
              <motion.div whileHover={{ scale: 1.03 }}>
                <Card sx={{ p: 4, height: "100%", bgcolor: "grey.50" }}>
                  <Typography variant="h6" fontStyle="italic" paragraph>"{t.quote}"</Typography>
                  <Typography align="right" color="primary" fontWeight="bold">— {t.author}</Typography>
                </Card>
              </motion.div>
            </Grid>
          ))}
        </Grid>

        {/* Blog */}
        <Typography variant="h3" fontWeight="bold" textAlign="center" mb={10}>Latest Writing</Typography>
        <Grid container spacing={4} justifyContent="center" mb={16}>
          {blogPosts.map((post, i) => (
            <Grid item xs={12} sm={6} md={4} key={i}>
              <Link href={post.link} target="_blank" underline="none">
                <Card sx={{ p: 4, height: "100%", "&:hover": { bgcolor: "primary.50" } }}>
                  <Typography variant="h6" color="primary">{post.title}</Typography>
                  <Typography color="text.secondary" mt={1}>Read on dev.to →</Typography>
                </Card>
              </Link>
            </Grid>
          ))}
        </Grid>

        {/* Contact */}
        <Box id="contact" sx={{ bgcolor: darkMode ? "grey.900" : "grey.50", borderRadius: 5, p: { xs: 6, md: 10 }, boxShadow: 6 }}>
          <Typography variant="h3" fontWeight="bold" textAlign="center" mb={8}>Let's Build Something Great</Typography>
          {sent ? (
            <Typography variant="h5" color="success.main" textAlign="center" py={12}>
              Thank you! I'll reply soon
            </Typography>
          ) : (
            <form onSubmit={sendEmail}>
              <Grid container spacing={8}>
                <Grid item xs={12} md={6}>
                  <TextField fullWidth label="Name" value={name} onChange={e => setName(e.target.value)} required sx={{ mb: 3 }} />
                  <TextField fullWidth label="Email" type="email" value={email} onChange={e => setEmail(e.target.value)} required sx={{ mb: 3 }} />
                  <TextField fullWidth label="Message" multiline rows={6} value={message} onChange={e => setMessage(e.target.value)} required sx={{ mb: 4 }} />
                  <Button type="submit" variant="contained" size="large" fullWidth disabled={loading} sx={{ py: 2 }}>
                    {loading ? "Sending..." : "Send Message"}
                  </Button>
                </Grid>
                <Grid item xs={12} md={6}>
                  <Box display="flex" flexDirection="column" justifyContent="center" height="100%" pl={{ md: 4 }}>
                    <Typography variant="h5" gutterBottom>Or reach me directly:</Typography>
                    <Stack spacing={4} mt={4}>
                      <Box display="flex" alignItems="center" gap={3}>
                        <Phone sx={{ fontSize: 32, color: "primary.main" }} />
                        <Box>
                          <Typography color="text.secondary">Phone</Typography>
                          <Typography variant="h6" fontWeight="bold">+254 759 270 210</Typography>
                        </Box>
                      </Box>
                      <Box display="flex" alignItems="center" gap={3}>
                        <MailOutline sx={{ fontSize: 32, color: "primary.main" }} />
                        <Link href="mailto:vinnwambui2@gmail.com" color="primary" variant="h6">vinnwambui2@gmail.com</Link>
                      </Box>
                    </Stack>
                  </Box>
                </Grid>
              </Grid>
            </form>
          )}
        </Box>
      </Container>

      {/* Footer */}
      <Box sx={{ bgcolor: "grey.900", color: "grey.400", py: 8, mt: 20 }}>
        <Container maxWidth="lg">
          <Typography textAlign="center" variant="h6">
            © 2025 Vincent Wambugu. Built with React & Love
          </Typography>
          <Stack direction="row" spacing={3} justifyContent="center" mt={3}>
            <IconButton href="https://github.com/VINN5" target="_blank" sx={{ color: "grey.400" }}><GitHub /></IconButton>
            <IconButton href="https://linkedin.com/in/vinn-wambugu-43991b23a" target="_blank" sx={{ color: "grey.400" }}><LinkedIn /></IconButton>
            <IconButton href="https://x.com/itsviiin" target="_blank" sx={{ color: "grey.400" }}><Twitter /></IconButton>
          </Stack>
        </Container>
      </Box>
    </>
  );
}