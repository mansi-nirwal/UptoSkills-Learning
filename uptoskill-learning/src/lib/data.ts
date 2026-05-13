import c1 from "@/assets/celeb-1.jpg";
import c2 from "@/assets/celeb-2.jpg";
import c3 from "@/assets/celeb-3.jpg";
import c4 from "@/assets/celeb-4.jpg";
import c5 from "@/assets/celeb-5.jpg";

export const celebs = [
  { id: "virat", name: "Virat Kohli", role: "Master of Fundamentals", subject: "Python", img: c1, accent: "purple", students: "184K" },
  { id: "hulk", name: "Hulk", role: "Performance Coach", subject: "JavaScript", img: c2, accent: "blue", students: "212K" },
  { id: "sidhu", name: "Sidhu", role: "Frontend Dabangg", subject: "CSS & Design", img: c3, accent: "purple", students: "176K" },
  { id: "venom", name: "Venom", role: "Full-Stack All-Rounder", subject: "MERN Stack", img: c4, accent: "blue", students: "98K" },
  { id: "modi", name: "Narendra Modi", role: "AI Visionary", subject: "AI Tools", img: c5, accent: "purple", students: "320K" },
];

export const courses = [
  { id: "py", title: "Python Mastery 2026", celeb: "Virat Kohli", img: c1, level: "Beginner", rating: 4.9, students: 28400, hours: 42, tag: "Python" },
  { id: "js", title: "JavaScript Domination", celeb: "Hulk", img: c2, level: "Intermediate", rating: 4.8, students: 19200, hours: 38, tag: "JavaScript" },
  { id: "css", title: "CSS Cinematic Design", celeb: "Sidhu Moosewala", img: c3, level: "Beginner", rating: 4.9, students: 22100, hours: 26, tag: "CSS" },
  { id: "react", title: "React Pro Architecture", celeb: "Venom", img: c4, level: "Advanced", rating: 4.9, students: 14800, hours: 48, tag: "React" },
  // { id: "mern", title: "MERN Stack All-Rounder", celeb: "Hardik Pandya", img: c4, level: "Advanced", rating: 4.8, students: 11200, hours: 64, tag: "MERN" },
  { id: "ai", title: "AI Tools for Builders", celeb: "Narendra Modi", img: c5, level: "Intermediate", rating: 5.0, students: 41200, hours: 22, tag: "AI" },
];

export const categories = ["All", "Python", "JavaScript", "CSS", "React", "MERN", "AI Tools"];
