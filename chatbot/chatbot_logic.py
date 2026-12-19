# chatbot_logic.py - Hunar Bridge Assistant - FULL Version
# By Qurat-ul-ain - Chat + PDF + Roadmap + Interview + Apply

PROJECTS = [
    {"title": "Company Landing Page", "skills": ["html", "css", "bootstrap"], "duration": "2 weeks", "level": "Beginner", "desc": "Ek startup ke liye modern landing page banao."},
    {"title": "Portfolio Website with Flask", "skills": ["python", "flask", "html", "css"], "duration": "3 weeks", "level": "Beginner", "desc": "Student ka personal portfolio website with Flask backend."},
    {"title": "Student Dashboard UI", "skills": ["figma", "ui", "ux", "design"], "duration": "2 weeks", "level": "Beginner", "desc": "Hunar Bridge ke liye student dashboard ka UI design karo."},
    {"title": "AI Project Brief Generator", "skills": ["python", "gemini", "api"], "duration": "3 weeks", "level": "Intermediate", "desc": "Gemini API se company ke rough idea ko clear project brief me badlo."},
    {"title": "Data Dashboard for Companies", "skills": ["python", "sql", "javascript"], "duration": "4 weeks", "level": "Intermediate", "desc": "Company ke data ke liye interactive dashboard banao."},
    {"title": "E-Commerce Product Page", "skills": ["html", "css", "javascript"], "duration": "2 weeks", "level": "Beginner", "desc": "Local shop ke liye product listing page."},
    {"title": "Blog Website with Login", "skills": ["python", "flask", "sql"], "duration": "4 weeks", "level": "Intermediate", "desc": "Login/signup wala blog platform."},
    {"title": "Social Media Post Design", "skills": ["figma", "design", "canva"], "duration": "1 week", "level": "Beginner", "desc": "Startup ke liye 10 social media posts design karo."},
    {"title": "Chatbot for Hunar Bridge", "skills": ["python", "javascript", "api"], "duration": "2 weeks", "level": "Intermediate", "desc": "Assistant chatbot jo students ko guide kare."},
    {"title": "CV / Resume Builder", "skills": ["javascript", "html", "css"], "duration": "3 weeks", "level": "Beginner", "desc": "Students ke liye online CV banane wala tool."},
]

ALL_SKILLS = ["python", "html", "css", "javascript", "figma", "sql", "flask", "api", "gemini", "design", "ui", "ux", "bootstrap", "canva"]

def find_projects_by_text(text):
    text = text.lower()
    found_skills = [s for s in ALL_SKILLS if s in text]
    found = []
    for p in PROJECTS:
        if any(skill in found_skills for skill in p["skills"]):
            found.append(p)
    return found, found_skills

def get_roadmap(skill):
    roadmaps = {
        "python": "🐍 Python Roadmap (4 Weeks):\n\nWeek 1: Basics - Variables, Loops, If-Else\nWeek 2: Functions + OOP\nWeek 3: Flask + SQL\nWeek 4: 1 Project banao (Portfolio / Blog)\n\nPhir Hunar Bridge pe Python wala project apply karo!",
        "html": "🎨 HTML/CSS Roadmap (3 Weeks):\n\nWeek 1: HTML Tags + Structure\nWeek 2: CSS - Flexbox, Grid, Responsive\nWeek 3: JavaScript Basics + 2 Landing Pages\n\nPhir Landing Page wala project apply karo!",
        "figma": "✏️ Figma / UI Roadmap (3 Weeks):\n\nWeek 1: Figma Basics + Tools\nWeek 2: UI Principles - Color, Font, Spacing\nWeek 3: 2 Dashboard Designs banao\n\nPhir Student Dashboard wala project apply karo!",
        "sql": "🗄️ SQL Roadmap (2 Weeks):\n\nWeek 1: SELECT, WHERE, JOIN\nWeek 2: GROUP BY + Practice + Dashboard Project",
        "javascript": "⚡ JavaScript Roadmap (4 Weeks):\n\nWeek 1: Basics + DOM\nWeek 2: Fetch API + Events\nWeek 3: Mini Projects\nWeek 4: CV Builder Project",
        "css": "🎨 HTML/CSS Roadmap (3 Weeks):\n\nWeek 1: HTML Tags + Structure\nWeek 2: CSS - Flexbox, Grid, Responsive\nWeek 3: JavaScript Basics + 2 Landing Pages",
        "design": "✏️ Figma / UI Roadmap (3 Weeks):\n\nWeek 1: Figma Basics + Tools\nWeek 2: UI Principles - Color, Font, Spacing\nWeek 3: 2 Dashboard Designs banao",
    }
    return roadmaps.get(skill, None)

