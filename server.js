import express from "express";
import cors from "cors";

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({
  origin: "*",
  methods: ["GET", "POST"],
}));
app.use(express.json());   
// data read karta  hai 

// basic route
app.get("/", (req, res) => {
  res.json({ message: "Backend is running" });
});



app.post("/chat", (req, res) => {
  const { message } = req.body;

  if (!message) {
    return res.status(400).json({ reply: "Message is required" });
  }

  const userMessage = message.toLowerCase().trim();
  let botReply = "";
// greetings
if (
  userMessage === "hi" ||
  userMessage === "hello" ||
  userMessage.includes("hi ") ||
  userMessage.includes("hello")
) {
  botReply =
    "Hello 👋 How can I help you? You can ask about my skills, projects, resume, or contact details.";
}

// bye / exit
else if (
  userMessage.includes("bye") ||
  userMessage.includes("goodbye") ||
  userMessage.includes("see you")
) {
  botReply =
    "Goodbye 👋 Have a great day! Feel free to come back anytime.";
}

// thank you
else if (
  userMessage.includes("thank") ||
  userMessage.includes("thanks") ||
  userMessage.includes("thank you")
) {
  botReply =
    "You're welcome 😊 Happy to help! Let me know if you have more questions.";
}
   else if (
    userMessage.includes("tell me about yourself") ||
    userMessage.includes("about yourself") ||
    userMessage.includes("who are you") ||
    userMessage.includes("about you")
  ) {
    botReply =
      "I am a frontend developer skilled in React.js, JavaScript, Tailwind CSS, Bootstrap, Redux, Context API, and responsive web design.";
  } else if (
    userMessage.includes("skills") ||
    userMessage.includes("technologies") ||
    userMessage.includes("tech stack") ||
    userMessage.includes("which technologies do you use")
  ) {
    botReply =
      "I work with HTML, CSS, JavaScript, React.js, Tailwind CSS, Bootstrap, Redux Toolkit, Context API, React Router, and API integration.";
  } else if (
    userMessage.includes("show me your projects") ||
    userMessage.includes("project") ||
    userMessage.includes("projects") ||
    userMessage.includes("work") ||
    userMessage.includes("portfolio work")
  ) {
    botReply =
      "You can explore my projects in the Projects section on the Home page or visit the Work page for more project details.";
  } else if (
    userMessage.includes("linkedin") ||
    userMessage.includes("linked in") ||
    userMessage.includes("linkdin") ||
    userMessage.includes("linkedin link")
  ) {
    botReply =
       "You can connect with me on LinkedIn:\nhttps://www.linkedin.com/in/yogeshthakur078";
  } else if (
    userMessage.includes("github") ||
    userMessage.includes("git hub") ||
    userMessage.includes("git") ||
    userMessage.includes("github link")
  ) {
      botReply =
  "You can check my GitHub here:\nhttps://github.com/yogithakur078";
  } else if (
    userMessage.includes("resume") ||
    userMessage.includes("cv") ||
    userMessage.includes("download your resume") ||
    userMessage.includes("how can i download your resume")
  ) {
    botReply =
      "For my resume, please visit the About page of my portfolio. You can download it directly from there.";
  } else if (
    userMessage.includes("contact") ||
    userMessage.includes("how can i contact you") ||
    userMessage.includes("inquiry") ||
    userMessage.includes("enquiry")
  ) {
    botReply =
      "For any inquiry, please go to the Contact page and fill out the form. I will get back to you within 24 hours.";
  } else if (
    userMessage.includes("hiring") ||
    userMessage.includes("hire") ||
    userMessage.includes("available for hiring") ||
    userMessage.includes("job opportunity") ||
    userMessage.includes("job") ||
    userMessage.includes("internship") ||
    userMessage.includes("available for work")
  ) {
    botReply =
      "If you are interested in hiring or discussing a job opportunity, please visit the Contact page and fill out the form. I will contact you within 24 hours.";
  } else if (
    userMessage.includes("project inquiry") ||
    userMessage.includes("project enquiry") ||
    userMessage.includes("project regarding") ||
    userMessage.includes("project discussion")
  ) {
    botReply =
      "For any project-related inquiry, please go to the Contact page and fill out the form. I will get back to you within 24 hours.";
  } else {
    botReply =
      "You can ask me about my skills, projects, resume, LinkedIn, GitHub, hiring, or contact details.";
  }

  res.json({ reply: botReply });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});