def get_interview_tips(skill):
    return f"🎤 {skill.capitalize()} Interview Tips:\n\n1. Apna 1 project achi tarah taiyaar rakho\n2. Code ko samajh ke likho, ratta mat maro\n3. 'Maine is project me ye problem solve ki' - aise jawab do\n4. Hunar Bridge ka project batana - ye tumhara plus point hai!\n5. Confidence se bolo, ghabrana nahi!"

def get_bot_reply(message):
    msg = message.lower()

    # 1. Greeting
    if any(w in msg for w in ["hello", "hi", "salam", "assalam", "hey", "aoa"]):
        return "Assalam-o-Alaikum! 👋 Welcome to Hunar Bridge! Main aapka Assistant hun.\n\nMain ye kar sakta hun:\n- Skills se projects batana\n- CV PDF parh ke projects batana 📄\n- Roadmap batana\n- Interview Tips dena\n- Project pe Apply karna\n\nAapki skills kya hain?"

    # 2. Roadmap
    if "roadmap" in msg or "seekhna" in msg or "learn" in msg or "kaise seekhun" in msg:
        for s in ALL_SKILLS:
            if s in msg:
                r = get_roadmap(s)
                if r:
                    return r
        return "Kis cheez ka roadmap chahiye? Likho: 'Python ka roadmap batao' ya 'Figma ka roadmap batao'"

    # 3. Interview Tips
    if "interview" in msg or "tips" in msg:
        for s in ALL_SKILLS:
            if s in msg:
                return get_interview_tips(s)
        return get_interview_tips("Python")

    # 4. Apply
    if "apply" in msg:
        for p in PROJECTS:
            title_lower = p["title"].lower()
            # Agar poora title ya pehla lafz message me hai
            if title_lower in msg or title_lower.split()[0] in msg and len(title_lower.split()[0]) > 3:
                return f"🎉 Mubarak ho! Tumne '{p['title']}' pe apply kar diya hai!\n\nStatus: Pending (Mentor approve karega)\nTumhe email pe update aa jayega.\n\nAb iska roadmap chahiye? Likho: '{p['skills'][0]} ka roadmap batao'"
        return "📝 Apply kaise karein?\n\n1. Student account banao\n2. Apni skills complete karo\n3. Project ka naam likho jaise: 'Apply for Portfolio Website'\nMain tumhara apply kar dunga!"

    # 5. Hunar Bridge Info
    if "hunar" in msg or "kya hai" in msg or "what is" in msg:
        return "✨ Hunar Bridge kya hai?\n\nHunar Bridge ek web platform hai jo Pakistani university students ko companies ke real projects se connect karta hai.\n\nStudents ko milta hai: Real experience + Verified Portfolio + Job chances\nCompanies ko milta hai: Low-risk me kaam + Talented students\n\nPilot: Lahore, Software/IT, 5 Companies, 30 Students."

    if "kaise" in msg or "how" in msg or "work" in msg or "kaam" in msg:
        return "🔄 Hunar Bridge kaise kaam karta hai?\n\n1. Company project post karti hai\n2. Student team apply karti hai\n3. Mentor approve karta hai\n4. Team kaam deliver karti hai\n5. Company review + rating deti hai\n6. Verified profile banta hai → Job / Internship!"

    if "fee" in msg or "price" in msg or "free" in msg or "paisa" in msg:
        return "💰 Pilot ke liye Hunar Bridge students aur companies dono ke liye FREE hai!"

    if "company" in msg:
        return "🏢 Company ke liye:\nCompany apna project post karti hai - goal, skills, deadline aur deliverables ke saath. Project 1-4 weeks ka hota hai. Company ko low-risk me kaam mil jata hai."

    if "mentor" in msg:
        return "👨‍🏫 Mentor ke liye:\nMentor student team ko guide karta hai, kaam ko approve karta hai aur quality check karta hai. Mentor ko recognition milta hai."

    # 6. Skill se Projects
    found, skills = find_projects_by_text(msg)
    if found:
        reply = f"🎯 Tumhari skills ({', '.join(skills)}) ke liye {len(found)} best projects mile hain:\n\n"
        for p in found[:3]:
            reply += f"✅ {p['title']}\n   {p['desc']}\n   Skills: {', '.join(p['skills'])} | {p['duration']} | {p['level']}\n\n"
        reply += "Apply karna hai? Likho: 'Apply for " + found[0]['title'] + "'"
        return reply

    return "Main sirf Hunar Bridge ke baare me madad kar sakta hun. 😊\n\nTum pooch sakte ho:\n- 'Hunar Bridge kya hai?'\n- 'Python ka roadmap batao'\n- 'Python interview tips'\n- 'Apply for Portfolio Website'\n- Ya apni CV PDF upload karo!"